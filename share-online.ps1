$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $root

if (-not (Test-Path (Join-Path $root ".next\BUILD_ID"))) {
  Write-Host "Building KAIRO for the first time..." -ForegroundColor Cyan
  npm.cmd run build
}

$listening = Get-NetTCPConnection -LocalPort 3000 -State Listen -ErrorAction SilentlyContinue
if (-not $listening) {
  Write-Host "Starting KAIRO on port 3000..." -ForegroundColor Cyan
  Start-Process -FilePath "npm.cmd" -ArgumentList "run", "start" -WorkingDirectory $root -WindowStyle Minimized
  $ready = $false
  for ($i = 0; $i -lt 40; $i++) {
    Start-Sleep -Milliseconds 700
    try {
      $response = Invoke-WebRequest -Uri "http://localhost:3000" -UseBasicParsing -TimeoutSec 3
      if ($response.StatusCode -eq 200) { $ready = $true; break }
    } catch { }
  }
  if (-not $ready) {
    Write-Host "The site did not start. Run 'npm run build' and try again." -ForegroundColor Red
    exit 1
  }
}

$tools = Join-Path $root ".tools"
$exe = Join-Path $tools "cloudflared.exe"
if (-not (Test-Path $exe)) {
  $cached = Join-Path $env:LOCALAPPDATA "Temp\opencode\kairo-qa\cloudflared.exe"
  New-Item -ItemType Directory -Force -Path $tools | Out-Null
  if (Test-Path $cached) {
    Copy-Item $cached $exe
  } else {
    Write-Host "Downloading the tunnel tool..." -ForegroundColor Cyan
    Invoke-WebRequest -Uri "https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-windows-amd64.exe" -OutFile $exe -UseBasicParsing
  }
}

Write-Host ""
Write-Host "Starting a public link. Keep this window open while friends visit." -ForegroundColor Green
Write-Host "Press Ctrl+C to stop sharing." -ForegroundColor DarkGray
Write-Host ""

$startInfo = New-Object System.Diagnostics.ProcessStartInfo
$startInfo.FileName = $exe
$startInfo.Arguments = "tunnel --url http://localhost:3000 --no-autoupdate"
$startInfo.UseShellExecute = $false
$startInfo.RedirectStandardError = $true
$process = [System.Diagnostics.Process]::Start($startInfo)

$found = $false
while (-not $process.HasExited) {
  $line = $process.StandardError.ReadLine()
  if ($null -ne $line -and -not $found -and $line -match "https://[a-z0-9-]+\.trycloudflare\.com") {
    $found = $true
    $url = $Matches[0]
    try { Set-Clipboard -Value $url } catch { }
    Write-Host ""
    Write-Host "============================================================" -ForegroundColor Green
    Write-Host " YOUR PUBLIC LINK: $url" -ForegroundColor Green
    Write-Host " Copied to your clipboard - paste it to friends." -ForegroundColor Green
    Write-Host "============================================================" -ForegroundColor Green
    Write-Host ""
  }
}
