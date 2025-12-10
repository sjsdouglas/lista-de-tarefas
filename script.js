// SELETORES
botaoAddItem = document.getElementById('botaoAddItem');
inputItem = document.getElementById('inputItem');
divLista = document.querySelector('.lista');
ulLista = document.querySelector('.lista ul');
pItem = document.querySelector('.lista ul li p');
spanRemover = document.querySelector('.remover');
itemTeste = document.getElementById('pItem0');
botaoTema = document.getElementById('botaoTema');
body = document.body;
// EVENTO DE ADICIONAR ITEM
botaoAddItem.addEventListener('click', () => {
    let textoItem = inputItem.value;
    let qntdItens = ulLista.childElementCount;
    let liP = 
    `
    <li>
        <p id="pItem${qntdItens}">${textoItem}</p>
        <span class="remover" title="Remover ${textoItem}">❌</span>
    </li>
    `;
    if (itemTeste) itemTeste.parentElement.remove();
    inputItem.value = '';
    ulLista.innerHTML += liP;
});
// EVENTO DE CLICK DA LISTA
divLista.addEventListener('click', (event) => {
    let alvo = event.target;
    switch (alvo.tagName) {
        case 'P':
            // AÇÃO PARA RISCAR UM ITEM
            let decoracao = alvo.style.textDecoration;
            let spanRemover = alvo.nextElementSibling;
            if (decoracao == 'line-through') {
                alvo.style.textDecoration = 'none';
                alvo.style.color = 'black';
                spanRemover.style.visibility = 'hidden';
                spanRemover.style.opacity = '0';
            } else {
                alvo.style.textDecoration = 'line-through';
                alvo.style.color = 'gray';
                spanRemover.style.visibility = 'visible';
                spanRemover.style.opacity = '1';
            }
            break;
        case 'SPAN':
            // AÇÃO DE REMOVER ITEM
            ulLista.removeChild(event.target.parentElement);
            break;
    }
});
// EVENTOS DE TECLADO
document.addEventListener('keypress', (event) => {
    // Adiciona item ao pressionar ENTER
    if (inputItem === document.activeElement && event.key == 'Enter')
    botaoAddItem.click();
});
// MODO ESCURO
botaoTema.addEventListener('click', (event) => {
    event.target.textContent = body.classList.contains('modo-escuro') ? '🌑' : '🌞';
    event.target.title = body.classList.contains('modo-escuro') ? 'Ativar modo escuro' : 'Ativar modo claro';
    body.classList.toggle('modo-escuro');
});