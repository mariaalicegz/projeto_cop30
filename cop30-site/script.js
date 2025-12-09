document.addEventListener('DOMContentLoaded', function() {
    // Seleciona todos os inputs de rádio com o nome 'btnradio'
    const radioInputs = document.querySelectorAll('.btn-check[name="btnradio"]');
    
    // Para cada botão de rádio, adicione um ouvinte de mudança (change)
    radioInputs.forEach(input => {
        input.addEventListener('change', function() {
            // Verifica se o rádio atual está selecionado
            if (this.checked) {
                
                // 1. Constrói o ID do conteúdo alvo (ex: 'btnradio1' + '-content')
                const targetId = this.id + '-content'; 

                // 2. Remove a classe 'active' de TODOS os conteúdos
                const allContents = document.querySelectorAll('.plano-tab');
                allContents.forEach(content => {
                    content.classList.remove('active');
                });
                
                // 3. Adiciona a classe 'active' APENAS ao conteúdo alvo
                const targetContent = document.getElementById(targetId);
                if (targetContent) {
                    targetContent.classList.add('active');
                }
            }
        });
    });
    
    // Dispara o evento 'change' no botão inicialmente marcado (btnradio1) para garantir
    // que o conteúdo 'btnradio1-content' esteja visível ao carregar a página.
    const checkedRadio = document.querySelector('.btn-check[name="btnradio"]:checked');
    if (checkedRadio) {
        checkedRadio.dispatchEvent(new Event('change'));
    }
});

/*------------------------------------------------*/

const openButtons = document.querySelectorAll('.open-modal');

openButtons.forEach(button => {
    button.addEventListener('click', () => {
        const modalId = button.getAttribute('data-modal');
        const modal = document.getElementById(modalId);

        modal.showModal();
    });
});

const closeButtons = document.querySelectorAll('.close-modal');

closeButtons.forEach(button => {
    button.addEventListener('click', () => {
         const modalId = button.getAttribute('data-modal');
          const modal = document.getElementById(modalId);

          modal.close();
    });
});



/*----------------------------------------------------------------------------------------------------------------*/
/*script para o formulário de cadastro*/


function validarFormulario(evento) {
    // Impede o envio padrão do formulário (que recarregaria a página)
    evento.preventDefault(); 
    
    // Pega o elemento onde a mensagem de erro será exibida (você deve adicioná-lo ao HTML)
    const mensagemErro = document.getElementById('mensagem-erro');
    
    // Limpa a mensagem de erro anterior
    mensagemErro.textContent = '';
    
    // 1. Coleta dos Dados
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const genero = document.getElementById('genero').value;
    const lgpd = document.getElementById('lgpd').checked;
    
    // Coleta todos os checkboxes de interesse selecionados
    const interessesSelecionados = document.querySelectorAll('input[name="interesses"]:checked').length;

    let erros = [];

    // --- 2. Regras de Validação ---
    
    // Validação de Nome (e-mail e gênero já têm o atributo 'required' no HTML,
    // mas vamos adicionar validação extra)
    if (nome.length < 3) {
        erros.push("O campo Nome deve ter pelo menos 3 caracteres.");
    }

    // Validação de E-mail (formato básico)
    // Expressão regular simples para verificar a presença de @ e .
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        erros.push("O E-mail inserido não é válido.");
    }
    
    // Validação de Gênero (já que o primeiro option é "Selecione")
    if (genero === "") {
        erros.push("Por favor, selecione um Gênero.");
    }
    
    // Validação de Interesses (Exige que pelo menos 1 interesse seja selecionado)
    if (interessesSelecionados === 0) {
        erros.push("Selecione pelo menos uma Área de interesse.");
    }
    
    // Validação da LGPD (Obrigatória)
    if (!lgpd) {
        erros.push("É obrigatório aceitar a Política de Privacidade (LGPD).");
    }

    // --- 3. Resultado da Validação ---
    
    if (erros.length > 0) {
        // Se houver erros, exibe a lista de erros e PARA o envio
        
        // Converte a lista de erros em uma string formatada
        mensagemErro.innerHTML = "<h4> Erros de Validação:</h4>" + erros.map(erro => `<li>${erro}</li>`).join('');
        
        return false; // Indica que a validação falhou
    } else {
        // Se a validação for bem-sucedida
        
        // Se você não for enviar para um backend real, pode exibir uma mensagem de sucesso
        mensagemErro.innerHTML = "<h4>Cadastro realizado com sucesso!</h4>";
        mensagemErro.style.color = "green";
        
        // Você pode descomentar a linha abaixo para realmente enviar o formulário após a validação
        // evento.target.submit(); 
        
        // Opcional: Limpar o formulário
        evento.target.reset();

        return true; // Indica que a validação foi bem-sucedida
    }
}

// 4. Anexar o evento de 'submit' ao formulário
window.onload = function() {
    const form = document.getElementById('cadastro');
    // Adiciona o 'listener' que chama a função validarFormulario quando o formulário é enviado
    form.addEventListener('submit', validarFormulario);
};

//Modo noturno

function alternarModoNoturno() {
    // 1. Seleciona o corpo (body) do documento
    const body = document.body;

    // 2. Alterna a classe 'modo-noturno' no body
    // Se a classe existe, ela é removida; se não existe, é adicionada.
    body.classList.toggle('modo-noturno');

    // Opcional: Altera o texto do botão
    const botao = document.getElementById('alternarModo');
    if (body.classList.contains('modo-noturno')) {
        botao.textContent = "Modo Diurno";
    } else {
        botao.textContent = "Modo Noturno";
    }
}

// 3. Anexa o evento de clique ao botão
document.getElementById('alternarModo').addEventListener('click', alternarModoNoturno);