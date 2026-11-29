export function calcularDesconto(preco: number, percentual: number): number {
  if (preco < 0) {
    throw new RangeError("O preço não pode ser negativo");
  }
  if (percentual < 0 || percentual > 100) {
    throw new RangeError("O percentual deve estar entre 0 e 100");
  }
  return preco - (preco * percentual) / 100;
}
