# Refresh every provider and publish, in one command (Windows).
#
#   powershell -ExecutionPolicy Bypass -File scripts\daily.ps1
#   powershell -ExecutionPolicy Bypass -File scripts\daily.ps1 -NoPush      # update locally only
#
# Steps: pull latest -> run tests -> fetch all feeds -> commit -> push.
# Commits only when something changed. Safe to run as often as you like.

param([switch]$NoPush)

$ErrorActionPreference = 'Stop'
Set-Location (Join-Path $PSScriptRoot '..')

function Invoke-Step($Label, [scriptblock]$Command) {
  Write-Host "==> $Label"
  & $Command
  if ($LASTEXITCODE -ne 0) { throw "$Label failed (exit code $LASTEXITCODE)" }
}

Invoke-Step 'Pull latest' { git pull --rebase --quiet }
Invoke-Step 'Run tests' { node --test tests/ }
Invoke-Step 'Fetch official feeds' { node scripts/update.mjs }

$changes = git status --porcelain
if (-not $changes) {
  Write-Host 'No changes. Everything is up to date.'
  exit 0
}

$date = (Get-Date).ToUniversalTime().ToString('yyyy-MM-dd')
Invoke-Step 'Commit' { git add -A; git commit --quiet -m "Update IP ranges $date" }

if ($NoPush) {
  Write-Host "Committed locally (not pushed). Run 'git push' when ready."
} else {
  Invoke-Step 'Push' { git push --quiet }
  Write-Host "Done: published the update for $date."
}
