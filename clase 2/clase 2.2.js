import { restar, sumar, multiplicar, dividir } from "./clase 2.js"

const btnSuma = document.getElementById("btnSuma")
const btnResta = document.getElementById("btnResta")
const btnMult = document.getElementById("btnMult")
const btnDividir = document.getElementById("btnDividir")
const txtResultado = document.getElementById("resultado")
const num1 = document.getElementById("num1")
const num2 = document.getElementById("num2")

btnSuma.addEventListener("click", function() {
    txtResultado.textContent = sumar(parseInt(num1.value), parseInt(num2.value));
})
btnResta.addEventListener("click", function() {txtResultado.textContent = restar(parseInt(num1.value), parseInt(num2.value));});
btnMult.addEventListener("click", function() {txtResultado.textContent = multiplicar(parseInt(num1.value), parseInt(num2.value));})
btnDividir.addEventListener("click", function() {txtResultado.textContent = dividir(parseInt(num1.value), parseInt(num2.value));})




