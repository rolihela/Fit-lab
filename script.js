/* ============================================================================
   FITLAB — app de uma página só
   ----------------------------------------------------------------------------
   ONDE COLOCAR SEUS VÍDEOS: em cada item abaixo existe o campo  video: ""
   Basta colar o link entre as aspas:
     • YouTube  → "https://youtu.be/XXXXXXXX"  (ou o link normal do vídeo)
     • Vimeo    → "https://vimeo.com/123456789"
     • Arquivo  → "videos/agachamento.mp4"     (arquivo .mp4 junto do site)
   Enquanto estiver vazio, o app mostra o espaço reservado do vídeo.

   ONDE COLOCAR AS FOTOS DA EQUIPE: campo  foto: ""  →  "fotos/ana.jpg"
   ============================================================================ */

const DATA = {
  treinos: [
    { id:'t1', titulo:'Full body em 20 minutos', local:'Casa', nivel:'Iniciante', duracao:'20 min', gratis:true,
      resumo:'Corpo inteiro, sem equipamento, no espaço de um tapete.',
      video:'',
      blocos:['Aquecimento — 3 min de polichinelo e mobilidade','Agachamento livre — 3x15','Flexão (pode ser no joelho) — 3x10','Afundo alternado — 3x12 de cada perna','Prancha — 3x30 segundos','Alongamento — 3 min'] },
    { id:'t2', titulo:'Pernas e glúteo sem peso', local:'Casa', nivel:'Intermediário', duracao:'25 min',
      resumo:'Só o peso do corpo e muita repetição controlada.',
      video:'',
      blocos:['Agachamento sumô — 4x20','Elevação de quadril — 4x15','Afundo búlgaro no sofá — 3x12 de cada','Cadeira na parede — 3x40 segundos','Panturrilha em pé — 4x25'] },
    { id:'t3', titulo:'Peito e tríceps na academia', local:'Academia', nivel:'Intermediário', duracao:'45 min',
      resumo:'Divisão clássica de empurrar, com carga progressiva.',
      video:'',
      blocos:['Supino reto — 4x10','Supino inclinado com halteres — 3x12','Crucifixo na máquina — 3x15','Tríceps na polia — 4x12','Tríceps testa — 3x12'] },
    { id:'t4', titulo:'Costas e bíceps na academia', local:'Academia', nivel:'Avançado', duracao:'50 min',
      resumo:'Puxar pesado e sentir as costas trabalharem de verdade.',
      video:'',
      blocos:['Barra fixa (ou puxada alta) — 4x8','Remada curvada — 4x10','Remada unilateral — 3x12 de cada lado','Rosca direta — 4x10','Rosca martelo — 3x12'] },
    { id:'t5', titulo:'Abdômen forte em 10 minutos', local:'Casa', nivel:'Iniciante', duracao:'10 min',
      resumo:'Sequência curta para encaixar em qualquer dia corrido.',
      video:'',
      blocos:['Abdominal supra — 3x20','Elevação de pernas — 3x15','Prancha lateral — 3x25 segundos de cada lado','Bicicleta no ar — 3x30'] },
    { id:'t6', titulo:'Cardio sem pular', local:'Casa', nivel:'Iniciante', duracao:'15 min',
      resumo:'Queima calorias sem barulho — feito para apartamento.',
      video:'',
      blocos:['Marcha elevada — 4x45 segundos','Agachamento com toque no chão — 4x40 segundos','Escalador lento — 4x40 segundos','Passo lateral — 4x45 segundos'] }
  ],

  receitas: [
    { id:'r1', titulo:'Brownie de whey', tipo:'Doce', tempo:'25 min', macro:'18 g de proteína', gratis:true,
      resumo:'Massa úmida, sem farinha branca e com cara de sobremesa de padaria.',
      video:'',
      ingredientes:['2 scoops de whey de chocolate','2 ovos','1 banana madura amassada','2 colheres de sopa de cacau em pó','1 colher de sopa de mel','1 colher de chá de fermento'],
      passos:['Amasse a banana e misture com os ovos.','Junte o whey, o cacau e o mel até a massa ficar lisa.','Acrescente o fermento por último, mexendo devagar.','Asse a 180 °C por 18 minutos.','Deixe esfriar antes de cortar — é o que deixa o miolo firme.'] },
    { id:'r2', titulo:'Bala de creatina', tipo:'Doce', tempo:'15 min + geladeira', macro:'3 g de creatina por porção',
      resumo:'Gelatina firme com dose certa — some com o gosto arenoso da creatina.',
      video:'',
      ingredientes:['1 pacote de gelatina sem sabor','1 pacote de gelatina de morango zero','15 g de creatina','300 ml de água quente','100 ml de água gelada'],
      passos:['Hidrate a gelatina sem sabor na água gelada por 5 minutos.','Dissolva as duas gelatinas na água quente.','Misture a creatina fora do fogo, mexendo até sumir o pó.','Despeje em forminhas de silicone.','Leve à geladeira por 3 horas e guarde em pote fechado.'] },
    { id:'r3', titulo:'Panqueca de banana e aveia', tipo:'Café da manhã', tempo:'10 min', macro:'22 g de proteína',
      resumo:'Três ingredientes na base e pronta antes do café ficar frio.',
      video:'',
      ingredientes:['1 banana','2 ovos','3 colheres de sopa de aveia','Canela a gosto'],
      passos:['Bata tudo no liquidificador por 30 segundos.','Aqueça a frigideira antiaderente em fogo baixo.','Despeje pequenas porções e espere formar bolinhas na superfície.','Vire uma única vez e sirva.'] },
    { id:'r4', titulo:'Frango cremoso sem creme de leite', tipo:'Salgado', tempo:'30 min', macro:'34 g de proteína',
      resumo:'Cremosidade vinda do iogurte natural — marmita que aguenta a semana.',
      video:'',
      ingredientes:['500 g de peito de frango em cubos','1 pote de iogurte natural','1 cebola picada','2 dentes de alho','Páprica, sal e pimenta do reino'],
      passos:['Doure a cebola e o alho.','Sele o frango em fogo alto até pegar cor.','Tempere com páprica, sal e pimenta.','Desligue o fogo e só então misture o iogurte, para não talhar.','Sirva com arroz integral ou legumes.'] },
    { id:'r5', titulo:'Shake pós-treino de verdade', tipo:'Shake', tempo:'5 min', macro:'30 g de proteína',
      resumo:'Feito para tomar na saída da academia, sem virar milk-shake calórico.',
      video:'',
      ingredientes:['1 scoop de whey','200 ml de leite desnatado ou bebida vegetal','1/2 banana congelada','1 colher de sopa de pasta de amendoim','Gelo'],
      passos:['Coloque o líquido primeiro no liquidificador.','Adicione o resto e bata por 40 segundos.','Beba em até 15 minutos — depois disso a textura desanda.'] },
    { id:'r6', titulo:'Pão de queijo proteico', tipo:'Salgado', tempo:'35 min', macro:'12 g de proteína',
      resumo:'A receita da vó com cottage no lugar de metade do queijo.',
      video:'',
      ingredientes:['200 g de polvilho azedo','150 g de queijo cottage','50 g de queijo meia cura ralado','1 ovo','80 ml de leite','1 pitada de sal'],
      passos:['Ferva o leite e escalde o polvilho.','Espere amornar e junte o ovo, os queijos e o sal.','Sove até virar uma massa que solta da mão.','Enrole bolinhas e asse a 200 °C por 22 minutos.'] }
  ],

  criadores: [
    { id:'c1', nome:'Lara Fernandes', papel:'Criador e desenvolvedor', foto:'',
      bio:'Estudante de IA, no senac Lapa Tito.',
      full:'Criou o FitLab depois de perceber que quase todo conteúdo fitness some atrás de anúncio ou vende curso caro. A proposta aqui é o contrário: vídeo curto, receita testada e treino que cabe na rotina. Cuida do desenvolvimento, da publicação nas lojas e das atualizações.',
      pontos:['Desenvolvimento do aplicativo','Publicação e atualizações'] },
      { id:'c2', nome:'Filipi bazani', papel:'Criador e desenvolvedor', foto:'',
      bio:'Estudante de IA, no senac Lapa Tito.',
      full:'Criou o FitLab depois de perceber que quase todo conteúdo fitness some atrás de anúncio ou vende curso caro. A proposta aqui é o contrário: vídeo curto, receita testada e treino que cabe na rotina. Cuida do desenvolvimento, da publicação nas lojas e das atualizações.',
      pontos:['Desenvolvimento do aplicativo','Publicação e atualizações'] },
      { id:'c3', nome:'Yan Souza', papel:'Criação dos Videos', foto:'',
      bio:'Estudante de Engenharia de Software, cuida do app de ponta a ponta: o que você toca, o que aparece na tela e o que roda por trás.',
      full:'Criou o FitLab depois de perceber que quase todo conteúdo fitness some atrás de anúncio ou vende curso caro. A proposta aqui é o contrário: vídeo curto, receita testada e treino que cabe na rotina. Cuida do desenvolvimento, da publicação nas lojas e das atualizações.',
      pontos:['Criação dos videos','Edição dos vídeos'] },
      { id:'c4', nome:'Taynara silva', papel:'Pesquisas', foto:'',
      bio:'Estudante de IA, no senac Lapa Tito.',
      full:'Criou o FitLab depois de perceber que quase todo conteúdo fitness some atrás de anúncio ou vende curso caro. A proposta aqui é o contrário: vídeo curto, receita testada e treino que cabe na rotina. Cuida do desenvolvimento, da publicação nas lojas e das atualizações.',
      pontos:['Pesquisas','Apresentações'] },
          { id:'c5', nome:'Gabriel Merlos', papel:'Editos dos Videos', foto:'',
      bio:'Estudante de IA, no senac Lapa Tito.',
      full:'Criou o FitLab depois de perceber que quase todo conteúdo fitness some atrás de anúncio ou vende curso caro. A proposta aqui é o contrário: vídeo curto, receita testada e treino que cabe na rotina. Cuida do desenvolvimento, da publicação nas lojas e das atualizações.',
      pontos:['Edição dos vídeos'] },
          { id:'c6', nome:'Emanuella da Silva', papel:'Criador e desenvolvedor', foto:'',
      bio:'Estudante de IA, no senac Lapa Tito.',
      full:'Criou o FitLab depois de perceber que quase todo conteúdo fitness some atrás de anúncio ou vende curso caro. A proposta aqui é o contrário: vídeo curto, receita testada e treino que cabe na rotina. Cuida do desenvolvimento, da publicação nas lojas e das atualizações.',
      pontos:['Pesquisas','Apresentações'] }
  ],

  mentoras: [
    { id:'m1', nome:'Domenica Ferreira', papel:'Nossa orientadora', foto:'',
      bio:'Professora de Português . senac lapa tito',
      full:'Professoara orientadora do nosso trabalho de Empreendedorismo, docente da escola senac Lapa Tito. Sua orientação foi fundamental para o desenvolvimento da comunicação, clareza de mensagem e estruturação do projeto FitLab.',},
    { id:'m2', nome:'Juliana Macario', papel:'Nossa orientadora', foto:'',
      bio:'Professora de Quimica . senac lapa tito',
      full:'Professora orientadora do nosso trabalho de Empreendedorismo, docente da escola senac Lapa Tito. Sua orientação comtribuiu para o embasamento cientifico do projeto FitLab, ajudando a fundamentar as escolhas as escolhas nutricionais e a linguagem técnica do FitLab', },
  ]
};

/* ---------------------------------------------------------------- ícones */
const ICONS = {
  home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  dumbbell:'<path d="M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10"/>',
  fork:'<path d="M7 3v7a3 3 0 0 0 6 0V3M10 3v18M17 3c2 2 2 5 2 7h-3c0-2 0-5 1-7zM18 10v11"/>',
  users:'<path d="M16 20v-1.5a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4V20"/><circle cx="9" cy="7" r="3.4"/><path d="M17 4.2a3.4 3.4 0 0 1 0 6.6M22 20v-1.5a4 4 0 0 0-3-3.8"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>',
  arrow:'<path d="M19 12H5M11 18l-6-6 6-6"/>',
  play:'<path d="M7 4.5v15l13-7.5z" fill="currentColor" stroke="none"/>',
  chev:'<path d="M9 6l6 6-6 6"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  heart:'<path d="M12 20s-7.5-4.6-9.3-9A5 5 0 0 1 12 6.5 5 5 0 0 1 21.3 11c-1.8 4.4-9.3 9-9.3 9z"/>',
  bell:'<path d="M18 8a6 6 0 1 0-12 0c0 6-2 7-2 7h16s-2-1-2-7M10.5 20a2 2 0 0 0 3 0"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  camera:'<path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.4"/>',
  lock:'<rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M8 10.5V7.8a4 4 0 0 1 8 0v2.7"/>',
  check:'<path d="M4.5 12.5 9.5 17.5 19.5 6.5"/>',
  refresh:'<path d="M20 11a8 8 0 1 0-.6 4"/><path d="M20 5v6h-6"/>',
  calc:'<rect x="4.5" y="3" width="15" height="18" rx="2.5"/><path d="M8 7.5h8M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01"/>',
  flame:'<path d="M12 3s5.2 4.2 5.2 9a5.2 5.2 0 1 1-10.4 0c0-1.6.7-3 1.6-4.2.5 1.2 1.3 2 2.2 2C10.6 7.6 12 5.2 12 3z"/>',
  film:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 12h18M3 8h4M3 16h4M17 8h4M17 16h4"/>'
};
function svg(name, size){
  return '<svg width="'+(size||22)+'" height="'+(size||22)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(ICONS[name]||'')+'</svg>';
}
function paintIcons(scope){
  (scope||document).querySelectorAll('[data-icon]').forEach(function(el){
    if(el.dataset.painted) return;
    var n = el.dataset.icon;
    el.innerHTML = svg(n, n==='chev' ? 18 : (n==='arrow' ? 20 : 22));
    el.dataset.painted = '1';
  });
}

/* ==========================================================================
   GUARDAR OS DADOS ENTRE SESSÕES
   Tenta, nesta ordem: o armazenamento do próprio ambiente, o do navegador
   (localStorage) e, se nenhum estiver disponível, a memória da sessão.
   Conta, favoritos, treinos concluídos e assinatura são salvos sozinhos a
   cada mudança — não existe botão de salvar.
   ========================================================================== */
const CHAVE = 'fitlab-dados-v1';
var memoria = null;
const Store = {
  async load(){
    try{
      if(window.storage && window.storage.get){
        var r = await window.storage.get(CHAVE);
        if(r && r.value) return JSON.parse(r.value);
        return null;
      }
    }catch(e){}
    try{
      var raw = localStorage.getItem(CHAVE);
      if(raw) return JSON.parse(raw);
    }catch(e){}
    return memoria;
  },
  async save(obj){
    var txt = JSON.stringify(obj);
    memoria = obj;
    try{
      if(window.storage && window.storage.set){ await window.storage.set(CHAVE, txt); return; }
    }catch(e){}
    try{ localStorage.setItem(CHAVE, txt); }catch(e){}
  }
};

/* ==========================================================================
   SUPABASE — cadastro e login
   Só a conta mora no Supabase. Favoritos, treinos feitos e vídeos liberados
   continuam guardados no aparelho (Store, acima).
   Se o SDK não carregar (sem internet, por exemplo), o app cai no modo local
   de antes — ninguém fica preso na tela de login.
   ========================================================================== */
const SUPABASE = {
  url:   'https://conahswkenkqbowepehe.supabase.co',
  chave: 'sb_publishable_oSfdoC6kgZh1gML8hLUKjA_-qHDOfXI'   /* chave pública: pode ficar aqui */
};
var sb = null;
try{
  if(window.supabase && window.supabase.createClient){
    sb = window.supabase.createClient(SUPABASE.url, SUPABASE.chave);
  }
}catch(e){ sb = null; }

/* O Supabase responde em inglês; aqui vira recado de gente. */
function erroEmPortugues(e){
  var m = String((e && (e.message || e.msg)) || '').toLowerCase();
  if(m.indexOf('invalid login credentials') > -1) return 'E-mail ou senha não conferem.';
  if(m.indexOf('email not confirmed') > -1)       return 'Confirme seu e-mail antes de entrar — procure a mensagem na caixa de entrada.';
  if(m.indexOf('already registered') > -1 ||
     m.indexOf('already been registered') > -1)   return 'Esse e-mail já tem conta. Toque em "Entrar".';
  if(m.indexOf('email address') > -1 &&
     m.indexOf('invalid') > -1)                   return 'Esse e-mail não foi aceito. Tente outro.';
  if(m.indexOf('rate limit') > -1 ||
     m.indexOf('too many') > -1)                  return 'Muitas tentativas seguidas. Espere um minuto e tente de novo.';
  if(m.indexOf('password') > -1)                  return 'A senha precisa de pelo menos 6 caracteres.';
  if(m.indexOf('fetch') > -1 ||
     m.indexOf('network') > -1)                   return 'Sem conexão com o servidor. Confira a internet.';
  return 'Não deu para concluir agora. Tente de novo em instantes.';
}

/* Pega o nome na tabela profiles; se não vier, usa o que foi digitado no cadastro. */
async function perfilDoUsuario(u){
  var reserva = {
    nome: (u.user_metadata && u.user_metadata.nome) || String(u.email || '').split('@')[0] || 'Usuário',
    email: u.email || ''
  };
  try{
    var r = await sb.from('profiles').select('nome, email').eq('id', u.id).single();
    if(r.data && r.data.nome) return { nome: r.data.nome, email: r.data.email || reserva.email };
  }catch(e){}
  return reserva;
}

/* ---------------------------------------------------------------- estado */
const TAXA = { valor:2, texto:'R$ 2,00' };   /* preço para liberar um vídeo avulso */

const state = {
  user:null, page:'inicio', favoritos:new Set(), feitos:[], comprados:new Set(), notif:true,
  lastList:'inicio', filtroT:'Todos', filtroR:'Todos'
};
function salvar(){
  Store.save({
    user: state.user,
    favoritos: Array.from(state.favoritos),
    feitos: state.feitos,
    comprados: Array.from(state.comprados),
    notif: state.notif
  });
}
const $  = function(s){ return document.querySelector(s); };
const esc = function(s){ return String(s).replace(/[&<>"]/g, function(c){ return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]; }); };
const iniciais = function(n){ return n.trim().split(/\s+/).slice(0,2).map(function(p){return p[0];}).join('').toUpperCase(); };

/* ---------------------------------------------------- liberação de vídeo
   Regra única: os itens com  gratis:true  abrem para todo mundo (hoje são
   dois). Todos os outros só abrem depois de pagar a taxa de R$ 2,00 — e,
   uma vez pagos, ficam abertos para sempre.                               */
function comprado(kind, item){ return state.comprados.has(kind+':'+item.id); }
function liberado(kind, item){ return !!item.gratis || comprado(kind, item); }
function totalGasto(){ return state.comprados.size * TAXA.valor; }
function dinheiro(v){ return 'R$ ' + v.toFixed(2).replace('.', ','); }

function inicioDoDia(){ var d = new Date(); d.setHours(0,0,0,0); return d.getTime(); }
function inicioDaSemana(){                    /* semana começa na segunda */
  var d = new Date(); d.setHours(0,0,0,0);
  var dia = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - dia);
  return d.getTime();
}
function feitoHoje(id){
  var t0 = inicioDoDia();
  return state.feitos.some(function(f){ return f.id===id && f.ts>=t0; });
}
function alternarFeito(id){
  var t0 = inicioDoDia();
  if(feitoHoje(id)){
    state.feitos = state.feitos.filter(function(f){ return !(f.id===id && f.ts>=t0); });
    salvar(); return false;
  }
  state.feitos.push({ id:id, ts:Date.now() });
  salvar(); return true;
}
function totalSemana(){ var s = inicioDaSemana(); return state.feitos.filter(function(f){ return f.ts>=s; }).length; }
function dataBR(ts){ var d = new Date(ts); return d.toLocaleDateString('pt-BR'); }

/* ------------------------------------------------------- vídeo / player */
function playerHTML(item){
  var v = (item.video || '').trim();
  if(!v){
    return '<div class="player"><div class="hint">'+svg('film',30)+
      '<b>Espaço reservado para o vídeo</b><span>'+esc(item.titulo)+'</span></div></div>';
  }
  var yt = v.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{6,})/);
  if(yt){
    return '<div class="player"><iframe src="https://www.youtube.com/embed/'+yt[1]+'" title="'+esc(item.titulo)+
      '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>';
  }
  var vm = v.match(/vimeo\.com\/(\d+)/);
  if(vm){
    return '<div class="player"><iframe src="https://player.vimeo.com/video/'+vm[1]+'" title="'+esc(item.titulo)+'" allowfullscreen></iframe></div>';
  }
  return '<div class="player"><video controls playsinline preload="metadata"><source src="'+esc(v)+'"></video></div>';
}

/* ---------------------------------------------------------------- cards */
function cardHTML(item, kind){
  var isT = kind === 'treino';
  var tag1 = isT ? item.local : item.tipo;
  var tempo = isT ? item.duracao : item.tempo;
  var tag2 = isT ? item.nivel : item.macro;
  var abre = liberado(kind, item);
  var feito = isT && feitoHoje(item.id);
  return '<button class="card'+(abre?'':' is-locked')+'" data-open="'+kind+':'+item.id+'">'+
    '<div class="thumb">'+
      '<span class="badge">'+esc(tag1)+'</span>'+
      '<span class="glyph">'+svg(isT?'dumbbell':'fork',26)+'</span>'+
      '<span class="play">'+svg('play',20)+'</span>'+
      '<span class="badge time">'+esc(tempo)+'</span>'+
      (abre ? '' : '<span class="lock">'+svg('lock',26)+'<b>'+TAXA.texto+' para liberar</b></span>')+
    '</div>'+
    '<div class="card-body">'+
      '<h3>'+esc(item.titulo)+'</h3>'+
      '<p>'+esc(item.resumo)+'</p>'+
      '<div class="meta"><span class="tag hot">'+esc(tag2)+'</span>'+
      (item.gratis ? '<span class="tag">Grátis</span>' : '')+
      (!item.gratis && comprado(kind,item) ? '<span class="tag chrome">Liberado</span>' : '')+
      (feito ? '<span class="tag">Feito hoje</span>' : '')+
      (state.favoritos.has(kind+':'+item.id) ? '<span class="tag hot">Favorito</span>' : '')+'</div>'+
    '</div></button>';
}
function personHTML(p, grupo){
  var av = p.foto ? '<img src="'+esc(p.foto)+'" alt="'+esc(p.nome)+'">' : esc(iniciais(p.nome));
  return '<button class="person" data-open="'+grupo+':'+p.id+'">'+
    '<span class="avatar">'+av+'</span>'+
    '<span class="info"><span class="role">'+esc(p.papel)+'</span><strong>'+esc(p.nome)+'</strong><p>'+esc(p.bio)+'</p></span>'+
    '<span class="go" data-icon="chev"></span></button>';
}

/* -------------------------------------------------------------- listagem */
function renderChips(el, valores, ativo, onPick){
  el.innerHTML = valores.map(function(v){
    return '<button class="chip'+(v===ativo?' is-on':'')+'" data-chip="'+esc(v)+'">'+esc(v)+'</button>';
  }).join('');
  el.onclick = function(e){
    var b = e.target.closest('[data-chip]'); if(!b) return;
    onPick(b.dataset.chip);
  };
}
function renderTreinos(){
  var locais = ['Todos'].concat(DATA.treinos.map(function(t){return t.local;}).filter(function(v,i,a){return a.indexOf(v)===i;}));
  renderChips($('#treinoChips'), locais, state.filtroT, function(v){ state.filtroT=v; renderTreinos(); });
  var lista = DATA.treinos.filter(function(t){ return state.filtroT==='Todos' || t.local===state.filtroT; });
  $('#treinoList').innerHTML = lista.map(function(t){ return cardHTML(t,'treino'); }).join('');
  paintIcons($('#v-treinos'));
}
function renderReceitas(){
  var tipos = ['Todos'].concat(DATA.receitas.map(function(r){return r.tipo;}).filter(function(v,i,a){return a.indexOf(v)===i;}));
  renderChips($('#receitaChips'), tipos, state.filtroR, function(v){ state.filtroR=v; renderReceitas(); });
  var lista = DATA.receitas.filter(function(r){ return state.filtroR==='Todos' || r.tipo===state.filtroR; });
  $('#receitaList').innerHTML = lista.map(function(r){ return cardHTML(r,'receita'); }).join('');
  paintIcons($('#v-receitas'));
}
function renderEquipe(){
  $('#listCriadores').innerHTML = DATA.criadores.map(function(p){ return personHTML(p,'criador'); }).join('');
  $('#listMentoras').innerHTML  = DATA.mentoras.map(function(p){ return personHTML(p,'mentora'); }).join('');
  paintIcons($('#v-equipe'));
}
function comoFuncionaHTML(){
  var q = state.comprados.size;
  var txt = q
    ? 'Você já liberou '+q+' vídeo'+(q>1?'s':'')+' — '+dinheiro(totalGasto())+' no total. Cada um fica aberto para sempre.'
    : 'Dois vídeos são grátis. Os outros custam '+TAXA.texto+' cada, pagos uma vez só, e ficam abertos para sempre.';
  return '<div class="promo" style="cursor:default">'+
    '<span class="ic">'+svg('lock',22)+'</span>'+
    '<span class="info"><strong>Como funciona</strong><p>'+esc(txt)+'</p></span></div>';
}
function renderHome(){
  $('#homeFeatured').innerHTML = cardHTML(DATA.receitas[1],'receita');
  $('#homePromo').innerHTML = '<div style="margin-top:22px">'+comoFuncionaHTML()+'</div>';
  $('#homeTrending').innerHTML = cardHTML(DATA.treinos[0],'treino') + cardHTML(DATA.receitas[0],'receita');
  paintIcons($('#v-inicio'));
}
function renderPerfil(){
  var u = state.user || {nome:'Visitante', email:'entrou como visitante'};
  $('#profileName').textContent = u.nome;
  $('#profileMail').textContent = u.email;
  $('#profileAvatar').textContent = iniciais(u.nome);
  $('#statFav').textContent = state.favoritos.size;
  $('#statWeek').textContent = totalSemana();
  $('#statTotal').textContent = state.feitos.length;
  $('#swNotif').classList.toggle('is-on', state.notif);

  var comprasHTML = '';
  if(state.comprados.size){
    comprasHTML = '<div class="streak">'+svg('lock',18)+
      '<span><b>'+state.comprados.size+'</b> vídeo'+(state.comprados.size>1?'s':'')+' liberado'+
      (state.comprados.size>1?'s':'')+' · <b>'+dinheiro(totalGasto())+'</b> pagos no total</span></div>';
    comprasHTML += Array.from(state.comprados).map(function(k){
      var pr = k.split(':'), kind = pr[0], id = pr[1];
      var arr = kind==='treino' ? DATA.treinos : DATA.receitas;
      var item = arr.filter(function(x){ return x.id===id; })[0];
      return item ? cardHTML(item, kind) : '';
    }).join('');
  } else {
    comprasHTML = '<div class="empty">'+svg('lock',28)+
      '<p>Nenhum vídeo comprado ainda. Dois já vêm liberados; os outros saem por '+TAXA.texto+' cada.</p></div>';
  }
  $('#profileCompras').innerHTML = comprasHTML;

  var favs = Array.from(state.favoritos).map(function(k){
    var p = k.split(':'), kind = p[0], id = p[1];
    var arr = kind==='treino' ? DATA.treinos : DATA.receitas;
    var item = arr.filter(function(x){return x.id===id;})[0];
    return item ? cardHTML(item, kind) : '';
  }).join('');

  $('#favList').innerHTML = favs || '<div class="empty">'+svg('heart',28)+
    '<p>Nada salvo ainda. Toque no coração dentro de um treino ou receita para guardar aqui.</p></div>';
  paintIcons($('#v-perfil'));
}

/* ------------------------------------------------- folha de compra avulsa */
var itemPendente = null;
function abrirCompra(kind, item){
  itemPendente = { kind:kind, item:item };
  var quantos = state.comprados.size;
  $('#sheetBody').innerHTML =
    '<div class="ic-lock">'+svg('lock',26)+'</div>'+
    '<h3 id="sheetTitle">'+esc(item.titulo)+'</h3>'+
    '<p class="sub-t">'+(kind==='treino'?'Treino':'Receita')+' fechado. Pague uma vez e ele fica aberto para sempre.</p>'+
    '<span class="preco">'+TAXA.texto+'<i>pagamento único, o vídeo fica seu</i></span>'+
    '<button class="btn-red" id="btnPagar" style="margin-top:16px">Liberar este vídeo</button>'+
    (quantos
      ? '<p class="fine">Você já liberou '+quantos+' vídeo'+(quantos>1?'s':'')+' ('+dinheiro(totalGasto())+
        '). Este entra na conta e também fica aberto para sempre.</p>'
      : '<p class="fine">Pagamento ainda não conectado: por enquanto o botão libera o vídeo para teste.</p>')+
    '<button class="link-btn" data-fechar="1">Agora não</button>';
  paintIcons($('#sheet'));
  var w = $('#sheet');
  w.hidden = false;
  requestAnimationFrame(function(){ w.classList.add('is-on'); });
}
function fecharCompra(){
  var w = $('#sheet');
  w.classList.remove('is-on');
  setTimeout(function(){ w.hidden = true; }, 260);
}
function pagarItem(){
  if(!itemPendente) return;
  var k = itemPendente.kind, it = itemPendente.item;
  state.comprados.add(k+':'+it.id);
  salvar();
  fecharCompra();
  toast('Vídeo liberado por '+TAXA.texto+'. Ele fica disponível para sempre.');
  setTimeout(function(){ openDetail(k, it.id); }, 220);
}

/* --------------------------------------------------------------- detalhe */
function openDetail(kind, id){
  state.lastList = (kind==='treino') ? 'treinos' : (kind==='receita') ? 'receitas' : 'equipe';
  var html = '', kicker = '', top = '';

  if(kind==='treino' || kind==='receita'){
    var arr = kind==='treino' ? DATA.treinos : DATA.receitas;
    var it = arr.filter(function(x){return x.id===id;})[0];
    if(!it) return;
    if(!liberado(kind, it)){ abrirCompra(kind, it); return; }
    var chave = kind+':'+id;
    var fav = state.favoritos.has(chave);
    kicker = kind==='treino' ? it.local+' · '+it.nivel : it.tipo;
    top = kind==='treino' ? 'Treino' : 'Receita';

    html = playerHTML(it) +
      '<h2>'+esc(it.titulo)+'</h2>'+
      '<p class="lead">'+esc(it.resumo)+'</p>'+
      '<div class="meta"><span class="tag">'+svg('clock',13)+' '+esc(kind==='treino'?it.duracao:it.tempo)+'</span>'+
        '<span class="tag hot">'+esc(kind==='treino'?it.nivel:it.macro)+'</span>'+
        '<span class="tag">'+esc(kind==='treino'?it.local:it.tipo)+'</span>'+
        (it.gratis ? '<span class="tag">Grátis</span>' : '')+
        (!it.gratis ? '<span class="tag chrome">Liberado por '+TAXA.texto+'</span>' : '')+'</div>';

    if(kind==='treino'){
      html += '<div class="panel"><h4>Como fazer</h4><ul class="list">'+
        it.blocos.map(function(b,i){ return '<li><span class="n">'+(i+1)+'</span><span>'+esc(b)+'</span></li>'; }).join('')+
        '</ul></div>';
      var f = feitoHoje(it.id);
      html += '<button class="done-btn'+(f?' is-done':'')+'" data-feito="'+it.id+'">'+
        svg(f?'check':'flame',19)+'<span>'+(f?'Concluído hoje — toque para desfazer':'Marcar como concluído')+'</span></button>'+
        '<div class="streak" id="streakBox">'+svg('dumbbell',18)+
        '<span><b>'+totalSemana()+'</b> nesta semana · <b>'+state.feitos.length+'</b> no total</span></div>';
    } else {
      html += '<div class="panel"><h4>Ingredientes</h4><ul class="list">'+
        it.ingredientes.map(function(g){ return '<li><span class="n">•</span><span>'+esc(g)+'</span></li>'; }).join('')+
        '</ul></div>'+
        '<div class="panel"><h4>Modo de preparo</h4><ul class="list">'+
        it.passos.map(function(p,i){ return '<li><span class="n">'+(i+1)+'</span><span>'+esc(p)+'</span></li>'; }).join('')+
        '</ul></div>';
    }
    html += '<button class="fav'+(fav?' is-on':'')+'" data-fav="'+chave+'">'+svg('heart',19)+
      '<span>'+(fav?'Salvo nos favoritos':'Salvar nos favoritos')+'</span></button>';

  } else {
    var lista = kind==='criador' ? DATA.criadores : DATA.mentoras;
    var p = lista.filter(function(x){return x.id===id;})[0];
    if(!p) return;
    kicker = p.papel; top = kind==='criador' ? 'Criador' : 'Mentora';
    var av = p.foto ? '<img src="'+esc(p.foto)+'" alt="'+esc(p.nome)+'">' : esc(iniciais(p.nome));
    html = '<div class="profile-top"><div class="avatar lg">'+av+'</div>'+
      '<div><h2 style="margin:0">'+esc(p.nome)+'</h2>'+
      '<p class="role" style="font-family:var(--label);text-transform:uppercase;letter-spacing:.12em;color:var(--red);font-weight:700;margin:4px 0 0">'+esc(p.papel)+'</p></div></div>'+
      '<div class="panel"><h4>Sobre</h4><p style="margin:0;color:#D6D6DC">'+esc(p.full)+'</p></div>'+
      ((p.pontos && p.pontos.length) ? '<div class="panel"><h4>No app, cuida de</h4><ul class="list">'+
      p.pontos.map(function(x){ return '<li><span class="n">•</span><span>'+esc(x)+'</span></li>'; }).join('')+
      '</ul></div>' : '');
  }

  $('#detailKicker').textContent = kicker;
  $('#detailTop').textContent = top;
  $('#detailBody').innerHTML = html;
  paintIcons($('#v-detalhe'));
  go('detalhe');
}

/* ------------------------------------------------------------ navegação */
function go(page){
  state.page = page;
  document.querySelectorAll('.view').forEach(function(v){ v.classList.remove('is-on'); });
  var el = document.getElementById('v'+'-'+page);
  if(el) el.classList.add('is-on');

  document.querySelectorAll('.tab').forEach(function(t){
    t.classList.toggle('is-on', t.dataset.tab === page);
  });

  if(page==='inicio') renderHome();
  if(page==='treinos') renderTreinos();
  if(page==='receitas') renderReceitas();
  if(page==='equipe') renderEquipe();
  if(page==='perfil') renderPerfil();

  window.scrollTo(0,0);
}

var toastTimer;
function toast(txt){
  var el = document.getElementById('toast');
  if(!el){ el = document.createElement('div'); el.id='toast'; el.className='toast'; document.body.appendChild(el); }
  el.textContent = txt;
  el.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ el.classList.remove('is-on'); }, 2600);
}

document.addEventListener('click', function(e){
  if(e.target.closest('[data-fechar]')){ fecharCompra(); return; }
  if(e.target.closest('#btnPagar')){ pagarItem(); return; }
  var nav = e.target.closest('[data-go]');
  if(nav){ go(nav.dataset.go); return; }

  var tab = e.target.closest('[data-tab]');
  if(tab){ go(tab.dataset.tab); return; }

  var open = e.target.closest('[data-open]');
  if(open){ var p = open.dataset.open.split(':'); openDetail(p[0], p[1]); return; }

  var feito = e.target.closest('[data-feito]');
  if(feito){
    var marcado = alternarFeito(feito.dataset.feito);
    feito.classList.toggle('is-done', marcado);
    feito.innerHTML = svg(marcado?'check':'flame',19)+'<span>'+
      (marcado ? 'Concluído hoje — toque para desfazer' : 'Marcar como concluído')+'</span>';
    var box = document.getElementById('streakBox');
    if(box) box.innerHTML = svg('dumbbell',18)+'<span><b>'+totalSemana()+'</b> nesta semana · <b>'+state.feitos.length+'</b> no total</span>';
    toast(marcado ? 'Treino contabilizado. Já são '+totalSemana()+' nesta semana.' : 'Tirei da conta de hoje.');
    return;
  }

  var fav = e.target.closest('[data-fav]');
  if(fav){
    var k = fav.dataset.fav;
    if(state.favoritos.has(k)) state.favoritos.delete(k); else state.favoritos.add(k);
    var on = state.favoritos.has(k);
    fav.classList.toggle('is-on', on);
    fav.querySelector('span').textContent = on ? 'Salvo nos favoritos' : 'Salvar nos favoritos';
    salvar();
    return;
  }

});

document.addEventListener('keydown', function(e){
  if(e.key === 'Escape' && !$('#sheet').hidden) fecharCompra();
});

$('#detailBack').addEventListener('click', function(){ go(state.lastList); });
$('#rowNotif').addEventListener('click', function(){
  state.notif = !state.notif;
  $('#swNotif').classList.toggle('is-on', state.notif);
  salvar();
  toast(state.notif ? 'Avisos ligados.' : 'Avisos desligados.');
});
$('#rowReset').addEventListener('click', function(){
  state.feitos = []; state.favoritos.clear();
  salvar(); renderPerfil();
  toast('Progresso zerado. Os vídeos que você liberou continuam abertos.');
});
$('#rowAbout').addEventListener('click', function(){
  toast('FitLab 1.3 — receitas e treinos em vídeo, feitos pela nossa equipe. Vídeos novos toda semana.');
});

/* ---------------------------------------------------------------- login */
var modo = 'entrar';
function setModo(m){
  modo = m;
  var criar = m === 'criar';
  $('#nameField').style.display = criar ? 'block' : 'none';
  $('#btnEnter').textContent = criar ? 'Criar conta' : 'Entrar';
  $('#inPass').setAttribute('autocomplete', criar ? 'new-password' : 'current-password');
  $('#switchLine').innerHTML = criar
    ? 'Já tem conta? <button id="btnSwitch">Entrar</button>'
    : 'Ainda não tem conta? <button id="btnSwitch">Criar conta</button>';
  $('#btnSwitch').addEventListener('click', function(){
    setModo(criar ? 'entrar' : 'criar');
    $('#loginMsg').textContent = '';
    $('#loginMsg').classList.remove('is-ok');
  });
}
$('#btnSwitch').addEventListener('click', function(){ setModo('criar'); });

function entrar(user){
  state.user = user;
  salvar();
  $('#login').classList.remove('is-on');
  $('#tabbar').classList.remove('is-hidden');
  var primeiro = user.nome.split(' ')[0];
  $('#greetName').textContent = 'Bora, ' + primeiro + '?';
  go('inicio');
}
function aviso(texto, bom){
  var msg = $('#loginMsg');
  msg.textContent = texto;
  msg.classList.toggle('is-ok', !!bom);
}
function ocupado(ligado){
  var b = $('#btnEnter');
  b.disabled = ligado;
  b.textContent = ligado
    ? (modo === 'criar' ? 'Criando conta…' : 'Entrando…')
    : (modo === 'criar' ? 'Criar conta'    : 'Entrar');
}

$('#btnEnter').addEventListener('click', async function(){
  var mail = $('#inMail').value.trim();
  var pass = $('#inPass').value;
  var nome = $('#inName').value.trim();

  if(modo==='criar' && nome.length < 2){ aviso('Escreva seu nome para continuar.'); return; }
  if(!/^\S+@\S+\.\S+$/.test(mail)){ aviso('Confira o e-mail: faltou o @ ou o final.'); return; }
  if(pass.length < 6){ aviso('A senha precisa de pelo menos 6 caracteres.'); return; }

  /* SDK não carregou: segue como na versão anterior, só no aparelho. */
  if(!sb){
    entrar({ nome: nome || mail.split('@')[0], email: mail, local:true });
    toast('Entrou no modo local: o servidor de contas não respondeu.');
    return;
  }

  aviso(''); ocupado(true);
  try{
    if(modo === 'criar'){
      var novo = await sb.auth.signUp({
        email: mail, password: pass,
        options: { data: { nome: nome } }      /* o gatilho do banco lê esse nome */
      });
      if(novo.error){ aviso(erroEmPortugues(novo.error)); return; }

      /* Veio sem sessão = o projeto exige confirmar o e-mail antes do 1º acesso. */
      if(!novo.data.session){
        $('#inPass').value = '';
        setModo('entrar');
        aviso('Conta criada. Confirme o e-mail enviado para ' + mail + ' e depois entre.', true);
        return;
      }
      entrar(await perfilDoUsuario(novo.data.user));

    } else {
      var sessao = await sb.auth.signInWithPassword({ email: mail, password: pass });
      if(sessao.error){ aviso(erroEmPortugues(sessao.error)); return; }
      entrar(await perfilDoUsuario(sessao.data.user));
    }
  }catch(e){
    aviso(erroEmPortugues(e));
  }finally{
    ocupado(false);
  }
});
$('#btnGuest').addEventListener('click', function(){
  entrar({ nome:'Visitante', email:'entrou sem cadastro', convidado:true });
});
$('#inPass').addEventListener('keydown', function(e){ if(e.key==='Enter') $('#btnEnter').click(); });

/* ------------------------------------------------------- calculadora IMC
   Aceita altura em metros (1,75) ou em centímetros (175), com vírgula ou
   ponto. As faixas seguem a classificação da OMS.                          */
const FAIXAS = [
  { ate:18.5, nome:'Abaixo do peso' },
  { ate:25,   nome:'Peso normal' },
  { ate:30,   nome:'Sobrepeso' },
  { ate:35,   nome:'Obesidade grau 1' },
  { ate:40,   nome:'Obesidade grau 2' },
  { ate:999,  nome:'Obesidade grau 3' }
];
function numero(txt){ return parseFloat(String(txt).replace(',', '.').trim()); }

function calcularIMC(){
  var erro = $('#imcErro'), out = $('#imcOut');
  var peso = numero($('#imcPeso').value);
  var alt  = numero($('#imcAltura').value);

  if(!peso || peso <= 0){ erro.textContent = 'Escreva o peso em quilos, por exemplo 72,5.'; out.classList.remove('is-on'); return; }
  if(!alt  || alt  <= 0){ erro.textContent = 'Escreva a altura, por exemplo 1,75 ou 175.'; out.classList.remove('is-on'); return; }

  if(alt > 3) alt = alt / 100;                       /* veio em centímetros */
  if(peso < 20 || peso > 400){ erro.textContent = 'Confira o peso: o valor parece fora do comum.'; out.classList.remove('is-on'); return; }
  if(alt < 1 || alt > 2.5){ erro.textContent = 'Confira a altura: o valor parece fora do comum.'; out.classList.remove('is-on'); return; }

  erro.textContent = '';
  var imc = peso / (alt * alt);
  var faixa = FAIXAS.filter(function(f){ return imc < f.ate; })[0];

  $('#imcValor').textContent = imc.toFixed(1).replace('.', ',');
  $('#imcClasse').textContent = faixa.nome;

  var pos = Math.max(0, Math.min(100, ((imc - 15) / 25) * 100));
  $('#imcPin').style.transform = 'translateX(' + pos + '%)';
  out.classList.add('is-on');
}
$('#btnIMC').addEventListener('click', calcularIMC);
['#imcPeso','#imcAltura'].forEach(function(sel){
  $(sel).addEventListener('keydown', function(e){ if(e.key==='Enter') calcularIMC(); });
});

$('#btnLogout').addEventListener('click', async function(){
  if(sb){ try{ await sb.auth.signOut(); }catch(e){} }
  state.user = null;
  salvar();                       /* favoritos, progresso e assinatura ficam guardados */
  $('#tabbar').classList.add('is-hidden');
  document.querySelectorAll('.view').forEach(function(v){ v.classList.remove('is-on'); });
  $('#login').classList.add('is-on');
  $('#inMail').value=''; $('#inPass').value=''; $('#inName').value='';
  setModo('entrar');
  window.scrollTo(0,0);
});

/* ------------------------------------------------------------------ boot */
(async function(){
  paintIcons(document);
  var salvo = await Store.load();
  if(salvo){
    state.favoritos = new Set(salvo.favoritos || []);
    state.feitos    = Array.isArray(salvo.feitos) ? salvo.feitos : [];
    state.comprados = new Set(salvo.comprados || []);
    state.notif     = salvo.notif !== false;
  }

  /* Quem manda é a sessão do Supabase. */
  if(sb){
    try{
      var s = await sb.auth.getSession();
      if(s.data && s.data.session){
        entrar(await perfilDoUsuario(s.data.session.user));
        return;
      }
    }catch(e){}
    /* Visitante não tem conta no servidor: vale o que está guardado no aparelho. */
    if(salvo && salvo.user && salvo.user.convidado){ entrar(salvo.user); return; }
  } else if(salvo && salvo.user && salvo.user.nome){
    entrar(salvo.user);                 /* sem SDK: modo local, como na versão anterior */
    return;
  }

  renderHome();
})();
