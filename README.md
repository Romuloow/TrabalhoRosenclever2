# BDD com C# — Exemplo: Carrinho de compras

Projeto simples para demonstrar **BDD (Behavior-Driven Development)** em C# com ASP.NET.

## Documentação para estudo

- [1 — Entendendo o código e o fluxo do projeto](docs/1-Codigo-e-Fluxo.md)
- [2 — BDD e sua interação com o código](docs/2-BDD-e-Codigo.md)

## O que é BDD?

BDD é desenvolver software a partir do **comportamento** esperado, descrito em linguagem
natural, que pode ser lida por qualquer pessoa (cliente, analista, desenvolvedor, testador).
Cada comportamento é escrito como um **cenário** no formato Gherkin:

| Palavra  | Significado                         |
|----------|-------------------------------------|
| **Dado**   | a situação inicial                |
| **Quando** | a ação que o usuário faz          |
| **Então**  | o resultado esperado              |

O cenário vira um **teste automatizado**. Ou seja: a especificação é, ao mesmo tempo, a documentação e o teste.

## Estrutura do projeto

```
TrabalhoRosenclever2/              <- site (ASP.NET)
  Models/Carrinho.cs               <- regra de negócio (total, cupons)
  Program.cs                       <- API: adicionar produto, aplicar cupom...
  wwwroot/                         <- página web (index.html, estilo.css, app.js)

TrabalhoRosenclever2.Tests/        <- testes BDD (Reqnroll + xUnit)
  Features/Carrinho.feature        <- 1) os cenários, em português
  Steps/CarrinhoSteps.cs           <- 2) o código C# que executa cada frase
```

## O fluxo do BDD neste projeto

**1. Escrevemos o cenário** (`Features/Carrinho.feature`):

```gherkin
Cenário: Aplicar cupom PROMO10 e ganhar 10% de desconto
  Dado que tenho um carrinho vazio
  E adiciono 1 unidade de "Tênis" de R$ 100
  Quando aplico o cupom "PROMO10"
  Então o cupom deve ser aceito
  E o total do carrinho deve ser R$ 90
```

**2. Ligamos cada frase a um método C#** (`Steps/CarrinhoSteps.cs`):

```csharp
[When("aplico o cupom {string}")]
public void AplicoOCupom(string codigo)
{
    cupomFoiAceito = carrinho.AplicarCupom(codigo);
}
```

**3. Rodamos os testes.** Se a regra em `Carrinho.cs` estiver errada, o cenário falha.

> Dica para a apresentação: altere `0.10m` para `0.15m` em `Carrinho.cs`, rode os testes
> e mostre o cenário do PROMO10 falhando. Depois volte para `0.10m` e mostre ele passando.

## Como executar

Pré-requisito: [.NET 10 SDK](https://dotnet.microsoft.com/download).

**Rodar o site**

```
cd TrabalhoRosenclever2
dotnet run
```

Abra http://localhost:5100 no navegador (ou aperte F5 no Visual Studio).

**Rodar os testes BDD**

```
dotnet test
```

No Visual Studio: menu *Teste > Gerenciador de Testes > Executar todos os testes*.

## Regras da loja (cenários cobertos)

- O total é a soma de (preço × quantidade) de cada produto.
- Cupom `PROMO10`: 10% de desconto.
- Cupom `PROMO20`: 20% de desconto, apenas em compras de R$ 200 ou mais.
- Cupons inexistentes ou fora da regra são recusados.

## Tecnologias

- C# / ASP.NET Core (Minimal API)
- [Reqnroll](https://reqnroll.net) — ferramenta de BDD para .NET (sucessora do SpecFlow)
- xUnit — executor dos testes
- HTML, CSS e JavaScript simples para a interface
