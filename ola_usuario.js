
//crie um site que receba o nome do usuáriolet usuário = prompt ("Digite seu nome de usuário");
//no corpo do site

//crie um site que receba o nome do usuário
let nome = prompt("Digite o seu nome");

if (nome && nome.trim() !== ""){//trim: retira espaço no inicio e no final
    //mostre "olá [nomedousuario]! bem vindo ao meu site." no corpo do site
    document.writeln(`Olá, ${nome}! Bem-vindo ao meu site.`);
} else {
    document.writeln(`Olá, visitante! bem-vindo ao meu site.`);
}
/*if condicao{
} else {
    }*/

