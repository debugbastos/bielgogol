# NEXT FIT — Site institucional (v2)

React 19 + Vite 6 + TypeScript + **Tailwind CSS v4** (`@tailwindcss/vite`). Ícones: react-icons.
Todas as animações são próprias (`src/motion/`), sem biblioteca de animação: um único laço de scroll
(`requestAnimationFrame`) alimenta parallax, tema de cores e efeitos ligados à rolagem.

## Rodar
```bash
npm install
npm run dev        # desenvolvimento
npm run typecheck  # checagem de tipos
npm run build      # gera dist/
npm run preview    # serve o build
```

## Onde editar
- **Dados da academia:** `src/data/site.ts`. Nada foi inventado: endereço, WhatsApp, Instagram, telefone,
  e-mail e horários estão vazios e aparecem como "A definir"; os botões que dependem deles ficam desativados
  até você preencher. Conteúdos de exemplo têm selo "Provisório" (`SHOW_PLACEHOLDER_BADGES = false` oculta).
- **Cores, fontes e curvas de animação:** bloco `@theme` em `src/index.css`.
- **SEO:** troque `SEU-DOMINIO` em `index.html`, `public/sitemap.xml` e `public/robots.txt`.

## Animações e interações
| Onde | O que acontece |
|---|---|
| Carregamento | Percentual real (imagens críticas + fontes) com o spinner Symmetric Wave; cortinas sobem e revelam o site |
| Cabeçalho | Logo central, links com texto que rola no hover e sublinhado da seção ativa; cor muda conforme a seção; esconde ao descer e volta ao subir |
| Página toda | Barra de progresso no topo; cores (preto → branco → vermelho) interpoladas no scroll; cursor seguidor com rótulos ("Ver", "Arraste", "Abrir") no desktop |
| Hero | Foto abre da direita, título sobe letra por letra, "Melhor que ontem" é escrito; parallax e linhas do título se afastam no scroll; brilho segue o mouse |
| Portal | Glyph Portal: a câmera mergulha numa letra de "NEXT FIT"; o visitante escolhe a letra |
| Sobre | Fotos abrem em cortina com parallax, selo girando, texto que acende palavra por palavra, abas com indicador deslizante |
| Modalidades | Desktop: rolagem horizontal presa ao scroll, cards com inclinação 3D e brilho; celular: carrossel com snap. Vitrine com disco e anéis girando, barras e números que contam |
| Estrutura | Carrossel vertical infinito (arrastar, roda após clique, teclado) no desktop; grade no toque. Galeria ampliada com deslize, setas, Esc e miniaturas |
| Diferenciais | Holofote que segue o ponteiro, palavra gigante em contorno andando com o scroll |
| Matrícula | Dois letreiros que aceleram com a velocidade do scroll e invertem ao subir; CTA com pulso |
| Contato | Rótulos flutuantes, objetivos em pílulas, campo balança no erro, spinner no envio |
| Rodapé | "NEXT FIT" gigante sobe letra por letra, botão magnético de voltar ao topo |

Botões têm preenchimento que sobe por dentro, seta que troca de lugar e efeito magnético.
Com **"reduzir movimento"** ligado no sistema, tudo aparece sem animação (sem scroll preso, grade no lugar do carrossel).

## Componentes de UI
`src/components/ui/`: `glyph-portal` (MIT, aviso mantido), `infinite-slider`, `social-icon`, `symmetric-wave-loader`.
A vitrine de modalidades (`src/components/ModalityShowcase.tsx`) é adaptada do spatial-product-showcase.

### Symmetric Wave
Sem dependências extras (keyframe `nf-wave` em `src/index.css`). Cor = `currentColor`.
```tsx
import { SymmetricWaveLoader } from "./components/ui/symmetric-wave-loader";
<SymmetricWaveLoader bars={9} size="md" speed={1.2} label="Carregando" className="text-brand" />
```
Props: `bars`, `size` (sm|md|lg), `speed`, `label`, `showLabel`, `accentCenter`, `className`, `style`.

## Imagens
As fotos em `public/images/` são as referências enviadas. Algumas mostram marcas de terceiros (ex.: HYROX, Reebok).
**Substitua por fotos reais da academia antes de publicar.**
