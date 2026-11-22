window.SUBJ = window.SUBJ || {};
SUBJ.geo = {
  title: "Geografia",
  sub: "África contemporânea: economia, urbanização, conflitos e integração",
  topics: [
  {
    id: "g1", title: "Economia: a África que vende matéria-prima",
    meta: "Commodities · plantations · mineração · petróleo",
    learn: `
      <p>A economia africana vem <b>crescendo</b>, mas de forma <mark>desigual</mark>: alguns países crescem muito e outros quase nada. Os maiores PIBs (2024) são de <b>África do Sul, Egito, Argélia, Nigéria e Marrocos</b>.</p>
      <p>A maior parte do continente segue o <mark>modelo agrário-exportador</mark>. Isso quer dizer que os países vivem de vender <b>commodities</b>: matérias-primas e produtos primários simples (agrícolas, minerais ou energéticos).</p>
      <p>Commodities têm <b>baixo valor agregado</b>. Pense no cacau: a África vende o grão barato, e outro país transforma em chocolate e lucra muito mais. Além disso, o preço das commodities é decidido no <b>mercado mundial</b> e sobe e desce o tempo todo. Quando o preço cai, a economia inteira do país sofre. Por isso essas economias são <b>instáveis e vulneráveis</b>.</p>
      <p>Três atividades sustentam esse modelo:</p>
      <ul>
        <li><b>Plantations</b>: grandes propriedades de <b>um produto só</b> (monocultura) para <b>exportação</b>. Vêm do período colonial, principalmente na <b>África Ocidental</b>. Produzem cacau, amendoim, óleo de palma (dendê), algodão e chá para indústrias da Europa, dos EUA e da Ásia.</li>
        <li><b>Mineração</b>: África do Sul, RD Congo, Zâmbia, Angola e Mauritânia exportam minérios. Quem explora são <b>empresas transnacionais</b> (estrangeiras). O minério sai <b>bruto</b>, sem ser transformado no país, e a atividade gera <b>poucos empregos</b> para a população local.</li>
        <li><b>Petróleo</b>: concentrado no <b>Golfo da Guiné</b> e no <b>Norte da África</b>. A <mark>Argélia</mark> é a maior produtora e exportadora (2024), seguida de Angola, Chade, RD Congo, Nigéria, Líbia e Egito. A <b>China</b> é o principal comprador do petróleo da África Subsaariana.</li>
      </ul>`,
    keep: `
      <table>
        <tr><th>Conceito</th><th>Em uma frase</th></tr>
        <tr><td><b>Commodity</b></td><td>Produto primário de baixo valor agregado com preço definido pelo mercado mundial</td></tr>
        <tr><td><b>Plantation</b></td><td>Grande fazenda monocultora voltada à exportação, herança colonial</td></tr>
        <tr><td><b>Cacau</b></td><td>Costa do Marfim e Gana são os maiores produtores do mundo</td></tr>
        <tr><td><b>Mineração</b></td><td>Transnacionais, minério bruto, poucos empregos</td></tr>
        <tr><td><b>Petróleo</b></td><td>Argélia em 1º lugar; China é a maior compradora</td></tr>
      </table>
      <div class="trick"><b>💡 Truque:</b> "Vende barato, compra caro". A África vende a matéria-prima e depois compra o produto pronto.</div>`,
    checks: [
      {src:"Apostila Q1", q:"A vulnerabilidade econômica de muitos países africanos está ligada ao modelo baseado em commodities, que são:", o:["Equipamentos eletrônicos de alta tecnologia feitos em parques industriais africanos","Produtos primários simples (agrícolas, minerais ou energéticos) de baixo valor agregado, cujos preços oscilam no mercado internacional","Serviços financeiros digitais exportados para bolsas da Europa","Bens industriais acabados cuja venda é proibida fora da África"], a:1, e:"Commodities são matérias-primas simples. Como o preço varia no mercado mundial, quem depende delas fica com a economia instável."},
      {src:"Apostila Q2", q:"Costa do Marfim e Gana são os maiores produtores mundiais de cacau. Esse sistema, herdado da colonização e voltado às indústrias estrangeiras, é marcado pelas:", o:["Pequenas propriedades familiares para consumo local","Cooperativas urbanas de reciclagem e biotecnologia","Plantations: grandes propriedades monocultoras voltadas à exportação","Fazendas coletivas estatais que proíbem o comércio exterior"], a:2, e:"Plantation = grande propriedade + um produto só + exportação. Vem do período colonial."},
      {src:"Apostila Q3", q:"Uma característica marcante da mineração na África é que ela:", o:["É controlada por transnacionais, exporta minério bruto e emprega uma parcela muito pequena da população","Emprega mais de 90% dos trabalhadores urbanos","Garante distribuição igualitária da renda","Elimina a necessidade de portos e ferrovias"], a:0, e:"Três palavras: transnacionais, bruto, poucos empregos."}
    ],
    open: {q:"Por que depender de commodities deixa a economia de um país africano instável?", model:"Porque as commodities são produtos primários de baixo valor agregado e o preço delas é decidido no mercado mundial, subindo e descendo. Quando o preço cai, o país perde muito dinheiro. Além disso, ele vende a matéria-prima barata e não ganha com a transformação dela em produto industrializado.", keys:["Falei em baixo valor agregado","Falei que o preço varia no mercado mundial (internacional)","Expliquei a consequência (o país perde renda quando o preço cai)"]}
  },
  {
    id: "g2", title: "Campo e cidade: muita gente indo para as cidades",
    meta: "Espaço rural · crescimento urbano · Norte × Subsaariana",
    learn: `
      <p><b>No campo:</b> em 2024, cerca de <mark>58%</mark> da população da África Subsaariana ainda vivia no campo. As plantations ficam com os <b>melhores solos</b> e aceleram a <b>erosão</b> e o desgaste da terra. Já as <b>pequenas propriedades familiares</b> plantam comida para o <b>mercado interno</b> (banana, inhame, abacaxi, pimenta) e criam animais (pastoreio) nas áreas semiáridas.</p>
      <p><b>Nas cidades:</b> em 2024, <b>mais de 40%</b> dos africanos já viviam em cidades. A projeção é chegar a <b>cerca de 60% em 2050</b>, ou seja, a África vai ser um continente predominantemente urbano.</p>
      <p>Mas atenção: <mark>mais cidade não significa mais qualidade de vida</mark>. As cidades crescem rápido demais e sem investimento. Faltam <b>moradia</b>, <b>saneamento básico</b> (há esgoto a céu aberto e doenças como a <b>cólera</b>), <b>energia elétrica</b> e <b>emprego formal</b>. O resultado são favelas e subemprego.</p>
      <p>A urbanização é diferente nas duas grandes regiões do continente:</p>
      <table>
        <tr><th></th><th>Norte da África</th><th>África Subsaariana</th></tr>
        <tr><td><b>Nível</b></td><td><b>Mais urbanizado</b> (≈ 289 milhões de moradores urbanos; Líbia com mais de 82%)</td><td><b>Menos urbanizada</b> (≈ 44% em 2024)</td></tr>
        <tr><td><b>Onde vivem</b></td><td>Litoral do Mar Mediterrâneo e Delta do Rio Nilo. O <b>Cairo</b> é a maior metrópole</td><td>Grandes cidades <b>portuárias criadas na colonização</b>: Lagos, Acra, Dacar, Cidade do Cabo, Dar es Salaam</td></tr>
        <tr><td><b>Favelas</b></td><td>No <b>Egito</b>, as favelas <b>diminuíram</b>: de 42% (2000) para 4% (2022)</td><td>Muita <b>desigualdade e favelização</b>, como em Maputo e Kinshasa</td></tr>
      </table>`,
    keep: `
      <ul>
        <li>58% da África Subsaariana no <b>campo</b> (2024).</li>
        <li>Cidades: <b>&gt; 40%</b> em 2024 → <b>≈ 60%</b> em 2050.</li>
        <li>Crescimento urbano rápido <b>sem</b> infraestrutura → favelas, falta de saneamento e de emprego.</li>
        <li>Norte = mais urbano. Subsaariana = menos urbana, com cidades portuárias coloniais.</li>
      </ul>
      <div class="trick"><b>💡 Truque:</b> Egito <b>4</b>2 → <b>4</b>: o número "encolheu", as favelas encolheram.</div>`,
    checks: [
      {src:"Apostila Q4", q:"Em 2024, pouco mais de 40% dos africanos viviam em cidades, e a projeção é de cerca de 60% em 2050. Os estudiosos alertam que esse rápido crescimento urbano:", o:["Significa pleno desenvolvimento e fim imediato da pobreza","Não vem acompanhado de investimentos suficientes em infraestrutura, gerando falta de moradia, saneamento, saúde e emprego formal","Decorre do abandono total da agricultura no Sahel","Reduziu a zero as favelas nas periferias"], a:1, e:"Cidade cresce rápido, mas sem moradia, saneamento e emprego. Mais cidade não garante qualidade de vida."},
      {src:"Apostila Q5", q:"Comparando a urbanização do Norte da África com a da África Subsaariana, é correto afirmar que:", o:["O Norte é mais urbanizado, com população no Mediterrâneo e no Delta do Nilo (Cairo); a Subsaariana é menos urbanizada, com cidades portuárias coloniais e forte segregação","A Subsaariana é 95% urbanizada e o Norte não tem cidades grandes","As duas regiões têm exatamente o mesmo acesso a energia e saneamento","As favelas do Egito passaram de 4% para 42% entre 2000 e 2022"], a:0, e:"Norte mais urbano; Subsaariana menos urbana e desigual. No Egito as favelas caíram de 42% para 4%, não o contrário."}
    ],
    open: {q:"Por que o crescimento das cidades africanas não significa, sozinho, melhor qualidade de vida?", model:"Porque as cidades estão crescendo muito rápido, sem investimento suficiente em infraestrutura. Faltam moradia, saneamento básico, energia elétrica e emprego formal. Por isso surgem favelas, doenças como a cólera e subemprego.", keys:["Falei que o crescimento é rápido e sem infraestrutura","Citei pelo menos dois problemas (moradia, saneamento, energia, emprego)","Citei uma consequência (favelas, doenças, subemprego)"]}
  },
  {
    id: "g3", title: "Conflitos: por que a África tem tantas guerras",
    meta: "Fronteiras artificiais · Ruanda · Sudão do Sul · terrorismo · Apartheid",
    learn: `
      <p><b>A raiz:</b> no século XIX, na <b>Conferência de Berlim</b>, os europeus dividiram a África entre si, <b>sem consultar os africanos</b>. Eles traçaram <mark>fronteiras artificiais</mark>, pensando nos interesses deles. Assim, povos <b>rivais</b> ficaram dentro do mesmo país e povos <b>irmãos</b> (da mesma etnia) foram separados em países diferentes. Quando esses países ficaram independentes, as rivalidades viraram guerras. A isso se somam as disputas por <b>minérios e petróleo</b>.</p>
      <p>Essas guerras geram milhões de <b>refugiados</b> (pessoas obrigadas a fugir do seu país). Quem cuida deles é a <mark>ACNUR</mark>, agência da ONU.</p>
      <table>
        <tr><th>Caso</th><th>O que aconteceu</th></tr>
        <tr><td><b>Ruanda (1994)</b></td><td>Ex-colônia <b>belga</b>. Havia rivalidade entre os <b>hutus</b> (maioria) e os <b>tútsis</b>. Em 1994, <b>extremistas hutus</b> que estavam no poder promoveram um <b>genocídio</b>: mais de <b>1 milhão de tútsis</b> mortos e milhões de pessoas em fuga. Hoje o país busca a <b>reconciliação</b>: tirou a etnia dos documentos de identidade.</td></tr>
        <tr><td><b>Sudão e Sudão do Sul (2011)</b></td><td>Décadas de guerra entre o <b>Norte</b> (maioria muçulmana árabe, que concentrava a riqueza do <b>petróleo</b>) e o <b>Sul</b> (população negra, cristã e de religiões tradicionais). Em <b>2011</b> o Sudão do Sul ficou independente. Mas desde <b>2013</b> (piorando em 2020 e 2024) há <b>novas guerras internas</b> entre grupos étnicos: mais de <b>4,3 milhões</b> de refugiados e risco de fome.</td></tr>
        <tr><td><b>Terrorismo</b></td><td><b>Boko Haram</b> (Nigéria, Chade e Camarões) e <b>Al-Shabaab</b> (Somália) fazem atentados e sequestros. Objetivo: criar um <b>Estado Islâmico</b> regido pela <b>Sharia</b> (lei tradicional islâmica) e combater a influência ocidental.</td></tr>
        <tr><td><b>Apartheid (1948–1990)</b></td><td>Na <b>África do Sul</b>, a <b>minoria branca</b> criou em 1948 um regime oficial de <b>segregação racial</b>: negros sem direitos políticos e bairros, escolas e serviços separados. Acabou nos anos 1990 com uma nova Constituição, a libertação de <b>Nelson Mandela</b> (preso por <b>27 anos</b>) e sua eleição para <b>presidente</b>. Mas a <b>desigualdade social continua</b>.</td></tr>
      </table>`,
    keep: `
      <div class="trick"><b>💡 Truque de Ruanda:</b> <b>H</b>utus = <b>H</b>avia mais deles e estavam no poder (os agressores). Tútsis = as vítimas.</div>
      <div class="trick"><b>💡 Truque do "não acabou":</b> A independência do Sudão do Sul <b>não</b> acabou com a guerra. O fim do Apartheid <b>não</b> acabou com a desigualdade. Alternativa que diz "resolveu tudo" está errada.</div>`,
    checks: [
      {src:"Apostila Q6", q:"Uma das principais raízes dos conflitos africanos atuais vem do século XIX, quando as potências europeias:", o:["Respeitaram as fronteiras culturais dos antigos reinos africanos","Partilharam o continente com fronteiras artificiais, reunindo grupos rivais e dividindo etnias irmãs","Industrializaram as colônias e deram independência em 1885","Impediram a exploração de recursos naturais"], a:1, e:"Conferência de Berlim: fronteiras artificiais, sem consultar os africanos."},
      {src:"Apostila Q7", q:"Sobre o genocídio em Ruanda (1994), é correto:", o:["Extremistas hutus no poder exterminaram a população tútsi; hoje o país busca reconciliação retirando a etnia dos documentos","Foi uma guerra naval contra a África do Sul pelo Canal de Suez","Foi causado pela invasão de países sul-americanos atrás de petróleo","Dividiu Ruanda em cinco países governados por monarquias europeias"], a:0, e:"Hutus (agressores, no poder) × tútsis (vítimas). Mais de 1 milhão de mortos."},
      {src:"Apostila Q8", q:"Sobre a separação do Sudão do Sul (2011) e o que veio depois:", o:["Envolveu diferenças étnico-religiosas e disputa pelo petróleo; depois de 2011, o Sudão do Sul teve novos conflitos internos, refugiados e risco de fome","A independência resolveu todos os problemas e acabou com as guerras","O Sudão do Sul não tem petróleo, por isso nunca houve disputa","A União Europeia dividiu o país para mudar sua sede para Cartum"], a:0, e:"Norte muçulmano árabe × Sul negro cristão + petróleo. Independência em 2011, mas guerra interna desde 2013."},
      {src:"Apostila Q9", q:"A agência da ONU que protege e ajuda refugiados é a:", o:["OMC","ACNUR","FMI","OTAN"], a:1, e:"ACNUR = Alto Comissariado das Nações Unidas para Refugiados. OMC = comércio, FMI = dinheiro, OTAN = militar."},
      {src:"Apostila Q10", q:"O principal objetivo declarado do Boko Haram e do Al-Shabaab é:", o:["Implantar democracias laicas com voto feminino","Criar um Estado Islâmico regido pela Sharia, combatendo a influência ocidental","Integrar cristãos, muçulmanos e animistas","Restaurar o domínio colonial europeu"], a:1, e:"Estado Islâmico + Sharia (lei islâmica tradicional)."},
      {src:"Apostila Q11", q:"Sobre o Apartheid na África do Sul, é correto:", o:["Foi segregação racial oficial que tirou direitos da maioria negra; acabou nos anos 1990 com Mandela, mas a desigualdade persiste","Garantiu igualdade entre brancos e negros desde 1948","Foi derrubado pela União Soviética em 1955","Acabou com toda a desigualdade logo após 1994"], a:0, e:"1948–1990, minoria branca, Mandela preso 27 anos e eleito presidente. A desigualdade continua."}
    ],
    open: {q:"Explique como a Conferência de Berlim ajuda a entender os conflitos atuais na África.", model:"Na Conferência de Berlim (1884–1885), os europeus dividiram a África sem consultar os africanos e traçaram fronteiras artificiais. Com isso, povos rivais ficaram no mesmo país e etnias irmãs foram separadas. Depois das independências, essas rivalidades geraram guerras civis, agravadas pela disputa por minérios e petróleo.", keys:["Disse que os europeus dividiram a África sem os africanos","Usei a ideia de fronteiras artificiais","Expliquei: juntou rivais e separou etnias irmãs","Liguei isso às guerras de hoje (e à disputa por recursos)"]}
  },
  {
    id: "g4", title: "Integração: organizações e blocos",
    meta: "Commonwealth · União Africana · BRICS e NBD · Banco Mundial · PNUD",
    learn: `
      <p>Depois das independências, os países africanos passaram a participar de organizações para cooperar, fazer comércio e conseguir dinheiro para se desenvolver.</p>
      <table>
        <tr><th>Organização</th><th>Quem participa</th><th>Para que serve</th></tr>
        <tr><td><b>Commonwealth</b></td><td>O <b>Reino Unido</b> e suas <b>ex-colônias</b> (na África: África do Sul, Nigéria, Gana, Quênia e Moçambique)</td><td>Cooperação política, promoção da <b>democracia</b> e <b>comércio</b> (inclusive para vender produtos industrializados britânicos)</td></tr>
        <tr><td><b>União Africana (UA)</b></td><td>Os <b>54 países</b> africanos. Criada em <b>2002</b>, no lugar da <b>OUA</b> (Organização da Unidade Africana)</td><td>Defender a <b>soberania</b>, promover a <b>paz</b>, a <b>integração econômica</b> e o desenvolvimento sustentável. Ex.: <b>AfCFTA</b>, a Zona de Comércio Livre Continental Africana (apoiada pela OMC)</td></tr>
        <tr><td><b>BRICS</b> e <b>NBD</b></td><td>A <b>África do Sul</b> está no BRICS com Brasil, Rússia, Índia e China, mais novos membros como <b>Egito e Etiópia</b>. O <b>Novo Banco de Desenvolvimento</b> foi criado em <b>2014</b></td><td>O NBD é uma <mark>alternativa ao Banco Mundial e ao FMI</mark>: financia infraestrutura e desenvolvimento</td></tr>
        <tr><td><b>Banco Mundial</b></td><td>Instituição global</td><td><b>Empréstimos</b> com juros mais baixos e prazos maiores para infraestrutura, água potável e energia renovável</td></tr>
        <tr><td><b>PNUD</b> (ONU)</td><td>Programa das Nações Unidas para o Desenvolvimento</td><td><b>Assistência humanitária</b>, paz, direitos humanos e desenvolvimento sustentável</td></tr>
      </table>`,
    keep: `
      <div class="trick"><b>💡 Truque:</b> <i>Commonwealth</i> quer dizer "riqueza comum". É o "clube" do <b>Reino Unido</b> com as ex-colônias. Não tem nada a ver com a União Europeia nem com o euro.</div>
      <div class="trick"><b>💡 Truque:</b> Banco Mundial = <b>empresta dinheiro</b>. PNUD = <b>ajuda humanitária e desenvolvimento</b>. Na prova, costumam vir nessa ordem ("respectivamente").</div>`,
    checks: [
      {src:"Apostila Q12", q:"A Commonwealth, da qual participam África do Sul, Nigéria, Gana, Quênia e Moçambique, reúne:", o:["Países de língua espanhola da América Latina e da África Central","O Reino Unido e suas ex-colônias, para cooperação política, democracia e comércio","Nações do Oriente Médio que boicotam a Europa","Membros da União Europeia que usam o euro na África"], a:1, e:"Commonwealth = Reino Unido + ex-colônias."},
      {src:"Apostila Q13", q:"Criada em 2002 no lugar da OUA, a União Africana tem como objetivo:", o:["Estimular a cooperação política e econômica, defender a soberania e promover a paz e o desenvolvimento sustentável","Subordinar os países africanos ao Parlamento Britânico","Proibir o comércio entre vizinhos","Acabar com as línguas nativas e adotar o dólar"], a:0, e:"UA: 54 países, soberania, paz, integração (AfCFTA)."},
      {src:"Apostila Q14", q:"O Novo Banco de Desenvolvimento (NBD), criado pelo BRICS em 2014, tem como finalidade:", o:["Substituir a ONU nas missões de paz","Ser uma alternativa ao Banco Mundial e ao FMI para financiar infraestrutura e desenvolvimento","Impedir investimentos chineses e brasileiros na África","Financiar armas nucleares"], a:1, e:"NBD = alternativa ao Banco Mundial e ao FMI."},
      {src:"Apostila Q15", q:"O Banco Mundial e o PNUD buscam, respectivamente:", o:["Empréstimos com juros baixos para infraestrutura, água e energia; e projetos de ajuda humanitária, paz, direitos humanos e desenvolvimento sustentável","Cobrar tarifas punitivas; e organizar forças mercenárias","Privatizar rios; e encerrar escolas no campo","Proibir investimentos; e suspender ajuda alimentar"], a:0, e:"Banco Mundial empresta. PNUD ajuda (humanitário e desenvolvimento)."}
    ],
    open: {q:"Qual a diferença entre a União Africana e a Commonwealth?", model:"A União Africana, criada em 2002 no lugar da OUA, reúne os 54 países africanos para defender a soberania, promover a paz e a integração econômica (como a AfCFTA). A Commonwealth é liderada pelo Reino Unido e reúne suas ex-colônias, incluindo países africanos, para cooperação política, democracia e comércio.", keys:["UA: só países africanos (54), criada em 2002","UA: soberania, paz, integração","Commonwealth: Reino Unido + ex-colônias","Commonwealth: cooperação, democracia, comércio"]}
  }
  ],
  review: `
    <div class="banana">
      <h3>⚠️ Cascas de banana de Geografia</h3>
      <ul>
        <li>Alternativa que diz que a urbanização <b>garante</b> desenvolvimento ou <b>acabou</b> com as favelas está <b>errada</b>.</li>
        <li>Egito: as favelas <b>caíram</b> de 42% para 4%. A prova pode inverter: <s>"aumentaram de 4% para 42%"</s>.</li>
        <li>Ruanda: <b>extremistas hutus</b> mataram <b>tútsis</b>. Não troque os nomes.</li>
        <li>A independência do Sudão do Sul <b>não</b> acabou com a guerra. O fim do Apartheid <b>não</b> acabou com a desigualdade.</li>
        <li>Siglas: <b>ACNUR</b> = refugiados · OMC = comércio · FMI = dinheiro · OTAN = aliança militar · <b>PNUD</b> = desenvolvimento.</li>
        <li>Commonwealth é do <b>Reino Unido</b>, não da União Europeia.</li>
        <li>Maior produtora de petróleo da África é a <b>Argélia</b>, não a Nigéria.</li>
        <li>Plantation <b>não</b> é roça familiar: é grande, de um produto só e para exportar.</li>
      </ul>
    </div>
    <div class="card"><h3>Se você só lembrar de 6 coisas…</h3><ol>
      <li>A África vive de vender <b>commodities</b> (baixo valor, preço instável).</li>
      <li><b>Plantations</b> = monocultura de exportação; cacau em Costa do Marfim e Gana.</li>
      <li>Cidades: 40% → 60% (2050), <b>sem infraestrutura</b>.</li>
      <li>Conflitos vêm das <b>fronteiras artificiais</b> da Conferência de Berlim.</li>
      <li>Ruanda 1994, Sudão do Sul 2011, Apartheid 1948–1990, Mandela.</li>
      <li>UA (54 países, 2002), Commonwealth (Reino Unido), NBD do BRICS (2014).</li>
    </ol></div>`,
  deck: [["1884–85","Conferência de Berlim: fronteiras artificiais"],["1948","Começa o Apartheid"],["1994","Genocídio em Ruanda"],["2002","Criação da União Africana"],["2011","Independência do Sudão do Sul"],["2013","Começa a guerra interna no Sudão do Sul"],["2014","BRICS cria o NBD"],["2050","≈ 60% dos africanos em cidades"],["58%","Da África Subsaariana vive no campo"],["27 anos","Tempo de prisão de Mandela"],["ACNUR","Agência da ONU para refugiados"],["AfCFTA","Zona de livre comércio da África"]],
  sim: [
    {q:"Qual país é o maior produtor e exportador de petróleo da África (2024)?", o:["Nigéria","Argélia","Angola","Egito"], a:1, e:"Argélia. Nigéria e Angola vêm depois."},
    {q:"Qual país é o principal destino do petróleo da África Subsaariana?", o:["Estados Unidos","Reino Unido","China","Brasil"], a:2, e:"A China é o principal comprador."},
    {q:"Qual destes países NÃO aparece entre os maiores PIBs africanos de 2024?", o:["África do Sul","Egito","Nigéria","Ruanda"], a:3, e:"Os maiores PIBs: África do Sul, Egito, Argélia, Nigéria e Marrocos."},
    {q:"Que problema ambiental as plantations causam no espaço rural?", o:["Ocupam os melhores solos e aceleram a erosão e o desgaste do solo","Acabam com a exportação","Plantam só alimentos para o mercado interno","Aumentam as florestas"], a:0, e:"Ficam com os melhores solos e os desgastam."},
    {q:"Quem abastece o mercado interno africano com banana, inhame e abacaxi?", o:["As transnacionais da mineração","As pequenas propriedades familiares","As plantations de cacau","O Banco Mundial"], a:1, e:"As pequenas propriedades familiares produzem comida para dentro do país."},
    {q:"Qual destas cidades NÃO é uma cidade portuária colonial da África Subsaariana?", o:["Lagos","Dacar","Cairo","Acra"], a:2, e:"O Cairo fica no Norte da África, no Delta do Nilo."},
    {q:"O Boko Haram atua principalmente em:", o:["Somália","Nigéria, Chade e Camarões","Egito e Líbia","África do Sul"], a:1, e:"Boko Haram: Nigéria, Chade e Camarões. Al-Shabaab: Somália."},
    {q:"Ruanda foi colônia de qual país europeu?", o:["Bélgica","Portugal","Itália","Espanha"], a:0, e:"Ruanda é ex-colônia belga."},
    {q:"Sobre Nelson Mandela, é correto dizer que:", o:["Criou o Apartheid em 1948","Ficou preso por 27 anos e foi eleito presidente após o fim do Apartheid","Liderou o Boko Haram","Fundou a Commonwealth"], a:1, e:"Símbolo da luta contra o Apartheid, preso 27 anos e depois presidente."},
    {q:"A União Africana substituiu qual organização?", o:["OTAN","OUA (Organização da Unidade Africana)","OMC","ONU"], a:1, e:"Em 2002, a UA substituiu a OUA."},
    {q:"A AfCFTA é:", o:["Um exército africano","Uma moeda única","A Zona de Comércio Livre Continental Africana","Uma agência de refugiados"], a:2, e:"É a zona de livre comércio que a União Africana promove."},
    {q:"Por que as economias que dependem de commodities são instáveis?", o:["Porque os preços das commodities variam conforme o mercado mundial","Porque as commodities são proibidas de exportar","Porque têm alto valor agregado","Porque só são vendidas dentro do país"], a:0, e:"Preço decidido lá fora, que sobe e desce."}
  ]
};
