const playlists = [
["Gatito e Kael","PLMCUVmJzEfqI","q3VWDgihGqo",140,["Gatito","Kael"]],
["Rurik e Nyx","PLIc9s3JsG6M0","UH_nkLksh8o",2,["Rurik","Nyx"]],
["Michael e Fênix","PLN-g-lO0458I","PHTKdwjx3Lk",2,["Michael","Fênix"]],
["Mel e Carlos","PLBFnusekzXGg","qvesCE0TJDo",1,["Mel","Carlos"]],
["Boss e Gaya","PLKLhGuXhXK2w","7Gr6XqxtmEk",5,["Boss","Gaya"]],
["Kairo e Akio","PLP7kKprs_F0w","iT8o-xgSCdQ",8,["Kairo","Akio"]],
["Castiel e Mathias","PLYIdGra-yWS0","XCiSze03Ncc",2,["Castiel","Mathias"]],
["Yoru e Wey","PLRlOUJOuLWd8","T8741B_GLkU",60,["Yoru","Wey"]],
["Ryu e Ian","PLSo-NDoumWTY","G3MB4Ho0WS4",4,["Ryu","Ian"]],
["Ciel e Benny","PLASBQ6f2PXMU","ZhGm-dzOKy4",4,["Ciel","Benny"]],
["Noah e Alex","PLKZmWf9hlfW0","D8OmWjYT41E",6,["Noah","Alex"]],
["Maia e Nina","PLGGBE-btceHo","oCh5feIF2IM",2,["Maia","Nina"]],
["Akira e Kaoru","PLZ2jZWcRPI_I","qCChNPHaO5o",3,["Akira","Kaoru"]],
["Erick e Yuki","PLUrK9RE8Dc4I","mNsTfkcrfcE",3,["Erick","Yuki"]],
["Sam e Suki","PLf9YTK28PzRU","NS9oPOUYofQ",3,["Sam","Suki"]],
["Marcos e Nick","PLD1-ldzRtuaY","UszYZJS6PtQ",9,["Marcos","Nick"]],
["Uriel e Daniel","PLNGV-j0_ONgM","HWiKRKTqtZ0",4,["Uriel","Daniel"]],
["Noz e Davi","PLZj-YotP32z8","H2dlJN19C5s",3,["Noz","Davi"]],
["Caio e Zion","PLM6ZKcOMa4Sk","GFq6YIfKF24",4,["Caio","Zion"]],
["Mochi e Ravi","PLaMl3GddfKVo","oHYip8LB2Lg",26,["Mochi","Ravi"]],
["Kuro e Jhon","PLTlbh0MwHn6w","iU69g74kdxE",39,["Kuro","Jhon"]],
["Toshi e Kaiju","PLOl0PbKRzFmw","l8MDeftR510",5,["Toshi","Kaiju"]],
["Yoru e Lian","PLV8qtonpht4k","rMgwOLOADO8",33,["Yoru","Lian"]],
["Jun e Léo","PLEn8lEcqYEqo","a9Uyn5_nYOk",39,["Jun","Léo"]],
["Gaya e Max","PLEE3S1eNm8G4","c6_HMVRurWw",12,["Gaya","Max"]],
["Wey e Kold","PLOhshFbuRwzY","N73y9T1ZQHg",10,["Wey","Kold"]],
["Filhotes","PLWwkqBx9ntIU","AVPj3uZsW30",2,[]],
["Pets e animais","PLPTjNrY9GS9E","2jwSzdI0bJM",44,[]],
["Dança","PLT5Sd3P5Qdxg","LjLnG1UKpvs",12,[]]
].map(([title,id,video,count,characters])=>({title,id,video,count,characters,url:"https://www.youtube.com/playlist?list="+id,thumb:"https://i.ytimg.com/vi/"+video+"/hqdefault.jpg"}));

const bios={
"Gatito":{type:"Gato albino",category:"Pet de combate / guerra (a confirmar)",appearance:"Cabelo e orelhas brancos, cauda felina clara e olhos dourados; visual gótico em arte do acervo.",description:"Personagem que dá nome ao universo. Sua história é organizada na extensa playlist Gatito e Kael, com episódios desde as primeiras publicações e o capítulo 418, Projeto Gatito.",portrait:"assets/gatito.png",role:"Protagonista",evidence:"Bíblia narrativa preliminar; arte identificada do acervo; playlist oficial."},
"Kael":{type:"Espécie a confirmar",description:"Figura central na história de Gatito. O título do episódio 382 cita Kael pelo nome.",role:"Protagonista",evidence:"Playlist Gatito e Kael e título do episódio 382."},
"Liam":{type:"Leão (a confirmar)",appearance:"Cabelo loiro claro e ondulado, olhos lilás, óculos redondos de armação fina e orelhas felinas claras. Na referência enviada, usa moletom azul-escuro e calça preta. A base preliminar descreve a cauda na mesma cor do cabelo.",portrait:"assets/liam.webp",description:"Personagem identificado por Bruno. A base preliminar o associa a um leão; a espécie, idade, história e a possível diferença entre os nomes Liam e Lian ainda precisam de confirmação.",evidence:"Bíblia narrativa preliminar; imagem enviada e identificada por Bruno."},
"Kai":{type:"Peixe-palhaço (a confirmar)",category:"Pet de combate (a confirmar)",appearance:"Cabelo laranja e branco, orelhas pontudas, marcas laranja nos ombros, coleira escura avermelhada e um acessório de flor no cabelo. Na referência de Natal, veste gorro vermelho, blusa verde com laços e avental escuro com flocos de neve. A base preliminar menciona cauda de peixe; a imagem não a mostra.",portrait:"assets/kai.webp",description:"Personagem identificado por Bruno na cena de Natal em que prepara uma receita. A espécie peixe-palhaço e a categoria de combate constam na base preliminar e ainda precisam de confirmação.",evidence:"Bíblia narrativa preliminar; imagem enviada e identificada por Bruno."},
"Uirapuru":{type:"Pássaro uirapuru",category:"Pet de combate (a confirmar)",evidence:"Bíblia narrativa preliminar."},
"Nyx":{type:"Morcego-vampiro albino",category:"Pet de guerra",appearance:"Olhos vermelhos, pele pálida, características de morcego, asas e orelhas.",description:"Personagem apresentado em uma história com Rurik. A playlist contém os vídeos Monster e Vampire Bat.",evidence:"Ficha preliminar e playlist Rurik e Nyx."},
"Rurik":{type:"Espécie a confirmar",description:"Protagoniza um arco ao lado de Nyx, com episódios intitulados Monster e Vampire Bat.",evidence:"Playlist Rurik e Nyx."},
"Jhon":{type:"Espécie a confirmar",appearance:"Pele morena, conforme o documento preliminar.",description:"Tem um arco dedicado com Kuro. Há um vídeo intitulado Sorry John; a equivalência das grafias deve ser confirmada.",evidence:"Bíblia narrativa e playlist Kuro e Jhon."},
"Ian":{type:"Espécie a confirmar",appearance:"Cabelo loiro.",evidence:"Bíblia narrativa e playlist Ryu e Ian."},
"Isac":{type:"Espécie a confirmar",appearance:"Cabelo cinza-prateado com mechas claras, parcialmente preso com acessórios de estrela e presilhas; orelhas animais longas e cinzentas, curativo rosado na bochecha, moletom preto e branco, calça e tênis pretos. A referência mostra Isac fazendo carinho em um animal semelhante a uma lhama ou alpaca; a espécie exata de Isac ainda precisa ser confirmada.",portrait:"assets/isac.webp",description:"Personagem identificado por Bruno em imagem do acervo. Sua história individual, espécie, idade e vínculos ainda precisam ser confirmados.",evidence:"Bíblia narrativa preliminar; imagem enviada e identificada por Bruno."},
"Léo":{type:"Leopardo",appearance:"Cabelo e cauda amarelos.",description:"Há cenas de gravidez no acervo e uma publicação cujo título anuncia o bebê prematuro de Léo. O arco Jun e Léo reúne dezenas de vídeos; paternidade completa e cronologia precisam de validação.",evidence:"Bíblia narrativa; playlist Jun e Léo; título de Bebê prematuro do Léo."},
"Fênix":{type:"Espécie a confirmar",description:"O título de uma publicação indica ciúmes de Michael em relação a Fênix.",evidence:"Playlist Michael e Fênix e título Michael jealous of Phoenix."},
"Wey":{type:"Panda-vermelho",description:"Há cenas de gravidez na bíblia preliminar e playlists com Yoru e Kold. Os estados dos relacionamentos ainda não foram estabelecidos.",evidence:"Bíblia narrativa; playlists Yoru e Wey e Wey e Kold."},
"Théo":{type:"Bebê panda",role:"Filhote",appearance:"Orelhas e cauda pretas de panda, olhos verde-amarelados.",evidence:"Bíblia narrativa preliminar."},
"Yoru":{type:"Espécie a confirmar",appearance:"Olhos verde-amarelados, corpo magro e coleira.",description:"Tem histórias dedicadas com Wey e Lian. O título Did Yoru die? formula uma pergunta, sem confirmar a morte.",evidence:"Bíblia narrativa; playlists Yoru e Wey e Yoru e Lian."},
"Nilo":{type:"Ornitorrinco (a confirmar)",category:"Pet comum (proposta preliminar)",description:"Personalidade calma e reservada consta como proposta, não como fato publicado.",evidence:"Bíblia narrativa preliminar."},
"Nina":{type:"Espécie a confirmar",evidence:"Bíblia narrativa; playlist Maia e Nina."},
"Maria":{type:"Espécie a confirmar",appearance:"Pele negra, cabelos escuros em tranças reunidas em coque alto com duas tranças longas na frente, olhos castanhos e porte físico mais cheinho. Na referência enviada, usa conjunto social verde-escuro, camisa branca, brincos verdes e pulseiras de contas verdes.",portrait:"assets/maria.webp",description:"Personagem identificada por Bruno em imagem do acervo, ambientada em um bar. Sua história, idade, espécie e vínculos ainda precisam de confirmação. Não confundir com Maia sem confirmação.",evidence:"Bíblia narrativa preliminar; imagem enviada e identificada por Bruno."},
"Luna":{type:"Pet com traços caninos (raça a confirmar)",appearance:"Cabelo comprido castanho-escuro com mechas caramelizadas, olhos castanhos, orelhas caninas caídas com pontas caramelo, presilha em formato de osso e coleira escura com pingente de osso. Usa moletom escuro com desenhos de patinhas e aparece abraçando um cão de pelagem preta e caramelo.",portrait:"assets/luna.webp",description:"Personagem identificada por Bruno na referência do destaque Pets e animais, publicada em 5 de novembro. Apresenta traços caninos; a raça, idade e trajetória individual ainda não foram confirmadas.",evidence:"Bíblia narrativa preliminar; imagem enviada e identificada por Bruno, do destaque Pets e animais."},
"Luana":{type:"Espécie a confirmar",appearance:"Cabelo preto comprido em duas tranças, olhos dourados, orelhas felinas escuras com pelos internos brancos, presilhas coloridas e acessórios de morango. Na referência enviada, usa blusa xadrez amarela de babados, jeans largos e sapatilhas rosas, em um cenário de cachoeira.",portrait:"assets/luana.webp",description:"Personagem identificada por Bruno em imagem do acervo. A espécie, a idade e sua trajetória individual ainda precisam de confirmação.",evidence:"Bíblia narrativa preliminar; imagem enviada e identificada por Bruno."},
"Mel":{type:"Espécie a confirmar",evidence:"Bíblia narrativa; playlist Mel e Carlos."},
"Sam":{type:"Espécie a confirmar",appearance:"Olhos castanho-claros.",evidence:"Bíblia narrativa; playlist Sam e Suki."},
"Michael":{type:"Espécie a confirmar",description:"Um título oficial relata ciúmes de Fênix. A natureza e o estado da relação ainda precisam ser confirmados.",evidence:"Playlist Michael e Fênix; título de vídeo."},
"Ravi":{type:"Espécie a confirmar",description:"Uma publicação intitulada Filhotes do Ravi e Mochi indica um núcleo familiar ligado aos dois personagens.",evidence:"Playlist Mochi e Ravi; título de vídeo."},
"Mochi":{type:"Espécie a confirmar",description:"Uma publicação intitulada Filhotes do Ravi e Mochi indica um núcleo familiar ligado aos dois personagens.",evidence:"Playlist Mochi e Ravi; título de vídeo."},
"Caio":{type:"Espécie a confirmar",description:"Identificado no título Troublemaker Caio e na playlist Caio e Zion. O título não determina sozinho sua personalidade.",evidence:"Canal oficial e playlist Caio e Zion."},
"Heitor":{type:"Espécie a confirmar",description:"Citado no título Mr. Heitor.",evidence:"Título do canal oficial."},
};
// Correções de continuidade fornecidas pela criadora, em 30/12/2026, via Bruno.
const creatorSource="Relato da criadora Jane Rock, repassado por Bruno em 30/12/2026.";
const creatorCanon={
 Gatito:{type:"Gato albino",category:"Pet de combate",role:"Protagonista",age:"72 anos (adulto)",description:"Pet de combate que chegou por engano, dentro de uma caixa de madeira, à casa de Kael, um militar que deveria combater os furries. Ao decidir permanecer com Gatito, Kael mudou o rumo da história. Os dois são o casal principal. Gatito tem 72 anos porque os pets possuem vida mais longa que os humanos; a aparência juvenil é parte da maldição da raça.",relationships:[["Kael","Companheiro; casal principal"],["Yoru","Melhor amigo"],["Kuro","Maior rival"]],evidence:creatorSource+" Arte do acervo e playlist Gatito e Kael."},
 Kael:{type:"Humano",category:"Militar; dono de pet",role:"Protagonista",age:"Adulto; idade exata a confirmar",description:"Integrante de uma força militar encarregada de extinguir os furries. Recebeu por engano Gatito em uma caixa de madeira e resolveu ficar com o pet, contrariando o rumo que sua missão previa. É o companheiro de Gatito no casal principal. Um vídeo oficial menciona que Kael tem um irmão, ainda sem nome identificado.",appearance:"Cabelos pretos nas cenas oficiais com Gatito; a roupa e a aparência completa serão conferidas.",relationships:[["Gatito","Companheiro; casal principal"],["Irmão de Kael","Irmão; nome a confirmar"]],evidence:creatorSource+" Vídeo oficial de aniversário e publicação sobre seu irmão.",sceneVideo:"5uMdPsDtxZ8",visualLabel:"Capa de aniversário"},
 Kuro:{type:"Lobo",category:"Pet",role:"Personagem principal; rival",description:"Pet lobo e maior rival de Gatito, conforme a criadora. Está entre os cinco personagens principais. Sua trajetória também se entrelaça com Jhon, Yoru, Sam, Rafael, Mochi, Léo e Ryu; os títulos oficiais comprovam que aparecem juntos, mas não definem a natureza de cada relação.",relationships:[["Gatito","Maior rival"]],evidence:creatorSource+" Episódios 19, 22, 32, 48, 55, 82, 143, 151, 169, 180 e 429 no YouTube.",sceneVideo:"6NQp-rJvloQ"},
 Yoru:{role:"Personagem principal",category:"Pet",description:"Melhor amigo de Gatito e um dos personagens principais. Jane Rock o descreve como primeiro pet, mas o sentido cronológico dessa expressão ainda precisa ser esclarecido. É pai de Théo com Wey. Tem arcos com Lian e Wey e episódios com diversos outros personagens. Os vídeos que questionam sua morte não estabelecem seu destino.",relationships:[["Gatito","Melhor amigo"],["Wey","Pai de Théo em conjunto"],["Théo","Filho"]],evidence:creatorSource+" Playlists e episódios oficiais."},
 Wey:{type:"Panda-vermelho",role:"Personagem de arco; pai",description:"Pai de Théo junto com Yoru, vínculo familiar confirmado pela criadora. As playlists com Kold e Yoru indicam outros acontecimentos; o estado atual dos relacionamentos ainda não está confirmado.",relationships:[["Yoru","Pai de Théo em conjunto"],["Théo","Filho"]],evidence:creatorSource+" Bíblia preliminar (espécie) e playlists."},
 "Théo":{type:"Bebê panda",role:"Filhote",age:"Bebê; idade exata não informada",description:"Filho de Yoru e Wey. Sua relação de filiação é confirmada pela criadora. Características de panda e aparência vêm da bíblia preliminar.",relationships:[["Yoru","Pai"],["Wey","Pai"]],evidence:creatorSource+" Bíblia preliminar (espécie e aparência)."},
 Lian:{role:"Personagem principal",description:"Um dos cinco personagens principais, segundo a criadora. Seu arco com Yoru reúne 33 vídeos; outros vínculos, espécie, origem e idade exata precisam ser confirmados.",evidence:creatorSource+" Playlist Yoru e Lian."},
 Itsuki:{type:"Espécie a confirmar",role:"Cientista",appearance:"Cabelo branco ou prateado, curto e levemente desalinhado, óculos de armação fina, gola alta preta, jaleco branco e crachá de identificação. Na imagem de referência confirmada por Bruno, está sentado ao computador; Gonder aparece ao lado.",scene:"assets/itsuki-referencia.webp",visualLabel:"Itsuki à esquerda · referência confirmada",description:"Cientista cujo pai criou os pets em laboratório. Mantém um envolvimento com Gonder, que financia seus experimentos por interesse em pets de combate. Outros detalhes de sua história, espécie e idade exata ainda precisam ser confirmados.",relationships:[["Gonder","Envolvimento e financiamento das experiências"],["Pai de Itsuki","Pai; criador dos pets"]],evidence:creatorSource+" Aparência: imagem enviada e identificada por Bruno.",spoiler:true},
 Gonder:{type:"Espécie a confirmar",role:"Vilão principal; mafioso",appearance:"Homem de cabelo preto escovado para trás, alto, de porte robusto. Na imagem de referência confirmada por Bruno, veste terno e camisa pretos, gravata e lenço vermelhos e relógio dourado. É o personagem à direita; o cientista de cabelo branco ao seu lado é Itsuki.",scene:"assets/gonder-referencia.webp",visualLabel:"Gonder à direita · referência confirmada",description:"Principal antagonista da história. Mafioso que financia as pesquisas de Itsuki porque deseja usar os pets de combate em guerras de outros países. Mantém um envolvimento com o cientista.",relationships:[["Itsuki","Envolvimento; financia as experiências"]],evidence:creatorSource+" Aparência: imagem enviada e identificada por Bruno.",spoiler:true},
 "Pai de Itsuki":{type:"Espécie a confirmar",role:"Cientista; nome não informado",description:"Pai do cientista Itsuki, responsável pela criação dos pets em laboratório, segundo a criadora. Nome, rosto e outros detalhes ainda precisam ser confirmados.",relationships:[["Itsuki","Filho"]],evidence:creatorSource,spoiler:true,unnamed:true},
 "Irmão de Kael":{type:"Espécie a confirmar",role:"Familiar; nome a confirmar",description:"Um vídeo oficial intitulado o irmão do Kael tá ousado confirma a existência de um irmão de Kael. Nome e aparência ainda não foram identificados; pode corresponder a um personagem já catalogado.",relationships:[["Kael","Irmão"]],evidence:"Título público do vídeo o irmão do Kael tá ousado.",sceneVideo:"uE6DW6Pkfng",unnamed:true}
};
for(const [name,update] of Object.entries(creatorCanon)) bios[name]={...bios[name],...update,creatorConfirmed: name!=="Irmão de Kael"};

const discoveries={
 Rafael:{description:"Personagem citado no episódio 55, Kuro e Rafael. Espécie, relação com Kuro e retrato individual ainda precisam ser confirmados.",evidence:"YouTube oficial, episódio 55.",sceneVideo:"wCyjrz74JH8"},
 Lucas:{description:"Presente nos episódios 8, 31 e 103 com Yoru. Sua relação com Yoru e sua espécie não podem ser determinadas somente pelos títulos.",evidence:"YouTube oficial, episódios 8, 31 e 103.",sceneVideo:"qX21KuOEuL4"},
 Milena:{description:"Citada no episódio 61, Yoru e Milena. Sua espécie, participação específica e aparência individual precisam ser confirmadas.",evidence:"YouTube oficial, episódio 61.",sceneVideo:"RXbm3V2NNKA"},
 Heitor:{sceneVideo:"w8MYr3PIUZ8",visualLabel:"Capa de Mr. Heitor"}
};
for(const [name,update] of Object.entries(discoveries)) bios[name]={...bios[name],...update};
// Ligações observáveis em títulos, sem interpretação de relacionamento.
const chapterRefs=[
 [7,"Kael e Gatito","Oa9ObwE46J0",["Kael","Gatito"]],[14,"Gatito e Kael","odSb0qI-ytc",["Gatito","Kael"]],
 [19,"Kuro","I-1JINwaSKY",["Kuro"]],[22,"Kuro e Gatito","-PjmL2gIDJU",["Kuro","Gatito"]],[32,"Kuro","6NQp-rJvloQ",["Kuro"]],
 [48,"Kuro","gQ0bp2AiQj4",["Kuro"]],[55,"Kuro e Rafael","wCyjrz74JH8",["Kuro","Rafael"]],[58,"Kuro e Yoru","8B8KKg-X93U",["Kuro","Yoru"]],
 [82,"Kuro e Sam","MNn0Bt5Qjj4",["Kuro","Sam"]],[143,"Kuro e Léo","n3cTrDdEnCE",["Kuro","Léo"]],[151,"Kuro e Ryu","VIacpclz0Sk",["Kuro","Ryu"]],
 [169,"Kuro e Mochi","d26Fpx9vnFo",["Kuro","Mochi"]],[180,"Kuro e Yoru","X3ox8c-qlQY",["Kuro","Yoru"]],
 [429,"Evil Kuro","mOyfpwaaDx4",["Kuro"]],[8,"Yoru e Lucas","qX21KuOEuL4",["Yoru","Lucas"]],
 [31,"Yoru e Lucas","hY2HhmipqvE",["Yoru","Lucas"]],[103,"Yoru e Lucas","IKDXIfbXtHI",["Yoru","Lucas"]],[61,"Yoru e Milena","RXbm3V2NNKA",["Yoru","Milena"]],
 [9,"Yoru e Wey","GTs0rA4FtWE",["Yoru","Wey"]],[129,"Yoru e Gatito","QY8cnnVImss",["Yoru","Gatito"]],[237,"Yoru e Lian","smqI6ZJf-y8",["Yoru","Lian"]],
 [389,"Yoru's enemy","rpDmnyinveU",["Yoru"]],[390,"Yoru's Enemy","Qi5gB1lYcSQ",["Yoru"]],
 [null,"Feliz aniversário, Kael","5uMdPsDtxZ8",["Kael"]],[null,"O irmão do Kael tá ousado","uE6DW6Pkfng",["Kael","Irmão de Kael"]],
 [null,"Mr. Heitor","w8MYr3PIUZ8",["Heitor"]]
].map(([number,title,video,characters])=>({number,title,video,characters,url:"https://www.youtube.com/shorts/"+video}));
const names=[...new Set([...Object.keys(bios),...playlists.flatMap(p=>p.characters)])];
// Dados oficiais do destaque Pets e origens, importados sem modificar os cards.
const officialPetCards={
  "fonte": "Instagram @gatito.anime, destaque \"pets e origens\"",
  "fichas": [
    {
      "personagem": "Gatito",
      "imagem": "cards/gatito.jpg",
      "especie": "Gato Albino",
      "origem": "Japão",
      "funcao": "Pet de Combate de Guerra"
    },
    {
      "personagem": "Yoru",
      "imagem": "cards/yoru.jpg",
      "especie": "Gato-palheiro (melânico) (Leopardus pajeros)",
      "origem": "América do Sul",
      "funcao": "Pet de Combate (Assassino)"
    },
    {
      "personagem": "Kuro",
      "imagem": "cards/kuro.jpg",
      "especie": "Lobo Cinza da Neve",
      "nacionalidade": "Rússia (Sibéria)",
      "funcao": "Pet de Combate Assassino"
    },
    {
      "personagem": "Lian",
      "imagem": "cards/lian.jpg",
      "especie": "Leão (Panthera leo)",
      "origem": "África",
      "funcao": "Pet Assassino"
    },
    {
      "personagem": "Toddy",
      "imagem": "cards/toddy.jpg",
      "especie": "Galo (Gallus gallus domesticus)",
      "origem": "Brasil (ampla criação)",
      "funcao": "Pet Comum"
    },
    {
      "personagem": "Kai",
      "imagem": "cards/kai.jpg",
      "especie": "Peixe-Palhaço",
      "origem": "Oceano Índico (em várias regiões)",
      "funcao": "Pet de Combate"
    },
    {
      "personagem": "Kold",
      "imagem": "cards/kold.jpg",
      "especie": "Gato de Pelo Longo (Doméstico)",
      "origem": "Escandinávia (Nordeste da Europa)",
      "funcao": "Pet de Combate"
    },
    {
      "personagem": "Mochi",
      "imagem": "cards/mochi.jpg",
      "especie": "Porco Rosa (Doméstico)",
      "origem": "Ásia (domesticado globalmente)",
      "funcao": "Pet Assassino"
    },
    {
      "personagem": "Kaoru",
      "imagem": "cards/kaoru.jpg",
      "especie": "Pitbull",
      "origem": "Estados Unidos",
      "funcao": "Pet Assassino"
    },
    {
      "personagem": "Wey",
      "imagem": "cards/wey.jpg",
      "especie": "Panda-Vermelho (Ailurus fulgens)",
      "origem": "China",
      "funcao": "Pet Comum"
    },
    {
      "personagem": "Uriel",
      "imagem": "cards/uriel.jpg",
      "especie": "Esquilo",
      "origem": "Canadá",
      "funcao": "Pet de Combate"
    },
    {
      "personagem": "Fênix",
      "imagem": "cards/fenix.jpg",
      "especie": "Pavão (Pavo cristatus)",
      "origem": "Índia",
      "funcao": "Pet Comum"
    },
    {
      "personagem": "Rurik",
      "imagem": "cards/rurik.jpg",
      "especie": "Lobo-Vermelho (Red Wolf - Canis lupus rufus)",
      "nacionalidade": "Estados Unidos (América do Norte)",
      "funcao": "Pet de Combate"
    },
    {
      "personagem": "Kairo",
      "imagem": "cards/kairo.jpg",
      "especie": "Capivara (Hydrochoerus hydrochaeris)",
      "origem": "América do Sul (principal: Brasil)",
      "funcao": "Pet Assassino"
    },
    {
      "personagem": "Nael",
      "imagem": "cards/nael.jpg",
      "especie": "Girafa (Giraffa camelopardalis)",
      "origem": "África",
      "funcao": "Pet Comum"
    },
    {
      "personagem": "Isac",
      "imagem": "cards/isac.jpg",
      "especie": "Yamá (Lama glama)",
      "origem": "América do Sul",
      "nacionalidade": "Bolívia",
      "funcao": "Pet de Combate"
    },
    {
      "personagem": "Castiel",
      "imagem": "cards/castiel.jpg",
      "especie": "Gato Doméstico (Felis catus)",
      "origem": "Mundial",
      "nacionalidade": "Irlanda",
      "funcao": "Pet de Combate"
    },
    {
      "personagem": "Nina",
      "imagem": "cards/nina.jpg",
      "especie": "Ovelha (Ovis aries)",
      "origem": "Ásia e Europa",
      "nacionalidade": "América do Sul",
      "funcao": "Pet Comum"
    },
    {
      "personagem": "Sam",
      "imagem": "cards/sam.jpg",
      "especie": "Lobo (Canis lupus)",
      "origem": "América do Norte e Europa",
      "nacionalidade": "Canadá",
      "funcao": "Pet Comum"
    }
  ]
};
const officialOnlyNames=new Set(["Toddy","Nael"]);
for(const ficha of officialPetCards.fichas)if(!names.includes(ficha.personagem))names.push(ficha.personagem);
bios.Kairo={...bios.Kairo,type:"Espécie a confirmar",appearance:"Cabelo castanho acobreado e desalinhado, com uma trança lateral longa; olhos vermelhos, orelhas animais castanhas e piercings nas orelhas. Usa camisa aberta com listras vermelhas e pretas sobre uma blusa preta, correntes prateadas com pingente de cadeado e cinto preto.",portrait:"assets/retratos/kairo.webp",portraitConfirmed:true,description:"Kairo aparece no arco Kairo e Akio. O retrato individual foi enviado e identificado por Bruno. Sua espécie, idade exata e história individual ainda aguardam confirmação.",evidence:"Playlist oficial Kairo e Akio; retrato individual enviado e identificado por Bruno em 30/12/2026."};
bios.Akio={...bios.Akio,type:"Espécie a confirmar",appearance:"Pele morena escura, cabelo preto em dreadlocks longos, orelhas animais pretas, olhos claros, tatuagem na têmpora e brincos prateados. Usa moletom preto aberto com detalhes brancos, camiseta branca e colar com pingente de pata. A imagem de referência mostra Akio junto de uma pantera negra.",portrait:"assets/akio-referencia.webp",description:"Akio aparece no arco Kairo e Akio. Sua imagem foi enviada e identificada por Bruno, incluindo a cena com uma pantera negra. A espécie exata, idade e história individual permanecem a confirmar.",evidence:"Playlist oficial Kairo e Akio; imagem do destaque Pets e animais, enviada e identificada por Bruno em 30/12/2026."};
bios.Akira={...bios.Akira,type:"Espécie a confirmar",appearance:"Pele morena, cabelo branco-prateado desalinhado com mechas vermelhas, orelhas animais brancas com detalhes vermelhos e cauda volumosa branca marcada de vermelho. Usa coleira preta com argola metálica, brincos, camiseta preta larga com estampa cinza e calça cinza-escura.",portrait:"assets/akira-referencia.webp",description:"Akira aparece no arco Akira e Kaoru. Sua referência visual foi enviada e identificada por Bruno. Sua espécie exata, idade e trajetória individual ainda aguardam confirmação.",evidence:"Playlist oficial Akira e Kaoru; imagem do destaque Pets e animais, enviada e identificada por Bruno em 30/12/2026."};
bios.Alex={...bios.Alex,type:"Espécie a confirmar",appearance:"Pele morena, cabelo escuro com laterais curtas, boné preto virado para trás, sobrancelhas espessas, barba curta, brinco pequeno, corrente grossa no pescoço e tatuagem preta em formato de coroa na lateral do pescoço.",portrait:"assets/alex-referencia.webp",description:"Alex aparece no arco Noah e Alex. O retrato individual foi recriado a partir da referência visual enviada e identificada por Bruno. Sua idade exata, espécie e trajetória individual ainda aguardam confirmação.",evidence:"Playlist oficial Noah e Alex; imagem enviada e identificada por Bruno em 30/12/2026."};
bios.Boss={...bios.Boss,appearance:"Cabelo preto curto e desalinhado, orelhas animais escuras e pontiagudas, pele morena, coleira preta com fivela metálica, camisa xadrez escura aberta sobre camiseta branca, bermuda preta, relógio de pulso e tênis preto e branco.",portrait:"assets/boss-referencia.webp",evidence:"Playlist oficial Boss e Gaya; imagem do destaque Pets e animais, enviada e identificada por Bruno."};
bios.Benny={...bios.Benny,appearance:"Cabelo castanho-acinzentado, olhos vermelhos, longas orelhas de coelho, cardigan castanho com detalhes escuros e brasão, camisa branca, gravata preta e calça escura xadrez. Na referência aparece acariciando um coelho.",portrait:"assets/benny-referencia.webp",evidence:"Playlist oficial Ciel e Benny; imagem do destaque Pets e animais, enviada e identificada por Bruno."};
bios.Caio={...bios.Caio,appearance:"Pele morena, cabelo azul-escuro desalinhado com parte inferior preta, curativo na bochecha, brinco pequeno, tatuagem preta de formas espinhosas na lateral do pescoço, duas correntes e pingente redondo. Na referência enviada, aparece em uma praia.",portrait:"assets/caio-referencia.webp",evidence:(bios.Caio?.evidence||"Playlist oficial Caio e Zion.")+" Imagem enviada e identificada por Bruno."};
bios.Castiel={...bios.Castiel,appearance:"Pele clara, olhos dourados, cabelo preto em camadas com mechas cinza-prateadas, orelhas felinas escuras com pelos internos brancos, coleira preta de fivela metálica, camisa clara aberta, gravata preta, suspensórios e pelúcia branca sobre os ombros.",portrait:"assets/castiel-referencia.webp",evidence:(bios.Castiel?.evidence||"Playlist oficial Castiel e Mathias.")+" Imagem do destaque Pets e animais, enviada e identificada por Bruno."};
bios.Ciel={...bios.Ciel,appearance:"Cabelo preto desalinhado, olhos âmbar, cicatriz fina na bochecha e marcas de cicatrizes nos antebraços. Usa camiseta preta, camisa xadrez aberta em tons de preto e cinza, corrente prateada, cinto preto e jeans azul.",portrait:"assets/ciel-referencia.webp",evidence:(bios.Ciel?.evidence||"Playlist oficial Ciel e Benny.")+" Imagem enviada e identificada por Bruno."};
bios.Daniel={...bios.Daniel,appearance:"Cabelo curto e desalinhado rosa-magenta, olhos rosados, orelhas pontiagudas e cauda volumosa em tons de rosa. Usa enfeites de cabelo com laços pretos, flores, corações e pérolas, coleira preta com coração rosa, colar com estrela, pulseiras pretas, camiseta clara com estampa Fox e pata, macacão jeans escuro e tênis preto e branco.",portrait:"assets/daniel-referencia.webp",evidence:(bios.Daniel?.evidence||"Playlist oficial Uriel e Daniel.")+" Imagem enviada e identificada por Bruno."};
bios.Davi={...bios.Davi,appearance:"Cabelo curto e desalinhado verde-oliva claro, olhos verde-amarelados, orelhas pontiagudas com pelos internos claros e cauda volumosa verde-oliva e creme. Usa laços pretos e presilhas delicadas no cabelo, coleira preta com detalhes metálicos, colares prateados, pulseiras pretas, camiseta clara com estampa Fox e pata, macacão jeans escuro decorado com estrelas e rostos de raposa, e tênis preto e branco.",portrait:"assets/davi-referencia.webp",evidence:(bios.Davi?.evidence||"Playlist oficial Noz e Davi.")+" Imagem enviada e identificada por Bruno."};
bios.Erick={...bios.Erick,appearance:"Cabelo preto com reflexos azul-escuros, olhos cinza-azulados, pele morena clara e brincos prateados. Usa óculos, conforme informado por Bruno. Na referência de Natal, veste camisa azul-marinho de gola aberta, avental escuro com desenho de rena e gorro natalino.",portrait:"assets/erick-referencia.webp",evidence:(bios.Erick?.evidence||"Playlist oficial Erick e Yuki.")+" Imagem enviada e identificada por Bruno, que confirmou o uso de óculos."};
bios["Fênix"]={...bios["Fênix"],appearance:"Cabelo azul intenso com mechas verdes, olhos verde-amarelados, asas e longa cauda de pavão com penas azuis, verdes e douradas, adorno de pena de pavão e corrente dourada no cabelo. Usa coleira preta, colares prateados com estrela, camiseta branca de ombro caído com estampa escura, tela preta na cintura, calça preta rasgada com correntes e fivelas, pulseiras pretas e tênis preto e branco.",portrait:"assets/fenix-referencia.webp",evidence:(bios["Fênix"]?.evidence||"Playlist oficial Michael e Fênix.")+" Imagem enviada e identificada por Bruno."};
bios.Gaya={...bios.Gaya,appearance:"Cabelo preto curto e desalinhado, olhos cinza-claros, orelhas animais pretas com pelos internos claros, maquiagem escura e batom preto. Tem vários piercings nas orelhas, brinco de cruz, tatuagens florais e ornamentais pretas nos braços, ombros, pescoço e peito, coleira preta e colares com pingentes de coração. Usa regata rosa e avental preto com desenho rosa de hambúrguer.",portrait:"assets/gaya-referencia.webp",evidence:(bios.Gaya?.evidence||"Playlists oficiais Boss e Gaya; Gaya e Max.")+" Imagem enviada e identificada por Bruno."};
bios.Heitor={...bios.Heitor,appearance:"Cabeça raspada, barba e bigode brancos bem aparados, sobrancelhas brancas, pele morena clara, porte físico robusto e aparência madura. Usa terno preto de três peças, camisa branca, gravata preta com prendedor metálico, lenço branco no bolso, relógio escuro e sapatos sociais pretos.",portrait:"assets/heitor-referencia.webp",evidence:(bios.Heitor?.evidence||"Publicação oficial Mr. Heitor.")+" Imagem enviada e identificada por Bruno."};
const recreatedPortraits={"Heitor":"assets/retratos/heitor.png","Gaya":"assets/retratos/gaya.png","Fênix":"assets/retratos/fenix.png","Erick":"assets/retratos/erick.png","Davi":"assets/retratos/davi.png","Daniel":"assets/retratos/daniel.png","Ciel":"assets/retratos/ciel.png","Castiel":"assets/retratos/castiel.png","Caio":"assets/retratos/caio.png","Boss":"assets/retratos/boss.png","Benny":"assets/retratos/benny.png","Alex":"assets/retratos/alex.png","Akira":"assets/retratos/akira.png","Akio":"assets/retratos/akio.png","Maria":"assets/retratos/maria.png","Gatito":"assets/retratos/gatito.png","Kael":"assets/retratos/kael.png","Kuro":"assets/retratos/kuro.png","Yoru":"assets/retratos/yoru.png","Lian":"assets/retratos/lian.png","Wey":"assets/retratos/wey.png","Gonder":"assets/retratos/gonder.png","Itsuki":"assets/retratos/itsuki.png","Kai":"assets/retratos/kai.png","Isac":"assets/retratos/isac.png","Mel":"assets/retratos/mel.png","Carlos":"assets/retratos/carlos.png","Liam":"assets/retratos/liam.png","Luana":"assets/retratos/luana.png","Luna":"assets/retratos/luna.png"};
// Referências de origem das recriações: mudanças da criadora têm prioridade.
const recreatedSources={"Heitor":"assets/heitor-referencia.webp","Gaya":"assets/gaya-referencia.webp","Fênix":"assets/fenix-referencia.webp","Erick":"assets/erick-referencia.webp","Davi":"assets/davi-referencia.webp","Daniel":"assets/daniel-referencia.webp","Ciel":"assets/ciel-referencia.webp","Castiel":"assets/castiel-referencia.webp","Caio":"assets/caio-referencia.webp","Boss":"assets/boss-referencia.webp","Benny":"assets/benny-referencia.webp","Alex":"assets/alex-referencia.webp","Akira":"assets/akira-referencia.webp","Akio":"assets/akio-referencia.webp","Maria":"assets/maria.webp","Gatito":"assets/gatito.png","Kael":"https://i.ytimg.com/vi/5uMdPsDtxZ8/hqdefault.jpg","Liam":"assets/liam.webp","Kai":"assets/kai.webp","Isac":"assets/isac.webp","Wey":"https://i.ytimg.com/vi/T8741B_GLkU/hqdefault.jpg","Yoru":"https://i.ytimg.com/vi/T8741B_GLkU/hqdefault.jpg","Luna":"assets/luna.webp","Luana":"assets/luana.webp","Mel":"https://i.ytimg.com/vi/qvesCE0TJDo/hqdefault.jpg","Kuro":"https://i.ytimg.com/vi/6NQp-rJvloQ/hqdefault.jpg","Lian":"https://i.ytimg.com/vi/rMgwOLOADO8/hqdefault.jpg","Itsuki":"assets/itsuki-referencia.webp","Gonder":"assets/gonder-referencia.webp","Carlos":"https://i.ytimg.com/vi/qvesCE0TJDo/hqdefault.jpg"};
// Identificadores estáveis: atribua um novo número livre ao adicionar um personagem, nunca renumere os existentes.
const characterCodes={
  "Gatito": 1,
  "Kael": 2,
  "Kuro": 3,
  "Yoru": 4,
  "Lian": 24,
  "Akio": 5,
  "Akira": 6,
  "Alex": 7,
  "Benny": 8,
  "Boss": 9,
  "Caio": 10,
  "Carlos": 11,
  "Castiel": 12,
  "Ciel": 13,
  "Daniel": 14,
  "Davi": 15,
  "Erick": 16,
  "Fênix": 17,
  "Gaya": 18,
  "Gonder": 19,
  "Heitor": 20,
  "Ian": 21,
  "Isac": 22,
  "Itsuki": 23,
  "Jhon": 25,
  "Jun": 26,
  "Kai": 27,
  "Kaiju": 28,
  "Kairo": 29,
  "Kaoru": 30,
  "Kold": 31,
  "Léo": 32,
  "Liam": 33,
  "Luana": 34,
  "Lucas": 35,
  "Luna": 36,
  "Maia": 37,
  "Marcos": 38,
  "Maria": 39,
  "Mathias": 40,
  "Max": 41,
  "Mel": 42,
  "Michael": 43,
  "Milena": 44,
  "Mochi": 45,
  "Nael": 46,
  "Nick": 47,
  "Nilo": 48,
  "Nina": 49,
  "Noah": 50,
  "Noz": 51,
  "Nyx": 52,
  "Rafael": 53,
  "Ravi": 54,
  "Rurik": 55,
  "Ryu": 56,
  "Sam": 57,
  "Suki": 58,
  "Théo": 59,
  "Toddy": 60,
  "Toshi": 61,
  "Uirapuru": 62,
  "Uriel": 63,
  "Wey": 64,
  "Yuki": 65,
  "Zion": 66,
  "Irmão de Kael": 67,
  "Pai de Itsuki": 68
};
const characters=names.map((name,i)=>{
 const arcs=playlists.filter(p=>p.characters.includes(name));
 const refs=chapterRefs.filter(p=>p.characters.includes(name));
 const b=bios[name]||{};
 const relations=b.relationships||[];
 const scene=b.scene||(b.sceneVideo?"https://i.ytimg.com/vi/"+b.sceneVideo+"/hqdefault.jpg":arcs[0]?.thumb||null);
 const reference=b.portrait||scene;
 const portrait=(b.portraitTransparent||b.portraitConfirmed)&&b.portrait?b.portrait:(recreatedSources[name]===reference?recreatedPortraits[name]||null:null);
 return {name,code:characterCodes[name]??null,type:b.type||"Espécie a confirmar",category:b.category||"A confirmar",role:b.role||(arcs.length?"Personagem de arco":"Personagem"),age:b.age||(b.creatorConfirmed&&["Gatito","Kael","Kuro","Yoru","Wey","Lian","Itsuki","Gonder"].includes(name)?"Adulto; idade exata a confirmar":"Idade individual a confirmar"),appearance:b.appearance||null,description:b.description||(arcs.length?"Personagem identificado na playlist oficial "+arcs.map(p=>p.title).join(" e ")+". Sua ficha individual e seus vínculos afetivos serão completados após confirmação.":"Personagem citado na base narrativa. A ficha precisa de validação."),portrait,portraitConfirmed:!!b.portraitConfirmed,referencePortrait:b.portrait||null,scene,visualLabel:b.visualLabel||(b.sceneVideo?"Capa de episódio":arcs.length?"Cena da playlist":null),arcs:arcs.map(p=>p.id),chapterRefs:refs,relationships:relations,associated:[...new Set([...relations.map(r=>r[0]),...arcs.flatMap(p=>p.characters).filter(n=>n!==name),...refs.flatMap(p=>p.characters).filter(n=>n!==name)])],evidence:b.evidence||"Playlist oficial "+arcs.map(p=>p.title).join("; "),creatorConfirmed:!!b.creatorConfirmed,spoiler:!!b.spoiler,unnamed:!!b.unnamed,status:b.creatorConfirmed?"Informações confirmadas pela criadora":b.type&&!b.type.includes("confirmar")?"Ficha preliminar":"Identificado",color:"hsl("+((i*137.508+337)%360).toFixed(1)+" 62% 74%)"};
});

// Atualizações limitadas aos nomes exatos do arquivo oficial; Lian e Liam permanecem independentes.
for(const ficha of officialPetCards.fichas){
 const c=characters.find(person=>person.name===ficha.personagem);
 if(!c)throw Error("Ficha oficial não encontrada: "+ficha.personagem);
 c.type=ficha.especie;
 c.especie=ficha.especie;
 if(ficha.origem!==undefined)c.origem=ficha.origem;
 if(ficha.nacionalidade!==undefined)c.nacionalidade=ficha.nacionalidade;
 c.funcao=ficha.funcao;
 c.officialSource=officialPetCards.fonte;
 c.officialCard="assets/cards-oficiais/"+ficha.imagem.split("/").pop();
 c.officialOnly=officialOnlyNames.has(c.name);
 c.status="Espécie e função confirmadas no card oficial";
 if(c.officialOnly){c.description=null;c.role=null;c.category=null;c.age=null;c.evidence=officialPetCards.fonte;}
 else if(c.category.toLowerCase().includes("confirmar"))c.category=ficha.funcao;
}
// Remova somente as ressalvas antigas que contradizem os quatro campos oficiais,
// conservando as informações narrativas, demais incertezas e relações.
const officialCorrections={
 Kai:{description:["A espécie peixe-palhaço e a categoria de combate constam na base preliminar e ainda precisam de confirmação.","A espécie e a função constam no card oficial de pets e origens."]},
 Isac:{description:["Sua história individual, espécie, idade e vínculos ainda precisam ser confirmados.","Sua história individual, idade e vínculos ainda precisam ser confirmados."],appearance:["; a espécie exata de Isac ainda precisa ser confirmada.","."]},
 Lian:{description:["outros vínculos, espécie, origem e idade exata precisam ser confirmados.","outros vínculos e idade exata precisam ser confirmados."]},
 Kairo:{description:["Sua espécie, idade exata e história individual ainda aguardam confirmação.","Sua idade exata e história individual ainda aguardam confirmação."]}
};
for(const [name,fields] of Object.entries(officialCorrections)){
 const c=characters.find(person=>person.name===name);
 for(const [key,[oldText,newText]] of Object.entries(fields))if(c[key]?.includes(oldText))c[key]=c[key].replace(oldText,newText);
}


// Identificações visuais repassadas por Bruno a partir dos destaques oficiais do Instagram.
// Não equivalem a novas confirmações narrativas da criadora nem substituem os cards de origem.
const artSpeciesConfirmed={
 Nick:"Boi", Jhon:"Lobo", Noah:"Cervo", Yuki:"Raposa", Milena:"Gato", Benny:"Coelho",
 Jun:"Panda", Akio:"Pantera-negra", Gaya:"Lobo negro", Luna:"Cão (aparência de rottweiler)"
};
const artSpeciesUncertain={};
const artAppearance={
 Kuro:"Cabelo escuro, orelhas de lobo e coleira preta com spikes.",
 Lian:"Cabelo loiro claro, orelhas de leão, óculos redondos e cauda de leão.",
 "Fênix":"Cabelo azul com pontas verdes, enfeite de penas e asas de pavão.",
 Kaoru:"Cabelo castanho-escuro bagunçado, orelhas caídas de cão e coleira com spikes.",
 Kold:"Cabelo preto com mechas brancas, orelhas de gato, piercings e coleira.",
 Mochi:"Cabelo rosa preso em dois tufos, orelhas de porco, presilhas e coleira.",
 Nael:"Cabelo claro com flores, chifres e orelhas de girafa.",
 Nina:"Cabelo loiro curto, chifres curvos de ovelha e enfeites de flores.",
 Rurik:"Cabelo vermelho, orelhas de lobo e olhos azuis.",
 Toddy:"Cabelo claro com mechas vermelhas que lembram uma crista e roupa clara com detalhes dourados.",
 Uriel:"Cabelo castanho-alaranjado, orelhas pequenas e coleira preta.",
 Wey:"Cabelo vermelho, orelhas de panda-vermelho e marcas no rosto.",
 Jun:"Cabelo preto com lateral raspada, orelhas de panda e piercings.",
 Milena:"Cabelo castanho com mechas branca e vermelha, um olho vermelho e outro azul e orelhas de gato.",
 Nick:"Cabelo castanho-claro, chifres escuros, orelhas de boi e brinco de identificação número 27.",
 Noah:"Cabelo castanho-avermelhado, galhada e orelhas de cervo.",
 Yuki:"Cabelo laranja, orelhas e cauda de raposa e presilha triangular."
};
const artIdentificationSource="Instagram @gatito.anime, destaques Pets e animais, Pets e pets e origens; identificação visual informada por Bruno.";
function appendEvidence(c,statement){
 if(!c.evidence?.includes(statement))c.evidence=[c.evidence,statement].filter(Boolean).join("; ");
}
for(const c of characters){
 if(Object.hasOwn(artSpeciesConfirmed,c.name)){
   if(!c.officialCard&&!c.creatorConfirmed){
     c.type=c.especie=artSpeciesConfirmed[c.name];
     c.speciesSource="Espécie identificada pela arte oficial do Instagram";
     c.status=c.speciesSource;
     appendEvidence(c,c.speciesSource+". "+artIdentificationSource);
   }
 }else if(Object.hasOwn(artSpeciesUncertain,c.name)){
   if(!c.officialCard&&!c.creatorConfirmed){
     c.type=c.especie=artSpeciesUncertain[c.name]+" (a confirmar)";
     c.speciesSource="Hipótese visual, a confirmar. "+artIdentificationSource;
     c.status="Espécie sugerida, a confirmar";
     appendEvidence(c,c.speciesSource);
   }
 }
 if(!c.appearance&&Object.hasOwn(artAppearance,c.name)){
   c.appearance=artAppearance[c.name];
   c.appearanceSource=artIdentificationSource;
   appendEvidence(c,"Aparência identificada pelas artes oficiais do Instagram. "+artIdentificationSource);
 }
}
// Ajuste somente ressalvas superadas por identificações visuais agora fornecidas,
// mantendo as afirmações narrativas e as outras incertezas.
const artTextCorrections={
 Akio:["A espécie exata, idade e história individual permanecem a confirmar.","A idade e a história individual permanecem a confirmar."],
 Milena:["Sua espécie, participação específica e aparência individual precisam ser confirmadas.","Sua participação específica ainda precisa ser confirmada."]
};
for(const [name,[before,after]] of Object.entries(artTextCorrections)){
 const c=characters.find(p=>p.name===name);
 if(c&&!c.creatorConfirmed&&c.description?.includes(before))c.description=c.description.replace(before,after);
}
// Espécies atribuídas pela aparência a pedido de Bruno (30/12/2026); sujeitas a revisão.
const humansByLook=["Alex","Caio","Carlos","Ciel","Erick","Gonder","Heitor","Itsuki","Lucas","Maia","Marcos","Maria","Max","Michael","Noz","Rafael","Irmão de Kael","Pai de Itsuki"];
const petsByLook={
 Akira:"Raposa branca", Boss:"Leão-negro", Daniel:"Raposa", Davi:"Raposa", Ian:"Cão (golden retriever)", Kaiju:"Cobra",
 Liam:"Leão", Luana:"Gato preto", Mathias:"Dragão", Mel:"Gato", Nilo:"Ornitorrinco", Ravi:"Tigre", Ryu:"Lobo negro",
 Suki:"Rato", Toshi:"Urso-polar", Zion:"Raposa-vermelha"
};
const lookSource="Espécie atribuída pela aparência; sujeita a revisão";
const lookTextFixes={
 Liam:["A base preliminar o associa a um leão; a espécie, idade, história","A idade, a história"],
 Maria:["história, idade, espécie e vínculos","história, idade e vínculos"],
 Luana:["A espécie, a idade e sua","A idade e sua"],
 Itsuki:["história, espécie e idade exata","história e idade exata"],
 Rafael:["Espécie, relação com Kuro e retrato individual","A relação com Kuro e o retrato individual"],
 Lucas:["Sua relação com Yoru e sua espécie não podem ser determinadas","Sua relação com Yoru não pode ser determinada"],
 Alex:["idade exata, espécie e trajetória","idade exata e trajetória"],
 Akira:["Sua espécie exata, idade e trajetória","Sua idade e trajetória"]
};
for(const c of characters){
 const human=humansByLook.includes(c.name);
 const species=human?"Humano":petsByLook[c.name];
 if(species){
   c.type=c.especie=species;
   c.speciesSource=lookSource;
   if(human)c.category="Humano";
   if(!c.creatorConfirmed)c.status="Espécie atribuída pela aparência";
   appendEvidence(c,lookSource);
 }
 if(c.type!=="Humano"&&c.category==="A confirmar")c.category="Pet";
 const fix=lookTextFixes[c.name];
 if(fix&&c.description?.includes(fix[0]))c.description=c.description.replace(fix[0],fix[1]);
}
// Substitui apenas as biografias automáticas, usando os próprios campos da ficha.
const genericBioSentence="Sua ficha individual e seus vínculos afetivos serão completados após confirmação.";
for(const c of characters){
 if(c.creatorConfirmed||!c.description?.includes(genericBioSentence))continue;
 const arcTitles=c.arcs.map(id=>playlists.find(p=>p.id===id)?.title).filter(Boolean);
 const arcText=arcTitles.length===1?"Aparece no arco "+arcTitles[0]+".":arcTitles.length>1?"Aparece nos arcos "+arcTitles.join("; ")+".":"";
 const text=[arcText];
 if(!c.type||c.type==="Espécie a confirmar")text.push("A espécie aguarda confirmação.");
 else if(c.type.includes("(a confirmar)"))text.push("Espécie sugerida: "+c.type+".");
 else{
   text.push("Espécie: "+c.type+".");
   if(c.origem)text.push("Origem: "+c.origem+".");
   if(c.nacionalidade)text.push("Nacionalidade: "+c.nacionalidade+".");
   if(c.funcao)text.push("Função: "+c.funcao+".");
 }
 c.description=text.filter(Boolean).join(" ");
}

const episodes=[
{number:382,title:"Não acredito, Kael",original:"I can't believe it Kael",video:"i_f4uisonAk",arc:"Gatito e Kael",note:"Kael é citado pelo nome; o desfecho não está confirmado."},
{number:418,title:"Projeto Gatito",original:"Projeto Gatito",video:"q3VWDgihGqo",arc:"Gatito e Kael",note:"O título identifica um capítulo chamado Projeto Gatito; a criadora confirmou a origem laboratorial dos pets, mas o funcionamento específico desse projeto ainda precisa de confirmação."},
{number:436,title:"Vingança",original:"Revenge",video:"9N5DGzKQnmY",arc:"Wey e Kold",note:"Tema de vingança indicado pelo título."},
{number:439,title:"Eu não te devo nada",original:"I don't owe you anything",video:"CmY_hzSumG8",arc:"Wey e Kold",note:"O título registra um conflito, sem esclarecer quem fala ou o motivo."},
{number:441,title:"Felicidade",original:"happiness",video:"N73y9T1ZQHg",arc:"Wey e Kold",note:"Tema de felicidade no arco."},
{number:448,title:"Momentos",original:"Momentos",video:"kFdzFwVfphY",arc:"Wey e Kold",note:"Episódio identificado na playlist."},
{number:470,title:"Gato sem dono",original:"Cat without owner",video:"am40lM7r7s4",arc:"Wey e Kold",note:"O título apresenta o tema de um gato sem dono; identidade e circunstâncias pendentes."}
];
const observations=[
{title:"Filhotes de Ravi e Mochi",video:"rzPex_MYYpA",text:"O título do vídeo atribui os filhotes a Ravi e Mochi. Nomes, número de filhos e características individuais aguardam confirmação."},
{title:"Bebê prematuro de Léo",video:"yfOMaPYnTXk",text:"Publicação identifica um bebê prematuro ligado a Léo. As demais relações familiares precisam ser verificadas."},
{title:"Ciúmes de Michael",video:"gkWzNJpldqo",text:"O título Michael jealous of Phoenix expressa ciúmes de Michael em relação a Fênix. Não estabelece a natureza do vínculo."},
{title:"Yoru morreu?",video:"yuGeaxXfMdM",text:"O título é uma pergunta. A situação atual de Yoru não pode ser inferida apenas por ele."},
{title:"Morcego-vampiro",video:"lo3PcbJhjJ0",text:"Episódio na playlist Rurik e Nyx, compatível com o tema da espécie de Nyx."},
{title:"Laboratório",video:"FUW6RA8rsAU",text:"O título indica um cenário de laboratório. A criadora confirmou a origem laboratorial dos pets, embora não esteja estabelecido o que acontece neste episódio específico."}
];
// Referências originais preservadas, incluindo capas de publicações. Frames verificados podem ser acrescentados aqui.
const confirmedGalleryFrames={Heitor:[{src:"assets/heitor-referencia.webp",label:"Referência de Heitor",kind:"reference",note:"Imagem enviada e identificada por Bruno."}],Gaya:[{src:"assets/gaya-referencia.webp",label:"Referência de Gaya",kind:"reference",note:"Imagem enviada e identificada por Bruno."}],"Fênix":[{src:"assets/fenix-referencia.webp",label:"Referência de Fênix",kind:"reference",note:"Imagem enviada e identificada por Bruno."}],Erick:[{src:"assets/erick-referencia.webp",label:"Referência de Erick",kind:"reference",note:"Imagem enviada e identificada por Bruno, que confirmou o uso de óculos."}],Davi:[{src:"assets/davi-referencia.webp",label:"Referência de Davi",kind:"reference",note:"Imagem enviada e identificada por Bruno."}],Daniel:[{src:"assets/daniel-referencia.webp",label:"Referência de Daniel",kind:"reference",note:"Imagem enviada e identificada por Bruno."}],Ciel:[{src:"assets/ciel-referencia.webp",label:"Referência de Ciel",kind:"reference",note:"Imagem enviada e identificada por Bruno."}],Castiel:[{src:"assets/castiel-referencia.webp",label:"Referência de Castiel",kind:"reference",note:"Imagem do destaque Pets e animais, enviada e identificada por Bruno."}],Caio:[{src:"assets/caio-referencia.webp",label:"Referência de Caio",kind:"reference",note:"Imagem enviada e identificada por Bruno."}],Boss:[{src:"assets/boss-referencia.webp",label:"Referência de Boss",kind:"reference",note:"Imagem do destaque Pets e animais, enviada e identificada por Bruno."}],Benny:[{src:"assets/benny-referencia.webp",label:"Benny com o coelho",kind:"reference",note:"Imagem do destaque Pets e animais, enviada e identificada por Bruno."}],Alex:[{src:"assets/alex-referencia.webp",label:"Referência de Alex",kind:"reference",note:"Imagem enviada e identificada por Bruno."}],Akira:[{src:"assets/akira-referencia.webp",label:"Referência de Akira",kind:"reference",note:"Imagem do destaque Pets e animais, enviada e identificada por Bruno."}],Akio:[{src:"assets/akio-referencia.webp",label:"Akio com a pantera negra",kind:"reference",note:"Imagem do destaque Pets e animais, enviada e identificada por Bruno."}],Kairo:[{src:"assets/retratos/kairo.webp",label:"Retrato individual confirmado",kind:"reference",note:"Imagem enviada e identificada por Bruno."}]};
const galleryObservations={"Filhotes de Ravi e Mochi":["Ravi","Mochi"],"Bebê prematuro de Léo":["Léo"],"Ciúmes de Michael":["Michael","Fênix"],"Yoru morreu?":["Yoru"],"Morcego-vampiro":["Rurik","Nyx"]};
for(const c of characters){
 const entries=[], seen=new Set();
 function add(e){if(e.src&&!seen.has(e.src)){seen.add(e.src);entries.push(e)}}
 for(const frame of confirmedGalleryFrames[c.name]||[])add(frame);
 const ref=c.referencePortrait||c.scene;
 if(ref&&!ref.startsWith("https://"))add({src:ref,label:"Imagem do acervo",kind:"reference",note:c.visualLabel?.includes("confirmada")?c.visualLabel:"Referência visual do acervo."});
 for(const e of c.chapterRefs)add({src:"https://i.ytimg.com/vi/"+e.video+"/hqdefault.jpg",label:(e.number?"EP "+e.number+" · ":"")+e.title,kind:"thumbnail",note:"Capa de vídeo cujo título cita "+e.characters.join(" e ")+".",url:e.url});
 for(const a of c.arcs.map(id=>playlists.find(p=>p.id===id)).filter(Boolean))add({src:a.thumb,label:a.title,kind:"thumbnail",note:"Capa da playlist. A identidade de cada integrante na cena pode precisar de confirmação.",url:a.url});
 for(const e of observations.filter(o=>galleryObservations[o.title]?.includes(c.name)))add({src:"https://i.ytimg.com/vi/"+e.video+"/hqdefault.jpg",label:e.title,kind:"thumbnail",note:"Capa de publicação vinculada pelo título.",url:"https://www.youtube.com/shorts/"+e.video});
 if(ref&&ref.startsWith("https://")){const id=ref.split("/vi/")[1]?.split("/")[0];add({src:ref,label:c.visualLabel||"Imagem de referência",kind:"thumbnail",note:"Capa associada ao personagem.",url:id?"https://www.youtube.com/shorts/"+id:null})}
 if(c.officialCard)add({src:c.officialCard,label:"Card oficial: pets e origens",kind:"official",note:c.officialSource,url:"https://www.instagram.com/gatito.anime/"});
 c.gallery=entries;
}
const highlights=[["Filhotes","18184227319451109"],["Natal","18141791149661214"],["Pets e origens","18081952406422691"],["Pets 😻","18161350249500733"],["Dança","17983023969133486"],["Pets e animais","18105362756298483"],["Gatito","17894214732333468"],["Meus filhos","18042759002530407"],["Elenco","18352571485241869"],["Fofos","17888910978446190"]];
const sourceInfo={title:"Gatito",creator:"Jane Rock",language:"pt-BR",updated:"2026-12-30",scope:"Catálogo em atualização baseado no relato da criadora de 30/12/2026, nas playlists e títulos públicos do YouTube, no perfil público do Instagram, no TikTok e na bíblia narrativa fornecida. Não é uma revisão integral de todos os vídeos.",rules:["Não invente fatos, casais, parentescos, idades, espécies ou acontecimentos.","O relato direto da criadora tem prioridade sobre a bíblia preliminar e interpretações de títulos.","A turma principal é adulta, apesar da aparência juvenil dos pets; Gatito tem 72 anos. Filhotes são crianças e devem ser tratados como tais.","Uma playlist conjunta confirma um arco, não necessariamente um casal.","O título de uma pergunta não confirma a resposta.","Interprete cada personagem apenas com fatos confirmados e preserve os limites de idade.","Quando não souber, declare que precisa de confirmação de Jane Rock.","Evite revelar o passado do laboratório e antagonistas sem avisar que há spoilers. A lista exata de segredos que Gatito não pode revelar ainda não foi definida pela criadora.","Mantenha o estilo anime delicado, suas características visuais e a continuidade narrativa."],social:{instagram:"https://www.instagram.com/gatito.anime/",youtube:"https://www.youtube.com/@gatito.animes",tiktok:"https://www.tiktok.com/@gatito.anime"}};
const knowledge={...sourceInfo,officialPetCardsSource:officialPetCards.fonte,identityNotes:["Lian e Liam são personagens diferentes; não mescle suas fichas.","O código numérico é identificador estável de cada ficha. Nunca renumere os códigos existentes.", "As espécies identificadas pela arte oficial do Instagram são identificações visuais; as que trazem (a confirmar) são hipóteses, não fatos confirmados. Preserve a distinção em respostas.","Espécies com a fonte Espécie atribuída pela aparência são palpites visuais, sujeitos a revisão."],characters,playlists,episodes,observations,chapterRefs,creatorCanon:{source:creatorSource,premise:"Kael é militar humano, recebe Gatito (pet de combate) por engano em uma caixa de madeira; decide permanecer com ele. O casal principal é Kael e Gatito.",petOrigin:"O pai de Itsuki criou os pets em laboratório. Gonder financia pesquisas de Itsuki para usar pets de combate em guerras de outros países.",lifespan:"Pets vivem mais que humanos, mantendo aparência juvenil. Gatito tem 72 anos; elenco principal adulto, com filhotes tratados separadamente.",community:"A criadora informa que os personagens além de Kael e Gatito foram criados por fãs, que podem solicitar seus personagens.",mainCast:["Gatito","Kael","Kuro","Yoru","Lian"],spoilerPolicy:"Ainda não definida em detalhe; pedir autorização antes de revelar enredo avançado."},unknowns:["Idades exatas além de Gatito, aniversários, alturas, poderes e origens individuais ainda não documentadas nos cards oficiais.","Demais relações, afeições e rivalidades, além das confirmadas: casal Kael/Gatito, amizade Gatito/Yoru, rivalidade Gatito/Kuro, pais Yoru/Wey e filho Théo.","Nome do pai de Itsuki, nome do irmão de Kael e seu eventual vínculo com personagens já catalogados.","Sentido de primeiro pet atribuído a Yoru e spoilers que a criadora deseja preservar.","Confirmar se Maria e Maia, Jhon e John, Wey e Way são nomes diferentes ou variantes.","Confirmar o nome dos filhotes de Ravi e Mochi, do bebê de Léo e dos gêmeos de tigre rosa.","Confirmar se Pochi é nome escolhido e se há participações externas."]};
