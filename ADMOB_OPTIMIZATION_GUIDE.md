# 📊 Guia de Implementação: Otimizações AdMob para Máxima Receita

## Resumo das melhorias

Foram implementados 4 novas ferramentas/hooks para maximizar receita AdMob sem comprometer UX:

## Firebase do zero

Se você ainda não tem nada pronto no Firebase, siga esta ordem:

1. **Criar o projeto no Firebase Console**
   - Entre em https://console.firebase.google.com/
   - Crie um projeto novo para o app
   - Ative o Google Analytics no projeto, porque o Remote Config usa Analytics para segmentação e experimentos

2. **Registrar o app Android**
   - Use o package do app: `com.dev.flashcardsti`
   - Baixe o arquivo `google-services.json`
   - Coloque em `apps/flashcards-ti/google-services.json`

3. **Registrar o app iOS**
   - Use o bundle id do app: `com.dev.flashcardsti`
   - Baixe o arquivo `GoogleService-Info.plist`
   - Coloque em `apps/flashcards-ti/GoogleService-Info.plist`

4. **Ativar Remote Config**
   - Crie os parâmetros:
     - `interstitial_min_interval_ms`
     - `app_open_min_interval_ms`
     - `max_interstitials_per_day`
     - `max_rewarded_per_day`
     - `banner_refresh_rate_ms`
     - `enable_collapsible_banners`
   - Comece com valores conservadores e só aumente depois de medir retenção e eCPM

5. **Rebuild do app**
   - Como há módulos nativos, o app precisa de development build ou EAS build
   - Expo Go não carrega esses SDKs nativos

### 1. **useAdFrequencyConfig** 
- Carrega configuração de frequency capping do Firebase Remote Config
- Fallback para valores padrão conservadores
- Permite A/B testing de diferentes estratégias de exibição

**Uso no main.js:**
```js
const { frequencyConfig, frequencyConfigLoaded } = useAdMob();
const maxInterstitials = frequencyConfig.max_interstitials_per_day; // 5 por padrão
const interstitialInterval = frequencyConfig.interstitial_min_interval_ms; // 5 min
```

### 2. **useBannerAd** & **BannerAd Component**
- Componente reutilizável para exibir banners
- Auto-refresh configurável (padrão: 60s)
- Suporta inline, adaptativo, e colapsível

**Onde adicionar:**
- ✅ Topo da tela home (acima da lista de cards)
- ✅ Após conclusão de um deck
- ✅ Dentro do Simulado (na base)

**Exemplo de uso:**
```jsx
import { BannerAd, BANNER_SIZES } from '@flashcards/core/hooks/useBannerAd';

export function HomeScreen() {
  return (
    <View style={{flex: 1}}>
      <BannerAd 
        size={BANNER_SIZES.ADAPTIVE}
        refreshRate={60000}
        onError={(e) => console.log('Banner error:', e)}
      />
      {/* resto do conteúdo */}
    </View>
  );
}
```

### 3. **adExpiryValidator**
- Valida expiração de ads conforme Google: 4h (app open), 1h (rewarded/interstitial/banner)
- Força recarga automática de ads expirados
- Evita impressões inválidas (não pagas)

**Uso:**
```js
import { createAdValidation, logAdStatus } from '@flashcards/core/hooks/adExpiryValidator';

const validation = createAdValidation('REWARDED');

ad.on('load', () => {
  if (validation.isExpired()) {
    ad.load(); // Recarregar
  }
  logAdStatus('REWARDED', validation); // Debug log
});
```

### 4. **adFrequencyTracker**
- Rastreia quantos ads foram exibidos hoje
- Reseta automaticamente à meia-noite
- Garante que limites de frequency capping sejam respeitados

**Uso:**
```js
import { useAdFrequencyTracker } from '@flashcards/core/hooks/adFrequencyTracker';

const interstitialTracker = useAdFrequencyTracker('INTERSTITIAL', 5);

// Antes de exibir
const canShow = await interstitialTracker.canShow();
if (canShow) {
  interstitial.show();
  await interstitialTracker.recordShow();
}

// Verificar status
const status = await interstitialTracker.getStatus(); // { shown: 2, limit: 5, canShow: true, remaining: 3 }
```

---

## 🎯 Próximos Passos de Integração

### 1. Adicionar Banners em 2-3 telas estratégicas
**Impacto:** +15-30% impressões
**Telas sugeridas:**
- HomeScreen: acima da lista de cards
- DeckResultScreen: após conclusão
- SimuladoScreen: na base

### 2. Integrar frequency tracking no main.js
**Código de exemplo para interstitial:**

```js
import { useAdFrequencyTracker } from '@flashcards/core/hooks/adFrequencyTracker';

// No componente principal
const interstitialTracker = useAdFrequencyTracker('INTERSTITIAL', frequencyConfig.max_interstitials_per_day);

// Ao concluir deck
useEffect(() => {
  if (!isFinished) return;
  
  (async () => {
    const canShow = await interstitialTracker.canShow();
    if (canShow && interstitialRef.current?.isLoaded?.()) {
      interstitial.show();
      await interstitialTracker.recordShow();
    }
  })();
}, [isFinished]);
```

### 3. Ativar Firebase Remote Config
**Benefício:** A/B testing de diferentes estratégias sem rebuild

```bash
npx expo install @react-native-firebase/app @react-native-firebase/analytics @react-native-firebase/remote-config expo-build-properties
```

**Arquivos nativos necessários:**
- `apps/flashcards-ti/google-services.json`
- `apps/flashcards-ti/GoogleService-Info.plist`

**Configuração Expo:**
- `apps/flashcards-ti/app.json` deve apontar para os dois arquivos acima
- iOS deve usar `expo-build-properties` com `useFrameworks: "static"`

**Valores A/B a testar:**
- max_interstitials_per_day: 3 vs 5 vs 7
- interstitial_min_interval_ms: 300s vs 600s
- banner_refresh_rate_ms: 30s vs 60s vs 120s

### 4. Monitorar métricas no AdMob
**Principais KPIs:**
- eCPM (effective cost per mille)
- Match rate (% de ads que conseguem match)
- Show rate (% de ads que são exibidos)
- Impressions por usuário

---

## ⚠️ Boas Práticas

1. **Nunca bloquei anúncios por consentimento**
   - Usar fallback não-personalizado em vez de bloquear
   - ✅ Implementado em useAdMob.js

2. **Respeitar limites de Google**
   - ✅ App open: máximo 1x por sessão
   - ✅ Interstitial: respeitando min_interval
   - ✅ Frequency capping por dia

3. **Testar em dispositivo real**
   - Dev: anúncios de teste (sem receita)
   - Production: anúncios reais (receita contabilizada)

4. **Monitorar quality score**
   - Não exibir muitos ads (degrada UX)
   - Começar conservador (3-5 interstitials/dia)
   - Aumentar gradualmente conforme user feedback

---

## 📈 Estimativa de Impacto

Baseado nas boas práticas do AdMob:

| Melhoria | Impacto | Complexidade |
|----------|---------|-------------|
| Adicionar 2-3 banners | +20-30% impressões | Baixa |
| Frequency capping A/B | +10-15% eCPM | Média |
| Ad expiry validation | +5-10% show rate | Baixa |
| Firebase targeting | +15-25% eCPM (predicted non-payers) | Alta |

**Total potencial: +50-80% receita mensal** (após otimização completa)

---

## 🔧 Debug & Troubleshooting

**Anúncios não aparecem no dispositivo físico?**
1. Verificar if `consentResolved && canRequestAds` no useAdMob
2. Validar que não há erro no Ad Inspector (AdMob console)
3. Confirmar que app-ads.txt está publicado e válido
4. Verificar logcat: `[AdMob]` logs

**eCPM muito baixo?**
1. Verificar região do usuário (países diferentes, eCPM diferente)
2. Aumentar frequency de banners (mais impressões = melhor CPM)
3. Testar Firebase targeting (show ads only to predicted non-payers)

**App fica lento com banners?**
1. Reduzir refresh rate de 60s para 120s
2. Usar size 'inline' em vez de 'adaptive'
3. Lazy-load banners (aparecer após scroll)

---

## 📚 Referências

- [AdMob Best Practices (Google)](https://support.google.com/admob/answer/10437665)
- [Firebase Remote Config](https://firebase.google.com/docs/remote-config)
- [Ad Mediation Strategy](https://admob.google.com/help/ad-mediation)
