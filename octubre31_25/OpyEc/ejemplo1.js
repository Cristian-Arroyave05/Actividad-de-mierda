function num(a, b, c) {

    if (a >= b && a >= c) {
        mayor= a;
    } else if (b >= a && b >= c) {
        mayor= b;
    } else {
        mayor= c;
    }

    let result = "El mayor es "+ mayor;
    return result;
}

let a = parseInt(prompt("Ingrese un número: "));
let b = parseInt(prompt("Ingrese un número: "));
let c = parseInt(prompt("Ingrese un número: "));

alert(num(a, b, c)); 