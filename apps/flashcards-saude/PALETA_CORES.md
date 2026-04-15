# 🎨 Paleta de Cores - FlashCards Saúde

## Cores Principais

### Cores do Tema (do theme.js)
```javascript
// Background
bg:           '#0D0D0D'  // Fundo principal (preto)
surface:      '#1A1A1A'  // Superfície de cards
surface2:     '#222222'  // Superfície secundária
border:       '#2A2A2A'  // Bordas

// Acento Primário - Ciano Saúde
neon:         '#06B6D4'  // Cor principal do app
neonDim:      'rgba(6,182,212,0.12)'
neonBorder:   'rgba(6,182,212,0.30)'

// Acento Secundário - Roxo Enfermagem
purple:       '#7C3AED'  // Módulo Enfermagem
purpleLight:  '#A78BFA'
purpleDim:    'rgba(124,58,237,0.15)'

// Módulos
moduleEnfermagem: '#A855F7'  // Roxo para Enfermagem
moduleMedicina:   '#EF4444'  // Vermelho para Medicina

// Texto
text:         '#FFFFFF'
textDim:      '#999999'
textVeryDim:  '#666666'

// Dificuldade
easy:         '#10B981'  // Verde
medium:       '#F59E0B'  // Amarelo
hard:         '#EF4444'  // Vermelho
```

---

## 🎨 Como Usar nas Imagens

### Ícone do App
**Gradiente sugerido:**
- Início: #06B6D4 (ciano saúde)
- Meio: #7C3AED (roxo enfermagem)
- Fim (opcional): #EF4444 (vermelho medicina)

**Elementos visuais:**
- Cruz médica: branco #FFFFFF ou ciano #06B6D4
- Fundo: gradiente ou sólido #0D0D0D
- Bordas arredondadas: raio 20-25%

### Feature Graphic
**Layout sugerido:**
```
┌─────────────────────────────────────────────┐
│  [Ícone]  FlashCards Saúde                  │
│           1000 Cards • Enfermagem & Medicina│
│                                              │
│  🩺 Enfermagem  ❤️ Medicina  📚 Concursos   │
└─────────────────────────────────────────────┘
```

**Cores:**
- Fundo: gradiente horizontal #06B6D4 → #7C3AED
- Texto: branco #FFFFFF (com sombra para contraste)
- Ícones/badges: bordas em #FFFFFF com 50% opacidade

### Screenshots
**Elementos que devem aparecer:**
1. **Header:** Fundo #1A1A1A com texto #FFFFFF
2. **Módulos:**
   - Enfermagem: chip #7C3AED/#A855F7
   - Medicina: chip #EF4444
3. **Cards:** Fundo #1A1A1A com bordas #2A2A2A
4. **Botões principais:** #06B6D4 (ciano)
5. **Dificuldade:**
   - Fácil: #10B981
   - Médio: #F59E0B
   - Difícil: #EF4444

---

## 🖼️ Exemplos de Composição

### Ícone (icon.png)
```
┌─────────────────┐
│   ╔═══════╗     │  Gradiente: #06B6D4 → #7C3AED
│   ║   ✚   ║     │  Cruz: #FFFFFF
│   ║ SAÚDE ║     │  Bordas arredondadas
│   ╚═══════╝     │
└─────────────────┘
```

### Splash Screen
```
┌─────────────────┐
│                 │  Fundo: #0D0D0D
│                 │
│   [Logo Ciano]  │  Logo: gradiente #06B6D4 → #7C3AED
│                 │  
│ FlashCards      │  Texto: #FFFFFF
│   Saúde         │
│                 │
│  ○ ○ ○          │  Loading: #06B6D4
└─────────────────┘
```

---

## 📐 Especificações Técnicas

### Ícone Principal
- Tamanho: 1024x1024 px
- Formato: PNG-24 com alpha
- Espaço de cor: sRGB
- Resolução: 72 ou 300 DPI

### Adaptive Icon (Android)
- Tamanho: 1024x1024 px
- Safe zone: círculo de 660px de diâmetro no centro
- Elementos importantes devem ficar dentro da safe zone

### Screenshots
- Resolução recomendada: 1440x3120 px (ou resolução real do emulador)
- Formato: PNG-24
- Sem bordas de dispositivo (somente a tela do app)

### Feature Graphic
- Tamanho exato: 1024x500 px
- Formato: PNG ou JPEG (qualidade 90+)
- Texto deve ser legível em tamanhos pequenos

---

## 🛠️ Ferramentas Online Gratuitas

### Para Gradientes:
- https://cssgradient.io/
- https://www.colorzilla.com/gradient-editor/

### Para Paletas:
- https://coolors.co/
- https://www.color-hex.com/

### Para Ícones:
- https://www.figma.com/ (gratuito)
- https://www.canva.com/
- https://www.photopea.com/ (Photoshop online grátis)

### Para Mockups:
- https://previewed.app/
- https://mockuphone.com/
- https://smartmockups.com/

---

## ✅ Checklist de Qualidade

**Ícone:**
- [ ] Reconhecível em tamanho pequeno (48x48px)
- [ ] Contraste adequado entre elementos
- [ ] Não usa texto pequeno (ilegível em miniatura)
- [ ] Identidade visual única (diferente do app de TI)
- [ ] Tema de saúde claramente visível

**Screenshots:**
- [ ] Mostram funcionalidades principais
- [ ] Conteúdo real do app (não placeholders)
- [ ] Texto legível
- [ ] Sem informações pessoais
- [ ] Orientação portrait
- [ ] Sem barras de status do emulador

**Feature Graphic:**
- [ ] Título legível
- [ ] Representa o app claramente
- [ ] Cores da marca aplicadas
- [ ] Elementos visuais atraentes
- [ ] Não cortado nas bordas
