let nombre = prompt("Digite su nombre:");
alert("Hola " + nombre + "!Bienvenido.");
let a= parseFloat(prompt("Digite su altura:"));
let p= parseInt(prompt("Digite su peso:"));
let imc= p/(a*a);



if(imc<=18.49){
    alert(imc.toFixed(2)+" Su peso es bajo");
}else if(imc>=18.49 && imc<=24.99){
     alert(imc.toFixed(2)+" Su peso es normal");
}else if(imc>=24.99 && imc<=29.99){
     alert(imc.toFixed(2)+" Sobrepeso");
}else if(imc>=29.99 && imc<=34.99){
     alert(imc.toFixed(2)+" Obesidad leve");
}else if(imc>=34.99 && imc<=39.99){
    alert(imc.toFixed(2)+" Obesidad media");
}else if(imc>=39.99 && imc<=40){
     alert(imc.toFixed(2)+" Obesidad mórbida");
}