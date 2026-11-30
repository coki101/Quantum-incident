# Apply the tested visual patch to the existing GitHub Desktop checkout.
# Does not touch config.js, server, package files or Git history.
param([Parameter(Mandatory=$true)][string]$Repository)
$ErrorActionPreference = 'Stop'
$target = (Resolve-Path -LiteralPath $Repository).Path
if (!(Test-Path (Join-Path $target 'public/config.js')) -or !(Test-Path (Join-Path $target '.git'))) { throw 'Select the existing Quantum Incident Git repository.' }
$source = $PSScriptRoot
$files = @('public/index.html','public/app.js','public/styles.css','README.md','tests/assets.test.mjs')
foreach ($file in $files) { Copy-Item -LiteralPath (Join-Path $source $file) -Destination (Join-Path $target $file) -Force }
Get-ChildItem -LiteralPath (Join-Path $source 'public/img') -Filter '*.webp' | Copy-Item -Destination (Join-Path $target 'public/img') -Force
$legacy = @('public/img/orbit.svg','public/img/breach.svg','public/img/signal.svg','public/img/3d/breach.png','public/img/3d/signal.png','public/img/3d/dossier-agent.png','public/img/3d/dossier-experiment.png','public/img/3d/dossier-breach.png','public/img/3d/dossier-signal.png','public/img/3d/dossier-evolution.png','tools/render-assets.cjs')
foreach ($file in $legacy) { $path=Join-Path $target $file; if (Test-Path -LiteralPath $path) { Remove-Item -LiteralPath $path -Force } }
# Git does not track empty directories; remove only when empty.
$oldDir=Join-Path $target 'public/img/3d';if ((Test-Path $oldDir) -and !(Get-ChildItem -LiteralPath $oldDir -Force)) { Remove-Item -LiteralPath $oldDir }
Push-Location $target
try { npm test; if ($LASTEXITCODE -ne 0) { throw 'Tests failed; review before pushing.' }; git status --short } finally { Pop-Location }
Write-Host 'Visual update applied. Review changes, commit and push in GitHub Desktop.'
