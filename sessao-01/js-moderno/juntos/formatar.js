// tipos de dados primitivos: numbers, strings, boolean, undefined, null

export const IVA = 0.23;

let nome = "antonio";
let apelido = "ribeiro";
let pais = `Portugal`;

export function formatarPreco(valor) {
  return `${valor.toFixed(2).replace(".", ",")} €`;
}

export default function precoComIva(valor) {
    return valor * (1 + IVA);
}
