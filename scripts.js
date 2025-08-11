
let numero = 33409059                  /*váriavel = banco de dados/ informações que o site usa*/
let frase = "estou te vendo safadinho"   /*váriavel = banco de dados/ informações que o site usa*/


console.log(numero)     /*console.log = executar coisas no site*/
console.log(frase)     /*console.log = executar coisas no site*/


let circuloVerde = document.querySelector(".circulo")
 /*document=html // querySelector=buscar algo // ("item que está procurando") */
 let imagem = document.querySelector(".copo")
 



function trocarcor(cor){
    circuloVerde.style.backgroundColor = cor   
     /*"cor é uma variavel posta dentro da função"*/
    }


 function trocarImagem(img){
    imagem.src = img
}