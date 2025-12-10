
const perguntas = [
    "Ela tenta te tocar quando vocês estão conversando?",
    "Ela mantém contato visual prolongado durante as conversas?",
    "Ela ri das suas piadas, mesmo quando não são tão engraçadas?",
    "Ela encontra desculpas para passar tempo com você?",
    "Ela se inclina na sua direção quando você está falando?",
    "Ela responde rapidamente às suas mensagens?",
    "Ela pergunta sobre sua vida pessoal e interesses?",
    "Ela fica um pouco nervosa ou envergonhada perto de você?",
    "Ela compartilha detalhes pessoais ou segredos com você?",
    "Ela faz elogios sobre sua aparência ou personalidade?"
];

let perguntAtual = 0;
let pontos = 0;
let respostas = [];

window.addEventListener('DOMContentLoaded', function(){
    console.log("Sistema iniciado");
})
respostas = new Array(perguntas.length).fill(null);

configurarBotoes();
mostrarPerguntas()
mudarImg();