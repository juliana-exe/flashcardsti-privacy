# 🚀 Ativar GitHub Pages - PASSO A PASSO

## ✅ Status Atual

**Repositório:** https://github.com/juliana-exe/flashcardsti-privacy  
**Branch:** main  
**Arquivo subido:** ✅ `docs/privacy-policy-saude.html`

---

## 📋 Como Ativar o GitHub Pages

### Passo 1: Acessar Configurações do Repositório

1. Acesse: https://github.com/juliana-exe/flashcardsti-privacy
2. Clique na aba **Settings** ⚙️ (última aba no menu superior)
3. No menu lateral esquerdo, procure a seção **Code and automation**
4. Clique em **Pages**

### Passo 2: Configurar Source do GitHub Pages

Na página do GitHub Pages:

1. **Em "Build and deployment":**
   - Source: Selecione **Deploy from a branch**

2. **Em "Branch":**
   - Branch: Selecione **main**
   - Folder: Selecione **/docs**
   - Clique em **Save**

![Exemplo de configuração](https://docs.github.com/assets/cb-47267/mw-1440/images/help/pages/publishing-source-dropdown.webp)

### Passo 3: Aguardar Deploy

- Após salvar, o GitHub Pages começará a construir o site
- Aguarde 1-3 minutos
- Você verá uma mensagem verde indicando que o site foi publicado

### Passo 4: Verificar URL Publicada

A URL será:
```
https://juliana-exe.github.io/flashcardsti-privacy/privacy-policy-saude.html
```

**Teste a URL no navegador!** 🌐

---

## 📱 Adicionar URL no App

### No app.json do FlashCards Saúde:

```json
{
  "expo": {
    "name": "FlashCards Saúde",
    "privacyPolicyUrl": "https://juliana-exe.github.io/flashcardsti-privacy/privacy-policy-saude.html"
  }
}
```

### Na Google Play Console:

1. Acesse o app FlashCards Saúde
2. Vá em **Conteúdo do app** → **Política de privacidade**
3. Cole a URL: `https://juliana-exe.github.io/flashcardsti-privacy/privacy-policy-saude.html`
4. Salve

---

## 🎨 Personalização do Domínio (Opcional)

Se quiser uma URL mais curta, você pode:

### Opção 1: Usar GitHub Pages com domínio custom
- Compre um domínio (ex: `flashcardssaude.com.br`)
- Configure o DNS para apontar para GitHub Pages
- Em Settings → Pages → Custom domain, adicione seu domínio

### Opção 2: Criar políticas separadas

Você pode criar múltiplas páginas:
- `privacy-policy-saude.html` (já existe)
- `privacy-policy-ti.html` (para o app de TI)
- `privacy-policy-direito.html` (para o app de Direito)

Todas ficarão no padrão:
```
https://juliana-exe.github.io/flashcardsti-privacy/[nome-do-arquivo].html
```

---

## ✅ Checklist de Ativação

- [ ] Acessei https://github.com/juliana-exe/flashcardsti-privacy
- [ ] Cliquei em Settings → Pages
- [ ] Selecionei Branch: main, Folder: /docs
- [ ] Cliquei em Save
- [ ] Aguardei 2-3 minutos
- [ ] Testei a URL no navegador
- [ ] URL funciona corretamente
- [ ] Adicionei URL no app.json
- [ ] Adicionei URL na Play Console

---

## 🆘 Solução de Problemas

### Página retorna 404

**Causa:** GitHub Pages não foi ativado ou ainda está processando

**Solução:**
1. Verifique se Settings → Pages está configurado corretamente
2. Aguarde mais 5 minutos
3. Limpe cache do navegador (Ctrl+Shift+R)
4. Verifique se o nome do arquivo está correto: `privacy-policy-saude.html`

### Build falhou

**Causa:** Erro no HTML ou configuração incorreta

**Solução:**
1. Verifique em Settings → Pages se há mensagens de erro
2. Valide o HTML em: https://validator.w3.org/
3. Refaça o commit e push se necessário

### Repositório privado

**Causa:** GitHub Pages gratuito só funciona em repos públicos

**Solução:**
1. Vá em Settings → General
2. Em "Danger Zone", clique em "Change visibility"
3. Selecione "Make public"

---

## 📊 Verificação Final

Acesse esta URL no navegador:
```
https://juliana-exe.github.io/flashcardsti-privacy/privacy-policy-saude.html
```

**Se apareceu a página bonita com o título "Política de Privacidade - FlashCards Saúde", está funcionando perfeitamente! ✅**

---

## 📧 URLs Disponíveis

Após ativar o GitHub Pages, estas URLs estarão disponíveis:

| App | URL |
|-----|-----|
| **FlashCards Saúde** | https://juliana-exe.github.io/flashcardsti-privacy/privacy-policy-saude.html |
| FlashCards TI | https://juliana-exe.github.io/flashcardsti-privacy/privacy-policy.html |
| FlashCards Direito | https://juliana-exe.github.io/flashcardsti-privacy/privacy-policy-direito.html *(criar)* |

---

## ⏱️ Tempo Total: 5 minutos

1. Acessar repo (1 min)
2. Configurar Pages (2 min)
3. Aguardar deploy (2 min)
4. Testar URL (30 seg)

---

**Pronto! Agora é só seguir os passos acima e sua política de privacidade estará online! 🎉**
