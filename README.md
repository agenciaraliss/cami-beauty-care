# Cami Beauty Care — personalização Nuvemshop (tema Recife)

Peça de portfólio da Agência Raliss / Sites com a Lari. Tudo é injetado por script e puxa os dados do painel (menu, categorias, contatos, redes, pagamentos, CNPJ).

| Arquivo | O que faz |
|---|---|
| `header.js` + `header-addon.js` | Cabeçalho e mega menu montados a partir do menu do painel |
| `footer.js` | Rodapé (newsletter, contatos, colunas do menu, rastreio, pagamento/envio/selo, créditos) |
| `home.js` | Títulos das seções, cards de produto (Comprar nativo, Pix, parcelas, favoritos, Espiar), banner informativo |
| `sections.js` | Bloco de decants com borrifadas (lê as variações em ml da categoria Decants), guia por categoria com produtos reais e ajustes do celular |
| `pages.js` | Páginas do rodapé (Quem somos, políticas e qualquer página nova do painel) e a Política de Envio em guia visual, lendo taxa/prazo do texto da página |
| `catalog.js` | Categoria, subcategoria e busca: topo com subcategorias do menu, barra Filtrar/Ordenar, gaveta de filtros, estado vazio |
| `product.js` | Página de produto: galeria, preço, pagamentos, cupom e selos lidos do banner informativo do painel, CEP sempre aberto, barra fixa de compra no celular |
| `misc.js` | Contato (canais do painel + formulário), 404 e Minha conta |
| `dist/cami.min.js` | Tudo junto e minificado, carregado pela loja via jsDelivr |
| `lari-wm.svg` | Assinatura "criado por" |

Paleta: Off White #F5EFE8 · Bege Rosado #E8D3C0 · Bege Nude #C9AD95 · Caramelo #A97C50 · Marrom #6B4A32 · Dourado #D4A75C · Rosé #B5898B.
Fonte única: a do tema (Red Hat Display).

Versões anteriores descartadas ficam em `descartado/`.
