import { livros } from "../dados/livros.js";

const livro1 = livros[0];
console.log(livro1.ano);

const livro2 = livros[1];

const {
  ano,
  titulo,
  autor: { nome },
} = livro2; // destructuring

console.log(ano);
console.log(titulo);
console.log(nome);

const livro3 = livros[2];

const {
  ano: xpto,
  titulo: yada,
  autor: { nome: alcunha },
} = livro3; // destructuring

console.log(xpto);
console.log(yada);
console.log(alcunha);

const [primeiro, segundo, ...outros] = livros; // rest operator
console.log(primeiro);
console.log(segundo);
console.log(outros);
