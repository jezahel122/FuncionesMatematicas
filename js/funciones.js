function funcion(event){
    //no recargar automaticamente la pagina
    event.preventDefault();

    //obtenemos le valor del imput en us na variable local
    //local
    let numero = document.getElementById("numero").value;
    //calculo la raiz cuadrada del numero mediante la funcion Math.sqrt()
    var resultado = Math.sqrt (numero);
    //calculo del seno de un numero
    var resultado2 = Math.sin(resultado);
    //Elevar un numero a la potencia
    var resultado3 = Math.pow(resultado2, 3);
    //muestro el resultado en el elemento con id resultado
    document.getElementById("resultado").innerHTML = "La raiz del numero " + numero + " es: " + resultado 
    + "<br> El seno del resultado de la raiz es: " + resultado2 + 
    "<br> Resultado del valor elevado al cubo es " + resultado3;

}