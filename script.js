// Questões do Quiz
const questions = [
    {
        question: "Qual o melhor amigo do Bob Esponja?",
        options: ["Patrick", "Lula Molusco", "Seu Sirigueijo", "Gary"],
        answer: 0
    },
    {
        question: "Qual é o nome do restaurante onde Bob Esponja trabalha?",
        options: ["Krusty Krab", "Chum Bucket", "Burguer King", "Bikini Bar"],
        answer: 0
    },
    {
        question: "Qual o nome do chefe do Bob Esponja?",
        options: ["Lula Molusco", "Plankton", "Seu Sirigueijo", "Gary"],
        answer: 2
    },
    {
        question: "Qual animal é o Gary?",
        options: ["Caranguejo", "Peixe", "Lesma", "Caracol"],
        answer: 3
    },
    {
        question: "Quem é o vizinho que não gosta do Bob Esponja?",
        options: ["Patrick", "Lula Molusco", "Plankton", "Sandy"],
        answer: 1
    },
    {
        question: "Onde Bob Esponja mora?",
        options: ["Num abacaxi", "Num coco", "Num navio", "Num castelo"],
        answer: 0
    },
    {
        question: "Qual é o nome da cidade onde Bob Esponja vive?",
        options: ["Atlantis", "Fenda do Bikini", "Bikini Atoll", "Sandy Town"],
        answer: 1
    },
    {
        question: "Quem é o rival do Seu Sirigueijo?",
        options: ["Plankton", "Patrick", "Lula Molusco", "Gary"],
        answer: 0
    },
    {
        question: "Qual é o prato principal do Siri Cascudo?",
        options: ["Hambúrguer de Siri", "Siri à milanesa", "Pizza", "Batata frita"],
        answer: 0
    },
    {
        question: "O que o Bob Esponja mais gosta de fazer?",
        options: ["Dormir", "Caçar água viva", "Nadar", "Cantar"],
        answer: 1
    },
    {
        question: "Qual o instrumento favorito do Lula Molusco?",
        options: ["Guitarra", "Flauta", "Clarinete", "Piano"],
        answer: 2
    },
    {
        question: "Quem costuma dizer 'Estou pronto!'?",
        options: ["Patrick", "Sandy", "Bob Esponja", "Plankton"],
        answer: 2
    },
    {
        question: "Qual o sonho do Plankton?",
        options: ["Ficar rico", "Conquistar Sandy", "Ser famoso", "Roubar a fórmula do hambúrguer"],
        answer: 3
    },
    {
        question: "Quem é a esquilo cientista do Texas que luta karate?",
        options: ["Sandy", "Lula Molusco", "Karen", "Pearl"],
        answer: 0
    },
    {
        question: "Como se chama o caracol de estimação do Bob Esponja?",
        options: ["Larry", "Jerry", "Gary", "Murray"],
        answer: 2
    }
];

let currentQuestion = 0;
let score = 0;
let errors = 0;
let userAnswers = [];
let username = "";

const userForm = document.getElementById("user-form");
const usernameInput = document.getElementById("username");
const startBtn = document.getElementById("start-btn");
const quizDiv = document.getElementById("quiz");
const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question-text");
const optionsDiv = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const resultDiv = document.getElementById("result");
const userResult = document.getElementById("user-result");
const performanceMessage = document.getElementById("performance-message");
const resultChartCanvas = document.getElementById("resultChart");

startBtn.addEventListener("click", () => {
    username = usernameInput.value.trim();
    if (username.length === 0) {
        usernameInput.focus();
        usernameInput.style.borderColor = "red";
        return;
    }
    userForm.classList.add("hidden");
    quizDiv.classList.remove("hidden");
    showQuestion();
});

function showQuestion() {
    nextBtn.disabled = true;
    questionNumber.textContent = `Questão ${currentQuestion + 1} de ${questions.length}`;
    questionText.textContent = questions[currentQuestion].question;
    optionsDiv.innerHTML = "";
    questions[currentQuestion].options.forEach((opt, idx) => {
        const btn = document.createElement("button");
        btn.textContent = opt;
        btn.classList.add("option-btn");
        btn.onclick = () => selectOption(idx, btn);
        optionsDiv.appendChild(btn);
    });
}

function selectOption(idx, btn) {
    Array.from(optionsDiv.children).forEach(b => b.classList.remove("selected"));
    btn.classList.add("selected");
    nextBtn.disabled = false;
    userAnswers[currentQuestion] = idx;
}

nextBtn.addEventListener("click", () => {
    const selected = userAnswers[currentQuestion];
    if (selected === undefined) return;
    if (selected === questions[currentQuestion].answer) {
        score++;
    } else {
        errors++;
    }
    currentQuestion++;
    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    quizDiv.classList.add("hidden");
    resultDiv.classList.remove("hidden");
    const percent = Math.round((score / questions.length) * 100);
    let msg = "";
    if (percent >= 80) {
        msg = "Muito bom, parabéns!";
    } else if (percent >= 50) {
        msg = "Bom";
    } else {
        msg = "Você não teve um bom desempenho, precisa melhorar";
    }
    userResult.innerHTML = `
        <b>Usuário:</b> ${username}<br>
        <b>Acertos:</b> ${score} <br>
        <b>Erros:</b> ${errors} <br>
        <b>Aproveitamento:</b> ${percent}%
    `;
    performanceMessage.textContent = msg;
    drawChart(score, errors);
}

function drawChart(acertos, erros) {
    const ctx = resultChartCanvas.getContext("2d");
    // Limpa o canvas
    ctx.clearRect(0, 0, resultChartCanvas.width, resultChartCanvas.height);

    // Dados
    const total = acertos + erros;
    const acertosAngle = (acertos / total) * 2 * Math.PI;
    const errosAngle = (erros / total) * 2 * Math.PI;

    // Pizza - Acertos (verde)
    ctx.beginPath();
    ctx.moveTo(150, 150);
    ctx.arc(150, 150, 100, -0.5 * Math.PI, acertosAngle - 0.5 * Math.PI);
    ctx.closePath();
    ctx.fillStyle = "#4caf50";
    ctx.fill();

    // Pizza - Erros (vermelho)
    ctx.beginPath();
    ctx.moveTo(150, 150);
    ctx.arc(150, 150, 100, acertosAngle - 0.5 * Math.PI, 1.5 * Math.PI);
    ctx.closePath();
    ctx.fillStyle = "#f44336";
    ctx.fill();

    // Legenda
    ctx.font = "15px Arial";
    ctx.fillStyle = "#4caf50";
    ctx.fillRect(20, 260, 20, 20);
    ctx.fillStyle = "#000";
    ctx.fillText("Acertos", 45, 275);

    ctx.fillStyle = "#f44336";
    ctx.fillRect(120, 260, 20, 20);
    ctx.fillStyle = "#000";
    ctx.fillText("Erros", 145, 275);
}