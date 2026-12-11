# BRASA BURGER — Catálogo digital (projeto demonstrativo da Omnia Solvere)

Catálogo estático em HTML, CSS e JavaScript puro, com carrinho e finalização do pedido pelo WhatsApp.
Estabelecimento, produtos, preços e telefone são fictícios.

## Como executar
Abra o `index.html` no navegador. Não precisa de servidor, banco de dados ou instalação.

## Fotos dos produtos
As fotos ficam em `assets/produtos/`. O site procura um arquivo com o **id do produto**:

| Produto | Arquivo |
|---|---|
| Foto principal (topo) | `hero.jpg` |
| BRASA CLASSIC | `brasa-classic.jpg` |
| DOUBLE BRASA | `double-brasa.jpg` |
| BACON EXPLOSION | `bacon-explosion.jpg` |
| CHEDDAR SUPREMO | `cheddar-supremo.jpg` |
| COMBO BRASA | `combo-brasa.jpg` |
| COMBO DOUBLE | `combo-double.jpg` |
| BATATA TRADICIONAL | `batata-tradicional.jpg` |
| BATATA CHEDDAR E BACON | `batata-cheddar-bacon.jpg` |
| MILK-SHAKE CHOCOLATE | `milkshake-chocolate.jpg` |
| MILK-SHAKE MORANGO | `milkshake-morango.jpg` |
| REFRIGERANTE LATA | `refrigerante-lata.jpg` |

- Use `.jpg` em formato 4:3 (ex.: 1200 x 900 px), com até ~200 KB cada.
- Se um arquivo não existir, o site mostra automaticamente uma arte reserva. Nunca aparece imagem quebrada.
- Use uma foto diferente para cada produto e confirme a licença (Pexels e Unsplash permitem uso comercial; imagens geradas por IA devem seguir os termos da ferramenta).

## Como editar
- **Produtos e preços:** `script.js`, lista `P` no topo do arquivo.
- **Número do WhatsApp:** `script.js`, constante `WHATSAPP` (formato `5585999999999`, sem espaços ou símbolos).
- **Cores:** `styles.css`, variáveis em `:root`.
- **Horário de funcionamento:** `index.html`, seção `.hero`.

## Como publicar (Cloudflare Pages, via GitHub)
1. Envie o conteúdo desta pasta para um repositório no GitHub (com `assets/`).
2. No Cloudflare Pages: Create project > conecte o repositório.
3. Comando de build: vazio. Diretório de saída: `/`.

## Pedido por WhatsApp
O botão abre `https://wa.me/NUMERO?text=MENSAGEM` com a mensagem pronta. O cliente ainda precisa tocar em enviar no WhatsApp.
