# Pizzaria Template

Site de pizzaria em HTML, CSS e JavaScript, pronto para personalizar e publicar.

**[Ver demonstração](https://jyxdevlab.github.io/pizzaria-template/)**

## O que vem no template
- Seções: início, sobre, cardápio, promoções e contato
- Cardápio com filtros por categoria, editado em `js/cardapio.js`
- Links para WhatsApp e redes sociais
- Layout para celular, tablet e computador [CONFIRMAR testando]

## Comece aqui
1. Clique em **Fork** no topo deste repositório.
2. No terminal, troque `SEU-USUARIO` pelo seu usuário do GitHub:
   ```bash
   git clone https://github.com/SEU-USUARIO/pizzaria-template.git
   cd pizzaria-template
   ```
3. Abra `index.html` no navegador.

## Personalize

| O que mudar | Onde |
|---|---|
| Nome, textos, contato, horário, redes | `js/config.js` |
| Produtos e preços | `js/cardapio.js` |
| Cores, fontes e layout [CONFIRMAR] | `css/style.css` |
| Imagens | `assets/` |
| Título da aba e descrição para o Google | `index.html` |

**WhatsApp:** use só números, com país e DDD, como `5511999999999` [CONFIRMAR].

### Adicionar uma pizza
Inclua um item na lista `CARDAPIO`, separado dos outros por vírgula:

```js
{
  id: 5, // não repita [CONFIRMAR]
  nome: "Portuguesa",
  descricao: "Muçarela, presunto, ovos, cebola e azeitonas.",
  preco: 46.90, // use ponto, não vírgula
  categoria: "tradicionais", // tradicionais, especiais ou doces [CONFIRMAR]
  imagem: "assets/pizzas/portuguesa.png"
}
```

Coloque a imagem no caminho indicado. Maiúsculas e minúsculas fazem diferença no site publicado.

## Publique
1. Envie suas alterações:
   ```bash
   git add .
   git commit -m "Personaliza a pizzaria"
   git push
   ```
2. No seu fork, abra **Settings > Pages**.
3. Escolha **Deploy from a branch**, depois `main` e `/ (root)`, e salve.
4. O endereço do site aparecerá nessa mesma tela.

## Estrutura
```text
index.html
css/style.css
js/config.js, cardapio.js, script.js
assets/logo.png, hero-pizza.png, sobre-pizzaria.png, pizzas/
```

## Contribuição
Faça um fork, crie uma branch e envie um Pull Request explicando a mudança.

Desenvolvido por JYX DevLab.
