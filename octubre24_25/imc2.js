function imc(a,p)
{
    let imc=p/(a*a);
    let tipo="";
    if(imc<=40){
        if(imc<=35){
            tipo="OBESIDAD MEDIA";
        } else if(imc>=30){
            tipo="OBESIDAD LEVE";
        } else if(imc>=25){
            tipo="SOBREPESO";
        } else if(imc>=18.5){
            tipo="NORMAL";
        } else{
            tipo="BAJO PESO";
        }
    } else {
        tipo="OBESIDAD MÓRBICA."
    }

    let respuesta="El imc es "+imc.toFixed(2)+" "+tipo;
    return respuesta;
}

let p = parseInt(prompt("Ingrese su peso: "));
let a = parseFloat(prompt("Ingrese su altura: "));
alert(imc(a,p));