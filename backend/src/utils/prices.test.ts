import { expect, test } from "vitest";
import { calcularDesconto } from "./prices";

test("aplica 10% de desconto", () => {
  expect(calcularDesconto(100, 10)).toBe(100);
});

test("desconto de 0% mantém o preço", () => {
  expect(calcularDesconto(200, 0)).toBe(200);
});

test("desconto de 100% zera o preço", () => {
  expect(calcularDesconto(50, 100)).toBe(0);
});

test("aplica 25% de desconto", () => {
  expect(calcularDesconto(80, 25)).toBe(60);
});

test("rejeita percentual maior que 100", () => {
  expect(() => calcularDesconto(100, 101)).toThrow(RangeError);
});

test("rejeita percentual negativo", () => {
  expect(() => calcularDesconto(100, -1)).toThrow(RangeError);
});

test("rejeita preço negativo", () => {
  expect(() => calcularDesconto(-10, 10)).toThrow(RangeError);
});

test("aplica 15% de desconto em preço alto", () => {
  expect(calcularDesconto(1000, 15)).toBe(850);
});

test("aplica 50% de desconto", () => {
  expect(calcularDesconto(200, 50)).toBe(100);
});
