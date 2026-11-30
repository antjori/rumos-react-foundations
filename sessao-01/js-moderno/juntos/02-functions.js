// function declarations - hoisting: can be called before being declared 

console.log(dobroClassico(4));

function dobroClassico(n) {
  return n * 2;
}

// function expressions
const dobro = (n) => n * 2;

console.log(dobro(3)); // cannot be called before being declared

const triplo = n => {
    return n * 3;
}

console.log(triplo(10));

const retornarObj = () => ({'nome': 'António', 'apelido': 'Ribeiro'})
const nome = retornarObj().nome;
console.log(nome)