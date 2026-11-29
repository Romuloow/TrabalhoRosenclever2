namespace TrabalhoRosenclever2.Models;

// Representa um produto dentro do carrinho.
public class Item
{
    public string Nome { get; set; } = "";
    public decimal Preco { get; set; }
    public int Quantidade { get; set; }
}

// Esta é a "regra de negócio" da loja.
// É exatamente ela que os cenários BDD (arquivo .feature) vão testar.
public class Carrinho
{
    public List<Item> Itens { get; set; } = new List<Item>();
    public string Cupom { get; set; } = "";

    // Soma de todos os produtos (preço x quantidade).
    public decimal Subtotal
    {
        get
        {
            decimal soma = 0;
            foreach (var item in Itens)
            {
                soma = soma + item.Preco * item.Quantidade;
            }
            return soma;
        }
    }

    // Valor do desconto, de acordo com o cupom aplicado.
    public decimal Desconto
    {
        get
        {
            if (Cupom == "PROMO10")
            {
                return Subtotal * 0.10m; // 10% de desconto
            }
            if (Cupom == "PROMO20")
            {
                return Subtotal * 0.20m; // 20% de desconto
            }
            return 0;
        }
    }

    // Valor final que o cliente vai pagar.
    public decimal Total
    {
        get { return Subtotal - Desconto; }
    }

    public void AdicionarProduto(string nome, decimal preco, int quantidade)
    {
        Itens.Add(new Item { Nome = nome, Preco = preco, Quantidade = quantidade });
    }

    // Tenta aplicar um cupom. Retorna true se deu certo e false se foi recusado.
    public bool AplicarCupom(string codigo)
    {
        codigo = codigo.Trim().ToUpper();

        if (codigo == "PROMO10")
        {
            Cupom = codigo;
            return true;
        }

        // Regra: o PROMO20 só vale para compras de R$ 200 ou mais.
        if (codigo == "PROMO20" && Subtotal >= 200)
        {
            Cupom = codigo;
            return true;
        }

        return false; // cupom inexistente ou fora da regra
    }

    public void Limpar()
    {
        Itens.Clear();
        Cupom = "";
    }
}
