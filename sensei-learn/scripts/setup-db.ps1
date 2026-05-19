# Run after Docker Desktop is installed and running (whale icon in system tray).
$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot\..

Write-Host "Starting Postgres (pgvector)..." -ForegroundColor Cyan
docker compose up -d

Write-Host "Waiting for database to accept connections..." -ForegroundColor Cyan
$ready = $false
for ($i = 0; $i -lt 30; $i++) {
  docker compose exec -T postgres pg_isready -U sensei -d sensei 2>$null
  if ($LASTEXITCODE -eq 0) {
    $ready = $true
    break
  }
  Start-Sleep -Seconds 2
}
if (-not $ready) {
  Write-Host "Postgres did not become ready in time. Is Docker Desktop running?" -ForegroundColor Red
  exit 1
}

Write-Host "Applying schema..." -ForegroundColor Cyan
npm run db:push

Write-Host "Seeding N5 lessons..." -ForegroundColor Cyan
npm run db:seed

Write-Host "Done. Start the app with: npm run dev" -ForegroundColor Green
