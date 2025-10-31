function num(a,b)
{
    let respuesta1=(a+b);
    let respuesta2=(a*b);
    let respuesta3=(a/b);
    tipo=""
    
if(respuesta1="+"){
    tipo="Su suma es:"


}else if(respuesta2="*"){
    tipo="Su multiplicacion es:"
}else if(respuesta3="/"){
    tipo="Su divicion es:"
}






    let respuesta="la operacion es "+respuesta1.toFixed(2)+" "+tipo;
    return respuesta;
    
}
let num = parseInt(prompt("Ingrese un numero:"));
let operadores=prompt("Ingrese uno de los siguintes caracteres, +, *, o /");