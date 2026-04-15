# ✅ STATUS DOS ASSETS - FlashCards Saúde

**Última atualização:** 15/04/2025

---

## 📊 Progresso Geral: 40% ✓

```
████████░░░░░░░░░░░░░░░ 
```

---

## 🎨 ÍCONES E SPLASH SCREEN

### Criados ✓
- [x] **icon-template.svg** (1024x1024) - Template do ícone principal
- [x] **adaptive-icon-template.svg** (1024x1024) - Versão adaptativa Android
- [x] **splash-template.svg** (1284x2778) - Tela de carregamento

### Pendentes ⏳
- [ ] **icon.png** (1024x1024) - Converter SVG para PNG
- [ ] **adaptive-icon.png** (1024x1024) - Converter SVG para PNG
- [ ] **splash.png** (1284x2778) - Converter SVG para PNG

**Como converter:**
1. **Online (mais rápido):** Acesse https://cloudconvert.com/svg-to-png
   - Faça upload dos 3 arquivos SVG
   - Configure dimensões corretas
   - Baixe os PNG e salve na pasta `assets/`

2. **Instalar Inkscape:** https://inkscape.org/release/
   - Após instalar, execute: `.\converter-icones.ps1`

---

## 📱 SCREENSHOTS DA PLAY STORE

### Capturadas ✓
- [x] **screenshot-1-home.png** (1080x2340) - Tela inicial do app

### Pendentes ⏳
- [ ] **screenshot-2-enfermagem.png** - Card de Enfermagem
- [ ] **screenshot-3-filtros.png** - Modal de filtros
- [ ] **screenshot-4-medicina.png** - Card de Medicina
- [ ] **screenshot-5-stats.png** - Estatísticas/progresso
- [ ] **screenshot-6-modulos.png** - Seletor de módulos

**Como capturar:**
- Metro bundler está rodando (terminal 72e84630-59df-4da7-b847-2a4234bee679)
- Emulator conectado (emulator-5554)
- Execute: `.\capturar-screenshots.ps1` (guia interativo)
- OU manualmente com comandos adb (veja PALETA_CORES.md)

---

## 🖼️ FEATURE GRAPHIC

### Pendente ⏳
- [ ] **feature-graphic.png** (1024x500) - Banner para Play Store

**Criar em:**
- Canva: https://www.canva.com/ (template Play Store Feature Graphic)
- Figma: https://www.figma.com/
- Photopea: https://www.photopea.com/ (grátis, online)

**Design sugerido:**
- Fundo degradê: #06B6D4 → #7C3AED
- Texto: "FlashCards SAÚDE"
- Subtexto: "1000 Cards • Enfermagem & Medicina"
- Ícones médicos (cruz, estetoscópio, certificado)
- Card flutuante simulando flashcard

---

## 📄 POLÍTICA DE PRIVACIDADE

### Criado ✓
- [x] **privacy-policy-saude.html** - Documento completo em PT-BR (LGPD)
- [x] **GITHUB_PAGES_SETUP.md** - Guia de publicação no GitHub Pages

### Pendente ⏳
- [ ] Publicar no GitHub Pages
- [ ] Obter URL pública (ex: https://seu-usuario.github.io/app-tech/privacy-policy-saude.html)
- [ ] Adicionar URL no app.json
- [ ] Enviar URL para Play Store Console

**Próximos passos:**
1. Siga o guia em `GITHUB_PAGES_SETUP.md`
2. Escolha Opção 1 (usar repositório atual) ou Opção 2 (repo dedicado)
3. Tempo estimado: 10-15 minutos

---

## 📋 ARQUIVOS DE DOCUMENTAÇÃO

### Criados ✓
- [x] **ASSETS_NECESSARIOS.md** - Guia completo de todos assets Play Store
- [x] **PALETA_CORES.md** - Cores oficiais do app (#06B6D4, #7C3AED, #EF4444)
- [x] **capturar-screenshots.ps1** - Script para captura guiada (6 screenshots)
- [x] **converter-icones.ps1** - Script para converter SVG → PNG
- [x] **GITHUB_PAGES_SETUP.md** - Tutorial GitHub Pages
- [x] **STATUS_ASSETS.md** (este arquivo) - Acompanhamento do progresso

---

## 🚀 BUILD EAS

### Status Atual
- ✅ EAS configurado (projectId: 731720ea-ff40-47f5-840d-c137dab8e8b6)
- ⏳ Build #31737222-5f32-47c1-99f4-51bf48361d8d em fila (~90 min)
- ⚠️ Build atual NÃO tem assets corretos (precisa rebuild)

### Após concluir assets
```powershell
# Rebuild com assets corretos
npx eas-cli build --profile preview --platform android --clear-cache
```

---

## ⚙️ CONFIGURAÇÃO APP.JSON

### Precisa atualizar os caminhos dos assets:

**Estado atual (INCORRETO):**
```json
"icon": "../../assets/icon.png",
"splash": {
  "image": "../../assets/splash.png"
}
```

**Deve ficar (CORRETO):**
```json
"icon": "./assets/icon.png",
"splash": {
  "image": "./assets/splash.png"
},
"android": {
  "adaptiveIcon": {
    "foregroundImage": "./assets/adaptive-icon.png"
  }
}
```

---

## 📂 ESTRUTURA DE PASTAS

```
apps/flashcards-saude/
├── assets/
│   ├── icon.png                    ❌ Converter do SVG
│   ├── adaptive-icon.png           ❌ Converter do SVG
│   ├── splash.png                  ❌ Converter do SVG
│   ├── icon-template.svg           ✅ Criado
│   ├── adaptive-icon-template.svg  ✅ Criado
│   ├── splash-template.svg         ✅ Criado
│   └── store/
│       ├── feature-graphic.png     ❌ Criar no Canva/Figma
│       ├── screenshots/
│       │   ├── screenshot-1-home.png       ✅ Capturado
│       │   ├── screenshot-2-enfermagem.png ❌ Capturar
│       │   ├── screenshot-3-filtros.png    ❌ Capturar
│       │   ├── screenshot-4-medicina.png   ❌ Capturar
│       │   ├── screenshot-5-stats.png      ❌ Capturar
│       │   └── screenshot-6-modulos.png    ❌ Capturar
│       ├── tablet-7in/             ⬜ Opcional
│       └── tablet-10in/            ⬜ Opcional
├── ASSETS_NECESSARIOS.md           ✅ Criado
├── PALETA_CORES.md                 ✅ Criado
├── STATUS_ASSETS.md                ✅ (este arquivo)
├── capturar-screenshots.ps1        ✅ Criado
└── converter-icones.ps1            ✅ Criado
```

---

## 🎯 CHECKLIST FINAL PARA PLAY STORE

### Assets necessários
- [ ] icon.png (1024x1024)
- [ ] adaptive-icon.png (1024x1024)
- [ ] splash.png (1284x2778)
- [ ] 6 screenshots (1080x2340 ou similar)
- [ ] feature-graphic.png (1024x500)

### Documentação
- [x] Política de privacidade criada
- [ ] Política de privacidade publicada (URL pública)
- [ ] URL adicionada ao app.json
- [ ] URL enviada para Play Store

### Configuração
- [ ] app.json atualizado com caminhos corretos
- [ ] Build com assets corretos
- [ ] APK testado com assets visíveis

### Textos Play Store
- [ ] Título do app (30 caracteres)
- [ ] Descrição curta (80 caracteres)
- [ ] Descrição completa (até 4000 caracteres)
- [ ] Categoria selecionada (Educação)
- [ ] Classificação etária definida

---

## ⏱️ TEMPO ESTIMADO RESTANTE

| Tarefa | Tempo | Prioridade |
|--------|-------|------------|
| Converter SVG → PNG (online) | 10 min | 🔴 Alta |
| Capturar 5 screenshots | 15 min | 🔴 Alta |
| Criar feature graphic | 30 min | 🟡 Média |
| Publicar política GitHub Pages | 15 min | 🔴 Alta |
| Atualizar app.json | 5 min | 🔴 Alta |
| Rebuild EAS com assets | 90 min | 🟡 Média |
| Testar APK final | 20 min | 🟢 Baixa |

**Total:** ~3 horas (trabalho ativo: ~1h15min)

---

## 🆘 PRECISA DE AJUDA?

### Links úteis
- **Converter SVG:** https://cloudconvert.com/svg-to-png
- **Criar feature graphic:** https://www.canva.com/
- **Publicar GitHub Pages:** Veja `GITHUB_PAGES_SETUP.md`
- **Status do build EAS:** https://expo.dev/accounts/julianagomes/projects/flashcards-saude/builds

### Comandos rápidos
```powershell
# Capturar screenshots
.\capturar-screenshots.ps1

# Converter ícones (se Inkscape instalado)
.\converter-icones.ps1

# Iniciar Metro bundler (se parou)
npx expo start

# Verificar emulator
adb devices

# Novo build EAS
npx eas-cli build --platform android
```

---

**Próxima ação recomendada:** Converter os 3 SVGs para PNG usando CloudConvert
