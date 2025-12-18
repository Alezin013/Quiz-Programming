const questions = [ 
    {
        titleText: "(01/20) First Question:",
        question: "Which of this languages is used to style web pages?",
        answers: [
            { id: btnOption1, text: "HTML", correct: false },
            { id: btnOption2, text: "CSS", correct: true },
            { id: btnOption3, text: "JavaScript", correct: false },
            { id: btnOption4, text: "Python", correct: false }
        ]
    },
    {
        titleText: "(02/20) Second Question:",
        question: "Which data type is used to store text in most languages?",
        answers: [
            { id: btnOption1, text: "int", correct: false },
            { id: btnOption2, text: "boolean", correct: false },
            { id: btnOption3, text: "float", correct: false },
            { id: btnOption4, text: "string", correct: true }
        ]
    },
    {
        titleText: "(03/20) Third Question:",
        question: "What does API stand for?",
        answers: [
            { id: btnOption1, text: "Application Programming Interface", correct: true },
            { id: btnOption2, text: "Advanced Programming Interface", correct: false },
            { id: btnOption3, text: "Applied Protocol Interaction", correct: false },
            { id: btnOption4, text: "Added Program Interconnect", correct: false }
        ]
    },
    {
        titleText: "(04/20) Fourth Question:",
        question: "Which tag is used to create a hyperlink in HTML",
        answers: [
            { id: btnOption1, text: "<p>", correct: false },
            { id: btnOption2, text: "<a>", correct: true },
            { id: btnOption3, text: "<div>", correct: false },
            { id: btnOption4, text: "<span>", correct: false }
        ]
    },
    {
        titleText: "(05/20) Fifth Question:",
        question: "What does a boolean value represent?",
        answers: [
            { id: btnOption1, text: "True or False", correct: true },
            { id: btnOption2, text: "Numbers", correct: false },
            { id: btnOption3, text: "Text", correct: false },
            { id: btnOption4, text: "Arrays", correct: false }
        ]
    },
     {
        titleText: "(06/20) Sixth Question:",
        question: "What does the return statement do in a function?",
        answers: [
            { id: btnOption1, text: "Ends the program", correct: false },
            { id: btnOption2, text: "Creates a new variable", correct: false },
            { id: btnOption3, text: "Sends a value back to where the function was called", correct: true },
            { id: btnOption4, text: "Ends the program", correct: false }
        ]
    },
     {
        titleText: "(07/20) Seventh Question:",
        question: "Which command is used in Git to send commits to a remote repository?",
        answers: [
            { id: btnOption1, text: "git export", correct: false },
            { id: btnOption2, text: "git upload", correct: false },
            { id: btnOption3, text: "git send", correct: false },
            { id: btnOption4, text: "git push", correct: true }
        ]
    },
     {
        titleText: "(08/20) Eighth Question:",
        question: "What is the most efficient way to find a contact in a sorted contact list?",
        answers: [
            { id: btnOption1, text: "Asking a friend to look for you", correct: false },
            { id: btnOption2, text: "Rearranging the contacts in random order", correct: false },
            { id: btnOption3, text: "Using Binary Search", correct: true },
            { id: btnOption4, text: "Searching from top to bottom one by one", correct: false }
        ]
    },
     {
        titleText: "(09/20) Ninth Question:",
        question: "What is the purpose of an ‘if’ statement?",
        answers: [
            { id: btnOption1, text: "Define a function", correct: false },
            { id: btnOption2, text: "Make decisions based on conditions", correct: true },
            { id: btnOption3, text: "Store a list of values", correct: false },
            { id: btnOption4, text: "Repeat a task", correct: false }
        ]
    },
      {
        titleText: "(10/20) Tenth Question:",
        question: "Which SQL clause is used to filter rows after grouping?",
        answers: [
            { id: btnOption1, text: "HAVING", correct: true },
            { id: btnOption2, text: "ORDER BY", correct: false },
            { id: btnOption3, text: "WHERE", correct: false },
            { id: btnOption4, text: "GROUP FILTER", correct: false }
        ]
    },
      {
        titleText: "(11/20) Eleventh Question:",
        question: "What is the main purpose of using functions?",
        answers: [
            { id: btnOption1, text: "To create infinite loops", correct: false },
            { id: btnOption2, text: "To slow down the program", correct: false },
            { id: btnOption3, text: "To repeat code", correct: false },
            { id: btnOption4, text: "To organize and reuse code", correct: true }
        ]
    },
      {
        titleText: "(12/20) Twelfth Question:",
        question: "What does the operator + do when used with strings?",
        answers: [
            { id: btnOption1, text: "Concatenates them", correct: true },
            { id: btnOption2, text: "Reverses them", correct: false },
            { id: btnOption3, text: "Compares them", correct: false },
            { id: btnOption4, text: "Make a count with them", correct: false }
        ]
    },
      {
        titleText: "(13/20) Thirteenth Question:",
        question: "Which of the following is a backend framework?",
        answers: [
            { id: btnOption1, text: "React", correct: false },
            { id: btnOption2, text: "Django", correct: true },
            { id: btnOption3, text: "Tailwind", correct: false },
            { id: btnOption4, text: "Bootstrap", correct: false }
        ]
    },
      {
        titleText: "(14/20) Fourteenth Question:",
        question: "What is an arrow function?",
        answers: [
            { id: btnOption1, text: "HTML tag", correct: false },
            { id: btnOption2, text: "Array-only function", correct: false },
            { id: btnOption3, text: "JS function with =>", correct: true },
            { id: btnOption4, text: "Python pointer", correct: false }
        ]
    },
    {
        titleText: "(15/20) Fifteenth Question:",
        question: "What are arrow functions used for?",
        answers: [
            { id: btnOption1, text: "Store data in Python", correct: false },
            { id: btnOption2, text: "Replace HTML tags", correct: false },
            { id: btnOption3, text: "Make functions better understandable", correct: false },
            { id: btnOption4, text: "Shorter function syntax", correct: true }
        ]
    },
    {
        titleText: "(16/20) Sixteenth Question:",
        question: "What is object-oriented programming used for?",
        answers: [
            { id: btnOption1, text: "Write code faster", correct: false },
            { id: btnOption2, text: "Only create websites", correct: false },
            { id: btnOption3, text: "Organize code using objects", correct: true },
            { id: btnOption4, text: "Store numbers in arrays", correct: false }
        ]
    },
    {
        titleText: "(17/20) Seventeenth Question:",
        question: "What is an arrow function?",
        answers: [
            { id: btnOption1, text: "HTML tag", correct: false },
            { id: btnOption2, text: "Array-only function", correct: false },
            { id: btnOption3, text: "JS function with =>", correct: true },
            { id: btnOption4, text: "Python pointer", correct: false }
        ]
    },
    {
        titleText: "(18/20) Eighteenth Question:",
        question: "What are APIs used for?",
        answers: [
            { id: btnOption1, text: "Display graphics on screen", correct: false },
            { id: btnOption2, text: "Store files on a computer", correct: false },
            { id: btnOption3, text: "Allow programs to communicate", correct: true },
            { id: btnOption4, text: "Write HTML code", correct: false }
        ]
    },
    {
        titleText: "(19/20) Nineteenth Question:",
        question: "What is a class in programming?",
        answers: [
            { id: btnOption1, text: "Blueprints for objects", correct: true },
            { id: btnOption2, text: "Database tables", correct: false },
            { id: btnOption3, text: "Fantasy People", correct: false },
            { id: btnOption4, text: "Types of loops", correct: false }
        ]
    },
    {
        titleText: "(20/20) Twentieth Question:",
        question: "What is the hardest part of programming??",
        answers: [
            { id: btnOption1, text: "Install IDE", correct: false },
            { id: btnOption2, text: "Build the software", correct: false },
            { id: btnOption3, text: "Making coffee", correct: false },
            { id: btnOption4, text: "Debugging code", correct: true }
        ]
    },
]

const textElement = document.getElementById('titleText');
const questionElement = document.getElementById('question');
// usar os elementos já presentes no HTML (divs com ids btnOption1..4)
const option1Element = document.getElementById('btnOption1');
const option2Element = document.getElementById('btnOption2');
const option3Element = document.getElementById('btnOption3');
const option4Element = document.getElementById('btnOption4');
const optionElements = [option1Element, option2Element, option3Element, option4Element];

let currentQuestionIndex = 0;
let score = 0;
let pontuação = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    pontuação = 0;
    showQuestion();
}

function showQuestion() {
    const currentQuestion = questions[currentQuestionIndex];
    if (!currentQuestion) return;
    textElement.innerText = currentQuestion.titleText;
    questionElement.innerText = currentQuestion.question;

    // popular os elementos existentes com o texto das respostas e adicionar handlers
    currentQuestion.answers.forEach((answer, i) => {
        const container = optionElements[i];
        if (!container) return;
        const span = container.querySelector('span');
        if (span) span.textContent = answer.text;
        else container.textContent = answer.text;
        container.style.backgroundColor = '';
        container.style.color = '';
        container.dataset.answered = 'false';
        // substituir nó para garantir listeners limpos
        const newContainer = container.cloneNode(true);
        container.parentNode.replaceChild(newContainer, container);
        newContainer.addEventListener('click', () => selectAnswer(newContainer, answer.correct));
        optionElements[i] = newContainer;
    });
}

// Colore botão: verde se correto, vermelho se incorreto
function colorButton(el, correct) {
    if (!el) return;
    el.style.backgroundColor = correct ? '#4CAF50' : '#f44336';
    el.style.color = '#ffffff';
}

// Ao clicar em uma resposta: colore, incrementa pontuação se correta e avança
function selectAnswer(el, correct) {
    if (!el || !(el instanceof Element)) return;
    if (el.dataset.answered === 'true') return;
    colorButton(el, Boolean(correct));
    el.dataset.answered = 'true';
    if (correct) pontuação++;
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex >= questions.length) {
            // mostra mensagem final conforme solicitado
            textElement.innerText = 'Congratulations, you completed the quiz!';
            questionElement.innerText = 'Your final score is ' + pontuação + '/' + questions.length;
            // esconder as demais opções e mostrar apenas btnOption1 como Return
            optionElements.forEach((el, idx) => {
                if (!el) return;
                const parent = el.parentNode;
                if (!parent) return;
                if (idx === 0) {
                    // garantir que a caixa do primeiro botão esteja visível
                    parent.style.display = '';
                    // substituir o elemento interno para limpar listeners
                    const newInner = el.cloneNode(true);
                    parent.replaceChild(newInner, el);
                    // colocar texto Return
                    const span = newInner.querySelector('span');
                    if (span) span.textContent = 'Return';
                    else newInner.textContent = 'Return';
                    // garantir id e listener; deixar estilo para o CSS existente aplicar
                    newInner.id = 'btnOption1';
                    newInner.addEventListener('click', () => { window.location.href = 'home.html'; });
                    optionElements[0] = newInner;
                } else {
                    // esconder as outras caixas
                    parent.style.display = 'none';
                }
            });
            return;
        }
        showQuestion();
    }, 600);
}

// iniciar automaticamente quando a página carregar
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startQuiz);
} else {
    startQuiz();
}