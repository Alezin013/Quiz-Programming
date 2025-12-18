"use strict";

const username = document.getElementById('usernameText');
// selecionar pelo nome da classe (o botão não tem id no HTML)
const btnEnter = document.querySelector('.btn-one');

if (btnEnter) {
    btnEnter.addEventListener('click', (e) => {
        // se existir o campo username, validar conteúdo antes do redirect
        const name = username ? username.value.trim() : '';
                if (username) {
                    if (name.length >= 3) {
                        // válido -> redireciona e passa o username via query string
                        window.location.href = 'start.html?username=' + encodeURIComponent(name);
            } else {
                // inválido -> feedback simples e foco no campo
                alert('Please, insert a username with at least 3 characters.');
                username.focus();
            }
        } else {
            // se o campo não existir por alguma razão, faz o fallback e redireciona
            window.location.href = 'start.html';
        }
    });
} else {
    // debug leve caso o botão não seja encontrado
    console.warn('Botão .btn-one não encontrado — clique não registrado.');
}

        document.addEventListener('DOMContentLoaded', function() {
            const h1 = document.querySelector('.typewriter');
            if (!h1) return;
            const fullText = h1.textContent.trim();
            // prepare the elements
            h1.textContent = '';
            h1.setAttribute('aria-live', 'polite');
            const textSpan = document.createElement('span');
            textSpan.className = 'typing-text';
            // preserve spaces
            textSpan.style.whiteSpace = 'pre';
            h1.appendChild(textSpan);
            const caret = document.createElement('span');
            caret.className = 'caret';
            caret.setAttribute('aria-hidden', 'true');
            h1.appendChild(caret);

            let i = 0;

            // tenta obter as variáveis CSS --img-duration e --img-delay para sincronizar
            const rootStyles = getComputedStyle(document.documentElement);
            const cssDuration = rootStyles.getPropertyValue('--img-duration').trim() || '2000ms';
            const cssDelay = rootStyles.getPropertyValue('--img-delay').trim() || '200ms';

            // converte strings como '2000ms' ou '2s' para milissegundos
            function parseTimeToMs(timeStr){
                if(!timeStr) return 2000;
                timeStr = timeStr.trim();
                if(timeStr.endsWith('ms')) return parseFloat(timeStr);
                if(timeStr.endsWith('s')) return parseFloat(timeStr) * 1000;
                return parseFloat(timeStr);
            }

            const totalDuration = parseTimeToMs(cssDuration);
            const startDelay = parseTimeToMs(cssDelay);

            // calcular speed para que o texto completo apareça dentro de totalDuration
            // reserva 80% do tempo para digitação e 20% para "respiração" final — ajuste se quiser
            const typingWindow = Math.max(200, totalDuration * 0.9);
            const speed = Math.max(10, typingWindow / Math.max(1, fullText.length));

            function typeNext() {
                if (i < fullText.length) {
                    textSpan.textContent += fullText.charAt(i);
                    i++;
                    setTimeout(typeNext, speed);
                } else {
                    // concluído — nothing else
                }
            }

            // Iniciar após o mesmo delay da animação da imagem
            setTimeout(typeNext, startDelay);
        });