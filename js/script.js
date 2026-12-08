class Jogo {
  constructor({id, titulo, categoria, preco, ano, desenvolvedor, descricao, imagem}) {
    this.id = id;
    this.titulo = titulo;
    this.categoria = categoria;
    this.preco = preco;
    this.ano = ano;
    this.desenvolvedor = desenvolvedor;
    this.descricao = descricao;
    this.imagem = imagem;
  }
  gerarCardCatalogoHTML() {
    return `
      <article class="card-jogo-catalogo">
        <img src="${this.imagem}" alt="Capa de ${this.titulo}" class="capa-jogo">
        <span class="etiqueta-secao">${this.categoria}</span>
        <h2>${this.titulo}</h2>
        <p class="meta-card-jogo">${this.desenvolvedor} • ${this.ano}</p>
        <p class="descricao-curta-jogo">${this.descricao}</p>
        <div class="rodape-card-jogo">
          <p class="preco-card-catalogo">${this.preco}</p>
          <div class="acoes-card-catalogo">
            <button class="btn-tekno-primario btn-adicionar-carrinho" data-id="${this.id}">Adicionar</button>
            <a href="jogo.html?id=${this.id}" class="btn-tekno-secundario">Detalhes</a>
          </div>
        </div>
      </article>`;
  }
}
const catalogoJogos = [
  new Jogo({id:1, titulo:"Half-Life 2 (Edição Bronze)", categoria:"FPS / Ação", preco:"R$ 49,90", ano:2004, desenvolvedor:"Valve Corporation", imagem:"imgs/half-life_2_img.jpg", descricao:"Assuma o papel do cientista Gordon Freeman em City 17, liderando a resistência humana contra a ocupação alienígena Combine com física avançada do motor Source."}),
  new Jogo({id:2, titulo:"Devil May Cry Pack", categoria:"Pacote Completo", preco:"R$ 14,95", ano:2001, desenvolvedor:"Capcom", imagem:"imgs/devilmaycry2.jpg", descricao:"Pacote contendo Devil May Cry 1, 2 e 3 oferecendo ação intensa, combates estilizados e a história do caçador de demônios Dante."}),
  new Jogo({id:3, titulo:"Call of Duty Modern Warfare pack", categoria:"Pacote Completo", preco:"R$ 79,90", ano:2007, desenvolvedor:"Activision", imagem:"imgs/mw3pack.jpg", descricao:"Pacote completo de Call of Duty: Modern Warfare, incluindo os jogos da série clássica, campanhas single-player e multiplayer."}),
  new Jogo({id:4, titulo:"Sally Face", categoria:"Aventura / Indie", preco:"R$ 29,90", ano:2016, desenvolvedor:"Portable Moose", imagem:"imgs/sallyface.jpg", descricao:"Aventure-se no mundo sombrio e misterioso de Sally Face, um jogo indie de aventura com puzzles desafiadores e horror psicológico."}),
  new Jogo({id:5, titulo:"Half-Life 2 (Edição Silver)", categoria:"FPS / Ação", preco:"R$ 59,90", ano:2004, desenvolvedor:"Valve Corporation", imagem:"imgs/half-life-2image.jpg", descricao:"Edição expandida contendo Half-Life 2, Counter-Strike: Source, Day of Defeat: Source e jogos clássicos da Valve."}),
  new Jogo({id:6, titulo:"Half-Life 2 (Edição Gold)", categoria:"FPS / Ação", preco:"R$ 84,90", ano:2004, desenvolvedor:"Valve Corporation", imagem:"imgs/half-life.jpg", descricao:"O pacote definitivo para colecionadores: inclui todo o conteúdo da Edição Silver mais trilha sonora, artbook digital e extras."}),
  new Jogo({id:7, titulo:"Peak", categoria:"Co-op", preco:"R$ 29,90", ano:2023, desenvolvedor:"Aggro Crab", imagem:"imgs/peak.jpg", descricao:"Peak é um jogo cooperativo de escalada em montanhas, onde os jogadores devem trabalhar juntos para superar desafios e alcançar o topo."}),
  new Jogo({id:8, titulo:"Castlevania", categoria:"Aventura", preco:"R$ 39,90", ano:2023, desenvolvedor:"Konami", imagem:"imgs/castlevania.jpg", descricao:"Castlevania é um jogo de ação e plataforma com elementos de metroidvania, onde o jogador controla Vlad Tepes em sua jornada para derrotar o demônio e salvar sua amada."}),
  new Jogo({id:9, titulo:"Bully", categoria:"Ação / Plataforma", preco:"R$ 49,90", ano:2006, desenvolvedor:"Rockstar Games", imagem:"imgs/bully.jpg", descricao:"Bully é um jogo de ação e plataforma onde o jogador controla um estudante em uma escola secundária, enfrentando desafios e conflitos sociais."}),
  new Jogo({id:10, titulo:"Resident Evil 4", categoria:"Ação / Terror", preco:"R$ 59,90", ano:2005, desenvolvedor:"Capcom", imagem:"imgs/resident-evil-4.jpg", descricao:"Resident Evil 4 é um jogo de ação e terror onde o jogador controla Leon S. Kennedy em sua jornada para salvar uma menina sequestrada por um culto misterioso."}),
  new Jogo({id:11, titulo:"Outlast", categoria:"Terror", preco:"R$ 39,90", ano:2013, desenvolvedor:"Red Barrels", imagem:"imgs/outlast.jpg", descricao:"Outlast é um jogo de terror onde o jogador assume o papel de um repórter que investiga um asilo psiquiátrico abandonado e descobre horrores inimagináveis."}),
  new Jogo({id:12, titulo:"Silent Hill 2", categoria:"Terror", preco:"R$ 39,90", ano:2006, desenvolvedor:"Rockstar Games", imagem:"imgs/silenthill2.jpg", descricao:"Silent Hill 2 é um jogo de terror onde o jogador assume o papel de Harry Mason em sua jornada para descobrir a verdade sobre uma cidade misteriosa."})
];
let carrinho = JSON.parse(localStorage.getItem("tekno_lista")) || [];
const pegar = id => document.getElementById(id);
const buscarJogo = id => catalogoJogos.find(jogo => jogo.id === Number(id));
const escrever = (id, texto) => { if (pegar(id)) pegar(id).textContent = texto; };
function atualizarCarrinho() {
  localStorage.setItem("tekno_lista", JSON.stringify(carrinho));
  escrever("contador-carrinho", carrinho.length);
  if (!pegar("lista-itens-carrinho")) return;
  const soma = carrinho.reduce((total, jogo) => total + Number(jogo.preco.replace("R$ ", "").replace(",", ".")), 0);
  const total = "R$ " + soma.toFixed(2).replace(".", ",");
  escrever("resumo-qtd-itens", carrinho.length);
  escrever("resumo-subtotal", total);
  escrever("resumo-total", total);
  pegar("lista-itens-carrinho").innerHTML = carrinho.map((jogo, indice) => `
    <div class="item-carrinho-linha">
      <span>${jogo.titulo} - <strong>${jogo.preco}</strong></span>
      <button class="btn-remover-item" data-indice="${indice}">Remover</button>
    </div>`).join("") || "<p>Seu carrinho está vazio.</p>";
}
function mostrarCatalogo() {
  const termo = pegar("campo-busca-jogo").value.toLowerCase();
  const categoria = pegar("filtro-categoria-jogo").value;
  const jogos = catalogoJogos.filter(jogo => jogo.titulo.toLowerCase().includes(termo) && (categoria === "todos" || jogo.categoria === categoria));
  pegar("grade-catalogo-jogos").innerHTML = jogos.map(jogo => jogo.gerarCardCatalogoHTML()).join("") || "<p>Nenhum jogo encontrado.</p>";
}
if (pegar("grade-catalogo-jogos")) {
  new Set(catalogoJogos.map(jogo => jogo.categoria)).forEach(nome => pegar("filtro-categoria-jogo").add(new Option(nome)));
  pegar("campo-busca-jogo").oninput = mostrarCatalogo;
  pegar("filtro-categoria-jogo").onchange = mostrarCatalogo;
  mostrarCatalogo();
}
if (pegar("jogo-titulo")) {
  const jogo = buscarJogo(new URLSearchParams(location.search).get("id")) || catalogoJogos[0];
  ["titulo", "categoria", "preco", "descricao"].forEach(campo => escrever("jogo-" + campo, jogo[campo]));
  escrever("jogo-breadcrumb", jogo.titulo);
  escrever("jogo-meta", `Desenvolvedora: ${jogo.desenvolvedor} | Lançamento: ${jogo.ano}`);
  pegar("jogo-espaco-capa").innerHTML = `<img src="${jogo.imagem}" alt="Capa de ${jogo.titulo}">`;
  pegar("btn-comprar-detalhe").dataset.id = jogo.id;
}
document.onclick = ({target}) => {
  if (target.dataset.id) carrinho.push(buscarJogo(target.dataset.id));
  if (target.dataset.indice) carrinho.splice(target.dataset.indice, 1);
  if (target.id === "btn-limpar-carrinho") carrinho = [];
  if (target.id === "btn-finalizar-compra" && carrinho.length) {
    carrinho = [];
    pegar("mensagem-checkout").hidden = false;
    escrever("mensagem-checkout", "Pedido confirmado!");
  }
  atualizarCarrinho();
};
atualizarCarrinho();