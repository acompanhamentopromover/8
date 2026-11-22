window.SUBJ = window.SUBJ || {};
SUBJ.his = {
  title: "História",
  sub: "Expansão industrial, teorias científicas, imperialismo e EUA no século XIX",
  topics: [
  {
    id: "h1", title: "A indústria se espalha e as novas teorias",
    meta: "Expansão industrial · Positivismo · Darwin · Darwinismo social",
    learn: `
      <p>A Revolução Industrial começou na <b>Inglaterra</b>. Na <b>2ª metade do século XIX</b>, ela se espalhou para a <b>Bélgica, França, Alemanha, Itália e Rússia</b>, e também para os <b>Estados Unidos</b> e o <b>Japão</b>.</p>
      <p>Três coisas permitiram essa expansão:</p>
      <ul>
        <li><b>Ferrovias</b>: ligavam os mercados e levavam matéria-prima até as fábricas.</li>
        <li><b>Bancos</b>: emprestavam o dinheiro para construir fábricas.</li>
        <li><b>Carvão e ferro</b>: grandes reservas, como o <b>Vale do Ruhr</b> (Alemanha) e a <b>Alsácia-Lorena</b>.</li>
      </ul>
      <p>Na mesma época surgiram novas ideias científicas e filosóficas. São três, e a prova adora misturar:</p>
      <table>
        <tr><th>Teoria</th><th>Quem</th><th>O que dizia</th></tr>
        <tr><td><b>Positivismo</b></td><td>Auguste Comte (francês)</td><td>Só o conhecimento <b>científico</b>, baseado em <b>observação e experimento</b>, é verdadeiro. O progresso depende da <b>ordem</b> e da ciência. Lema: <mark>"Ordem e Progresso"</mark>, que está na bandeira do Brasil.</td></tr>
        <tr><td><b>Evolucionismo</b></td><td>Charles Darwin (inglês)</td><td>No livro <i>A Origem das Espécies</i> (<b>1859</b>), explicou que os <b>seres vivos</b> evoluem pela <b>seleção natural</b>: sobrevivem os mais adaptados ao ambiente.</td></tr>
        <tr><td><b>Darwinismo social</b> e eugenismo</td><td>Herbert Spencer</td><td>Uma <b>distorção</b> (pseudociência) que aplicou a seleção natural às <b>sociedades humanas</b>. Dizia que os europeus brancos seriam "superiores". Serviu para <mark>justificar o imperialismo</mark>, como uma "missão civilizatória" ou o "fardo do homem branco".</td></tr>
      </table>`,
    keep: `
      <div class="trick"><b>💡 Truque:</b> <b>C</b>omte = <b>C</b>iência + bandeira do Brasil. <b>D</b>arwin = bichos e plantas (natureza). <b>S</b>pencer = <b>S</b>ociedade (a distorção racista).</div>`,
    checks: [
      {src:"Apostila Q1", q:"Um fator decisivo para a rápida expansão industrial na Europa continental (Alemanha, França, Bélgica) foi:", o:["O abandono do carvão e das máquinas a vapor","A construção de ferrovias, o apoio dos bancos e o uso de reservas de ferro e carvão","A abolição da propriedade privada","A proibição de exportar manufaturados"], a:1, e:"Ferrovias + bancos + carvão e ferro."},
      {src:"Apostila Q2", q:"O Positivismo de Auguste Comte defendia que:", o:["Explicações religiosas deveriam substituir a Física e a Química","O progresso dependia da ordem social e do conhecimento científico baseado na observação","As sociedades evoluem só por revoluções camponesas contra a ciência","A natureza deveria ser estudada sem experimentos"], a:1, e:"Ordem + ciência = progresso. \"Ordem e Progresso\"."},
      {src:"Apostila Q3", q:"O Darwinismo Social, criado por pensadores como Herbert Spencer, foi usado pelas potências europeias para:", o:["Defender a igualdade entre os povos","Justificar o imperialismo como \"missão civilizatória\" sobre povos considerados \"inferiores\"","Condenar o racismo e devolver as colônias","Provar que a miscigenação era o caminho para a indústria"], a:1, e:"Distorção de Darwin usada para justificar a dominação."}
    ],
    open: {q:"Qual a diferença entre a teoria de Darwin e o darwinismo social?", model:"Darwin estudou os seres vivos e explicou que eles evoluem pela seleção natural, em que sobrevivem os mais adaptados. O darwinismo social, de Herbert Spencer, distorceu essa ideia e aplicou às sociedades humanas, dizendo que os europeus brancos eram superiores. Isso serviu para justificar o imperialismo.", keys:["Darwin: seres vivos e seleção natural","Darwinismo social: aplicou às sociedades (Spencer)","Disse que é uma distorção / ideia racista","Disse que justificou o imperialismo"]}
  },
  {
    id: "h2", title: "2ª Revolução Industrial e os motivos do imperialismo",
    meta: "Aço, petróleo, eletricidade · Taylorismo e Fordismo · monopólios · por que conquistar",
    learn: `
      <p>A partir de <b>1870</b> começa a <b>2ª Revolução Industrial</b>. Ela mudou a economia do mundo.</p>
      <ul>
        <li><b>Energia:</b> o <mark>petróleo</mark> (motor a combustão) e a <mark>eletricidade</mark> se somam ao carvão.</li>
        <li><b>Materiais e invenções:</b> o <b>aço</b> substitui o ferro fundido. Surgem a indústria <b>química</b>, o <b>automóvel</b>, o <b>telégrafo</b>, o <b>telefone</b> e o <b>rádio</b>.</li>
        <li><b>Taylorismo:</b> cada operário faz uma tarefa só, e o <b>tempo é cronometrado</b>.</li>
        <li><b>Fordismo:</b> <b>linha de montagem</b> com esteira rolante: o produto passa pelo operário. É a <b>produção em massa</b>.</li>
        <li><b>Monopólios:</b> empresas gigantes se juntam para controlar o mercado: <b>trustes, cartéis e holdings</b>.</li>
      </ul>
      <p><b>Por que isso levou ao imperialismo?</b> Com tantas fábricas produzindo tanto, as potências precisavam de três coisas que não tinham em casa:</p>
      <div class="chain">
        <div>2ª Revolução Industrial<small>aço, petróleo, eletricidade</small></div><div class="arr">→</div>
        <div>O capitalismo precisa de<small>matérias-primas baratas + mercados consumidores + lugares para investir capitais</small></div><div class="arr">→</div>
        <div>IMPERIALISMO na África e na Ásia<small>justificado pelo darwinismo social</small></div>
      </div>
      <p>As matérias-primas eram borracha, petróleo, cobre e estanho. Esse movimento também se chama <b>neocolonialismo</b>.</p>`,
    keep: `
      <div class="trick"><b>💡 Truque "MMC" do imperialismo:</b> <b>M</b>atéria-prima, <b>M</b>ercado, <b>C</b>apital.</div>
      <div class="trick"><b>💡 Truque:</b> <b>T</b>aylor = <b>T</b>empo (cronômetro). <b>F</b>ord = <b>F</b>ila de montagem (esteira).</div>
      <div class="note"><b>Não confunda:</b> o <b>colonialismo</b> do <b>século XVI</b> foi na <b>América</b>, atrás de especiarias e metais preciosos (mercantilismo). O <b>imperialismo</b> do <b>século XIX</b> foi na <b>África e na Ásia</b>, movido pela 2ª Revolução Industrial.</div>`,
    checks: [
      {src:"Apostila Q4", q:"São elementos característicos da 2ª Revolução Industrial:", o:["Teares manuais e energia dos moinhos","Eletricidade e petróleo, aço, indústria química, automóvel, telefone e rádio","Volta do artesanato medieval","Imprensa de Gutenberg e caravelas"], a:1, e:"Eletricidade + petróleo + aço + química + automóvel + telefone + rádio."},
      {src:"Apostila Q5", q:"Uma característica central do Taylorismo e do Fordismo foi:", o:["Especialização das tarefas, controle do tempo e linha de montagem com esteira para produção em massa","Cada operário fazer o produto inteiro no seu ritmo","Reduzir a produção para evitar consumo","Acabar com a divisão do trabalho"], a:0, e:"Taylor: tarefa cronometrada. Ford: esteira e produção em massa."},
      {src:"Apostila Q6", q:"As principais razões econômicas do imperialismo do século XIX foram a busca por:", o:["Especiarias e metais preciosos para monarquias absolutistas do século XVI","Matérias-primas baratas, mercados consumidores e áreas para investir capitais","Terras na América do Sul para plantation de açúcar","Rotas terrestres para substituir a navegação a vapor"], a:1, e:"MMC: matéria-prima, mercado, capital. Especiarias são do século XVI."}
    ],
    open: {q:"Explique a relação entre a 2ª Revolução Industrial e o imperialismo.", model:"A 2ª Revolução Industrial aumentou muito a produção das fábricas. Para continuar crescendo, as potências precisavam de matérias-primas baratas, de mercados para vender seus produtos e de lugares para investir o dinheiro que sobrava. Por isso conquistaram territórios na África e na Ásia, usando o darwinismo social como justificativa.", keys:["Disse que a produção industrial aumentou","Citei matérias-primas, mercados e capitais","Disse que conquistaram África e Ásia","Citei a justificativa (darwinismo social / missão civilizatória)"]}
  },
  {
    id: "h3", title: "O imperialismo na África e na Ásia",
    meta: "Conferência de Berlim · resistências · Índia · China · Japão",
    learn: `
      <h4 style="margin:6px 0">🌍 A partilha da África</h4>
      <p>A <mark>Conferência de Berlim (1884–1885)</mark> foi convocada pelo chanceler alemão <b>Otto von Bismarck</b>. Participaram 14 países e <b>nenhum representante africano</b>. Ela criou a regra da <b>"ocupação efetiva"</b> (para ficar com um território, o país europeu tinha que ocupá-lo de verdade) e traçou <b>fronteiras artificiais</b>, ignorando etnias, línguas e reinos africanos. Isso causou graves conflitos depois.</p>
      <ul>
        <li><b>Reino Unido</b>: queria ligar o Egito à África do Sul (eixo <b>Cairo–Cabo</b>).</li>
        <li><b>França</b>: outro grande império.</li>
        <li><b>Leopoldo II</b>, rei da Bélgica: o <b>Congo</b> era propriedade pessoal dele. Domínio <b>brutal</b>, com trabalho forçado e mutilações na extração da <b>borracha</b>.</li>
      </ul>
      <p><b>Os africanos resistiram:</b></p>
      <ul>
        <li><b>Batalha de Adwa (1896)</b>: a <b>Etiópia</b>, liderada por <b>Menelik II</b>, <b>derrotou a Itália</b>. Etiópia e <b>Libéria</b> foram os únicos países que continuaram independentes.</li>
        <li><b>Guerra dos Bôeres</b>: na <b>África do Sul</b>, entre os bôeres (colonos de origem <b>holandesa</b>) e os <b>britânicos</b>, pela posse das minas de <b>ouro e diamantes</b>.</li>
      </ul>
      <h4 style="margin:14px 0 6px">🌏 A Ásia</h4>
      <table>
        <tr><th>País</th><th>O que aconteceu</th></tr>
        <tr><td><b>Índia</b><br><small>"Joia da Coroa Britânica"</small></td><td>Explorada pela <b>Companhia das Índias Orientais</b> (inglesa). Em <b>1857</b>, a <b>Revolta dos Cipaios</b>: soldados indianos do exército britânico se rebelaram contra a exploração e o desrespeito à cultura deles. Depois disso, o Reino Unido passou a <b>governar a Índia diretamente</b>.</td></tr>
        <tr><td><b>China</b></td><td>Comerciantes ingleses vendiam <b>ópio</b> (uma droga) ilegalmente na China. A China tentou impedir e perdeu as <b>Guerras do Ópio (1839–1860)</b> para a Inglaterra. Assinou o <b>Tratado de Nanquim</b> (1842): <b>abrir portos</b>, pagar <b>indenizações</b> e entregar <b>Hong Kong</b> ao Reino Unido. Depois foi dividida em zonas de influência estrangeira, o que gerou a <b>Revolta dos Boxers (1899–1901)</b>, uma reação nacionalista.</td></tr>
        <tr><td><b>Japão</b></td><td>Pressionado pelos <b>EUA</b> a abrir seus portos. Em <b>1868</b> começa a <b>Era Meiji</b>: o imperador <b>Mutsuhito</b> acabou com o <b>feudalismo dos xoguns</b> e o Estado comandou uma modernização rápida da indústria, da educação e do exército. O Japão <mark>escapou de ser colonizado e virou a única potência imperialista da Ásia</mark>.</td></tr>
      </table>`,
    keep: `
      <div class="trick"><b>💡 Truque da Ásia:</b> <b>Índia</b> → Cipaios (1857). <b>China</b> → Ópio → Nanquim → Hong Kong → Boxers. <b>Japão</b> → Meiji (1868) → vira imperialista.</div>
      <div class="trick"><b>💡 Truque de Adwa:</b> "A Etiópia <b>A</b>rrasou em <b>A</b>dwa". Foi a Etiópia que venceu a Itália, não o contrário.</div>`,
    checks: [
      {src:"Apostila Q7", q:"Uma consequência marcante da Conferência de Berlim (1884–1885) foi:", o:["O respeito às fronteiras tradicionais, com participação de líderes africanos","O traçado de fronteiras artificiais sem consultar os africanos, reunindo rivais e separando etnias irmãs","A proibição de explorar minérios e borracha","A independência imediata das colônias"], a:1, e:"Sem africanos, fronteiras artificiais."},
      {src:"Apostila Q8", q:"Sobre a partilha da África e a resistência africana, é correto:", o:["A Etiópia derrotou a Itália na Batalha de Adwa (1896) e manteve a independência, ao lado da Libéria","O Congo de Leopoldo II respeitou os direitos humanos","A Guerra dos Bôeres foi entre França e Portugal pelo Saara","Nenhum povo africano resistiu"], a:0, e:"Adwa: Etiópia vence. Congo de Leopoldo II foi brutal. Bôeres × britânicos na África do Sul."},
      {src:"Apostila Q9", q:"Em 1857, soldados indianos do exército britânico se rebelaram. Esse episódio é a:", o:["Guerra do Ópio","Revolta dos Cipaios","Restauração Meiji","Guerra de Secessão"], a:1, e:"Cipaios = Índia."},
      {src:"Apostila Q10", q:"Derrotada nas Guerras do Ópio, a China assinou o Tratado de Nanquim, que determinou:", o:["A expulsão dos europeus e o fechamento dos portos","A abertura forçada de portos, pesadas indenizações e a entrega de Hong Kong ao Reino Unido","Uma aliança com a Inglaterra para colonizar os EUA","O fim das zonas de influência"], a:1, e:"Portos abertos, indenizações e Hong Kong."},
      {src:"Apostila Q11", q:"A Era (ou Restauração) Meiji, a partir de 1868, consistiu em:", o:["Manter o feudalismo e proibir a ciência ocidental","Abolir o feudalismo, modernizar indústria, educação e exército pelo Estado e tornar o Japão potência imperialista","Entregar o Japão à França e à Rússia","Abandonar a indústria pela agricultura de subsistência"], a:1, e:"Fim dos xoguns, modernização, Japão imperialista."}
    ],
    open: {q:"Por que o Japão teve um destino diferente da China e da Índia no século XIX?", model:"Enquanto a Índia virou colônia britânica e a China foi derrotada e dividida em zonas de influência, o Japão reagiu com a Era Meiji (1868). O imperador Mutsuhito acabou com o feudalismo dos xoguns, e o Estado modernizou a indústria, a educação e o exército. Assim o Japão não foi colonizado e se tornou uma potência imperialista.", keys:["Disse o que aconteceu com Índia e/ou China (dominadas)","Citei a Era Meiji (1868) / Mutsuhito","Disse que acabou o feudalismo e houve modernização pelo Estado","Disse que o Japão virou potência imperialista"]}
  },
  {
    id: "h4", title: "Os Estados Unidos no século XIX",
    meta: "Marcha para o Oeste · Destino Manifesto · Guerra de Secessão · Doutrina Monroe",
    learn: `
      <p><b>Marcha para o Oeste:</b> os EUA cresceram do <b>Oceano Atlântico até o Pacífico</b>. Conseguiram terras de três formas:</p>
      <ul>
        <li><b>Compras</b>: Louisiana, Flórida e Alasca.</li>
        <li><b>Tratados</b>.</li>
        <li><b>Guerras</b>: a <b>Guerra contra o México (1846–1848)</b> deu aos EUA o <b>Texas</b> e a <b>Califórnia</b> (quase metade do território mexicano).</li>
      </ul>
      <p>A justificativa foi o <mark>Destino Manifesto</mark>: a crença de que os norte-americanos tinham sido <b>escolhidos por Deus</b> para levar sua civilização a todo o território. O resultado foi o <b>massacre dos povos indígenas</b> e o confinamento deles em <b>reservas</b>.</p>
      <p><b>Guerra de Secessão (1861–1865):</b> uma guerra civil entre o Norte e o Sul dos EUA, que tinham modelos de país opostos.</p>
      <table>
        <tr><th></th><th>Norte (União) 🏭</th><th>Sul (Confederados) 🌾</th></tr>
        <tr><td><b>Economia</b></td><td>Industrializado e urbano</td><td>Agrário, grandes lavouras de <b>algodão</b> para exportar</td></tr>
        <tr><td><b>Comércio</b></td><td><b>Protecionista</b> (taxa produtos importados para proteger suas fábricas)</td><td><b>Livre-cambista</b> (queria comércio livre para vender algodão)</td></tr>
        <tr><td><b>Trabalho</b></td><td>Livre e assalariado</td><td><b>Escravizado</b></td></tr>
      </table>
      <p><b>O gatilho:</b> a eleição do abolicionista <b>Abraham Lincoln</b> em <b>1860</b>. Os estados do Sul se separaram e formaram os <b>Estados Confederados</b>.</p>
      <p><b>O resultado:</b> o <b>Norte venceu</b>. O país continuou <b>unido</b>, a escravidão foi <b>abolida</b> (<b>13ª Emenda</b>) e a indústria cresceu muito. Mas o racismo continuou: o Sul criou leis de segregação racial (<b>leis Jim Crow</b>) e surgiu a <b>Ku Klux Klan</b>.</p>
      <p><b>Doutrina Monroe (1823):</b> criada pelo presidente James Monroe, com o lema <mark>"A América para os americanos"</mark>. No começo, era contra a <b>Europa tentar recolonizar</b> a América. No fim do século XIX, passou a justificar o <b>domínio dos EUA sobre a América Latina</b>: intervenções no Caribe, independência de Cuba e construção do Canal do Panamá.</p>`,
    keep: `
      <div class="trick"><b>💡 Truque:</b> <b>N</b>orte = <b>N</b>ovas fábricas. <b>S</b>ul = <b>S</b>afra de algodão e <b>escravidão</b>.</div>
      <div class="note"><b>Não confunda:</b> <b>Destino Manifesto</b> = expansão <b>para dentro</b> do território (rumo ao Oeste). <b>Doutrina Monroe</b> = política <b>para fora</b>, sobre o continente americano.</div>`,
    checks: [
      {src:"Apostila Q12", q:"A Marcha para o Oeste foi legitimada pelo Destino Manifesto, segundo o qual:", o:["Os norte-americanos foram escolhidos por Deus para expandir sua civilização, justificando tomar terras indígenas e mexicanas","Os EUA deveriam devolver as terras aos indígenas e ao México","A expansão só podia ser pacífica, sem ferrovias nem armas","Era proibido migrar para além das Treze Colônias"], a:0, e:"Escolhidos por Deus → expansão para o Oeste."},
      {src:"Apostila Q13", q:"Qual alternativa contrapõe corretamente Norte e Sul na Guerra de Secessão?", o:["Norte agrário e escravista; Sul industrial e de trabalho livre","Norte industrial, urbano, protecionista e de trabalho livre; Sul com lavoura de algodão para exportação, livre-cambista e escravista","Os dois lados queriam manter a escravidão","O Sul queria uma monarquia ligada à Espanha"], a:1, e:"Norte = fábrica. Sul = algodão e escravidão."},
      {src:"Apostila Q14", q:"A vitória do Norte na Guerra de Secessão (1865) trouxe:", o:["A divisão do país em dois e a volta da escravidão no Norte","A unidade do território, a abolição da escravidão (13ª Emenda) e o crescimento industrial, embora a segregação racial tenha continuado no Sul","O fim da indústria e a volta a ser colônia britânica","A igualdade total e o fim do preconceito no Sul"], a:1, e:"União + 13ª Emenda + indústria. Mas vieram Jim Crow e Ku Klux Klan."},
      {src:"Apostila Q15", q:"No fim do século XIX, a Doutrina Monroe (\"A América para os americanos\") passou a ser usada para:", o:["Financiar colônias alemãs e britânicas no Caribe","Legitimar a influência e as intervenções dos EUA na América Latina","Isolar os EUA do continente","Mudar a sede do governo para a América do Sul"], a:1, e:"Virou justificativa para o domínio dos EUA sobre a América Latina."}
    ],
    open: {q:"Compare o Destino Manifesto e a Doutrina Monroe.", model:"O Destino Manifesto era a crença de que os norte-americanos foram escolhidos por Deus para se expandir e justificou a Marcha para o Oeste, dentro do território, com a tomada de terras indígenas e mexicanas. A Doutrina Monroe (1823), com o lema \"A América para os americanos\", era uma política externa: primeiro contra a recolonização europeia e, no fim do século, justificando o domínio dos EUA sobre a América Latina.", keys:["Destino Manifesto: escolhidos por Deus, expansão para o Oeste","Destino Manifesto: terras indígenas e mexicanas","Monroe: \"A América para os americanos\" (1823)","Monroe: contra a Europa e depois domínio sobre a América Latina"]}
  }
  ],
  review: `
    <div class="banana">
      <h3>⚠️ Cascas de banana de História</h3>
      <ul>
        <li>Se a alternativa fala em <b>especiarias</b>, <b>metais preciosos</b> ou <b>século XVI</b>, ela está falando do colonialismo antigo, não do imperialismo.</li>
        <li><b>Destino Manifesto</b> = Oeste (dentro). <b>Doutrina Monroe</b> = América Latina (fora).</li>
        <li><b>Darwin</b> = seres vivos. <b>Darwinismo social</b> (Spencer) = distorção para justificar dominação.</li>
        <li>Na Secessão, o <b>Norte</b> é industrial e o <b>Sul</b> é escravista. A prova adora inverter.</li>
        <li>A vitória do Norte <b>não</b> acabou com o racismo: vieram Jim Crow e Ku Klux Klan.</li>
        <li>Cipaios = <b>Índia</b>. Ópio, Nanquim e Boxers = <b>China</b>. Meiji = <b>Japão</b>.</li>
        <li>Em Adwa, quem venceu foi a <b>Etiópia</b>. O Congo de <b>Leopoldo II</b> foi <b>brutal</b>.</li>
        <li>Conferência de Berlim: <b>nenhum</b> africano participou.</li>
      </ul>
    </div>
    <div class="card"><h3>Se você só lembrar de 6 coisas…</h3><ol>
      <li>Indústria se espalhou com <b>ferrovias, bancos, carvão e ferro</b>.</li>
      <li>Comte = Ordem e Progresso · Darwin = seleção natural · Spencer = darwinismo social.</li>
      <li>2ª Revolução (1870): <b>aço, petróleo, eletricidade</b>, Taylor e Ford.</li>
      <li>Imperialismo = <b>MMC</b> (matéria-prima, mercado, capital) na África e na Ásia.</li>
      <li>Berlim (1884–85), Adwa (1896), Cipaios (1857), Ópio e Nanquim, Meiji (1868).</li>
      <li>EUA: Destino Manifesto, Secessão (Norte × Sul, 13ª Emenda), Monroe (1823).</li>
    </ol></div>`,
  deck: [["1823","Doutrina Monroe"],["1839–60","Guerras do Ópio (China)"],["1842","Tratado de Nanquim"],["1846–48","Guerra EUA × México"],["1857","Revolta dos Cipaios (Índia)"],["1859","A Origem das Espécies (Darwin)"],["1860","Eleição de Lincoln"],["1861–65","Guerra de Secessão"],["1868","Era Meiji (Japão)"],["1870","Começa a 2ª Revolução Industrial"],["1884–85","Conferência de Berlim"],["1896","Adwa: Etiópia vence a Itália"],["1899–1901","Revolta dos Boxers (China)"]],
  sim: [
    {q:"Quais regiões tinham grandes reservas de carvão e ferro na Europa?", o:["Vale do Ruhr e Alsácia-Lorena","Delta do Nilo e Sahel","Andes e Amazônia","Sibéria e Saara"], a:0, e:"Vale do Ruhr e Alsácia-Lorena."},
    {q:"Associe corretamente: Herbert Spencer →", o:["Positivismo","Seleção natural dos seres vivos","Darwinismo social","Fordismo"], a:2, e:"Spencer = darwinismo social. Comte = Positivismo. Darwin = seleção natural."},
    {q:"O Taylorismo se caracteriza por:", o:["Linha de montagem com esteira","Divisão das tarefas com controle do tempo (cronômetro)","Concentração de bancos","Trabalho artesanal"], a:1, e:"Taylor = tempo. A esteira é do Fordismo."},
    {q:"Trustes, cartéis e holdings são:", o:["Teorias científicas","Sindicatos de operários","Formas de concentração de empresas (monopólios)","Tratados de paz"], a:2, e:"Grandes empresas que se juntam para dominar o mercado."},
    {q:"A regra da \"ocupação efetiva\" foi criada:", o:["Na Conferência de Berlim","No Tratado de Nanquim","Na Doutrina Monroe","Na Era Meiji"], a:0, e:"Para ficar com o território, era preciso ocupá-lo."},
    {q:"O rei belga Leopoldo II ficou conhecido por:", o:["Libertar o Congo","Um domínio brutal no Congo, com trabalho forçado na extração da borracha","Vencer a Batalha de Adwa","Criar a Commonwealth"], a:1, e:"O Congo era propriedade dele; o domínio foi brutal."},
    {q:"A Guerra dos Bôeres foi entre:", o:["Franceses e portugueses","Bôeres (colonos de origem holandesa) e britânicos, na África do Sul","Etíopes e italianos","Indianos e britânicos"], a:1, e:"Pela posse de ouro e diamantes."},
    {q:"Qual foi a única potência imperialista da Ásia no século XIX?", o:["China","Índia","Japão","Vietnã"], a:2, e:"O Japão, depois da Era Meiji."},
    {q:"A Revolta dos Boxers (1899–1901) foi:", o:["Uma reação nacionalista na China contra as zonas de influência estrangeira","Uma revolta de soldados na Índia","Uma guerra entre Norte e Sul dos EUA","Uma batalha na Etiópia"], a:0, e:"China. Soldados na Índia são os Cipaios."},
    {q:"Como os EUA conseguiram o Texas e a Califórnia?", o:["Comprando da França","Na Guerra contra o México (1846–1848)","Por herança da Espanha","Na Guerra de Secessão"], a:1, e:"Guerra contra o México. A Louisiana foi comprada."},
    {q:"Qual acontecimento levou os estados do Sul a se separarem?", o:["A Doutrina Monroe","A eleição de Abraham Lincoln (1860)","A compra do Alasca","A 13ª Emenda"], a:1, e:"Lincoln era abolicionista; o Sul se separou."},
    {q:"Mesmo depois da 13ª Emenda, a população negra do Sul dos EUA enfrentou:", o:["Leis de segregação (Jim Crow) e a Ku Klux Klan","Igualdade total imediata","A volta da escravidão no Norte","A colonização britânica"], a:0, e:"O racismo continuou."},
    {q:"Qual a diferença entre o colonialismo antigo e o imperialismo?", o:["O colonialismo (séc. XVI) foi na América atrás de especiarias e metais; o imperialismo (séc. XIX) foi na África e Ásia, movido pela indústria","São a mesma coisa","O imperialismo foi no séc. XVI na América","O colonialismo foi movido pela 2ª Revolução Industrial"], a:0, e:"Séculos, lugares e motivos diferentes."},
    {q:"O lema \"A América para os americanos\" pertence:", o:["Ao Destino Manifesto","À Doutrina Monroe","Ao Positivismo","À Era Meiji"], a:1, e:"Doutrina Monroe (1823)."}
  ]
};
