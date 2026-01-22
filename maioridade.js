//crie um site que pergunte a idade do usuário e informese
//  ele é maior ou menor de idade (18 anos)
let idadetexto = prompt ("Digite sua idade?");
let idade = 18

 // verifique se o usuario esta usando números ou letras
 if (!idadetexto || idadetexto.trim() === ""){
    alert("Erro! por favor digite sua idade!");
 } else {
    idadetexto = idadetexto.trim();
    if(!/^\d+$/.test(idadetexto)){
        alert("Digite apenas números! ex.: 35");
    } else {
        let idade = parseInt (idadetexto);
    }
    //informe se ele é maior de (18 anos)
    if (idade <0 || idade >120){
        alert("idade inválida!");
    } else {
        if (idade>=18){
            alert ("Você é maior de idade! Pode pagar boletos");
        } else {
    //informe se ele é menor de 18 anos
        if (idade<=17){
            alert("você é menor de idade!");    
            } else {
            }
        }
    }
 }



