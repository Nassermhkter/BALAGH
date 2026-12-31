import fs from 'node:fs'
import path from 'node:path'

// Generates js/config.js from environment variables during Vercel builds or local setup.
const supabaseUrl = (
  process.env.VITE_SUPABASE_URL ||
  process.env.SUPABASE_URL ||
  ''
).trim()

const supabaseAnonKey = (
  process.env.VITE_SUPABASE_ANON_KEY ||
  process.env.SUPABASE_ANON_KEY ||
  ''
).trim()

const output = `// Auto-generated runtime configuration (never commit real secrets)
window.BALAGH_CONFIG = ${JSON.stringify(
  {
    SUPABASE_URL: supabaseUrl,
    SUPABASE_ANON_KEY: supabaseAnonKey,
  },
  null,
  2,
)};
`

const targetPath = path.resolve(process.cwd(), 'js', 'config.js')
fs.writeFileSync(targetPath, output, 'utf8')
console.log(`Generated ${targetPath} (configured: ${Boolean(supabaseUrl && supabaseAnonKey)})`)
