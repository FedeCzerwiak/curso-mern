console.log("hola mundo")
​
​
let palabras = "Aguante escribir codigo";
​
​
console.log(palabras);
​
//
​
/*
​
*/
​
​
let i = 1
let j = 3
​
console.log(j-i)
​
​
let vector = new Array(3)
​
let vehiculos = ["auto", "avion", "moto"]
​
console.log(vehiculos[2])
​
​
​
​
//if,else if, else
if(palabras == "Aguante escribir codigo") {
    console.log("Genial")
}
else if (palabras == "odio escribir codigo"){
    console.log("Genial 2")
}
else
{
    console.log("Mal")
}
​
​
​
let numero = 4
let numero2 = 3
//validaciones en el if
if(numero != "3") //!= significa "diferente de"
{
    console.log("Es diferente de 3")
}
if(numero === "4") //valida el valor y el tipo de dato
{
    console.log("Es String")
}
if(numero === 4)
{
    console.log("Es entero")
}
if(+numero === 4) //+ delante del dato le cambia el tipo a entero
{
    console.log("Cambia de String a entero")
}
if(numero2 > 4)
{
    console.log("Es mayor a 4")
}
else if(numero < 4)
{
    console.log("Es menor a 4")
}
else if(numero <= 4)
{
    console.log("Es menor o igual a 4")
}
else if(numero >= 4)
{
    console.log("Es mayor o igual a 4")
}
​
​
i = 0
​
//for
for(i = 0; i < 5 /*Se va a ejecutar 5 veces*/; i++ /*i++ Es equivalente a i+1*/)
{
    console.log(i+1); //i arranca en 0, por eso está como i+1 para que diga 1,2,3,4,5
}
​

let flag = false
i = 0


//do while (Se ejecutará una vez minimo)
do
{
​
i++
console.log("El numero es: " + i)
if(i==5)
{
    flag = true
}
​
​
}while(flag != true)
​
i = 0
//while (precondición, puede no ejecutarse ni una sola vez)
while(i!=5){
    console.log(i+1) 
    i++
}
​
console.log("Prueba")
​