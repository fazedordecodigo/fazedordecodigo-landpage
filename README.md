# Fazedor de Código — Landing Page

Landing page da comunidade **Fazedor de Código**, uma comunidade de aprendizado mão na massa: encontros mensais, projetos em grupo e mentoria aberta. O lema é simples — _aprenda fazendo_.

## O que tem aqui

| Arquivo      | Descrição                                                                        |
| ------------ | -------------------------------------------------------------------------------- |
| `index.html` | A landing page (somente marcação)                                                |
| `css/`       | Estilos separados por responsabilidade                                           |
| `assets/`    | Imagens e logos (`logo.svg`, `hero-capivara.webp`, `hostgator.webp`, `fiap.svg`) |

Sem dependências de npm — HTML + CSS estáticos, com o JS de `src/` compilado via `npx -p typescript tsc`:

- `css/tokens.css` — tokens de design em `:root` (cores, tipografia, espaçamentos, sombras)
- `css/base.css` — reset, estilos base e tipografia
- `css/layout.css` — primitivas de layout (`.container`, `.section`, `.stack`, `.row`, grids)
- `css/components.css` — componentes reutilizáveis (nav, footer, botões, cards, chips, tags)
- `css/sections.css` — estilos por seção da página (hero, encontros, steps, materiais, cta)
- Fontes via Google Fonts (Space Grotesk, Inter, JetBrains Mono)

## Visual cyberpunk e easter eggs

O visual padrão é escuro, com tema claro opcional. O botão de pausa desativa os movimentos e salva a preferência; `prefers-reduced-motion` é respeitado automaticamente.

- **Terminal:** botão “Abrir terminal” no hero ou tecla `F2` (inclusive no ABNT2). Digite `help` para ver os comandos; `Esc` fecha. Também disponível por toque; `~` e crase continuam funcionando nos teclados que geram esses caracteres diretamente, sem capturar teclas mortas de acentuação.
- **Capivara:** clique/toque três vezes na mascote para descobrir seu canal secreto; experimente `capivara` no terminal.
- **Frequência alternativa:** comando `matrix` ou sequência ↑ ↑ ↓ ↓ ← → ← → B A fora dos campos de formulário. Repita para restaurar.
- O terminal não executa código nem envia comandos ao servidor. Os links e o conteúdo continuam disponíveis sem JavaScript.

Depois de editar `src/`, gere e inclua o resultado em `js/` com `npx --yes --package typescript@5.9.3 tsc`. O repositório não tem hooks de pre-commit nem dependências de runtime.

## Como abrir

Servindo localmente (necessário — os CSS são arquivos externos):

```sh
python3 -m http.server 8000
# → http://localhost:8000/
```

## Estrutura da página

- **Hero** — proposta de valor + CTAs
- **Encontros** (`#encontros`) — agenda mensal: Deploy sem medo, Mutirão de portfólios, Clube do rubber duck, Bot da comunidade
- **Como funciona** (`#como-funciona`) — o ciclo em 3 passos: traga uma ideia, construa em dupla, publique junto
- **Materiais** (`#materiais`) — guias e projetos da comunidade
- **Parceiros** (`#parceiros`) — logos e links dos parceiros da comunidade
- **FAQ** (`#faq`) — perguntas frequentes sobre a comunidade
- **Contato** (`#contato`) — formulário de contato (Web3Forms + hCaptcha)
- **CTA** (`#cta`) — chamada para participar
- **Footer** — redes sociais (X, LinkedIn, Instagram, Substack, DEV)

## Deploy

O site é publicado no projeto `fazedordecodigo` do Cloudflare Pages (Direct Upload).
Com Node.js 22, rode `node build.mjs` para compilar o TypeScript e gerar os arquivos públicos em `dist/`.

O workflow `.github/workflows/deploy.yml` faz o build nos pull requests sem publicar.
Na branch `main`, ele publica via Wrangler nos pushes ou quando disparado manualmente.
Configure os secrets `CLOUDFLARE_ACCOUNT_ID` e `CLOUDFLARE_API_TOKEN` no GitHub Actions.
Restrinja o token à conta do projeto, com a permissão **Cloudflare Pages: Edit**.
Os domínios personalizados são configurados no Cloudflare Pages, não no repositório.

## Formulário de contato

O formulário da seção `#contato` usa o serviço [Web3Forms](https://web3forms.com) para enviar as mensagens por e-mail, sem backend próprio. Para ativar:

1. Crie uma access key em https://web3forms.com com o e-mail da comunidade.
2. No GitHub, em Settings → Secrets and variables → Actions, crie o secret `WEB3FORMS_ACCESS_KEY` com a chave. O build de deploy substitui o placeholder `YOUR_WEB3FORMS_ACCESS_KEY` somente em `dist/index.html` — o HTML no repositório continua com o placeholder.
3. No painel do Web3Forms, ative o hCaptcha em "Block Spam" — obrigatório para o captcha do formulário ser validado.

Enquanto a access key não estiver configurada, o envio é bloqueado no cliente com a mensagem "Formulário ainda não configurado.". Para testar localmente, substitua o placeholder temporariamente no `index.html` sem commitar.

A access key do Web3Forms é pública por design — ela só permite enviar e-mails para o endereço cadastrado. O secret existe para manter a chave fora do repositório e facilitar rotação, não como proteção de credencial.

## Customizando

Os estilos vivem nos tokens CSS em `css/tokens.css` (`:root`). Mudou `--accent`, `--bege` ou os `--fs-*`, a página inteira acompanha. Cada seção tem um `data-od-id` que facilita localizar o bloco correspondente no CSS e no HTML.
