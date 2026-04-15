# 🖼️ Guia de Criação - Feature Graphic

## 📐 Especificações Técnicas

- **Dimensões:** 1024 x 500 pixels (exato)
- **Formato:** PNG ou JPEG
- **Tamanho máximo:** 1 MB
- **Proporção:** 2.048:1
- **DPI:** 72 (mínimo)

---

## 🎨 Design Recomendado

### Layout

```
┌──────────────────────────────────────────────────────────────────┐
│                                                                  │
│  [Ícone App]    FlashCards SAÚDE                   [Ícones Med] │
│                                                                  │
│                 Enfermagem & Medicina                           │
│                 1000 Cards • Estude para Concursos              │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

### Elementos Visuais

1. **Fundo:**
   - Gradiente horizontal: #06B6D4 (esquerda) → #7C3AED (direita)
   - OU gradiente diagonal 135° com mesmas cores
   - OU fundo escuro (#0D0D0D) com elementos coloridos

2. **Texto Principal:**
   - "FlashCards SAÚDE"
   - Fonte: Bold/Heavy (Poppins, Montserrat, Inter)
   - Cor: Branco (#FFFFFF)
   - Tamanho: 80-100px
   - Posição: Centro-esquerda

3. **Texto Secundário:**
   - "Enfermagem & Medicina"
   - "1000 Cards • Estude para Concursos"
   - Fonte: Medium/SemiBold
   - Cor: Branco (#FFFFFF) com opacidade 90%
   - Tamanho: 32-40px

4. **Ícones/Elementos:**
   - Cruz médica (estilo minimalista)
   - Estetoscópio (outline)
   - Certificado/diploma
   - Flashcards flutuantes (3D)
   - Cores: #EF4444, #06B6D4, #A855F7

---

## 🔧 Ferramentas Recomendadas

### 1. Canva (Mais Fácil) ⭐

**Link:** https://www.canva.com/

**Passo a passo:**
1. Criar conta gratuita
2. Clicar em "Criar design" → "Tamanho personalizado"
3. Inserir: 1024 x 500 pixels
4. Adicionar fundo degradê (#06B6D4 → #7C3AED)
5. Adicionar texto "FlashCards SAÚDE"
6. Adicionar ícones médicos (buscar: medical, health, stethoscope)
7. Exportar: PNG, 1024x500px

**Template recomendado:**
- Buscar: "Banner" ou "YouTube Banner"
- Ajustar para 1024x500px
- Personalizar cores e textos

### 2. Figma (Profissional)

**Link:** https://www.figma.com/

**Passo a passo:**
1. Criar conta gratuita
2. Novo arquivo: Design File
3. Frame: 1024 x 500
4. Adicionar gradiente de fundo
5. Inserir textos e ícones
6. Exportar: PNG 1x

**Vantagens:**
- Controle total do design
- Plugins de ícones médicos
- Trabalho colaborativo

### 3. Photopea (Grátis, sem cadastro)

**Link:** https://www.photopea.com/

**Passo a passo:**
1. File → New → 1024x500px
2. Ferramenta Gradient Tool (degradê)
3. Text Tool para títulos
4. Salvar como PNG

---

## 📝 Textos Sugeridos

### Opção 1 (Foco em quantidade)
```
FlashCards SAÚDE
1000 Cards • Enfermagem & Medicina
Estude para Concursos e Graduação
```

### Opção 2 (Foco em áreas)
```
FlashCards SAÚDE
Enfermagem • Medicina • Saúde Pública
Seu aliado nos estudos
```

### Opção 3 (Foco em objetivo)
```
FlashCards SAÚDE
Aprovação em Concursos
500 Cards Enfermagem + 500 Medicina
```

### Opção 4 (Minimalista)
```
FlashCards SAÚDE
Enfermagem & Medicina
```

---

## 🎨 Paleta de Cores

Use as cores oficiais do app:

```css
/* Cores principais */
--cyan-saude:   #06B6D4  /* Cor primária */
--purple-enf:   #7C3AED  /* Enfermagem */
--red-med:      #EF4444  /* Medicina */

/* Cores complementares */
--cyan-light:   #22D3EE
--cyan-dark:    #0891B2
--purple-light: #A855F7
--purple-dark:  #6D28D9
--red-light:    #F87171
--red-dark:     #DC2626

/* Neutras */
--white:        #FFFFFF
--black:        #0D0D0D
--gray:         #6B7280
```

---

## ✨ Inspirações de Design

### Estilo 1: Gradiente Clean
```
┌─────────────────────────────────────────────────────────┐
│  [Degradê #06B6D4 → #7C3AED]                           │
│                                                         │
│  💊  FlashCards SAÚDE                                  │
│                                                         │
│      Enfermagem & Medicina • 1000 Cards                │
└─────────────────────────────────────────────────────────┘
```

### Estilo 2: Cards Flutuantes
```
┌─────────────────────────────────────────────────────────┐
│  [Fundo escuro com brilho]                             │
│                                                         │
│  FlashCards SAÚDE     [Card 1] [Card 2] [Card 3]       │
│  Enfermagem & Medicina                                 │
└─────────────────────────────────────────────────────────┘
```

### Estilo 3: Ícones Médicos
```
┌─────────────────────────────────────────────────────────┐
│  [Degradê]                                             │
│                                                         │
│  🏥 💉 🩺  FlashCards SAÚDE                            │
│            1000 Cards para sua Aprovação               │
└─────────────────────────────────────────────────────────┘
```

---

## 🖼️ Ícones Médicos Gratuitos

### Bancos de ícones:
- **Flaticon:** https://www.flaticon.com/br/buscar?word=medical
- **Noun Project:** https://thenounproject.com/search/icons/?q=medical
- **Heroicons:** https://heroicons.com/ (procurar por "health")
- **Feather Icons:** https://feathericons.com/ (procurar por "medical")

### Ícones recomendados:
- 🏥 Hospital/Cross
- 🩺 Stethoscope
- 💊 Pill/Medicine
- 📋 Clipboard
- 🎓 Graduation Cap
- ✅ Checkmark
- 📚 Books/Study
- 💉 Syringe
- ❤️ Heart (cardiologia)
- 🧬 DNA (medicina geral)

---

## ⚠️ Regras da Google Play Store

### O QUE FAZER:
✅ Usar cores contrastantes
✅ Texto legível em dispositivos móveis
✅ Design profissional e clean
✅ Representar o conteúdo do app
✅ Usar imagens de alta qualidade

### O QUE NÃO FAZER:
❌ Texto muito pequeno (mínimo 32px)
❌ Imagens desfocadas ou pixeladas
❌ Conteúdo enganoso
❌ Bordas brancas desnecessárias
❌ Excesso de elementos visuais
❌ Usar logos de terceiros sem permissão

---

## 📊 Checklist de Qualidade

Antes de salvar, verifique:

- [ ] Dimensões: exatamente 1024 x 500 pixels
- [ ] Formato: PNG ou JPEG
- [ ] Tamanho do arquivo: menor que 1 MB
- [ ] Texto legível (contraste suficiente)
- [ ] Cores alinhadas com identidade do app
- [ ] Design limpo e profissional
- [ ] Sem erros de ortografia
- [ ] Resolução mínima de 72 DPI
- [ ] Imagem não cortada nas bordas

---

## 💾 Salvando o Arquivo

### No Canva:
1. Clicar em "Compartilhar"
2. Selecionar "Download"
3. Formato: PNG
4. Qualidade: Alta
5. Salvar como: `feature-graphic.png`
6. Mover para: `apps/flashcards-saude/assets/store/`

### No Figma:
1. Selecionar o Frame
2. Export (canto inferior direito)
3. PNG, 1x
4. Export Frame
5. Salvar como `feature-graphic.png`

### No Photopea:
1. File → Export As → PNG
2. Salvar como `feature-graphic.png`
3. Mover para pasta assets/store/

---

## 🎯 Templates Prontos (Texto)

### Template Canva (configuração):
```
Fundo:
- Tipo: Gradiente Linear
- Ângulo: 90° (horizontal)
- Cor 1: #06B6D4 (posição 0%)
- Cor 2: #7C3AED (posição 100%)

Texto 1:
- Conteúdo: "FlashCards SAÚDE"
- Fonte: Poppins Bold
- Tamanho: 90px
- Cor: #FFFFFF
- Posição: Centro (Y), Esquerda 80px (X)

Texto 2:
- Conteúdo: "Enfermagem & Medicina"
- Fonte: Poppins Medium
- Tamanho: 36px
- Cor: #FFFFFF
- Opacidade: 90%
- Posição: Abaixo do título, alinhado à esquerda

Texto 3:
- Conteúdo: "1000 Cards • Estude para Concursos"
- Fonte: Poppins Regular
- Tamanho: 28px
- Cor: #FFFFFF
- Opacidade: 85%
- Posição: Abaixo do texto 2

Elementos:
- Adicionar 3 ícones médicos do lado direito
- Tamanho: 80-100px cada
- Cores: #EF4444, #06B6D4, #A855F7
- Opacidade: 80%
```

---

## 🔗 Links Úteis

- **Play Store Guidelines:** https://support.google.com/googleplay/android-developer/answer/9866151
- **Canva:** https://www.canva.com/
- **Figma:** https://www.figma.com/
- **Photopea:** https://www.photopea.com/
- **Flaticon:** https://www.flaticon.com/
- **Coolors (paletas):** https://coolors.co/

---

## ⏱️ Tempo Estimado

- **Canva (template):** 15-20 minutos
- **Figma (do zero):** 30-45 minutos
- **Photopea:** 25-35 minutos

---

**💡 Dica:** Comece pelo Canva se você não tem experiência com design gráfico. É mais intuitivo e tem templates prontos!
