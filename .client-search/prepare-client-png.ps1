param([Parameter(Mandatory=$true)][string]$Source,[Parameter(Mandatory=$true)][string]$Destination)
Add-Type -AssemblyName System.Drawing
$inputImage = [System.Drawing.Bitmap]::new($Source)
try {
    $maxWidth = 900
    do {
        $scale = [Math]::Min([double]1, [double]($maxWidth / $inputImage.Width))
        $width = [Math]::Max(1, [int]($inputImage.Width * $scale))
        $height = [Math]::Max(1, [int]($inputImage.Height * $scale))
        $outputImage = [System.Drawing.Bitmap]::new($width, $height, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
        try {
            $graphics = [System.Drawing.Graphics]::FromImage($outputImage)
            try {
                $graphics.CompositingMode = [System.Drawing.Drawing2D.CompositingMode]::SourceCopy
                $graphics.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
                $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
                $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
                $graphics.DrawImage($inputImage, 0, 0, $width, $height)
            } finally { $graphics.Dispose() }
            $outputImage.Save($Destination, [System.Drawing.Imaging.ImageFormat]::Png)
        } finally { $outputImage.Dispose() }
        $maxWidth = [int]($maxWidth * 0.85)
    } while ((Get-Item -LiteralPath $Destination).Length -gt 200KB -and $maxWidth -ge 400)
    $check = [System.Drawing.Bitmap]::new($Destination)
    try {
        [pscustomobject]@{Name=[System.IO.Path]::GetFileName($Destination);KB=[Math]::Round((Get-Item -LiteralPath $Destination).Length/1KB,1);Width=$check.Width;Height=$check.Height;CornerAlpha=$check.GetPixel(0,0).A}
    } finally { $check.Dispose() }
} finally { $inputImage.Dispose() }

