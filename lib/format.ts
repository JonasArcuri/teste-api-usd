export function brl(x: number) {
  return x.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

