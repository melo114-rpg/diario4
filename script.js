document.addEventListener('DOMContentLoaded', () => {
    // 1. Seleciona os elementos do HTML
    const userInput = document.getElementById('user-input');
    const chatBox = document.getElementById('chat-box');
    const messageSound = document.getElementById('message-sound');
    const glitchSound = document.getElementById('glitch-sound');
    const glitchOverlay = document.getElementById('glitch-overlay');

    // Mapeamento de palavras-chave e respostas
    const responses = {
        'cachorro': {
            message: 'Cachorro... cachorro morde... cachorro mente? Meu irmão não gostava de cachorros...',
            character: 'S'
        },
        'mike': {
            message: 'MIKE NÃO ESTÁ AQUI. ELE ESTÁ COM FOME. ELE SEMPRE ESTÁ COM FOME.',
            character: 'M'
        },
        'morte': {
            message: 'A-h... não digite essa palavra. O diário fica confuso às vezes...',
            character: 'S'
        },
        'ella': {
            message: '... Ella está assistindo. Ela está em todos os lugares, em todas as casas, em todos os multiversos...',
            character: 'E'
        },
        'olá': {
            message: 'Olá. Quem é você? Você gosta de desenhar?',
            character: 'S'
        },
        // Adicione mais palavras-chave e respostas aqui!
    };

    // 2. Função para adicionar uma nova mensagem ao chat com efeito de digitação gradual
    function addMessage(message, type, character, isTypingEffect = false) {
        const messageElement = document.createElement('p');
        messageElement.classList.add('message', type);
        
        const initialsSpan = document.createElement('span');
        initialsSpan.classList.add('initials');
        initialsSpan.textContent = `${character}: `;
        
        messageElement.appendChild(initialsSpan);
        
        // CORREÇÃO: Cria um nó de texto para adicionar a mensagem
        const messageTextNode = document.createTextNode('');
        messageElement.appendChild(messageTextNode);
        
        chatBox.appendChild(messageElement);
        
        if (isTypingEffect) {
            let i = 0;
            const textContent = message;
            
            // Simula o efeito de digitação
            const typingInterval = setInterval(() => {
                if (i < textContent.length) {
                    messageTextNode.textContent += textContent.charAt(i);
                    i++;
                    chatBox.scrollTop = chatBox.scrollHeight;
                } else {
                    clearInterval(typingInterval);
                }
            }, 50);
        } else {
            // CORREÇÃO: Adiciona o texto da mensagem diretamente
            messageTextNode.textContent = message;
        }

        chatBox.scrollTop = chatBox.scrollHeight;
        messageSound.play();
    }

    // 3. Função para reiniciar o chat após o glitch
    function restartChat() {
        glitchOverlay.classList.add('active');
        glitchSound.play();
        setTimeout(() => {
            chatBox.innerHTML = '';
            addMessage('Olá, você está aí? Eu estou desenhando... O que você está fazendo?', 'bot-message', 'S');
            glitchOverlay.classList.remove('active');
        }, 2000);
    }

    // 4. Função principal que processa o input
    function processInput() {
        let userText = userInput.value.trim().toLowerCase();
        
        if (userText === '') return;

        // CORREÇÃO: Adiciona a mensagem do jogador sem chamar o som aqui, pois a função addMessage já faz isso.
        addMessage(userText, 'user-message', 'Você', false);

        // Limpa o campo de entrada
        userInput.value = '';

        // Procura por palavras-chave que causam o glitch
        if (userText.includes('mya') || userText.includes('aym')) {
            setTimeout(restartChat, 500);
            return;
        }

        // Procura por outras palavras-chave
        let foundMatch = false;
        for (const keyword in responses) {
            if (userText.includes(keyword)) {
                foundMatch = true;
                const responseData = responses[keyword];
                
                setTimeout(() => {
                    addMessage(responseData.message, 'bot-message', responseData.character, true);
                }, 1000);
                
                break;
            }
        }

        // Resposta padrão se nenhuma palavra-chave for encontrada
        if (!foundMatch) {
            setTimeout(() => {
                addMessage("Não entendi o que você disse. O diário fica confuso às vezes...", 'bot-message', 'S', true);
            }, 1000);
        }
    }

    // 5. Adiciona o Event Listener que vai "ouvir" a tecla 'Enter'
    userInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            processInput();
        }
    });
});