# language: pt
Funcionalidade: Carrinho de compras
  Como um cliente da loja
  Eu quero adicionar produtos ao carrinho e usar cupons de desconto
  Para pagar menos na minha compra

  Cenário: Calcular o total com vários produtos
    Dado que tenho um carrinho vazio
    Quando adiciono 2 unidades de "Camiseta" de R$ 50
    E adiciono 1 unidade de "Boné" de R$ 30
    Então o total do carrinho deve ser R$ 130

  Cenário: Aplicar cupom PROMO10 e ganhar 10% de desconto
    Dado que tenho um carrinho vazio
    E adiciono 1 unidade de "Tênis" de R$ 100
    Quando aplico o cupom "PROMO10"
    Então o cupom deve ser aceito
    E o total do carrinho deve ser R$ 90

  Cenário: Cupom PROMO20 vale em compras de R$ 200 ou mais
    Dado que tenho um carrinho vazio
    E adiciono 1 unidade de "Mochila" de R$ 250
    Quando aplico o cupom "PROMO20"
    Então o cupom deve ser aceito
    E o total do carrinho deve ser R$ 200

  Cenário: Cupom PROMO20 é recusado em compras abaixo de R$ 200
    Dado que tenho um carrinho vazio
    E adiciono 1 unidade de "Camiseta" de R$ 50
    Quando aplico o cupom "PROMO20"
    Então o cupom deve ser recusado
    E o total do carrinho deve ser R$ 50

  Cenário: Cupom inexistente é recusado
    Dado que tenho um carrinho vazio
    E adiciono 1 unidade de "Camiseta" de R$ 50
    Quando aplico o cupom "INVALIDO"
    Então o cupom deve ser recusado
    E o total do carrinho deve ser R$ 50
