# Enxoval do Vicente

Site com a lista do enxoval do Vicente: descrição, foto e link de compra de cada item.

## Como editar a lista

1. Abra o arquivo `itens.js` (no Bloco de Notas ou VS Code).
2. Copie um bloco `{ ... }` e altere nome, categoria, descrição, quantidade, foto e link.
3. Para usar uma foto sua, coloque a imagem na pasta `imagens/` e escreva, por exemplo, `foto: "imagens/berco.jpg"`.
4. Abra `index.html` no navegador para ver o resultado.

## Publicar as mudanças no GitHub

```
git add .
git commit -m "Atualiza lista"
git push
```

## Preços

- `precos.js` guarda o histórico de preços de cada item (pelo nome exato usado em `itens.js`).
- Para registrar um preço novo, acrescente `{ data: "AAAA-MM-DD", valor: 00.00 }` na lista do item. Com 2 ou mais registros, o site desenha o gráfico.
- Itens com link da Amazon mostram também o gráfico de 12 meses do [Keepa](https://keepa.com).
