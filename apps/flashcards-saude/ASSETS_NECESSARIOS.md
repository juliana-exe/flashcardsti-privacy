# 🎨 Assets Necessários para FlashCards Saúde

## 📋 Checklist de Assets

### 1. Ícone Principal (icon.png)
- **Dimensão:** 1024x1024 px
- **Formato:** PNG com transparência
- **Tema:** Saúde (cruz médica + flashcard)
- **Cores:** 
  - Principal: #06B6D4 (ciano saúde)
  - Secundária: #7C3AED (roxo enfermagem)
  - Detalhe: #EF4444 (vermelho medicina)
- **Caminho:** `apps/flashcards-saude/assets/icon.png`

**Sugestão de Design:**
- Fundo: gradiente #06B6D4 → #7C3AED
- Centro: símbolo de cruz médica estilizada
- Bordas arredondadas suaves

---

### 2. Ícone Adaptivo Android (adaptive-icon.png)
- **Dimensão:** 1024x1024 px
- **Área segura:** círculo central 66% (660px diâmetro)
- **Formato:** PNG com transparência
- **Caminho:** `apps/flashcards-saude/assets/adaptive-icon.png`

**Design:**
- Mesma identidade visual do ícone principal
- Elementos importantes dentro da área segura

---

### 3. Splash Screen (splash.png)
- **Dimensão:** 1284x2778 px (ou maior múltiplo de 3)
- **Formato:** PNG
- **Fundo:** #0D0D0D (preto do tema)
- **Centro:** logo + "FlashCards Saúde"
- **Caminho:** `apps/flashcards-saude/assets/splash.png`

---

### 4. Screenshots para Play Store

#### 📱 Phone Screenshots (mínimo 2, recomendado 8)
- **Dimensão:** 1080x1920 px ou 1080x2340 px
- **Formato:** PNG ou JPEG
- **Quantidade mínima:** 2
- **Caminho:** `apps/flashcards-saude/assets/store/screenshots/`

**Capturas necessárias:**
1. **screenshot-1-home.png** - Tela inicial mostrando os 2 módulos (Enfermagem + Medicina)
2. **screenshot-2-card.png** - Card de Enfermagem sendo estudado
3. **screenshot-3-filtros.png** - Modal de filtros com matérias de saúde
4. **screenshot-4-estatisticas.png** - Estatísticas de estudo
5. **screenshot-5-medicina.png** - Card de Medicina (Cardiologia, Clínica Médica, etc.)
6. **screenshot-6-modulos.png** - Seletor de módulos (bottom sheet)

**IMPORTANTE:** Devem mostrar o conteúdo REAL do app:
- Matérias: "Enfermagem em UTI", "Clínica Médica", "Endocrinologia", etc.
- Módulos: "Enfermagem" (roxo #A855F7), "Medicina" (vermelho #EF4444)
- Total de cards: "500 cards" por módulo

---

#### 📱 Tablet 7" Screenshots (opcional)
- **Dimensão:** 1024x600 px (landscape) ou 600x1024 px (portrait)
- **Caminho:** `apps/flashcards-saude/assets/store/tablet-7in/`

---

#### 📱 Tablet 10" Screenshots (opcional)
- **Dimensão:** 2048x1536 px (landscape) ou 1536x2048 px (portrait)
- **Caminho:** `apps/flashcards-saude/assets/store/tablet-10in/`

---

### 5. Feature Graphic (banner da Play Store)
- **Dimensão:** 1024x500 px
- **Formato:** PNG ou JPEG
- **Caminho:** `apps/flashcards-saude/assets/store/feature-graphic.png`

**Design:**
- Título: "FlashCards Saúde"
- Subtítulo: "1000 Cards • Enfermagem & Medicina"
- Ícones: cruz médica, estetoscópio, certificado
- Gradiente de fundo: #06B6D4 → #7C3AED
- Elementos visuais: flashcards flutuando

---

### 6. Store Icon (ícone pequeno Play Store)
- **Dimensão:** 512x512 px
- **Formato:** PNG
- **Caminho:** `apps/flashcards-saude/assets/store/store-icon.png`
- Mesmo design do icon.png principal

---

## 🛠️ Ferramentas Recomendadas

### Para criar ícones:
- **Figma** (gratuito) - Design vetorial
- **Canva** - Templates prontos
- **Adobe Express** - Editor online
- **Inkscape** - Open source
- **Icon Kitchen** - Gerador de ícones Android

### Para screenshots:
- **Emulador Android** no Android Studio
- **Expo Go** no dispositivo físico
- **adb screenshot** comando:
  ```powershell
  adb shell screencap -p /sdcard/screenshot.png
  adb pull /sdcard/screenshot.png
  ```

### Para edição:
- **Photoshop** / **Photopea** (online gratuito)
- **GIMP** (open source)
- **Screenshot Maker** - Mockups de dispositivos

---

## 🎯 Como Obter Screenshots do App Real

### 1. Iniciar o app no emulador:
```powershell
cd c:\Users\Pichau\app_tech\apps\flashcards-saude
$env:EXPO_PACKAGER_HOSTNAME = "127.0.0.1"
npx expo start --android --clear
```

### 2. Navegar para as telas desejadas e capturar:
```powershell
# Tela inicial
adb shell screencap -p /sdcard/screen1.png

# Abrir filtros, depois capturar
adb shell screencap -p /sdcard/screen2.png

# Card de estudo
adb shell screencap -p /sdcard/screen3.png
```

### 3. Baixar screenshots:
```powershell
adb pull /sdcard/screen1.png "apps/flashcards-saude/assets/store/screenshots/screenshot-1.png"
adb pull /sdcard/screen2.png "apps/flashcards-saude/assets/store/screenshots/screenshot-2.png"
adb pull /sdcard/screen3.png "apps/flashcards-saude/assets/store/screenshots/screenshot-3.png"
```

---

## 📝 Texto para Play Store

### Nome do App:
**FlashCards Saúde - Enfermagem & Medicina**

### Descrição Curta (80 caracteres):
Estude para concursos de saúde com 1000 flashcards de Enfermagem e Medicina

### Categoria:
**Educação**

### Tags/Keywords:
flashcards, enfermagem, medicina, concurso, estudo, saúde, enfermeiro, médico, residência, SAE, anatomia

---

## ✅ Após Criar os Assets

Atualizar o `app.json`:
```json
{
  "expo": {
    "icon": "./assets/icon.png",
    "splash": {
      "image": "./assets/splash.png",
      ...
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        ...
      }
    }
  }
}
```
