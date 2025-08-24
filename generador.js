let pronoun = ["the", "our"];
let adj = ["great", "big"];
let noun = ["jogger", "racoon", "paredes"];
let gen = [".com"];

function union(phrase1, phrase2, phrase3, phrase4) {
  for (const element of phrase1) {
    for (const element2 of phrase2) {
      for (const element3 of phrase3) {
        for (const element4 of phrase4) {
          console.log(element + element2 + element3 + element4);
        }
      }
    }
  }
}

union(pronoun, adj, noun, gen);

console.log("------");

function serparar(p1) {
  for (let i = 0; i < p1.length; i++) {
    let element = p1[i].slice(-2); 

    if (element === "es" ||element === "om" ||element === "net" ||element === "us" ||element === "io") {
      let eliminarUltimo = p1[i].slice(0,-2)
      let el2 = eliminarUltimo + "." + element;
      console.log(el2);
    }
  }
}

serparar(noun)
