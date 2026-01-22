document.getElementById('calcularBtn').onclick = function (){
    let idade = prompt('Digite seu usuário');
    //criar variável usuário
    let anoAtual = 2026;
    let anoNascimento = anoAtual - idade;
    alert(`Bem-vindo ao meu site ${nomeUsuario}`);
};
 
//DOM: document object mode1

/*COMANDOS DOM PRINCIPAIS
document.gotElementById('id') - pega o elemento id
document.querySelector('.class) - pega primeiro com classe
document.querySelectorAll('tag') - pega todos os elementos
element.innerHTML = 'texto' - mudança de conteúdo HTML
element.onclick = function(){} - adiciona clique
*/
