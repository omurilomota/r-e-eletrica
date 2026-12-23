# Gera a imagem de compartilhamento (og:image) 1200x630 com a identidade do site.
# Uso: powershell -ExecutionPolicy Bypass -File scripts/generate-og-image.ps1
Add-Type -AssemblyName System.Drawing

$W = 1200; $H = 630
$bmp = New-Object System.Drawing.Bitmap($W, $H)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

$oil    = [System.Drawing.ColorTranslator]::FromHtml("#172d32")
$ivory  = [System.Drawing.ColorTranslator]::FromHtml("#f2f0e8")
$copper = [System.Drawing.ColorTranslator]::FromHtml("#bb8a64")
$sand   = [System.Drawing.ColorTranslator]::FromHtml("#ece7da")
$soft   = [System.Drawing.ColorTranslator]::FromHtml("#9fb3b0")

$g.FillRectangle((New-Object System.Drawing.SolidBrush($oil)), 0, 0, $W, $H)

# Marca: anel + raio (mesmo símbolo do favicon), à direita
$ringPen = New-Object System.Drawing.Pen($ivory, 16)
$ringPen.DashPattern = @(6, 2)
$ringPen.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
$ringPen.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
$g.DrawEllipse($ringPen, (940 - 150), (315 - 150), 300, 300)

$s = 6.0; $ox = 940 - 32 * $s; $oy = 315 - 32 * $s
$pts = @(
  @(35.5, 13), @(23, 34), @(31.5, 34), @(28, 51), @(41, 30), @(32.5, 30)
) | ForEach-Object { New-Object System.Drawing.PointF(($ox + $_[0] * $s), ($oy + $_[1] * $s)) }
$bolt = New-Object System.Drawing.Drawing2D.GraphicsPath
$bolt.AddPolygon([System.Drawing.PointF[]]$pts)
$g.FillPath((New-Object System.Drawing.SolidBrush($copper)), $bolt)

# Barra de destaque
$g.FillRectangle((New-Object System.Drawing.SolidBrush($copper)), 90, 170, 10, 230)

# Textos
$titleFont = New-Object System.Drawing.Font("Segoe UI", 62, [System.Drawing.FontStyle]::Bold)
$subFont   = New-Object System.Drawing.Font("Segoe UI", 27)
$smallFont = New-Object System.Drawing.Font("Segoe UI", 22)

$g.DrawString("R&E Elétrica", $titleFont, (New-Object System.Drawing.SolidBrush($ivory)), 140, 160)
$g.DrawString("Instalação, desinstalação e manutenção", $subFont, (New-Object System.Drawing.SolidBrush($sand)), 142, 300)
$g.DrawString("de ar-condicionado", $subFont, (New-Object System.Drawing.SolidBrush($sand)), 142, 345)
$g.DrawString("Junqueirópolis, SP  ·  (18) 99621-8254", $smallFont, (New-Object System.Drawing.SolidBrush($soft)), 142, 430)

$out = Join-Path $PSScriptRoot "..\public\og-image.png"
$bmp.Save($out, [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $bmp.Dispose()
"Gerado: $out"

# apple-touch-icon 180x180 (mesma marca, fundo cheio)
$S = 180
$icon = New-Object System.Drawing.Bitmap($S, $S)
$gi = [System.Drawing.Graphics]::FromImage($icon)
$gi.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$gi.FillRectangle((New-Object System.Drawing.SolidBrush($oil)), 0, 0, $S, $S)
$iconPen = New-Object System.Drawing.Pen($ivory, 8)
$iconPen.DashPattern = @(6, 2)
$iconPen.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
$iconPen.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
$gi.DrawEllipse($iconPen, 34, 34, 112, 112)
$si = 2.8; $oxi = 90 - 32 * $si; $oyi = 90 - 32 * $si
$iconPts = @(
  @(35.5, 13), @(23, 34), @(31.5, 34), @(28, 51), @(41, 30), @(32.5, 30)
) | ForEach-Object { New-Object System.Drawing.PointF(($oxi + $_[0] * $si), ($oyi + $_[1] * $si)) }
$iconBolt = New-Object System.Drawing.Drawing2D.GraphicsPath
$iconBolt.AddPolygon([System.Drawing.PointF[]]$iconPts)
$gi.FillPath((New-Object System.Drawing.SolidBrush($copper)), $iconBolt)
$iconOut = Join-Path $PSScriptRoot "..\public\apple-touch-icon.png"
$icon.Save($iconOut, [System.Drawing.Imaging.ImageFormat]::Png)
$gi.Dispose(); $icon.Dispose()
"Gerado: $iconOut"
