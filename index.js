
1.
// Crea un arreglo llamado frutas con tres frutas

 let frutas = ["Manzana", "Sandia", "Manzarina"]

 //Agrega una fruta al final del arreglo

 frutas.push("Ciruela")

 //Agrega una fruta al principio del arreglo

 frutas.unshift("Pera")

 //Elimina la ultima fruta

 frutas.pop()

 //Eliminar la primera fruta

 frutas.shift()

 //Mostrar el contenido en la consola

 console.log(frutas)


 2.
 //Crea un arreglo de nombres

 let nombres = ["Hannah","Mateo","Sarah"]

 //Mostrar cuantos nombres hay en el arreglo usando length

    console.log(nombres.length)
 

//Agregar dos nombres

nombres.push("Emma","Dante")

//Volver a mostrar cuantos nombres hay

 console.log(nombres.length)


 3.
 //Crea un arreglo de numeros

 let numeros = [1, 2, 3]

 //Mostrar cada numero en un parrafo con for

 let parrafo = document.querySelector("parrafo");

 for (let i = 0; i < numeros.length; i++){
    parrafo.textContent += numeros[i] + " ";
 }


 4. 
 //Crear un arreglo de numeros

 let numeros2 = [1, 2, 3]

 let suma = 0

 for (let i = 0; i < numeros2.length; i++){
    suma += numeros2[i]
 }

 let parrafo2 = document.querySelector("parrafo2");
 parrafo2.textContent = suma


 5. 

 let palabras = [];

 for (let i = 0; i < 5; i++){
    let palabra = prompt("Escribi una palabra:");
    palabras.push(palabra);
 }

 let parrafo3 = document.querySelector("parrafo3")
 parrafo3.textContent = palabras


 6. 

 let numeros3 = []

for (let i = 0; i < 5; i++) {
    let numeros = Number(prompt("Ingresa un numero"))
    numeros3.push(numeros)
}

let p = document.querySelector('p')
let boton = document.querySelector('button')

boton.onclick = function () {
    p.innerHTML = ""

    for (let i = 0; i < numeros3.length; i++) {
        if (numeros3[i] > 100) {
            p.innerHTML += `<b> ${numeros3[i]} </b>`
        } else {
            p.innerHTML += `${numeros3[i]} `
        }
    }
}

 