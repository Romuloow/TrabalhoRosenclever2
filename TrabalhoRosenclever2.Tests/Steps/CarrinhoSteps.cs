using Reqnroll;
using TrabalhoRosenclever2.Models;
using Xunit;

namespace TrabalhoRosenclever2.Tests.Steps;

// Cada frase do arquivo .feature é ligada a um método C# por um atributo
// ([Given] = Dado, [When] = Quando, [Then] = Então).
// O texto entre {chaves} é um parâmetro que o Reqnroll extrai da frase.
[Binding]
public class CarrinhoSteps
{
    private Carrinho carrinho = new Carrinho();
    private bool cupomFoiAceito;

    // ---------- DADO (situação inicial) ----------

    [Given("que tenho um carrinho vazio")]
    public void DadoQueTenhoUmCarrinhoVazio()
    {
        carrinho = new Carrinho();
    }

    // ---------- QUANDO (ação do usuário) ----------

    // Esta frase serve para "Dado" e também para "Quando" (o "E" repete o tipo anterior).
    [Given("adiciono {int} unidade(s) de {string} de R$ {int}")]
    [When("adiciono {int} unidade(s) de {string} de R$ {int}")]
    public void AdicionoProduto(int quantidade, string nome, int preco)
    {
        carrinho.AdicionarProduto(nome, preco, quantidade);
    }

    [When("aplico o cupom {string}")]
    public void AplicoOCupom(string codigo)
    {
        cupomFoiAceito = carrinho.AplicarCupom(codigo);
    }

    // ---------- ENTÃO (resultado esperado) ----------

    [Then("o total do carrinho deve ser R$ {int}")]
    public void EntaoOTotalDeveSer(int totalEsperado)
    {
        decimal esperado = totalEsperado;
        Assert.Equal(esperado, carrinho.Total);
    }

    [Then("o cupom deve ser aceito")]
    public void EntaoOCupomDeveSerAceito()
    {
        Assert.True(cupomFoiAceito);
    }

    [Then("o cupom deve ser recusado")]
    public void EntaoOCupomDeveSerRecusado()
    {
        Assert.False(cupomFoiAceito);
    }
}
