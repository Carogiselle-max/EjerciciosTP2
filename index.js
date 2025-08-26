/* ejercicio 1
let edad = prompt("Introduce tu edad:");
if (isNaN(edad)||edad === ""){
  alert("Introduce un número válido");
} else {
  edad = Number(edad);
  if (edad >= 18) {
    alert("Ya podeS conducir");
  } else {
    alert("Aun no puedes conducir");
  }
} */


/* ejercicio 3
let cadenas = "";
let seguir = true;

while (seguir) {
  let texto = prompt("Introduce una cadena (Cancelar para salir):");
  if (texto === null) {
    seguir = false;
  } else {
    cadenas += texto + "-";
  }
}
alert("Cadenas concatenadas: " + cadenas.slice(0, -1)); */


/* ejercicio 4
let suma = 0;
while (true) {
  let numero = prompt("Introduce un número (Cancelar para salir):");
  if (numero === null) break;
  if (isNaN(numero) || numero.trim() === "") {
    alert("No es un número válido");
  } else {
    suma += Number(numero);
  }
}
alert("La suma total es: " + suma); */

/* ejercico 6
for (let i = 1; i <= 30; i++) {
  console.log(String(i).repeat(i));
} */

/* ejercicio 7
let n = prompt("Introduce un número (máximo 50):");
n=Number(n);

if(n > 0 && n <= 50){
  for (let i = n; i >= 1; i--) {
    console.log(String(i).repeat(i));
  }
} else {
  alert("Numero fuera de rango");
 */

/* ejercicio 9
  for (let i = 1; i <= 500; i++) {
  let linea = i;
  if (i % 4 === 0) linea += " (Múltiplo de 4)";
  if (i % 9 === 0) linea += " (Múltiplo de 9)";
  console.log(linea);
  if (i % 5 === 0) {
    console.log("—-");
  }
} */



/* ejercicio 11
let nombre1 = prompt("Nombre 1:"); let edad1 = Number(prompt("Edad 1:"));
let nombre2 = prompt("Nombre 2:"); let edad2 = Number(prompt("Edad 2:"));
let nombre3 = prompt("Nombre 3:"); let edad3 = Number(prompt("Edad 3:"));
let mayorEdad =Math.max(edad1, edad2, edad3);
if (mayorEdad === edad1) alert("El mayor es " + nombre1);
else if (mayorEdad === edad2) alert("El mayor es " + nombre2);
else alert("El mayor es "+ nombre3); */

/* ejercicio 13
let texto =prompt("Introduce un texto:");
alert(texto.toUpperCase()); */



/* ejercicio14
let cadena= prompt("Introduce un texto:");
let resultado="";
for (let i = 0; i< cadena.length; i++) {
resultado += cadena[i];
  if(i< cadena.length - 1)resultado +="-";
}
alert(resultado); */