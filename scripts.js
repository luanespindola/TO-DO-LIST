/* função que vai puxar do input ao clicar no botao */
function adicionarTarefa(){
    const adicionarTarefa = document.querySelector("input").value
    
    const li = document.createElement("li")
    li.innerHTML = adicionarTarefa 
    document.querySelector("ul").appendChild(li)

    document.querySelector('input').value = ''

    novoItem.appendChild(botaoExcluir);


    const botaoExcluir = document.createElement('button');
          botaoExcluir.textContent = 'Excluir';

          btnExcluir.onclick = function() {
                this.parentElement.remove();

}

    novoItem.appendChild(botaoExcluir);
}






