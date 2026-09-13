// =================================================================================
// PONTO DE CONFIGURAÇÃO PRINCIPAL
// =================================================================================

// COLE AQUI A URL GERADA PELO GOOGLE APPS SCRIPT
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbz3Ku9W4S5c3jOc7NZ3jtVVQLjk5-QnQrtkYNL5Z8lM288EFi-5zHcpC9uBc2Y9MYnfig/exec'; 

// =================================================================================
// ESTRUTURA DAS PERGUNTAS DO FORMULÁRIO
// =================================================================================

const surveyQuestions = [
    {
        id: 'faixaIdade',
        type: 'single-choice',
        text: 'Qual sua faixa de idade?',
        options: [
            { value: 'menor18', label: 'Menos de 18 anos' },
            { value: '18a24', label: '18 a 24 anos' },
            { value: '25a34', label: '25 a 34 anos' },
            { value: '35a44', label: '35 a 44 anos' },
            { value: 'mais45', label: '45 anos ou mais' }
        ]
    },
    {
        id: 'ocupacaoPrincipal',
        type: 'single-choice',
        text: 'Qual sua ocupação principal?',
        options: [
            { value: 'estudante', label: 'Estudante' },
            { value: 'profissional_ti', label: 'Profissional da área de Tecnologia (TI)' },
            { value: 'profissional_outra_area', label: 'Profissional de outra área' },
            { value: 'nao_trabalha_estuda', label: 'Não estou trabalhando/estudando no momento' }
        ]
    },
    {
        id: 'usoPrincipal',
        type: 'single-choice',
        text: 'Para que você mais usa o computador?',
        options: [
            { value: 'jogos', label: 'Jogos (seja por diversão ou para competir)' },
            { value: 'trabalho_estudo', label: 'Trabalho / Estudo (documentos, planilhas, etc.)' },
            { value: 'criacao_conteudo', label: 'Criação de Conteúdo (edição de vídeo/imagem, etc.)' },
            { value: 'uso_dia_a_dia', label: 'Uso do dia a dia (navegar na internet, ver filmes, etc.)' }
        ]
    },
    {
        id: 'nivelConhecimento',
        type: 'scale',
        text: 'De 1 a 5, qual o seu nível de conhecimento sobre as peças que compõem um computador?',
        options: [
            { value: '1', label: '1 - Iniciante (Não conheço bem as peças)' },
            { value: '2', label: '2 - Básico (Sei o que são as peças principais)' },
            { value: '3', label: '3 - Intermediário (Consigo comparar modelos)' },
            { value: '4', label: '4 - Avançado (Monto meus próprios PCs)' },
            { value: '5', label: '5 - Especialista (Trabalho ou tenho conhecimento profundo)' }
        ]
    },
    {
        id: 'fontePesquisa',
        type: 'multiple-choice',
        text: 'Quando você decide comprar um produto novo de tecnologia, onde você geralmente pesquisa primeiro?',
        description: 'Pode marcar mais de uma opção.',
        options: [
            { value: 'youtube', label: 'Vídeos de análise no YouTube' },
            { value: 'sites', label: 'Sites e blogs de tecnologia' },
            { value: 'foruns', label: 'Fóruns (como Reddit, etc.)' },
            { value: 'lojas', label: 'Direto nos sites das lojas' },
            { value: 'amigos', label: 'Peço indicação para amigos' }
        ]
    },
    {
        id: 'rankingFatores',
        type: 'ranking',
        text: 'Ao escolher um novo produto, organize os fatores abaixo do MAIS importante para o MENOS importante.',
        description: 'Pressione e arraste para reordenar.',
        options: [
            { value: 'preco', label: 'O preço do produto' },
            { value: 'desempenho', label: 'O desempenho / a qualidade' },
            { value: 'custoBeneficio', label: 'O custo-benefício (equilíbrio)' },
            { value: 'marca', label: 'A reputação da marca' },
            { value: 'avaliacoes', label: 'As avaliações de outros compradores' }
        ]
    },
    {
        id: 'dificuldadeComparacao',
        type: 'scale',
        text: 'Após olhar para a tabela abaixo, responda: De 1 a 5, quão difícil você acha comparar esses dois produtos apenas com base nessas informações?',
        description: `
            <table class="spec-table">
                <thead>
                    <tr><th>Especificação Técnica</th><th><strong>Placa de Vídeo A</strong></th><th><strong>Placa de Vídeo B</strong></th></tr>
                </thead>
                <tbody>
                    <tr><td><strong>Arquitetura</strong></td><td>Ampere</td><td>Polaris</td></tr>
                    <tr><td><strong>CUDA Cores / Shaders</strong></td><td>3584</td><td>2304</td></tr>
                    <tr><td><strong>Boost Clock</strong></td><td>1777 MHz</td><td>1340 MHz</td></tr>
                    <tr><td><strong>Memória de Vídeo</strong></td><td>12 GB GDDR6</td><td>8 GB GDDR5</td></tr>
                    <tr><td><strong>Interface da Memória</strong></td><td>192-bit</td><td>256-bit</td></tr>
                    <tr><td><strong>TDP (Consumo)</strong></td><td>170W</td><td>185W</td></tr>
                </tbody>
            </table>`,
        options: [
            { value: '1', label: '1 - Muito Fácil' },
            { value: '2', label: '2 - Fácil' },
            { value: '3', label: '3 - Razoável' },
            { value: '4', label: '4 - Difícil' },
            { value: '5', label: '5 - Muito Difícil' }
        ]
    },
    {
        id: 'rankingDificuldades',
        type: 'ranking',
        text: 'Organize os desafios abaixo do MAIS difícil para o MENOS difícil ao pesquisar um novo equipamento.',
        description: 'Pressione e arraste para reordenar.',
        options: [
            { value: 'excessoOpcoes', label: 'O excesso de opções no mercado' },
            { value: 'tecniques', label: 'As informações técnicas complicadas' },
            { value: 'confiabilidade', label: 'Achar análises confiáveis e imparciais' },
            { value: 'compatibilidade', label: 'Saber se as peças de um PC são compatíveis' },
            { value: 'marketing', label: 'A propaganda exagerada das marcas' }
        ]
    },
    {
        id: 'arrependimentoCompra',
        type: 'single-choice',
        text: 'Você já se sentiu inseguro ou se arrependeu de uma compra de tecnologia por sentir que não tinha a informação correta?',
        options: [
            { value: 'sim', label: 'Sim' },
            { value: 'nao', label: 'Não' },
            { value: 'nao_lembro', label: 'Não me lembro' }
        ]
    },
    {
        id: 'utilidade',
        type: 'grid',
        text: 'De 1 a 5, quão útil você acha cada uma das funções abaixo?',
        description: 'Sendo 1 "Inútil" e 5 "Muito Útil".',
        options: [
            { value: 'formSugestao', label: 'Um formulário que sugere produtos com base no seu orçamento e uso' },
            { value: 'scoreCustoBeneficio', label: 'Uma pontuação de custo-benefício para cada produto' },
            { value: 'comparacaoSimples', label: 'Comparações com explicações simples do que cada item significa' },
            { value: 'verificadorCompatibilidade', label: 'Uma ferramenta que verifica a compatibilidade entre peças de um PC' },
            { value: 'glossario', label: 'Um glossário para explicar termos técnicos de maneira simples' }
        ]
    },
    {
        id: 'pedidoUnico',
        type: 'text',
        text: 'Se você pudesse pedir UMA única coisa para uma ferramenta que te ajuda a escolher algo novo de tecnologia, o que seria?',
        description: 'Ex: "Eu gostaria de uma IA integrada no site me ajudando a tirar dúvidas."'
    }
];

// =================================================================================
// LÓGICA DO FORMULÁRIO
// =================================================================================

const welcomePopup = document.getElementById('welcome-popup');
const thankYouPopup = document.getElementById('thank-you-popup');
const questionContainer = document.getElementById('question-container');
const startBtn = document.getElementById('start-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const questionText = document.getElementById('question-text');
const questionDescription = document.getElementById('question-description');
const questionOptions = document.getElementById('question-options');
const progressBar = document.getElementById('progress-bar');

let currentQuestionIndex = 0;
const surveyAnswers = {};

startBtn.addEventListener('click', startSurvey);
prevBtn.addEventListener('click', handlePreviousQuestion);
nextBtn.addEventListener('click', handleNextQuestion);

function startSurvey() {
    welcomePopup.classList.remove('active');
    questionContainer.style.display = 'block';
    showQuestion(currentQuestionIndex);
}

function updateProgressBar() {
    const progress = (currentQuestionIndex / (surveyQuestions.length - 1)) * 100;
    progressBar.style.width = `${progress}%`;
}

function updateButtonVisibility() {
    prevBtn.classList.toggle('hidden', currentQuestionIndex === 0);
}

function showQuestion(index) {
    updateProgressBar();
    updateButtonVisibility();
    const question = surveyQuestions[index];
    const savedAnswer = surveyAnswers[question.id];

    questionText.textContent = question.text;
    questionDescription.innerHTML = question.description || '';
    questionOptions.innerHTML = '';

    switch (question.type) {
        case 'single-choice':
        case 'scale':
            question.options.forEach(option => {
                const isChecked = savedAnswer === option.value ? 'checked' : '';
                questionOptions.innerHTML += `
                    <div>
                        <input type="radio" id="${option.value}" name="${question.id}" value="${option.value}" ${isChecked} required>
                        <label for="${option.value}" class="option-label">${option.label}</label>
                    </div>
                `;
            });
            break;
        case 'multiple-choice':
            question.options.forEach(option => {
                const isChecked = surveyAnswers[`${question.id}_${option.value}`] === 'sim' ? 'checked' : '';
                questionOptions.innerHTML += `
                    <div>
                        <input type="checkbox" id="${option.value}" name="${question.id}" value="${option.value}" ${isChecked}>
                        <label for="${option.value}" class="option-label">${option.label}</label>
                    </div>
                `;
            });
            break;
        case 'ranking':
             const savedOrder = question.options
                .map(opt => ({...opt, order: surveyAnswers[`${question.id}_${opt.value}`] || 999}))
                .sort((a, b) => a.order - b.order);

            savedOrder.forEach((option, i) => {
                questionOptions.innerHTML += `
                    <div class="ranking-item" draggable="true" data-value="${option.value}">
                        <span class="ranking-number">${i + 1}</span>
                        <span>${option.label}</span>
                    </div>
                `;
            });
            addDragAndDropListeners();
            break;
        case 'grid':
            let gridHtml = '<div class="grid-container">';
            question.options.forEach(option => {
                const subAnswer = surveyAnswers[`${question.id}_${option.value}`];
                gridHtml += `
                    <div class="grid-row">
                        <label class="grid-label">${option.label}</label>
                        <div class="grid-scale">
                `;
                for (let i = 1; i <= 5; i++) {
                    const isChecked = subAnswer == i ? 'checked' : '';
                    gridHtml += `
                        <div class="grid-radio-wrapper">
                            <input type="radio" id="${option.value}-${i}" name="${question.id}_${option.value}" value="${i}" ${isChecked} required>
                            <label for="${option.value}-${i}">${i}</label>
                        </div>
                    `;
                }
                gridHtml += `</div></div>`;
            });
            gridHtml += '</div>';
            questionOptions.innerHTML = gridHtml;
            break;
        case 'text':
            const isSkipped = savedAnswer === 'PREFERIU_NAO_RESPONDER';
            const textValue = isSkipped ? '' : (savedAnswer || '');
            questionOptions.innerHTML = `
                <textarea id="text-answer" class="text-input" placeholder="Sua resposta aqui..." rows="4">${textValue}</textarea>
                <div class="skip-option">
                    <input type="checkbox" id="skip-answer" ${isSkipped ? 'checked' : ''}>
                    <label for="skip-answer">Prefiro não responder</label>
                </div>
            `;
            const textArea = document.getElementById('text-answer');
            const skipCheckbox = document.getElementById('skip-answer');
            textArea.disabled = isSkipped;

            skipCheckbox.addEventListener('change', () => {
                textArea.disabled = skipCheckbox.checked;
                if (skipCheckbox.checked) textArea.value = '';
            });
            break;
    }
}


function handleNextQuestion() {
    if (!collectAnswer()) {
        alert('Por favor, responda à pergunta para continuar.');
        return;
    }

    currentQuestionIndex++;
    if (currentQuestionIndex < surveyQuestions.length) {
        showQuestion(currentQuestionIndex);
        nextBtn.textContent = (currentQuestionIndex === surveyQuestions.length - 1) ? 'Finalizar' : 'Próxima';
    } else {
        nextBtn.disabled = true;
        endSurvey();
    }
}

function handlePreviousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        showQuestion(currentQuestionIndex);
        nextBtn.textContent = 'Próxima';
    }
}

function collectAnswer() {
    const question = surveyQuestions[currentQuestionIndex];
    let answered = false;

    switch (question.type) {
        case 'single-choice':
        case 'scale':
            const selectedRadio = document.querySelector(`input[name="${question.id}"]:checked`);
            if (selectedRadio) {
                surveyAnswers[question.id] = selectedRadio.value;
                answered = true;
            }
            break;
        case 'multiple-choice':
            const checkedBoxes = document.querySelectorAll(`input[name="${question.id}"]:checked`);
            question.options.forEach(opt => {
                surveyAnswers[`${question.id}_${opt.value}`] = 'não';
            });
            checkedBoxes.forEach(box => {
                surveyAnswers[`${question.id}_${box.value}`] = 'sim';
            });
            answered = true;
            break;
        case 'ranking':
            const items = questionOptions.querySelectorAll('.ranking-item');
            items.forEach((item, index) => {
                const value = item.dataset.value;
                surveyAnswers[`${question.id}_${value}`] = index + 1;
            });
            answered = true;
            break;
        case 'grid':
            answered = true;
            question.options.forEach(option => {
                const selectedGridRadio = document.querySelector(`input[name="${question.id}_${option.value}"]:checked`);
                if (selectedGridRadio) {
                    surveyAnswers[`utilidade_${option.value}`] = selectedGridRadio.value;
                } else {
                    answered = false;
                }
            });
            break;
         case 'text':
            const textArea = document.getElementById('text-answer');
            const skipCheckbox = document.getElementById('skip-answer');
            if (skipCheckbox?.checked) {
                surveyAnswers[question.id] = 'PREFERIU_NAO_RESPONDER';
                answered = true;
            } else if (textArea?.value.trim() !== '') {
                surveyAnswers[question.id] = textArea.value.trim();
                answered = true;
            }
            break;
    }
    return answered;
}

async function endSurvey() {
    progressBar.style.width = '100%';
    questionContainer.style.display = 'none';
    thankYouPopup.classList.add('active');
    await sendDataToGoogleSheet();
}

async function sendDataToGoogleSheet() {
    const statusEl = document.getElementById('submit-status');
    const payload = JSON.stringify(surveyAnswers);

    try {
        const response = await fetch(SCRIPT_URL, {
            method: 'POST',
            redirect: 'follow',
            credentials: 'omit',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: payload,
        });

        const result = await response.json();
        if (!response.ok || result.status === 'error') {
            throw new Error(result.message || `HTTP ${response.status}`);
        }

        if (statusEl) statusEl.textContent = 'Respostas registradas na planilha.';
        console.log('Dados enviados para a planilha:', surveyAnswers);
    } catch (error) {
        console.error('Erro ao enviar respostas:', error);
        const queued = navigator.sendBeacon?.(
            SCRIPT_URL,
            new Blob([payload], { type: 'text/plain;charset=utf-8' })
        );

        if (statusEl) {
            statusEl.textContent = queued
                ? 'Não deu para confirmar o envio. Se a planilha não atualizar, recarregue e envie de novo.'
                : 'Não foi possível enviar. Recarregue a página e tente novamente.';
        }
    }
}

// --- Lógica de Drag and Drop para Ranking ---
function addDragAndDropListeners() {
    const items = questionOptions.querySelectorAll('.ranking-item');
    let draggedItem = null;

    items.forEach(item => {
        item.addEventListener('dragstart', () => {
            draggedItem = item;
            setTimeout(() => item.classList.add('dragging'), 0);
        });
        item.addEventListener('dragend', () => {
            if (!draggedItem) return;
            draggedItem.classList.remove('dragging');
            draggedItem = null;
            updateRankingNumbers();
        });
    });

    questionOptions.addEventListener('dragover', e => {
        e.preventDefault();
        const afterElement = getDragAfterElement(questionOptions, e.clientY);
        if (draggedItem) {
            if (afterElement == null) {
                questionOptions.appendChild(draggedItem);
            } else {
                questionOptions.insertBefore(draggedItem, afterElement);
            }
        }
    });
}

function getDragAfterElement(container, y) {
    const draggableElements = [...container.querySelectorAll('.ranking-item:not(.dragging)')];
    return draggableElements.reduce((closest, child) => {
        const box = child.getBoundingClientRect();
        const offset = y - box.top - box.height / 2;
        if (offset < 0 && offset > closest.offset) {
            return { offset: offset, element: child };
        } else {
            return closest;
        }
    }, { offset: Number.NEGATIVE_INFINITY }).element;
}

function updateRankingNumbers() {
    const items = questionOptions.querySelectorAll('.ranking-item');
    items.forEach((item, index) => {
        item.querySelector('.ranking-number').textContent = index + 1;
    });
}