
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

## Observações

### Filtros em memória

A **Fake Store API** não oferece suporte a busca por texto nem ordenação (sort) por preço ou avaliação nos endpoints. Por isso:

- **Busca por nome:** o filtro de pesquisa é aplicado **em memória** sobre a lista de produtos já carregada (comparação do termo digitado com o título do produto).
- **Ordenação (preço e avaliação):** os sorts são aplicados **em memória** após o carregamento dos dados.
- **Categoria:** a API suporta filtro por categoria (`/products/category/:name`), então a lista é obtida já filtrada por categoria quando o usuário escolhe uma. Em seguida, busca e ordenação continuam sendo aplicadas em memória sobre esse resultado.

Resumindo: a aplicação busca da API apenas a lista (todos os produtos ou por categoria). Toda a filtragem por nome e ordenação é feita no front-end.

---