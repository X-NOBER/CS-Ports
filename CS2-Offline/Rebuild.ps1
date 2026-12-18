# Reassembles the offline game from data/ and starts it.
# Every file is checked against manifest.json, so a truncated download fails
# loudly instead of producing a broken game.
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$manifest = Get-Content -LiteralPath (Join-Path $root "manifest.json") -Raw | ConvertFrom-Json
$out = Join-Path $root "CS2"

Write-Host ""
Write-Host "  Rebuilding CS2 into $out ..." -ForegroundColor Cyan
Write-Host ""

if (Test-Path -LiteralPath $out) {
  Write-Host "  Replacing the existing CS2 folder." -ForegroundColor DarkGray
  Remove-Item -LiteralPath $out -Recurse -Force
}
New-Item -ItemType Directory -Force -Path $out | Out-Null

$total = $manifest.files.Count
$index = 0
$bytes = [long]0

foreach ($file in $manifest.files) {
  $index++
  $destination = Join-Path $out $file.path
  New-Item -ItemType Directory -Force -Path (Split-Path -Parent $destination) | Out-Null
  $source = Join-Path (Join-Path $root "data") $file.path

  if ($file.parts) {
    $stream = [System.IO.File]::Create($destination)
    try {
      for ($part = 1; $part -le $file.parts; $part++) {
        $piece = "{0}.p{1:D3}" -f $source, $part
        if (-not (Test-Path -LiteralPath $piece)) { throw "Missing piece: $piece" }
        $buffer = [System.IO.File]::ReadAllBytes($piece)
        $stream.Write($buffer, 0, $buffer.Length)
      }
    } finally {
      $stream.Dispose()
    }
  } else {
    if (-not (Test-Path -LiteralPath $source)) { throw "Missing file: $source" }
    Copy-Item -LiteralPath $source -Destination $destination -Force
  }

  $hash = (Get-FileHash -LiteralPath $destination -Algorithm SHA256).Hash.ToLowerInvariant()
  if ($hash -ne $file.sha256) { throw "Checksum mismatch: $($file.path)" }
  $bytes += $file.bytes

  if ($index % 400 -eq 0 -or $index -eq $total) {
    Write-Host ("  {0}/{1} files, {2:N0} MB" -f $index, $total, ($bytes / 1MB)) -ForegroundColor DarkGray
  }
}

$exe = Join-Path $out "Play CS2.exe"
if (-not (Test-Path -LiteralPath $exe)) { throw "Rebuild finished but Play CS2.exe is missing." }

Write-Host ""
Write-Host "  Ready - launching CS2." -ForegroundColor Green
Write-Host ""
Start-Process -FilePath $exe -WorkingDirectory $out
