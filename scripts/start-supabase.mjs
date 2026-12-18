import { spawnSync } from 'node:child_process'

const { CODESPACE_NAME, GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN } = process.env
const codespaceUrl = (port, fallback) => CODESPACE_NAME && GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN
  ? `https://${CODESPACE_NAME}-${port}.${GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN}`
  : fallback

process.env.SUPABASE_AUTH_EXTERNAL_URL = `${codespaceUrl(54321, 'http://127.0.0.1:54321')}/auth/v1`
process.env.SUPABASE_SITE_URL = codespaceUrl(5173, 'http://127.0.0.1:5173')
process.env.SUPABASE_REDIRECT_URL = `${process.env.SUPABASE_SITE_URL}/**`

const result = spawnSync('supabase', ['start'], {
  env: process.env,
  stdio: 'inherit',
})

if (result.error) throw result.error
process.exitCode = result.status ?? 1
