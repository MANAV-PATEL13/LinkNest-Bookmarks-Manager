$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$names = [ordered]@{
  'adrien-olichon-RCAhiGJsUUE-unsplash.jpg' = 'black-sand-ripples'
  'benjamin-voros-phIFdC6lA4E-unsplash.jpg' = 'alpine-starlight'
  'david-kidd-vQFwK-aSGg4-unsplash.jpg' = 'arctic-water'
  'fabrice-villard-Jrl_UQcZqOc-unsplash.jpg' = 'winter-tree'
  'hyory-liu-Q1u2Lbc8qn8-unsplash.jpg' = 'harbour-at-night'
  'karem-adem-U7I2lAMI_AI-unsplash.png' = 'sunset-silhouette'
  'karem-adem-VYhlOMPORj8-unsplash.png' = 'moonlit-mountains-illustration'
  'paul-pastourmatzis-KT3WlrL_bsg-unsplash.jpg' = 'misty-forest'
  'pawel-czerwinski-C8o1DCKoJZY-unsplash.jpg' = 'emerald-ribbons'
  'pawel-czerwinski-jTEhcxsenME-unsplash.jpg' = 'teal-ribbons'
  'pexels-hitesh-vs-390168734-14774085.jpg' = 'industrial-sunset'
  'Red ghost.jpg' = 'crimson-guardian'
  'steve-a-johnson-WaqGARi0Ahc-unsplash.jpg' = 'white-geometric-forms'
  'teemu-paananen-OOE4xAnBhKo-unsplash.jpg' = 'forest-ferns'
}
$destination = Join-Path $PSScriptRoot 'public/wallpaper/custom'
foreach ($entry in $names.GetEnumerator()) {
  $source = [System.Drawing.Image]::FromFile((Join-Path $PSScriptRoot "assets/$($entry.Key)"))
  try {
    if ($source.PropertyIdList -contains 274) {
      $orientation = [BitConverter]::ToUInt16($source.GetPropertyItem(274).Value, 0)
      $rotation = switch ($orientation) {
        2 { 'RotateNoneFlipX' } 3 { 'Rotate180FlipNone' } 4 { 'Rotate180FlipX' }
        5 { 'Rotate90FlipX' } 6 { 'Rotate90FlipNone' } 7 { 'Rotate270FlipX' } 8 { 'Rotate270FlipNone' }
      }
      if ($rotation) { $source.RotateFlip([System.Drawing.RotateFlipType]::$rotation) }
    }
    $scale = [Math]::Min(1.0, 2560 / [double][Math]::Max($source.Width, $source.Height))
    $bitmap = New-Object System.Drawing.Bitmap ([int]($source.Width * $scale)), ([int]($source.Height * $scale))
    $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
    try {
      $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
      $graphics.DrawImage($source, 0, 0, $bitmap.Width, $bitmap.Height)
      $encoder = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object MimeType -eq 'image/jpeg'
      $parameters = New-Object System.Drawing.Imaging.EncoderParameters 1
      $parameters.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality), ([long]88)
      $bitmap.Save((Join-Path $destination "$($entry.Value).jpg"), $encoder, $parameters)
      $parameters.Dispose()
    } finally { $graphics.Dispose(); $bitmap.Dispose() }
  } finally { $source.Dispose() }
}

