# -----------------------------------------------------------------------------
#  Script de Conversao SVG -> PNG - FlashCards Saude
#  Converte os templates SVG para PNG nas dimensoes corretas
# -----------------------------------------------------------------------------

Write-Host "=================================================================" -ForegroundColor Cyan
Write-Host " CONVERSAO DE ICONES SVG -> PNG" -ForegroundColor Cyan
Write-Host "=================================================================" -ForegroundColor Cyan
Write-Host ""

$assetsDir = "assets"

# Verificar se existe Inkscape instalado
$inkscape = Get-Command "inkscape" -ErrorAction SilentlyContinue

if ($inkscape) {
    Write-Host "[OK] Inkscape encontrado: $($inkscape.Source)" -ForegroundColor Green
    Write-Host ""
    
    # Converter icon
    Write-Host "Convertendo icon.png (1024x1024)..." -ForegroundColor Yellow
    inkscape "$assetsDir\icon-template.svg" --export-type=png --export-filename="$assetsDir\icon.png" --export-width=1024 --export-height=1024
    
    # Converter adaptive-icon
    Write-Host "Convertendo adaptive-icon.png (1024x1024)..." -ForegroundColor Yellow
    inkscape "$assetsDir\adaptive-icon-template.svg" --export-type=png --export-filename="$assetsDir\adaptive-icon.png" --export-width=1024 --export-height=1024
    
    # Converter splash
    Write-Host "Convertendo splash.png (1284x2778)..." -ForegroundColor Yellow
    inkscape "$assetsDir\splash-template.svg" --export-type=png --export-filename="$assetsDir\splash.png" --export-width=1284 --export-height=2778
    
    Write-Host ""
    Write-Host "[OK] Conversao concluida!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Arquivos criados:" -ForegroundColor Cyan
    Get-ChildItem $assetsDir -Filter "*.png" | ForEach-Object {
        $size = [math]::Round($_.Length / 1KB, 2)
        Write-Host "  + $($_.Name) - ${size} KB" -ForegroundColor Green
    }
} else {
    Write-Host "[ERRO] Inkscape nao encontrado!" -ForegroundColor Red
    Write-Host ""
    Write-Host "OPCOES PARA CONVERTER OS SVGs:" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "1. Instalar Inkscape (recomendado - gratuito):" -ForegroundColor White
    Write-Host "   https://inkscape.org/release/" -ForegroundColor Cyan
    Write-Host "   Apos instalar, execute este script novamente." -ForegroundColor Gray
    Write-Host ""
    Write-Host "2. Usar ferramenta online:" -ForegroundColor White
    Write-Host "   - CloudConvert: https://cloudconvert.com/svg-to-png" -ForegroundColor Cyan
    Write-Host "   - Convertio: https://convertio.co/svg-png/" -ForegroundColor Cyan
    Write-Host "   - SVGtoPNG: https://svgtopng.com/" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "3. Usar Figma/Canva:" -ForegroundColor White
    Write-Host "   - Importar os SVGs e exportar como PNG" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "DIMENSOES DOS ARQUIVOS:" -ForegroundColor Yellow
    Write-Host "  - icon.png: 1024x1024 px" -ForegroundColor Gray
    Write-Host "  - adaptive-icon.png: 1024x1024 px" -ForegroundColor Gray
    Write-Host "  - splash.png: 1284x2778 px" -ForegroundColor Gray
    Write-Host ""
    Write-Host "Arquivos SVG criados em:" -ForegroundColor Cyan
    Write-Host "  $assetsDir\icon-template.svg" -ForegroundColor White
    Write-Host "  $assetsDir\adaptive-icon-template.svg" -ForegroundColor White
    Write-Host "  $assetsDir\splash-template.svg" -ForegroundColor White
}

Write-Host ""
Write-Host "=================================================================" -ForegroundColor Cyan
