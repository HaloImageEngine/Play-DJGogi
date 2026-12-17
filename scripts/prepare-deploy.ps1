$ErrorActionPreference = "Stop"

# Builds the upload folder deploy/play-djgogi from the production build output
# (dist/DJGogiBingoPlayer/browser) plus the IIS rewrite file deploy/web.config.
# Run after: npm run build:prod

$repoRoot = Split-Path -Parent $PSScriptRoot
$distPath = Join-Path $repoRoot "dist/DJGogiBingoPlayer/browser"
$deployRoot = Join-Path $repoRoot "deploy"
$deployPath = Join-Path $deployRoot "play-djgogi"
$webConfig = Join-Path $deployRoot "web.config"

Write-Host "Preparing deployment package from dist output..."

if (-not (Test-Path (Join-Path $distPath "index.html"))) {
  throw "Build output not found at '$distPath'. Run 'npm run build:prod' first."
}

if (-not (Test-Path $webConfig)) {
  throw "IIS rewrite file not found at '$webConfig'."
}

if (Test-Path $deployPath) {
  Remove-Item -Path $deployPath -Recurse -Force
}

New-Item -Path $deployPath -ItemType Directory -Force | Out-Null
Copy-Item -Path (Join-Path $distPath "*") -Destination $deployPath -Recurse -Force
Copy-Item -Path $webConfig -Destination $deployPath -Force

Write-Host "Deployment package ready:"
Write-Host "  $deployPath"
Write-Host ""
Write-Host "Upload EVERYTHING inside this folder to production, then hard refresh the browser."
