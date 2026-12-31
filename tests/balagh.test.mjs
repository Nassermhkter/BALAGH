import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'

import {
  MAX_UPLOAD_SIZE_BYTES,
  REPORT_CATEGORIES,
  buildAttachmentStoragePath,
  buildReportsCsv,
  computeDashboardMetrics,
  escapeCsvCell,
  escapeHtml,
  isReportOverdue,
  sanitizeText,
  validateAttachmentFile,
  validateContactPayload,
  validateReportPayload,
} from '../js/app.js'
import { translations } from '../js/i18n.js'

test('sanitizeText and escapeHtml prevent control chars and XSS', () => {
  assert.equal(sanitizeText('  \u0000Room 101\u0007  '), 'Room 101')
  assert.equal(
    escapeHtml('<script>alert("xss")</script>'),
    '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;',
  )
})

test('validateReportPayload validates required fields and optional email', () => {
  const valid = validateReportPayload({
    full_name: 'Abdullah Al-Mansour',
    phone: '+966 50 123 4567',
    email: '',
    category: 'electrical',
    location: 'Building B - Room 204',
    description: 'Corridor ceiling lights are flickering continuously.',
  })
  assert.equal(valid.valid, true)

  const invalid = validateReportPayload({
    full_name: 'A',
    phone: '12',
    email: 'bad-email',
    category: 'invalid_cat',
    location: '',
    description: 'short',
  })
  assert.equal(invalid.valid, false)
  assert.equal(invalid.errors.full_name, 'fullNameMin')
  assert.equal(invalid.errors.phone, 'phoneInvalid')
  assert.equal(invalid.errors.email, 'emailInvalid')
  assert.equal(invalid.errors.category, 'categoryRequired')
  assert.equal(invalid.errors.location, 'locationMin')
  assert.equal(invalid.errors.description, 'descriptionMin')
})

test('validateContactPayload validates subject, email, and message', () => {
  const valid = validateContactPayload({
    full_name: 'Nasser',
    email: 'nasser@example.com',
    phone: '',
    subject: 'Maintenance schedule',
    message: 'Requesting update on Building C air conditioning maintenance.',
  })
  assert.equal(valid.valid, true)

  const invalid = validateContactPayload({
    full_name: '',
    email: 'invalid',
    phone: '1',
    subject: '',
    message: 'hi',
  })
  assert.equal(invalid.valid, false)
  assert.ok(invalid.errors.email)
  assert.ok(invalid.errors.subject)
  assert.ok(invalid.errors.message)
})

test('validateAttachmentFile enforces JPG/JPEG/PNG/WEBP and 5 MB limit', () => {
  assert.deepEqual(
    validateAttachmentFile({ name: 'photo.webp', type: 'image/webp', size: 1024 }),
    { valid: true },
  )
  assert.deepEqual(
    validateAttachmentFile({ name: 'doc.pdf', type: 'application/pdf', size: 1024 }),
    { valid: false, error: 'invalid_type' },
  )
  assert.deepEqual(
    validateAttachmentFile({
      name: 'large.jpg',
      type: 'image/jpeg',
      size: MAX_UPLOAD_SIZE_BYTES + 1,
    }),
    { valid: false, error: 'file_too_large' },
  )

  const pathStr = buildAttachmentStoragePath('IMG_01.PNG')
  assert.match(pathStr, /^reports\/[0-9a-f-]{36}\/attachment\.png$/)
})

test('CSV export neutralizes formula injection and prepends UTF-8 BOM', () => {
  assert.equal(escapeCsvCell('=CMD()'), '"\'=CMD()"')
  assert.equal(escapeCsvCell('+SUM(A1)'), '"\'+SUM(A1)"')
  assert.equal(escapeCsvCell('Room "B"'), '"Room ""B"""')

  const csv = buildReportsCsv(
    [
      {
        reference_number: 'BLG-20270101-1001ABC',
        full_name: 'أحمد',
        phone: '0500000000',
        email: null,
        category: 'electrical',
        location: 'مبنى 1',
        status: 'new',
        assigned_to: null,
        created_at: '2027-01-01T00:00:00Z',
        updated_at: '2027-01-01T00:00:00Z',
        description: 'عطل في الإضاءة',
      },
    ],
    ['Ref', 'Name'],
    (c) => c,
    (s) => s,
  )
  assert.equal(csv.startsWith('\uFEFF'), true)
  assert.ok(csv.includes('BLG-20270101-1001ABC'))
})

test('computeDashboardMetrics calculates KPIs, overdue reports, and resolution stats', () => {
  const now = new Date('2027-01-15T12:00:00Z')
  const sample = [
    {
      id: '1',
      category: 'electrical',
      status: 'new',
      created_at: '2027-01-10T12:00:00Z',
      updated_at: '2027-01-10T12:00:00Z',
    },
    {
      id: '2',
      category: 'electrical',
      status: 'in_progress',
      created_at: '2027-01-14T12:00:00Z',
      updated_at: '2027-01-14T13:00:00Z',
    },
    {
      id: '3',
      category: 'plumbing',
      status: 'resolved',
      created_at: '2027-01-12T00:00:00Z',
      updated_at: '2027-01-12T12:00:00Z',
    },
  ]

  assert.equal(isReportOverdue(sample[0], now), true)
  assert.equal(isReportOverdue(sample[2], now), false)

  const metrics = computeDashboardMetrics(sample, 'en', now)
  assert.equal(metrics.total, 3)
  assert.equal(metrics.newCount, 1)
  assert.equal(metrics.inProgressCount, 1)
  assert.equal(metrics.completedCount, 1)
  assert.equal(metrics.overdueCount, 1)
  assert.equal(metrics.resolutionRatePct, 33)
  assert.equal(metrics.avgResolutionHours, 12)
  assert.equal(metrics.byCategory[0].category, 'electrical')
  assert.equal(metrics.byCategory[0].count, 2)
  assert.equal(metrics.monthlySeries.length, 6)
})

test('i18n Arabic and English dictionaries have matching keys and all 9 categories', () => {
  const flattenKeys = (obj, prefix = '') =>
    Object.entries(obj).flatMap(([k, v]) => {
      const full = prefix ? `${prefix}.${k}` : k
      return v && typeof v === 'object' ? flattenKeys(v, full) : [full]
    })

  const enKeys = flattenKeys(translations.en).sort()
  const arKeys = flattenKeys(translations.ar).sort()
  assert.deepEqual(arKeys, enKeys)
  assert.equal(REPORT_CATEGORIES.length, 9)
})

test('HTML5 deliverable contains no frontend framework dependencies', () => {
  const root = process.cwd()
  const htmlFiles = [
    'index.html',
    'report.html',
    'contact.html',
    'admin/login.html',
    'admin/dashboard.html',
    'admin/report-details.html',
  ]

  for (const rel of htmlFiles) {
    const abs = path.join(root, rel)
    assert.equal(fs.existsSync(abs), true, `Missing ${rel}`)
    const content = fs.readFileSync(abs, 'utf8')
    assert.doesNotMatch(content, /react|vue|angular|next|tailwind|bootstrap|typescript/i)
  }
})
