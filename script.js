const textArea = document.getElementById("input1");
const mainOutput = document.getElementById("main-output");
const screen = document.getElementById('screen');




let homeDir = document.createElement('div');
let currDir = "home";
let lineCount = 1;
let currHost = "pc-1";
let superUser = false;

let lineInfo = 'george@pc-1:~$'

const listOfDirs = [
    "Fall",
    "~",
    "..",
    "george",
    "poemas",
    "totally_not_porn",
    "no_idea",
]

const parentDir = {
    poemas: "home",
    Fall: "poemas",
    totally_not_porn: "home",
    no_idea: "home",
}

const totally_not_pornDir = [
    "thankyou.txt"
]

const poemasDir = [
    "Fall",
    "Acadaminuto4.txt",
    "Acadaminuto3.txt",
    "Fire.txt",
    "hieroglifo.txt",
    "vida.txt"
]

const homeListDir = [
    "poemas",
    "secret.txt",
    "totally_not_porn",
    "images",
    "no_idea",
    "help.txt",
]

const fallDir = [
    "fall.txt",
    "cidade.txt",
    "mari.txt",
    "carmen.txt",
    "bluepurplepink.txt",
    "cigana.txt",
    "agência.txt",
    "fimdoverao.txt",
    "apoesiamudou.txt",
]

const dirList = {
    home: homeListDir,
    poemas: poemasDir,
    totally_not_porn: totally_not_pornDir,
    no_idea: [],
    Fall: fallDir,
}


function teste(){

}





// textArea.value = "ls"

// textArea.addEventListener('keyup', logKey);
document.getElementById('input1').addEventListener('keyup', logKey);
textArea.value = "ls";

function logKey(e) {
    if (e.code == 'Enter'){
        
        processInput(e.target.value);

        newLine();
    }

};

function processInput(input) {
    wordlist = input.split(" ");
    console.log(wordlist[1]);
    let notImplementedMsg = `${wordlist[0]} not implemented, sorry.`
    switch (wordlist[0]) {
        case 'ls':
            ls(currDir, wordlist[1]);
            break;
        case 'cat':
            catTxt(wordlist[1]);
            break;
        case "clear":
            clearScreen();
            break;
        case "cd":
            changeDir(wordlist[1]);
            break;
        case "pwd":
            printMSG(currDir);
            break;
        case "su":
            changeSuperuser(wordlist[1]);
            break;
        case "sudo":
            printMSG(notImplementedMsg);
            break;
        case "tail":
            printMSG(notImplementedMsg);
            break;
        case "head":
            printMSG(notImplementedMsg);
            break;
        case "help":
            helpUser();
            break;
        case "exit":
            superUser = false;
            break;
        case "teste":
            teste();
            break
        default:
            throwError();
            break;
    }
}
function helpUser() {
        let newDiv = document.createElement('div');
        newDiv.className = "text-file";
        newDiv.innerHTML =
        `
        <p>Commands:</p>
        <p>ls - lists the contents of the current directory</p>
        <p>pwd - prints the current working directory</p>
        <p>cd - changes the current working directory (use cd + the name of the directory, separated by space. Eg: cd poemas)</p>
        <p>cd .. - changes the current working directory to its parent directory</p>
        <p>clear - clears the output screen</p>
        <p>cat - prints the contents of a file (use cat + the name of the directory, separated by space. Eg: cat secret.txt)</p>
        <p>help - displays this message </p>
        <p>*** This system is case-sensitive, i.e., capitalized and lowercase letters are treated as different ***</p>
        `;
        screen.append(newDiv)
}
function changeSuperuser(wordArg) {
    if (wordArg == undefined) {
        printMSG('To acquire superuser privileges, you must type "su" followed by the admin password.');
        return
    }
    if (wordArg != "carmen") {
        printMSG ("Sorry, password invalid");
        return;
    }
    superUser = true;
    printMSG("Welcome.");
}

function printMSG(msg){
    let newEl = document.createElement('p');
    newEl.innerHTML = msg;
    screen.append(newEl);
}

function changeDir(dirArg){
    if (dirArg == "..") {
        if (currDir == "home") {
            if (superUser) {
                printMSG(`Good try, but this is only a simulation. Sorry to break the 4th wall`);
                return
            } else {
                printMSG(`You do not have permission to perform this operation`);
                return
            }
            
        } else {
            dirArg = parentDir[currDir];
            currDir = dirArg;
            return
        }
        
    }


    let dirContent = dirList[currDir];
    
    if (dirContent.includes(dirArg) && listOfDirs.includes(dirArg)){
        if (dirArg == "totally_not_porn" && !superUser) {
            printMSG("You do not have permission to access this directory");
        } else {
            currDir = dirArg;
        }
        
    } else {
        throwError();
    }
}


function throwError(){
    printMSG(`Command or File invalid. Try typing help`);
}

function ls(currDir, wl) {
    let newDiv = document.createElement('div');
    newDiv.className = "dir";
    let dirContent = dirList[currDir];
    
    dirContent.forEach(item => {
        let pEl = document.createElement('p');
        pEl.innerText = item;
        newDiv.append(pEl);
    });
    if (currDir == "home" && wl == "-a") {
        if (!dirContent.includes(".firesecret.txt")){
            
            // homeListDir.push(".firesecret.txt");
            // homeListDir.push(".realsecret.txt");
            let pEl = document.createElement('p');
            pEl.innerText = ".firesecret.txt";
            newDiv.append(pEl);
            let pEl2 = document.createElement('p');
            pEl2.innerText = ".realsecret.txt";
            newDiv.append(pEl2);
        }
           
    }
    screen.append(newDiv);


    
};

function catTxt(txt) {
    let dirContent = dirList[currDir];
    if ((dirContent.includes(txt)) || (currDir == "home" && txt == ".firesecret.txt") ||
    (currDir == "home" && txt == ".realsecret.txt")) {
        let newDiv = document.createElement('div');
        newDiv.className = "text-file";
        newDiv.innerHTML = grabFile(txt);
        screen.append(newDiv);
    }
    else {

        throwError();
    }
    
}



function newLine() {
    
    let newInput = document.createElement('div');
    lineCount++;
    newInput.className = "line";
    
    lineInfo = `george@${currHost}:${currDir == "home" ? "~" : currDir }${superUser ? "#" : "$"}`
    let lineInfoEl = document.createElement('p');
    lineInfoEl.innerText = lineInfo;

    let newTextArea = document.createElement('input');
    newTextArea.className = 'input-text';
    newTextArea.id = 'input' + lineCount;
    newTextArea.setAttribute("spellcheck", "false");
    
    newTextArea.addEventListener('keyup', logKey);

    newInput.append(lineInfoEl);
    newInput.append(newTextArea);
    screen.append(newInput);
    
    currT = document.getElementById(newTextArea.id);

    currT.focus();

};

function clearScreen(){
    lineCount = 1;
    screen.replaceChildren();
}


function grabFile(filename) {
    switch (filename) {
        case "secret.txt":
            return secretText1;
        case "Acadaminuto4.txt":
            return cadamin4;
        case "help.txt":
            return helpTxt;
        case "Acadaminuto3.txt":
            return cadamin3;
        case "hieroglifo.txt":
            return hieroglifo;
        case "vida.txt":
            return vida;
        case "fall.txt":
            return fall;
        case "cidade.txt":
            return cidade;
        case "bluepurplepink.txt":
            return bluepurplepink;
        case "carmen.txt":
            return carmen;
        case "cigana.txt":
            return cigana;
        case "mari.txt":
            return mari;
        case "fimdoverao.txt":
            return fimdoverao;
        case "apoesiamudou.txt":
            return apoesiamudou;
        case "agência.txt":
            return agencia;
        case "Fire.txt":
            return fire;
        case ".firesecret.txt":
            return firesecret;
        case ".realsecret.txt":
            return realsecret;
        case "thankyou.txt":
            return thankyou;
        default:
            throwError();
            break;
    }
}

const realsecret = `<pre>
Well done. The password is the name of Samuca's love interest. Good luck!
</pre>`

const firesecret = `<pre>Léxico/Sintaxe – Quanto à sintaxe, poucas mudanças. Algumas observações abaixo.
Escolhas lexicais:
“Através do breu” - breu = escuro e derivado do petróleo, que alimenta a máquina da TV.
“do pretérito futuro” - além dos sons, porque remete à metalinguagem. Pensei também em “futuro do
pretérito”, porque é um passado que não se realizou, ou uma hipótese, mas quebra com a ideia do filme
ser uma gravação do passado. Não sei.
“o ilusionista” - ilusionista, além de mágico, tem em si a palavra luz. Ele manipula a luz.
“ensaia” - ensaiar também é sinônimo de “ter a intenção de”, e lembra “anseia”. Outros significados
aproveitados são “tentar sem saber se será bem sucedido” e “fingir”.
"fuga" - fugir ou o tipo de música *fugue, aproxima com fogo

“Fogo me assista” - obviamente para aproveitar o duplo sentido de assistir, mas também porque me
lembra me assusta. Pensei também em “Fogo me assiste”, mas aí eu perdia a aproximação com assusta.


Sonoridade:
recorrência de “r”s e “u”s – o som “r”, duro e explosivo, juntamente com o fechamento de “u” tentam
causar uma impressão de tristeza e violência.


Through the darkness[1] of future past[2] 
The magician[3] longs to see[4]. 
One chants[5] out between two worlds[6] 
Fire walk with me[7].

[1]Pelos acontecimentos trágicos, dor e violência e mistério
[2]O filme é uma gravação de um passado que só será assistido no futuro
[3]O diretor – David Lynch
[4]Espera ver – deseja, mas também espera para ver sua criação executada
[5]Alguém canta: twin perfect interpreta como “uma chance de escapar”, mas também tem a ideia de uma voz
que intermedia dois mundos e passa uma mensagem
[6]A TV e a realidade
[7]Twin perfect interpreta como a introdução de Bob no show ou a inserção de postes de eletricidade</pre>`

const helpTxt = "You don't need it."

const secretText1 = `<p>Sorry, this is not a secret.</p>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam fugiat omnis dolorum saepe corrupti ea ullam quidem eos quasi expedita, beatae necessitatibus deleniti eum. Nisi totam sequi illo corrupti consequatur vel. Impedit sint dolore porro ipsam ad magni tempore tempora autem laborum totam nostrum neque adipisci voluptatum et placeat sapiente dolor cumque, aliquid, maiores nulla fuga! Dolores, repudiandae tempore qui dolore ut adipisci laboriosam! Laudantium, quo. Architecto error ipsam deleniti ab, voluptatum possimus ea consequatur autem cupiditate, similique perferendis? Quas ad excepturi rerum dicta blanditiis. Porro illum, quibusdam ipsum, ullam, perspiciatis hic fugiat dolores adipisci accusantium suscipit dignissimos accusamus quasi?</p>` 

const cadamin4 = `<pre>A cada minuto te espero IV

A cada minuto te espero
a fala recordada
dura por toda a efermidade

"A cada minuto te espero"
assim, isolada, marca a diferência
outro adiamento
além de cada minuto esperado
e a distância do momento

O afastamento aumenta
na memória e na escrita
aqui não se ouve
o chiado beira-mar

A cada minuto te espero significar

Meu verso levado não retornará
Nunca mais o mesmo
Talvez nunca tenha sido

Agradeço o silêncio
de cada minuto de espera
que a ausência conta mais história
e o presente nunca houve</pre>`

const cadamin3 = `<pre>A cada minuto te espero 3

A cada minuto te espero
mas você sempre me remete
com promessas descompromissadas
ou um passado próspero remoto

Meu verso levado, é verdade,
não volta
Mas também nunca foi
E afinal, não é isso que importa?

A cada minuto te espero
e sua ausência presente
aceito sem jeito
e te esqueço pra funcionar

A cada minuto te espero significar
mas recebendo apenas silêncio
crio um sentido pra nossa história
e atribuo a você o meu</pre>`

const hieroglifo = `<pre>Errogrifo, Yellowgrifo, hielogrifo, hieroglifo

Fera alada
agarro em tua crina
(ou seria juba)
e, no entanto,
me escapa

Ao atentar à sua discrição
erro em meio às palavras
Garras, asas, dentes
Marcas, aspas, parênteses

manchas, máquinas
de significação, de sentido,
dourada como o sol contra o céu
azul do inverno

fez então asas
(nesse momento a seguro)
gelada
me queima as mãos
até que, enfim,
adentra a parede
de antiga pirâmide.
</pre>`

const vida = `<pre>VIDA

Estar
Na sala de estar da vida
Aguardando o jantar e
ser
Luz no céu
de uma estrela morta
que refletiu no olhar meu
querer
que você espelhasse
meus sentimentos e nunca 
esperar
que você me chamasse de vida
veio de surpresa, mas agora
deixar
deixar estar
esquecer
partir
sonhar

</pre>`

const fall = `<pre>FALL
(o cair das folhas)

Passado o inverno,
Fui entender o outono
Aquele frio estranho,
Que não incomodava
A não ser pelo fato de não incomodar

Passivo,
Assisti (a)o cair das folhas
Ai, o desfolhar...
Páginas e mais páginas viradas
Mas é só tirando a roupa
Que a gente vê a beleza
Nua e crua
Cruel e pura
A árvore, os galhos,
A estrutura

Diz que ter o quarto desarrumado
É aprendizado
É treinamento de sobrevivência ao caos
É andar com o tanque vazio,
Só no cheiro
E isso, a princípio,
Pode ser desespero,
A beira do precipício

Mas, acima de tudo,
Bagunça é pretexto para recreação
E conhecer por inteiro
O si mesmo
</pre>`

const cidade = `<pre>Ah, cidade...

Palavra cruzada
Cruzamentos
A cidade de repente
Se faz tão pequena
E eu
Conheço tanta gente
Mas sigo assim
Anônimo
Quero dizer, sem nome

Queria me chamar Gerônimo
Mas acho que não é bem isso
Traduzir sentimento
É negócio complicado

É que tá tudo tão estranho
Que eu nem arrisco um palpite
Quizás, quizás, quizás...
Descrevendo minha gagueira
Gagueja meu coração
(esse sim palpita)
Talvez assim consiga

Ah, cidade
Esse sol
Essa lucidez

Ah, cidade
Acidez
Se desse,
Eu doceria</pre>`

const bluepurplepink = `<pre>Blue, purple and pink

Every day the same picture,
The same blur
The train has left the station
A broken statue
A live statement of the sadness
Of the world

The unbearable truth expelled
Her from home
Because they preferred
The eyes wide shut
To believe
They were average
And Christian

So she danced
And a portrait she became
Feeding fantasies
Along the dances
Came the beat
And up and down she went
With each new promise
Of change
She moved again
And a cup of coffee saves the day
A fresh breeze comes in

The Autumn leaves
Nobody else in the room
I wonder what comes with the wind

She and I watched the sunset
Blue, purple and pink</pre>`

const carmen = `<pre>Blue, purple and pink

Every day the same picture,
The same blur
The train has left the station
A broken statue
A live statement of the sadness
Of the world

The unbearable truth expelled
Her from home
Because they preferred
The eyes wide shut
To believe
They were average
And Christian

So she danced
And a portrait she became
Feeding fantasies
Along the dances
Came the beat
And up and down she went
With each new promise
Of change
She moved again
And a cup of coffee saves the day
A fresh breeze comes in

The Autumn leaves
Nobody else in the room
I wonder what comes with the wind

She and I watched the sunset
Blue, purple and pink</pre>`

const cigana = `<pre>Carmen,
Minha deusa pós-moderna
Você me libertou
Da prisão de meu desejo
Me despiu de ilusões

Eu, que era guarda,
Fiz da cela minha vida
Mas foi só atrás das grades
Que eu vi a beleza escondida

Hoje, fora-da-lei
Eu respiro aliviado
Vejo um campo limpo
Sem caminho
Sem destino

Mas destituído de rumo
Ando a andar em círculos
Só te procurando,
Cigana,
Quando na verdade
É você quem sempre me encontra
E cada dia com você
É descobrir que não é você quem eu queria

E é você quem eu quero hoje.
</pre>`

const mari = `<pre>Ô Mari,
Ô marinheira,
Morando no navio

A saudade é sua companheira
E a gente não entende

Ô Mari,
Marinheira,
Só

Descasca batatas
E limpa o convés
Em vez de contar as horas
Os dias e semanas
Até que entre em outro porto
Partindo logo que tenha
Tudo a posto

Ô Mari,
Marinheira
Menina

Mas se se demora
A paixão te bate à porta
A aventura te chama
E uma lágrima mais contente
Te diz:
			“É o mar quem você ama”</pre>`


const fimdoverao = `<pre>O FIM DO VERÃO

Como uma guitarra sem corda,
Uma cigarra que acorda
E vendo o verão finito
Em cantar não se incomoda

O flagelo do não feito
A dor do não dito
Me afoga

O entender, sempre tardio,
Me derruba e me torna
Um ser de menos possibilidade
Mas, com certeza,
Com um pouco mais de história</pre>`

const apoesiamudou = `<pre>A POESIA MUDOU


I

A poesia mudou comigo
Com o mundo
Com tudo que era sagrado e colorido

A poesia foi-se por um tempo,
Deixando aquilo
Que era incompreensível
Um pouco mais bonito

Bonito.

Queria, acima de tudo, ser bonito
Fazer parte da beleza do mundo,
Nem que fosse por escrito

Mas, como eu disse,
A poesia mudou,
Ficou calada
E não era de se estranhar,
Pois quando se espera muito,
Desespera-se um pouco
Ganha-se quase nada

II



Passei a procurar um padrão
Um pai que me dissesse
Guarda, che bello!
Queria aprovação

Pôs-se, então, Pedro
Diante do portão,
Barrando o indigno
Por verso pobre,
Rima ausente,
Rima barata,
Tema carente

Era, pois, necessário
Ser muito mais que filho,
Era necessário ser mais que o pródigo
Era preciso ser o cristo

E assim não há poema que agüente.
 
III

Muda,
A poesia decidiu fazer o que podia:
Viveu em minha mente,
Viveu a minha vida

E foi assim que mudei,
Fui pra muito longe
Longe como nunca estive antes
E sonhei

Minha vida foi bonita
Como um poema
Sem grandes pretensões

Vivi, também, o amor mudo
Fui despedançando aos poucos
Como uma despedida,
E, sim, como uma dança
Mas, acima de tudo, caindo aos pedaços

Desconstruído ao som de Carmen
À La Traviatta,
Wagner e bombas da Segunda Guerra
Ao fundo
E, principalmente,
O cair das torres gêmeas.



IV


e dizem que o pós-moderno
vem antes do moderno
e é verdade e não é

a princípio celebrei a falta de sentido
o andar sem rumo tão sonhado
quando entrei no greyhound
a emancipação do mendigo
o elogio à loucura

mas chorei por aquilo que não vi
[aquele frio estranho
aquilo que só pode ser entendido
no último segundo
quanto não há mais volta
quando no aeroporto
a gente finge que não se importa

Sonhos de inverno, Minha Antonía

e a gente sente falta mesmo
do livreto de poemas
quando um poema era a resposta do universo
a inocência de William Blake
acho que fui o mais moderno que podia
o que resta agora?

V

Agência significa
A gente tem que fazer alguma coisa

Eu decidi
Que se tenho mesmo que decidir
Que seja uma coisa bonita
Sair da baleia
É falar de dentro dela

Não faço idéia do que seja certo
Porque certo é certo toda hora
Com qualquer um com quem converso

Faço então aquilo que acho bonito
Se fumar é muito feio,
Faço pose e aceno
Brinco com o isqueiro
E não penso no pulmão
(mas o aumento do preço...)

E se o fálico é símbolo de regressão –
Carência ou rebelião,
Penso que é melhor
Que ter uma arma na mão

Mas o que eu queria dizer mesmo
É que a poesia mudou
E quero estar aberta a ela
Que ela possa me ensinar
Que, mesmo muda,
Eu possa ouvi-la cantar
E deixar que ela me diga
O que é hoje

E, se Deus quiser,
Acreditar
            (16/12/08)</pre>`


const agencia = `<pre>Minha agência
É buscar afinidades
Para superar diferenças

Minha agência
Reconhece erros,
Mas admite perdão

Partimos do princípio
De que esta estrada
É longa, dura e injusta
E como a União faz a força
E também faz açúcar
Sei que podemos 
deixá-la mais doce,
ou deixá-la docemente

É a revolução de Eva Amaral e Juán Aguirre
E é como tenho advocado há muito tempo
O perdão ao ladrão
E ao ladrão de guardanapo

Por fim,
Minha agência acolhe
Também quem não compartilha
Nossa filosofia:
Aceitamos ser errados</pre>`

const thankyou = `<pre>
Thank you for taking your time engaging with this silly experiment!

Obrigado por gastar tempo com essa besteira!
</pre>`

const fire = `<pre>Through the darkness of future past 
The magician longs to see. 
One chants out between two worlds 
Fire walk with me.
        David Lynch - Fire walk with me
------------------------

Através do breu
do pretérito futuro
ensaia o ilusionista
fuga entre dois mundos
Fogo, me assista
        Samuca


***veja ~/.firesecret.txt para chave de interpretação</pre>`