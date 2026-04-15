# ─────────────────────────────────────────────────────────────────────────────
#  Script de Captura de Screenshots - FlashCards Saúde
#  Captura automaticamente as telas do app rodando no emulador
# ─────────────────────────────────────────────────────────────────────────────

Write-Host "════════════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host " 📸 CAPTURA DE SCREENSHOTS - FlashCards Saúde" -ForegroundColor Cyan
Write-Host "════════════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host ""

# Verificar se o emulador está conectado
$devices = adb devices | Select-String "device$"
if ($devices.Count -eq 0) {
    Write-Host "❌ Nenhum dispositivo Android conectado!" -ForegroundColor Red
    Write-Host "Inicie o emulador ou conecte um dispositivo físico." -ForegroundColor Yellow
    exit 1
}

Write-Host "✅ Dispositivo Android detectado" -ForegroundColor Green
Write-Host ""

# Pasta de destino
$outputDir = "assets\store\screenshots"
if (-not (Test-Path $outputDir)) {
    New-Item -ItemType Directory -Path $outputDir -Force | Out-Null
}

Write-Host "═══════════════════════════════════════════════════════════" -ForegroundColor Yellow
Write-Host " INSTRUÇÕES PARA CAPTURA" -ForegroundColor Yellow
Write-Host "═══════════════════════════════════════════════════════════" -ForegroundColor Yellow
Write-Host ""
Write-Host "O script irá pausar entre cada captura." -ForegroundColor White
Write-Host "Navegue no app até a tela indicada e pressione ENTER." -ForegroundColor White
Write-Host ""

# Screenshot 1 - Home
Write-Host "──────────────────────────────────────────────────────────" -ForegroundColor Cyan
Write-Host "📱 SCREENSHOT 1: Tela Inicial" -ForegroundColor Cyan
Write-Host "   - Deve mostrar: Seletor de módulos (Enfermagem + Medicina)" -ForegroundColor Gray
Write-Host "   - Cards visíveis na tela" -ForegroundColor Gray
Write-Host "   - Estatísticas (0/500, Total, Revisar)" -ForegroundColor Gray
Read-Host "Navegue até a tela e pressione ENTER para capturar"
adb shell screencap -p /sdcard/screenshot1.png
adb pull /sdcard/screenshot1.png "$outputDir\screenshot-1-home.png" | Out-Null
Write-Host "✅ Screenshot 1 capturado!" -ForegroundColor Green
Write-Host ""

# Screenshot 2 - Card de Enfermagem
Write-Host "──────────────────────────────────────────────────────────" -ForegroundColor Cyan
Write-Host "📱 SCREENSHOT 2: Card de Enfermagem" -ForegroundColor Cyan
Write-Host "   - Selecione módulo ENFERMAGEM" -ForegroundColor Gray
Write-Host "   - Deve mostrar: Card com pergunta/resposta" -ForegroundColor Gray
Write-Host "   - Matéria: ex. 'Enfermagem em UTI' ou 'Fundamentos'" -ForegroundColor Gray
Read-Host "Navegue até um card de enfermagem e pressione ENTER"
adb shell screencap -p /sdcard/screenshot2.png
adb pull /sdcard/screenshot2.png "$outputDir\screenshot-2-enfermagem.png" | Out-Null
Write-Host "✅ Screenshot 2 capturado!" -ForegroundColor Green
Write-Host ""

# Screenshot 3 - Filtros
Write-Host "──────────────────────────────────────────────────────────" -ForegroundColor Cyan
Write-Host "📱 SCREENSHOT 3: Modal de Filtros" -ForegroundColor Cyan
Write-Host "   - Abra o modal de filtros (ícone funil)" -ForegroundColor Gray
Write-Host "   - Deve mostrar: Lista de matérias de saúde" -ForegroundColor Gray
Write-Host "   - Ex: 'Enfermagem em UTI', 'Clínica Médica', etc." -ForegroundColor Gray
Read-Host "Abra os filtros e pressione ENTER"
adb shell screencap -p /sdcard/screenshot3.png
adb pull /sdcard/screenshot3.png "$outputDir\screenshot-3-filtros.png" | Out-Null
Write-Host "✅ Screenshot 3 capturado!" -ForegroundColor Green
Write-Host ""

# Screenshot 4 - Card de Medicina
Write-Host "──────────────────────────────────────────────────────────" -ForegroundColor Cyan
Write-Host "📱 SCREENSHOT 4: Card de Medicina" -ForegroundColor Cyan
Write-Host "   - Feche filtros, selecione módulo MEDICINA" -ForegroundColor Gray
Write-Host "   - Deve mostrar: Card de medicina (Cardiologia, Clínica, etc.)" -ForegroundColor Gray
Read-Host "Navegue até um card de medicina e pressione ENTER"
adb shell screencap -p /sdcard/screenshot4.png
adb pull /sdcard/screenshot4.png "$outputDir\screenshot-4-medicina.png" | Out-Null
Write-Host "✅ Screenshot 4 capturado!" -ForegroundColor Green
Write-Host ""

# Screenshot 5 - Estatísticas/Progresso
Write-Host "──────────────────────────────────────────────────────────" -ForegroundColor Cyan
Write-Host "📱 SCREENSHOT 5: Estatísticas" -ForegroundColor Cyan
Write-Host "   - Mostre as estatísticas de estudo" -ForegroundColor Gray
Write-Host "   - Ou cards revisados/acertos" -ForegroundColor Gray
Read-Host "Navegue até estatísticas e pressione ENTER"
adb shell screencap -p /sdcard/screenshot5.png
adb pull /sdcard/screenshot5.png "$outputDir\screenshot-5-stats.png" | Out-Null
Write-Host "✅ Screenshot 5 capturado!" -ForegroundColor Green
Write-Host ""

# Screenshot 6 - Seletor de Módulos (Bottom Sheet)
Write-Host "──────────────────────────────────────────────────────────" -ForegroundColor Cyan
Write-Host "📱 SCREENSHOT 6: Seletor de Módulos" -ForegroundColor Cyan
Write-Host "   - Abra o seletor de módulos (bottom sheet)" -ForegroundColor Gray
Write-Host "   - Deve mostrar: 'Enfermagem' (roxo) e 'Medicina' (vermelho)" -ForegroundColor Gray
Write-Host "   - Com descrições e contadores de cards" -ForegroundColor Gray
Read-Host "Abra o seletor de módulos e pressione ENTER"
adb shell screencap -p /sdcard/screenshot6.png
adb pull /sdcard/screenshot6.png "$outputDir\screenshot-6-modulos.png" | Out-Null
Write-Host "✅ Screenshot 6 capturado!" -ForegroundColor Green
Write-Host ""

# Limpar arquivos temporários no dispositivo
Write-Host "🧹 Limpando arquivos temporários..." -ForegroundColor Gray
adb shell rm /sdcard/screenshot*.png 2>$null

Write-Host ""
Write-Host "════════════════════════════════════════════════════════════" -ForegroundColor Green
Write-Host " ✅ CAPTURA CONCLUÍDA!" -ForegroundColor Green
Write-Host "════════════════════════════════════════════════════════════" -ForegroundColor Green
Write-Host ""
Write-Host "Screenshots salvos em: $outputDir" -ForegroundColor Cyan
Write-Host ""
Write-Host "Arquivos criados:" -ForegroundColor White
Get-ChildItem $outputDir -Filter "*.png" | ForEach-Object {
    $size = [math]::Round($_.Length / 1KB, 2)
    Write-Host "  ✓ $($_.Name) - ${size} KB" -ForegroundColor Green
}
Write-Host ""
Write-Host "═══════════════════════════════════════════════════════════" -ForegroundColor Yellow
Write-Host " 📋 PRÓXIMOS PASSOS" -ForegroundColor Yellow
Write-Host "═══════════════════════════════════════════════════════════" -ForegroundColor Yellow
Write-Host ""
Write-Host "1. Revisar screenshots e refazer se necessário" -ForegroundColor White
Write-Host "2. Criar ícones (icon.png, adaptive-icon.png)" -ForegroundColor White
Write-Host "3. Criar splash screen (splash.png)" -ForegroundColor White
Write-Host "4. Criar feature graphic (1024x500px)" -ForegroundColor White
Write-Host "5. Atualizar app.json com novos caminhos" -ForegroundColor White
Write-Host ""
Write-Host "Veja ASSETS_NECESSARIOS.md para detalhes completos." -ForegroundColor Cyan
