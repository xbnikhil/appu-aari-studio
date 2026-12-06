# Compresses the source photos in /img into optimised JPEGs for the site.
#
# Usage (from the project root):
#   powershell -ExecutionPolicy Bypass -File scripts/compress-images.ps1
#
# - Crops out the two internet watermarks (see $crops below)
# - Resizes so the longest side is at most $MaxDim pixels (never upscales)
# - Re-encodes as JPEG at $Quality, which also strips camera metadata
# - Writes clean, URL-friendly filenames to public/images/products

param(
  [string]$SourceDir = (Join-Path $PSScriptRoot '..\img'),
  [string]$DestDir = (Join-Path $PSScriptRoot '..\public\images\products'),
  [int]$MaxDim = 1100,
  [long]$Quality = 78
)

Add-Type -AssemblyName System.Drawing

$map = [ordered]@{
  'accesaries.png'             = 'jewellery-set.jpg'
  'blouse-aari-work.jpg'       = 'aari-blouse.jpg'
  'Co-ord Set.jpg'             = 'co-ord-set.jpg'
  'crop top.jpg'               = 'crop-top.jpg'
  'duppata.jpg'                = 'dupatta.jpg'
  'fabric-painting.jpg'        = 'fabric-painting.jpg'
  'kids wear.jpg'              = 'kids-wear.jpg'
  'kurti sleeveless.jpg'       = 'sleeveless-kurta.jpg'
  'pipe cleaner.jpg'           = 'pipe-cleaner-flowers.jpg'
  'short kurti half sleeve.jpg'= 'half-sleeve-kurta.jpg'
  'short-kurti.jpg'            = 'short-kurta.jpg'
  'tote-bag.jpg'               = 'tote-bag.jpg'
}

# Source images whose creator watermark should be cropped away.
# Values are fractions of the source image, e.g. Left = 0.31 removes 31% off
# the left edge. Keep them in fractions so the crop survives a MaxDim change.
$crops = @{
  'aari-blouse.jpg'     = @{ Left = 0.31 }
  'fabric-painting.jpg' = @{ Top = 0.32 }
}

New-Item -ItemType Directory -Force -Path $DestDir | Out-Null

$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() |
  Where-Object { $_.MimeType -eq 'image/jpeg' }

$encParams = [System.Drawing.Imaging.EncoderParameters]::new(1)
$encParams.Param[0] = [System.Drawing.Imaging.EncoderParameter]::new(
  [System.Drawing.Imaging.Encoder]::Quality,
  [long]$Quality
)

$totalIn = 0
$totalOut = 0

foreach ($entry in $map.GetEnumerator()) {
  $srcPath = Join-Path $SourceDir $entry.Key
  if (-not (Test-Path $srcPath)) {
    Write-Warning "Missing source image: $($entry.Key)"
    continue
  }

  $img = [System.Drawing.Image]::FromFile($srcPath)
  try {
    $left = 0
    $top = 0
    $width = $img.Width
    $height = $img.Height

    $crop = $crops[$entry.Value]
    if ($crop) {
      if ($crop.Left) { $left = [int][Math]::Round($img.Width * $crop.Left) }
      if ($crop.Top) { $top = [int][Math]::Round($img.Height * $crop.Top) }
      $width = $img.Width - $left
      $height = $img.Height - $top
    }

    $scale = [Math]::Min(1.0, ($MaxDim / [Math]::Max($width, $height)))
    $w = [int][Math]::Round($width * $scale)
    $h = [int][Math]::Round($height * $scale)

    $bmp = [System.Drawing.Bitmap]::new($w, $h)
    try {
      $g = [System.Drawing.Graphics]::FromImage($bmp)
      try {
        $g.Clear([System.Drawing.Color]::White)
        $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
        $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
        $srcRect = [System.Drawing.Rectangle]::new($left, $top, $width, $height)
        $g.DrawImage($img, [System.Drawing.Rectangle]::new(0, 0, $w, $h), $srcRect, [System.Drawing.GraphicsUnit]::Pixel)
      } finally { $g.Dispose() }

      $outPath = Join-Path $DestDir $entry.Value
      $bmp.Save($outPath, $codec, $encParams)

      $inKb = [math]::Round((Get-Item $srcPath).Length / 1KB, 1)
      $outKb = [math]::Round((Get-Item $outPath).Length / 1KB, 1)
      $totalIn += $inKb
      $totalOut += $outKb
      Write-Host ("{0,-28} -> {1,-26} {2,5}x{3,-5} {4,8} KB -> {5,7} KB" -f $entry.Key, $entry.Value, $w, $h, $inKb, $outKb)
    } finally { $bmp.Dispose() }
  } finally { $img.Dispose() }
}

Write-Host ("TOTAL: {0} KB -> {1} KB" -f [math]::Round($totalIn), [math]::Round($totalOut))
