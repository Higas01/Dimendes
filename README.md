
Aplicação de listagem de produtos com carrinho, filtros e página de detalhes. Desenvolvida com Vue 3, Vite, Pinia e Vue Router. Os dados vêm da [Fake Store API](https://fakestoreapi.com/).

## Como rodar o projeto

### Pré-requisitos

- Node.js (^20.19.0 ou >=22.12.0)
- [pnpm](https://pnpm.io/) (recomendado) ou npm/yarn

### Instalação

```sh
pnpm install
```

### Desenvolvimento

```sh
pnpm run dev
```

Acesse no navegador a URL exibida no terminal (geralmente `http://localhost:5173`).

### Build para produção

```sh
pnpm run build
```

### Preview do build

```sh
pnpm run preview
```

---

## Decisões técnicas

### Componentização

A interface foi organizada em componentes reutilizáveis e views específicas de rota:

- **Componentes de UI:** `Button` (variantes primary, secondary, ghost, outline, icon, etc.), usado em todo o app para manter consistência visual e de comportamento.
- **Componentes de domínio:** `Product/Card`, `Product/Filter` (e subcomponentes Search, CategoryFilter, SortPrice, SortRating), `Product/Grid`, `Cart/CartDrawer`, `ScrollToTop`. Cada um com responsabilidade clara e, quando faz sentido, emissão de eventos em vez de lógica acoplada.
- **Views:** `ProductList` (lista + filtros), `ProductDetail` (detalhe por id), `NotFound` (404). As views usam composables e componentes e ficam responsáveis pela orquestração da tela.

Composables (`useProducts`, `useTheme`) concentram lógica reutilizável e estado; os componentes recebem dados e eventos via props/emit ou uso desses composables.

### Requests à API nos services

Toda comunicação com a API externa está no **`ProductService`** (`src/services/ProductService.ts`):

- `get(params)` — lista de produtos (com suporte a categoria; busca e ordenação são feitas em memória).
- `getById(id)` — detalhes de um produto.
- `getCategories()` — lista de categorias.

Assim, as views e composables não conhecem URLs nem detalhes de HTTP; apenas chamam o service. Trocar de API ou de cliente (ex.: axios) exige mudança em um único lugar.

### Pinia para o carrinho

O estado do carrinho (itens, totais, drawer aberto/fechado) é gerenciado com **Pinia** (`stores/cart.ts`):

- Estado global: qualquer tela pode adicionar ao carrinho, abrir o drawer ou exibir a contagem sem passar props em cascata.
- Persistência: o conteúdo do carrinho é salvo no **localStorage** (via `localStorageHelper`), então o carrinho sobrevive a recarregamentos e retornos ao site.
- Ações centralizadas: `addItem`, `removeItem`, `updateQuantity`, `openCart`, `closeCart`, com gravação no localStorage após cada alteração.

---

## Observações

### Filtros em memória

A **Fake Store API** não oferece suporte a busca por texto nem ordenação (sort) por preço ou avaliação nos endpoints. Por isso:

- **Busca por nome:** o filtro de pesquisa é aplicado **em memória** sobre a lista de produtos já carregada (comparação do termo digitado com o título do produto).
- **Ordenação (preço e avaliação):** os sorts são aplicados **em memória** após o carregamento dos dados.
- **Categoria:** a API suporta filtro por categoria (`/products/category/:name`), então a lista é obtida já filtrada por categoria quando o usuário escolhe uma. Em seguida, busca e ordenação continuam sendo aplicadas em memória sobre esse resultado.

Resumindo: a aplicação busca da API apenas a lista (todos os produtos ou por categoria). Toda a filtragem por nome e ordenação é feita no front-end.

---

## Melhorias

Possíveis evoluções do projeto:

- **API em variável de ambiente:** Se a API fosse privada ou variasse por ambiente (dev/staging/prod), faria sentido colocar a URL base em uma variável de ambiente (ex.: `.env` com `VITE_API_BASE_URL`) e consumi-la no `ProductService`, evitando expor endpoints ou chaves no código.
- **Suporte a filtros nativos da API:** Quando a API oferecer busca por texto e/ou ordenação no servidor, vale delegar esses filtros à API (query params ou body) em vez de fazer tudo em memória: menos dados trafegados, menos trabalho no cliente e melhor escala com muitos produtos.
- **SSR na página de detalhes do produto:** Seria interessante implementar **Server-Side Rendering** (por exemplo com Nuxt ou Vue SSR) na rota de detalhe do produto (`/produto/:id`). Assim o HTML da página já viria preenchido com os dados do produto, melhorando SEO e evitando o carregamento e o “flash” de loading no client-side ao abrir ou compartilhar o link. Em um e-commerce de verdade, faria sentido usar SSR também na **página inicial** (listagem de produtos), para que buscadores indexem melhor os produtos e a página carregue já com conteúdo, otimizando SEO e percepção de performance.

---