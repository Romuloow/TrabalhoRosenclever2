# BDD no projeto – Carrinho de Compras

## 1. O que é BDD
**Behavior-Driven Development**: o comportamento do sistema é descrito em linguagem natural (Gherkin), entendível por cliente, analista e desenvolvedor, e vira teste automatizado.

## 2. Ferramentas
| Item | Uso |
|---|---|
| C# / .NET 10 | Linguagem e plataforma |
| Reqnroll | Framework BDD (sucessor do SpecFlow) |
| xUnit | Executor de testes e `Assert` |
| Gherkin em português | `# language: pt` |

## 3. Estrutura
```
TrabalhoRosenclever2/
├─ Models/Carrinho.cs                  ← regra de negócio
└─ TrabalhoRosenclever2.Tests/
   ├─ Features/Carrinho.feature        ← cenários (Gherkin)
   └─ Steps/CarrinhoSteps.cs           ← liga cada frase ao código
```

## 4. Fluxo
```
.feature (Dado/Quando/Então)  →  Steps (C#)  →  Carrinho (regra)  →  Assert
```

## 5. História de usuário
> **Como** um cliente da loja
> **Eu quero** adicionar produtos ao carrinho e usar cupons de desconto
> **Para** pagar menos na minha compra

## 6. Regras de negócio
- Total = soma de (preço × quantidade) − desconto
- `PROMO10`: 10% de desconto
- `PROMO20`: 20% de desconto, só para compras ≥ R$ 200
- Qualquer outro cupom é recusado

## 7. Cenários (Gherkin)
Exemplo – [Carrinho.feature](TrabalhoRosenclever2.Tests/Features/Carrinho.feature):
```gherkin
Cenário: Cupom PROMO20 é recusado em compras abaixo de R$ 200
  Dado que tenho um carrinho vazio
  E adiciono 1 unidade de "Camiseta" de R$ 50
  Quando aplico o cupom "PROMO20"
  Então o cupom deve ser recusado
  E o total do carrinho deve ser R$ 50
```

| # | Cenário | Resultado esperado |
|---|---|---|
| 1 | Total com vários produtos | R$ 130 |
| 2 | PROMO10 em R$ 100 | Aceito, total R$ 90 |
| 3 | PROMO20 em R$ 250 | Aceito, total R$ 200 |
| 4 | PROMO20 em R$ 50 | Recusado, total R$ 50 |
| 5 | Cupom inexistente | Recusado, total R$ 50 |

## 8. Step Definitions
Exemplo – [CarrinhoSteps.cs](TrabalhoRosenclever2.Tests/Steps/CarrinhoSteps.cs):
```csharp
[Binding]
public class CarrinhoSteps
{
    [Given("que tenho um carrinho vazio")]
    public void DadoCarrinhoVazio() => carrinho = new Carrinho();

    [When("aplico o cupom {string}")]
    public void AplicoOCupom(string codigo)
        => cupomFoiAceito = carrinho.AplicarCupom(codigo);

    [Then("o total do carrinho deve ser R$ {int}")]
    public void EntaoTotal(int esperado)
        => Assert.Equal((decimal)esperado, carrinho.Total);
}
```
Pontos-chave:
- `[Given]`, `[When]`, `[Then]` = Dado, Quando, Então
- `{int}` e `{string}` extraem parâmetros da frase
- Uma frase pode ser reutilizada em vários cenários

## 9. Como executar
```
dotnet test
```
ou pelo **Gerenciador de Testes** do Visual Studio (cada cenário aparece como um teste).

## 10. Benefícios observados
- Requisitos viram documentação viva e testável
- Linguagem comum entre negócio e desenvolvimento
- Cenários reaproveitam os mesmos steps
- Regressões aparecem ao alterar a regra de cupom

## 11. Conclusão (sugestão para o slide)
O BDD descreve **o quê** o sistema deve fazer antes do **como**, garantindo que a regra de desconto do carrinho seja validada de forma clara e automática.
