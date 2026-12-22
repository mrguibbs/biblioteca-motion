// The effect catalogue. fn = the real device name in the motion-editing engine (04 Editor Kit/engine/navy.js).
// text = on-screen copy the visitor can change; cue = the spoken words that trigger the effect.
export const CATS = [["all", "Todos"], ["texto", "Chamar atenção"], ["marca", "Citar uma ferramenta"], ["explica", "Explicar"], ["tela", "Mostrar uma tela"], ["numero", "Falar um número"], ["luz", "Dar brilho"], ["cta", "Pedir uma ação"]];
const f = (code, cat, name, fn, when, text, cue, tip) => ({ code, cat, name, fn, when, text, cue, tip });
export const FX = [
  f("DN-01", "texto", "Título atrás da cabeça", "stackHead", "Apresentar a ideia principal da cena.", "SUA IDEIA PRINCIPAL", "a ideia principal é", "Duas linhas curtas funcionam melhor. A cabeça cobre só um pedacinho das letras."),
  f("DN-02", "texto", "Texto de ponta a ponta", "fitSize + stackHead", "Abrir o vídeo com um número ou uma frase curta.", "3 ERROS", "três erros", "Use no máximo 10 letras. É ótimo para os primeiros segundos."),
  f("DN-03", "texto", "Barra de destaque", "barTag", "Marcar as palavras que a pessoa precisa guardar.", "todos os dias", "todos os dias", "Use uma por cena. Se tudo está em destaque, nada está."),
  f("DN-04", "texto", "Letreiro de fundo", "marquee", "Preencher o fundo com o tema da cena.", "REELS", "Reels", "Escolha uma palavra só. Ela é textura, não título."),
  f("DN-05", "texto", "Entrada com glitch", "glitchIn", "Dar impacto na última palavra da frase.", "AGORA", "agora", "Use de 3 a 5 vezes no vídeo inteiro."),
  f("DN-06", "texto", "Legenda em duas camadas", "captions", "Legendar a fala com uma palavra em destaque.", "palavra, hora", "", "Escreva quais palavras viram destaque. As outras seguem a sua fala sozinhas."),
  f("DN-08", "marca", "Logo 3D", "logoTile", "Mostrar a ferramenta quando você fala o nome dela.", "logo do Claude", "Claude", "Coloque o logo oficial na pasta de logos antes de pedir."),
  f("DN-09", "marca", "Logos em órbita", "orbit", "Citar várias ferramentas de uma vez.", "Claude, ChatGPT, tesoura, brilho", "essas ferramentas", "Quatro itens é o ideal. Eles passam por trás e pela frente de você."),
  f("DN-10", "marca", "Logo de vidro", "glassLogo", "Dar um ar premium para a ferramenta citada.", "logo do FFmpeg", "FFmpeg", "O vidro distorce o fundo, então fica melhor com cenário atrás."),
  f("DN-11", "marca", "Ícones 3D", "iconTile", "Ilustrar uma palavra que não tem logo.", "documento, microfone, tesoura", "roteiro, voz e edição", "Um ícone por palavra, cada um entrando na hora dela."),
  f("DN-12", "marca", "Linha de ícones", "iconRow", "Dizer para quem ou para o que serve.", "Aula, Podcast, Reels, YouTube", "serve para", "De 3 a 4 itens, com nomes de uma palavra."),
  f("DN-13", "explica", "Passo a passo", "flowPanel", "Explicar um processo em etapas.", "Roteiro, Gravação, Edição", "primeiro", "Use três passos. Cada um aparece quando você fala dele."),
  f("DN-14", "explica", "Checklist", "checklist", "Mostrar tarefas sendo concluídas.", "Transcrever a fala, Achar o rosto, Animar os textos, Mixar o som", "ele faz tudo", "Cada item ganha o check na palavra certa."),
  f("DN-15", "explica", "Lista com foco", "rowCard", "Enumerar itens e destacar o atual.", "Gancho, Conteúdo, Chamada", "são três partes", "O destaque acompanha a sua fala, item por item."),
  f("DN-16", "explica", "Camadas de vidro", "glassPlane", "Mostrar o que acontece por trás de algo.", "Áudio, Texto, Vídeo", "por trás disso", "Boa para explicar tecnologia sem complicar."),
  f("DN-17", "explica", "Linha do tempo", "timelineUI + cursor", "Falar de edição, cortes ou processo.", "CENA 1, CENA 2, CENA 3", "na edição", "O cursor pode clicar no trecho que você está comentando."),
  f("DN-18", "explica", "Antes e depois", "beforeAfter", "Comparar o jeito antigo com o novo.", "Vídeo parado → Vídeo com movimento", "em vez de", "A divisória vira na palavra da mudança."),
  f("DN-19", "tela", "Página real", "browserCard", "Mostrar um site, artigo ou repositório.", "github.com/mrguibbs/motion-editing-skill", "nesse site", "O Claude captura a página de verdade. Use só páginas públicas."),
  f("DN-20", "tela", "Lupa de vidro", "liquidGlass (lupa)", "Ler uma linha específica de uma página.", "a linha que cita FFmpeg e Whisper", "olha essa parte", "Combine com o efeito Página real."),
  f("DN-21", "tela", "Conversa com IA", "chatSim", "Mostrar um pedido e a resposta do Claude ou do ChatGPT.", "Crie 3 ideias de Reels para a minha loja.", "eu peço para o Claude", "Sai com a etiqueta ILUSTRAÇÃO, para ninguém achar que é um print."),
  f("DN-22", "tela", "Terminal", "terminal", "Ensinar algo que roda no Claude Code.", "Edite este vídeo com a skill motion-editing.", "cole este pedido", "Mostre só o comando que a pessoa precisa copiar."),
  f("DN-23", "tela", "Celulares ao lado", "phoneCard", "Mostrar um app ou o resultado no celular.", "print do seu app, print do resultado", "no aplicativo", "Mande os prints em pé. Eles ficam atrás dos seus ombros."),
  f("DN-24", "tela", "Notificação", "toast", "Avisar que algo chegou ou ficou pronto.", "Seu vídeo ficou pronto", "ficou pronto", "Se a mensagem for inventada, mantenha a etiqueta EXEMPLO."),
  f("DN-25", "numero", "Número que rola", "numberRoll", "Falar um número grande.", "+2.000 seguidores", "mais de dois mil", "Use só números reais. Se for um exemplo, peça a etiqueta EXEMPLO."),
  f("DN-26", "numero", "Anel de porcentagem", "ringMeter", "Mostrar uma porcentagem.", "72%", "setenta e dois por cento", "Fica no canto de cima, longe do rosto."),
  f("DN-27", "numero", "Barra de progresso", "progressPanel", "Mostrar algo sendo feito.", "EXPORTANDO", "está exportando", "Peça para a barra completar no fim da frase."),
  f("DN-28", "luz", "Placa de vidro", "liquidGlass", "Guardar uma frase importante na tela.", "Uma ideia por cena.", "anota isso", "Use uma frase curta. O fundo aparece distorcido pelo vidro."),
  f("DN-29", "luz", "Brilho que dá a volta", "neonTrace", "Dar vida a um painel ou cartão.", "Brilho que dá a volta", "olha isso", "Funciona junto com qualquer painel desta biblioteca."),
  f("DN-30", "luz", "Varredura de luz", "lightSweep", "Marcar uma virada de assunto.", "", "mas tudo mudou", "Use no máximo uma vez a cada 15 segundos."),
  f("DN-31", "luz", "Holofote", "spotlight", "Apontar para um ponto da tela.", "", "presta atenção aqui", "Escurece o resto do quadro, então use por pouco tempo."),
  f("DN-07", "cta", "Palavra 3D", "text3D", "Pedir o comentário no fim do vídeo.", "QUERO", "comenta quero", "Use a mesma palavra que a pessoa vai comentar."),
  f("DN-32", "cta", "Arquivo que destrava", "lockedFile", "Prometer um material e entregar no final.", "GUIA COMPLETO", "te mando o guia", "Mostre trancado no começo e destrave na chamada."),
];
export const RECIPES = [
  { name: "Dica rápida", text: "Um gancho, três passos e a chamada.", codes: ["DN-02", "DN-13", "DN-28", "DN-07"] },
  { name: "Tutorial de ferramenta", text: "O logo, a página e o pedido no Claude.", codes: ["DN-01", "DN-08", "DN-19", "DN-22", "DN-32"] },
  { name: "Antes e depois", text: "Compara, mostra o número e chama.", codes: ["DN-05", "DN-18", "DN-25", "DN-07"] },
];
export const INSTALL = `Configure este computador para editar vídeos com a skill motion-editing.
Primeiro, descubra o sistema operacional, o processador e o espaço livre (precisa de uns 5 GB) e adapte todos os comandos a eles.
Mostre cada comando antes de rodar, confira cada etapa e só avance quando ela passar. Não use nenhuma API paga e não publique nada.

1. Ambiente: no macOS ou Linux, use o terminal normal. No Windows, use o WSL2 com Ubuntu e faça tudo dentro dele, inclusive rodar o Claude Code. Se faltar o WSL2, me explique como instalar e pare aí.
2. Programas: instale FFmpeg, Node.js 22 ou maior, Python 3.12 (com venv e pip) e Git. Se algo pedir a minha senha, me passe o comando para eu rodar.
3. Estúdio: clone https://github.com/mrguibbs/motion-editing-skill.git e trabalhe dentro dessa pasta. Siga o SETUP.md, trocando os comandos que forem só de macOS pelos do meu sistema.
4. Python: crie o ambiente ~/.motion-studio/venv com Python 3.12, instale "04 Editor Kit/requirements.txt", instale o Chromium pelo Playwright (com as dependências de sistema no Linux ou WSL2) e baixe o modelo large-v3-turbo do Whisper.
5. Recorte do vídeo: clone https://github.com/PeterL1n/RobustVideoMatting.git em ~/.motion-studio/rvm/repo e baixe o rvm_mobilenetv3.pth (release v1.0.0) em ~/.motion-studio/rvm.
6. Recorte da capa: em ~/.motion-studio/bgrm, instale @imgly/background-removal-node e copie "04 Editor Kit/cover/cut.mjs" para lá.
7. Fontes: baixe Inter Display, Instrument Serif, Anton e JetBrains Mono com os nomes exatos de "02 References & Assets/fonts/README.md".
8. Logos: me pergunte de quais ferramentas eu falo e salve os logos oficiais em "02 References & Assets/logos/".
9. Teste: me peça um vídeo vertical curto, corte 5 segundos e rode transcrição, detecção de rosto e recorte. Apague só os arquivos de teste.

No final, mostre um checklist com as versões instaladas e o que não passou.`;
const q = s => `“${s}”`;
export function line(e, v = {}) {
  const text = (v.text ?? e.text).trim(), cue = (v.cue ?? e.cue).trim();
  return `${e.name} (${e.fn})` + (text ? `, com ${q(text)}` : "") + (cue ? `, quando eu falar ${q(cue)}` : "");
}
const me = d => [d.topic && `assunto: ${d.topic}`, d.handle && `perfil: @${d.handle.replace(/^@/, "")}`, d.word && `palavra para comentar: ${d.word}`].filter(Boolean).join(" · ");
export function prompt(list, vals = {}, d = {}) {
  const many = list.length > 1, info = me(d);
  return `Edite o vídeo que está em "01 Raw Footage" com a skill motion-editing.\n` + (info ? `Meus dados: ${info}.\n` : "") +
    (many ? `Use estes efeitos, nesta ordem:\n${list.map((e, i) => `${i + 1}. ${line(e, vals[e.code])}`).join("\n")}\nSe eu não falar alguma dessas palavras no vídeo, escolha o melhor momento e me avise no plano.\n` : `Use este efeito: ${line(list[0], vals[list[0].code])}.\n`) +
    `Siga o estilo Deep Navy, não cubra o meu rosto e me mostre o plano de edição antes de montar.`;
}
