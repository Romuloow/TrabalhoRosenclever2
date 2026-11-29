using TrabalhoRosenclever2.Models;

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

// Serve a página HTML que está na pasta wwwroot
app.UseDefaultFiles();
app.UseStaticFiles();

// Para ficar simples, o carrinho fica guardado na memória (sem banco de dados).
var carrinho = new Carrinho();

// Devolve o carrinho atual.
app.MapGet("/api/carrinho", () => carrinho);

// Adiciona um produto ao carrinho.
app.MapPost("/api/carrinho/produtos", (Item item) =>
{
    carrinho.AdicionarProduto(item.Nome, item.Preco, item.Quantidade);
    return carrinho;
});

// Aplica um cupom de desconto.
app.MapPost("/api/carrinho/cupom", (CupomRequest pedido) =>
{
    bool aceito = carrinho.AplicarCupom(pedido.Codigo);

    if (aceito)
    {
        return Results.Ok(carrinho);
    }
    return Results.BadRequest(new { erro = "Cupom inválido ou não se aplica a esta compra." });
});

// Esvazia o carrinho.
app.MapDelete("/api/carrinho", () =>
{
    carrinho.Limpar();
    return carrinho;
});

app.Run();

// Formato do JSON enviado pela página ao aplicar um cupom.
public record CupomRequest(string Codigo);
