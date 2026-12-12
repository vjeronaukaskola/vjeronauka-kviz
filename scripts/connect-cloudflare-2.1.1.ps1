$ErrorActionPreference = 'Stop'
$repoRoot = Split-Path -Parent $PSScriptRoot
$workspaceRoot = Split-Path -Parent $repoRoot
$wrangler = Join-Path $workspaceRoot 'tmp/npm-cache/_npx/32026684e21afda6/node_modules/wrangler/bin/wrangler.js'
if (-not (Test-Path -LiteralPath $wrangler)) { throw 'Lokalni Wrangler nije pronađen. Obratite se za pripremu alata prije nastavka.' }
$backupDir = Join-Path $workspaceRoot 'output/privatne-kopije'
$credentialDir = Join-Path $workspaceRoot 'output/privatni-nastavnik'
New-Item -ItemType Directory -Force -Path $backupDir | Out-Null
$backupFile = Join-Path $backupDir ('baza-prije-2.1.1-' + (Get-Date -Format 'yyyyMMdd-HHmmss') + '.sql')
if (Test-Path -LiteralPath $backupFile) { throw 'Kopija već postoji; neće biti prepisana.' }
$env:WRANGLER_LOG_PATH = Join-Path $workspaceRoot 'tmp/wrangler-logs'
Push-Location $repoRoot
try {
  Write-Host 'Prijavite se u Cloudflare u prozoru preglednika. Ne šaljite lozinku u razgovor.'
  & node $wrangler login
  if ($LASTEXITCODE -ne 0) { throw 'Cloudflare prijava nije dovršena.' }
  & node $wrangler d1 export vjeronauka-korisnici --remote --output $backupFile
  if ($LASTEXITCODE -ne 0) { throw 'Kopija baze nije napravljena. Nema daljnjih promjena.' }
  & python (Join-Path $PSScriptRoot 'verify-d1-backup.py') $backupFile
  if ($LASTEXITCODE -ne 0) { throw 'Provjera kopije nije uspjela. Nema daljnjih promjena.' }
  & node (Join-Path $PSScriptRoot 'provision-teacher.mjs') $credentialDir
  if ($LASTEXITCODE -ne 0) { throw 'Privatni podaci nastavnika nisu pripremljeni.' }
  & node $wrangler secret bulk (Join-Path $credentialDir 'cloudflare-teacher-secret.json')
  if ($LASTEXITCODE -ne 0) { throw 'Cloudflare secret nije postavljen. Kopija baze je sačuvana.' }
  Write-Host ('ZAVRŠENO: Kopija baze provjerena (70 naloga). Nastavnička šifra je u ' + (Join-Path $credentialDir 'nastavnik-pristup.txt'))
  Write-Host 'Javite da je povezivanje završeno. Tek nakon toga objavljuje se panel 2.1.1.'
} finally { Pop-Location }
