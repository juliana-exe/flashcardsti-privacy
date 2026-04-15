# 📖 Guia de Publicação da Política de Privacidade no GitHub Pages

## 🎯 Objetivo
Publicar a política de privacidade do FlashCards Saúde em uma URL pública usando GitHub Pages (gratuito).

---

## 📋 Pré-requisitos

- Conta no GitHub
- Repositório Git (pode criar um novo ou usar existente)
- Arquivo `privacy-policy-saude.html` (já criado em `/docs/`)

---

## 🚀 Passo a Passo

### Opção 1: Usar o Repositório Atual (Recomendado)

#### 1. Inicializar Git no Projeto (se ainda não tiver)

```powershell
cd c:\Users\Pichau\app_tech
git init
git add docs/privacy-policy-saude.html
git commit -m "Add privacy policy for FlashCards Saúde"
```

#### 2. Criar Repositório no GitHub

1. Acesse https://github.com/new
2. Nome do repositório: `app-tech` ou `flashcards-saude-privacy`
3. Deixe como **Público** (necessário para GitHub Pages gratuito)
4. **NÃO** adicione README, gitignore ou license (já temos arquivos)
5. Clique em **Create repository**

#### 3. Conectar Local ao GitHub

```powershell
git remote add origin https://github.com/SEU-USUARIO/app-tech.git
git branch -M main
git push -u origin main
```

#### 4. Ativar GitHub Pages

1. No repositório, vá em **Settings** (⚙️)
2. No menu lateral, clique em **Pages**
3. Em **Source**, selecione:
   - Branch: `main`
   - Folder: `/docs`
4. Clique em **Save**
5. Aguarde 1-2 minutos

#### 5. Acessar a URL Publicada

A URL será algo como:
```
https://SEU-USUARIO.github.io/app-tech/privacy-policy-saude.html
```

Exemplo:
```
https://julianagomes.github.io/app-tech/privacy-policy-saude.html
```

---

### Opção 2: Criar Repositório Dedicado

Se preferir um repositório só para privacidade:

#### 1. Criar Repositório

```powershell
mkdir flashcards-saude-privacy
cd flashcards-saude-privacy
git init

# Copiar o arquivo de privacidade
copy ..\app_tech\docs\privacy-policy-saude.html index.html

git add index.html
git commit -m "Initial commit - Privacy Policy"
```

#### 2. Enviar para GitHub

```powershell
# Criar repo no GitHub: flashcards-saude-privacy
git remote add origin https://github.com/SEU-USUARIO/flashcards-saude-privacy.git
git branch -M main
git push -u origin main
```

#### 3. Ativar Pages

1. Settings → Pages
2. Source: `main` branch, `/ (root)`
3. Save

#### 4. URL Final

```
https://SEU-USUARIO.github.io/flashcards-saude-privacy/
```

**Vantagem:** URL mais limpa (sem `/privacy-policy-saude.html` no final)

---

## 🔗 Adicionar URL ao App

### 1. Atualizar app.json

```json
{
  "expo": {
    "name": "FlashCards Saúde",
    "privacy": "public",
    "privacyPolicyUrl": "https://SEU-USUARIO.github.io/app-tech/privacy-policy-saude.html"
  }
}
```

### 2. Adicionar no Play Store

Na Google Play Console:
1. **Política de privacidade** → Cole a URL
2. Salve as alterações

---

## ✅ Checklist de Publicação

- [ ] Arquivo `privacy-policy-saude.html` criado
- [ ] Repositório GitHub criado (público)
- [ ] Código commitado e pushed
- [ ] GitHub Pages ativado em Settings
- [ ] URL acessível no navegador (teste!)
- [ ] URL adicionada ao `app.json`
- [ ] URL enviada para Play Store Console
- [ ] Certificado SSL ativo (https://) ✅ Automático no GitHub Pages

---

## 🛠️ Comandos Úteis

### Atualizar Política de Privacidade

```powershell
# Editar o arquivo privacy-policy-saude.html
# Depois:
git add docs/privacy-policy-saude.html
git commit -m "Update privacy policy - [descreva mudança]"
git push
```

GitHub Pages atualiza automaticamente em ~1 minuto.

### Testar Localmente

```powershell
# Abrir no navegador para visualizar antes de publicar
start docs/privacy-policy-saude.html
```

---

## 📧 Personalização Necessária

**No arquivo HTML, altere:**

1. **E-mail de contato** (linha ~241):
   ```html
   <a href="mailto:contato@flashcardssaude.com">contato@flashcardssaude.com</a>
   ```
   Substitua por seu e-mail real.

2. **Data de atualização** (linha ~79):
   ```html
   <div class="last-updated">Última atualização: 15 de abril de 2025</div>
   ```

---

## 🎨 URL Customizada (Opcional)

Para ter um domínio próprio como `privacidade.flashcardssaude.com`:

1. Compre um domínio (HostGator, Registro.br, etc.)
2. Configure DNS CNAME apontando para `SEU-USUARIO.github.io`
3. No GitHub: Settings → Pages → Custom domain → `privacidade.flashcardssaude.com`
4. Habilite **Enforce HTTPS**

**Custo:** ~R$ 40/ano

---

## 🆘 Solução de Problemas

### Página não carrega (404)

- Verifique se o repositório é **público**
- Confirme que GitHub Pages está ativado
- Aguarde 5 minutos após ativar
- Limpe cache do navegador (Ctrl+Shift+R)

### URL não funciona

- Verifique o nome do arquivo: deve ser exatamente `privacy-policy-saude.html`
- Confirme a pasta: `/docs/` no repositório
- Teste: https://github.com/SEU-USUARIO/REPO/blob/main/docs/privacy-policy-saude.html

### Erro de build

- Garanta que não há erros de HTML no arquivo
- Valide em: https://validator.w3.org/

---

## 📱 URLs de Exemplo para Apps

```
FlashCards TI:
https://seu-usuario.github.io/app-tech/privacy-policy-ti.html

FlashCards Saúde:
https://seu-usuario.github.io/app-tech/privacy-policy-saude.html

FlashCards Direito:
https://seu-usuario.github.io/app-tech/privacy-policy-direito.html
```

**Dica:** Você pode criar uma política para cada app ou uma geral que liste todos.

---

## 📊 Estatísticas (Opcional)

Para ver quantas pessoas acessam sua política:

1. Google Analytics (gratuito)
2. Adicione o código de tracking no `<head>` do HTML
3. Veja relatórios em https://analytics.google.com

---

## 🎓 Recursos Adicionais

- **GitHub Pages Docs:** https://docs.github.com/pages
- **Tutorial Completo:** https://pages.github.com/
- **LGPD Brasil:** https://www.gov.br/anpd/pt-br
- **Gerador de Política:** https://www.freeprivacypolicy.com/ (inglês)

---

**Tempo estimado:** 10-15 minutos ⏱️

**Custo:** R$ 0,00 (100% gratuito) 💰
