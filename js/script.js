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

  formatarPreco() {
    return formatarMoedaBRL(this.preco);
  }

  gerarCardCatalogoHTML() {
    return `
      <article class="card-jogo-catalogo">
        <img src="${this.imagem}" alt="Capa de ${this.titulo}" class="capa-jogo" loading="lazy">
        <span class="etiqueta-secao">${this.categoria}</span>
        <h2>${this.titulo}</h2>
        <p class="meta-card-jogo">${this.desenvolvedor} • ${this.ano}</p>
        <p class="descricao-curta-jogo">${this.descricao}</p>
        <div class="rodape-card-jogo">
          <p class="preco-card-catalogo">${this.formatarPreco()}</p>
          <div class="acoes-card-catalogo">
            <button type="button" class="btn-tekno-primario btn-adicionar-carrinho" data-id="${this.id}">Adicionar</button>
            <a href="jogo.html?id=${this.id}" class="btn-tekno-secundario">Detalhes</a>
          </div>
        </div>
      </article>
    `;
  }
}

const catalogoJogos = [
  new Jogo({id:1,titulo:"Half-Life 2 (Edição Bronze)",categoria:"FPS / Ação",preco:49.90,ano:2004,desenvolvedor:"Valve Corporation",descricao:"Assuma o papel do cientista Gordon Freeman em City 17, liderando a resistência humana contra a ocupação alienígena Combine com física avançada do motor Source.",imagem:"imgs/half-life_2_img.jpg"}),
  new Jogo({id:2,titulo:"Devil May Cry Pack",categoria:"Pacote Completo",preco:14.95,ano:2001,desenvolvedor:"Capcom",descricao:"Pacote contendo Devil May Cry 1, 2 e 3 oferecendo ação intensa, combates estilizados e a história do caçador de demônios Dante.",imagem:"imgs/devilmaycry2.jpg"}),
  new Jogo({id:3,titulo:"Call of Duty Modern Warfare pack",categoria:"Pacote Completo",preco:79.90,ano:2007,desenvolvedor:"Activision",descricao:"Pacote completo de Call of Duty: Modern Warfare, incluindo os jogos da série clássica, campanhas single-player e multiplayer.",imagem:"imgs/mw3pack.jpg"}),
  new Jogo({id:4,titulo:"Sally Face",categoria:"Aventura / Indie",preco:29.90,ano:2016,desenvolvedor:"Portable Moose",descricao:"Aventure-se no mundo sombrio e misterioso de Sally Face, um jogo indie de aventura com puzzles desafiadores e horror psicológico.",imagem:"imgs/sallyface.jpg"}),
  new Jogo({id:5,titulo:"Half-Life 2 (Edição Silver)",categoria:"FPS / Ação",preco:59.90,ano:2004,desenvolvedor:"Valve Corporation",descricao:"Edição expandida contendo Half-Life 2, Counter-Strike: Source, Day of Defeat: Source e jogos clássicos da Valve.",imagem:"imgs/half-life-2image.jpg"}),
  new Jogo({id:6,titulo:"Half-Life 2 (Edição Gold)",categoria:"FPS / Ação",preco:84.90,ano:2004,desenvolvedor:"Valve Corporation",descricao:"O pacote definitivo para colecionadores: inclui todo o conteúdo da Edição Silver mais trilha sonora, artbook digital e extras.",imagem:"imgs/half-life.jpg"}),
  new Jogo({id:7,titulo:"Peak",categoria:"Co-op",preco:29.90,ano:2023,desenvolvedor:"Aggro Crab",descricao:"Peak é um jogo cooperativo de escalada em montanhas, onde os jogadores devem trabalhar juntos para superar desafios e alcançar o topo.",imagem:"imgs/peak.jpg"}),
  new Jogo({id:8,titulo:"Castlevania",categoria:"Aventura",preco:39.90,ano:2023,desenvolvedor:"Konami",descricao:"Castlevania é um jogo de ação e plataforma com elementos de metroidvania, onde o jogador controla Vlad Tepes em sua jornada para derrotar o demônio e salvar sua amada.",imagem:"imgs/castlevania.jpg"}),
  new Jogo({id:9,titulo:"Bully",categoria:"Ação / Plataforma",preco:49.90,ano:2006,desenvolvedor:"Rockstar Games",descricao:"Bully é um jogo de ação e plataforma onde o jogador controla um estudante em uma escola secundária, enfrentando desafios e conflitos sociais.",imagem:"imgs/bully.jpg"}),
  new Jogo({id:10,titulo:"Resident Evil 4",categoria:"Ação / Terror",preco:59.90,ano:2005,desenvolvedor:"Capcom",descricao:"Resident Evil 4 é um jogo de ação e terror onde o jogador controla Leon S. Kennedy em sua jornada para salvar uma menina sequestrada por um culto misterioso.",imagem:"imgs/resident-evil-4.jpg"}),
  new Jogo({id:11,titulo:"Outlast",categoria:"Terror",preco:39.90,ano:2013,desenvolvedor:"Red Barrels",descricao:"Outlast é um jogo de terror onde o jogador assume o papel de um repórter que investiga um asilo psiquiátrico abandonado e descobre horrores inimagináveis.",imagem:"imgs/outlast.jpg"}),
  new Jogo({id:12,titulo:"Silent Hill 2",categoria:"Terror",preco:39.90,ano:2006,desenvolvedor:"Rockstar Games",descricao:"Silent Hill 2 é um jogo de terror onde o jogador assume o papel de Harry Mason em sua jornada para descobrir a verdade sobre uma cidade misteriosa.",imagem:"imgs/silenthill2.jpg"})
];

function buscarJogo(id) {
  return catalogoJogos.find(jogo => jogo.id === Number(id));
}

function formatarMoedaBRL(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function definirTexto(id, valor) {
  const elemento = document.getElementById(id);
  if (elemento) elemento.textContent = valor;
}

class CarrinhoCompras {
  constructor() {
    this.itens = JSON.parse(localStorage.getItem("tekno_carrinho")) || [];
  }

  salvar() {
    localStorage.setItem("tekno_carrinho", JSON.stringify(this.itens));
    definirTexto("contador-carrinho", this.obterQuantidadeTotal());
  }

  adicionar(id) {
    const jogo = buscarJogo(id);
    if (!jogo) return;

    const item = this.itens.find(item => item.id === jogo.id);

    if (item) {
      item.quantidade++;
    } else {
      this.itens.push({id: jogo.id, quantidade: 1});
    }

    this.salvar();
  }

  alterarQuantidade(id, quantidade) {
    const item = this.itens.find(item => item.id === id);
    if (!item) return;

    item.quantidade += quantidade;
    this.itens = this.itens.filter(item => item.quantidade > 0);
    this.salvar();
  }

  remover(id) {
    this.itens = this.itens.filter(item => item.id !== id);
    this.salvar();
  }

  limpar() {
    this.itens = [];
    this.salvar();
  }

  obterQuantidadeTotal() {
    return this.itens.reduce((total, item) => total + item.quantidade, 0);
  }

  obterValorTotal() {
    return this.itens.reduce((total, item) => {
      const jogo = buscarJogo(item.id);
      return total + (jogo ? jogo.preco * item.quantidade : 0);
    }, 0);
  }
}

const carrinho = new CarrinhoCompras();

function inicializarCatalogoJogos() {
  const grade = document.getElementById("grade-catalogo-jogos");
  if (!grade) return;

  const busca = document.getElementById("campo-busca-jogo");
  const filtro = document.getElementById("filtro-categoria-jogo");

  const categorias = [...new Set(catalogoJogos.map(jogo => jogo.categoria))];

  filtro.innerHTML += categorias.map(categoria =>
    `<option value="${categoria}">${categoria}</option>`
  ).join("");

  function atualizarCatalogo() {
    const termo = busca.value.toLowerCase();

    const jogos = catalogoJogos.filter(jogo =>
      (jogo.titulo.toLowerCase().includes(termo) ||
       jogo.descricao.toLowerCase().includes(termo)) &&
      (filtro.value === "todos" || jogo.categoria === filtro.value)
    );

    grade.innerHTML = jogos.length
      ? jogos.map(jogo => jogo.gerarCardCatalogoHTML()).join("")
      : "<p>Nenhum jogo encontrado.</p>";
  }

  busca.addEventListener("input", atualizarCatalogo);
  filtro.addEventListener("change", atualizarCatalogo);

  atualizarCatalogo();
}

function inicializarPaginaModeloJogo() {
  if (!document.getElementById("jogo-titulo")) return;

  const id = new URLSearchParams(location.search).get("id");
  const jogo = buscarJogo(id) || catalogoJogos[0];

  document.title = `${jogo.titulo} — TEKNO GAMES`;

  definirTexto("jogo-breadcrumb", jogo.titulo);
  definirTexto("jogo-titulo", jogo.titulo);
  definirTexto("jogo-categoria", jogo.categoria);
  definirTexto("jogo-meta", `Desenvolvedora: ${jogo.desenvolvedor} | Lançamento: ${jogo.ano}`);
  definirTexto("jogo-preco", jogo.formatarPreco());
  definirTexto("jogo-descricao", jogo.descricao);

  document.getElementById("jogo-espaco-capa").innerHTML =
    `<img src="${jogo.imagem}" alt="Capa de ${jogo.titulo}">`;

  document.getElementById("btn-comprar-detalhe").dataset.id = jogo.id;
}

function inicializarPaginaCarrinho() {
  const lista = document.getElementById("lista-itens-carrinho");
  if (!lista) return;

  const mensagem = document.getElementById("mensagem-checkout");

  function atualizarCarrinho() {
    const total = carrinho.obterValorTotal();

    definirTexto("resumo-qtd-itens", carrinho.obterQuantidadeTotal());
    definirTexto("resumo-subtotal", formatarMoedaBRL(total));
    definirTexto("resumo-total", formatarMoedaBRL(total));

    if (!carrinho.itens.length) {
      lista.innerHTML = `
        <div class="carrinho-vazio-aviso">
          <h2>Seu carrinho está vazio</h2>
          <p>Explore o catálogo para adicionar jogos clássicos e pacotes digitais.</p>
          <a href="jogos.html" class="btn-tekno-primario">Ir para o Catálogo de Jogos</a>
        </div>`;
      return;
    }

    lista.innerHTML = carrinho.itens.map(item => {
      const jogo = buscarJogo(item.id);
      if (!jogo) return "";

      return `
        <div class="item-carrinho-linha">
          <div class="item-carrinho-info">
            <div class="espaco-imagem espaco-thumb-carrinho">
              <img src="${jogo.imagem}" alt="${jogo.titulo}">
            </div>
            <div>
              <h3><a href="jogo.html?id=${jogo.id}">${jogo.titulo}</a></h3>
              <p class="item-carrinho-categoria">${jogo.categoria} • Unitário: ${jogo.formatarPreco()}</p>
              <strong>Subtotal: ${formatarMoedaBRL(jogo.preco * item.quantidade)}</strong>
            </div>
          </div>
          <div class="controles-quantidade">
            <button class="btn-qtd" data-acao="diminuir" data-id="${jogo.id}">-</button>
            <span><strong>${item.quantidade}</strong></span>
            <button class="btn-qtd" data-acao="aumentar" data-id="${jogo.id}">+</button>
            <button class="btn-remover-item" data-acao="remover" data-id="${jogo.id}">Remover</button>
          </div>
        </div>`;
    }).join("");
  }

  lista.addEventListener("click", evento => {
    const botao = evento.target.closest("button[data-acao]");
    if (!botao) return;

    const id = Number(botao.dataset.id);
    const acao = botao.dataset.acao;

    if (acao === "aumentar") carrinho.alterarQuantidade(id, 1);
    if (acao === "diminuir") carrinho.alterarQuantidade(id, -1);
    if (acao === "remover") carrinho.remover(id);

    atualizarCarrinho();
  });

  document.getElementById("btn-limpar-carrinho").addEventListener("click", () => {
    carrinho.limpar();
    mensagem.hidden = true;
    atualizarCarrinho();
  });

  document.getElementById("btn-finalizar-compra").addEventListener("click", () => {
    if (!carrinho.itens.length) return;

    const total = formatarMoedaBRL(carrinho.obterValorTotal());

    carrinho.limpar();
    atualizarCarrinho();

    mensagem.hidden = false;
    mensagem.textContent = `Pedido confirmado (${total})! Suas chaves digitais foram vinculadas à sua conta TEKNO.`;
  });

  atualizarCarrinho();
}

document.addEventListener("DOMContentLoaded", () => {
  definirTexto("contador-carrinho", carrinho.obterQuantidadeTotal());

  document.body.addEventListener("click", evento => {
    const botao = evento.target.closest(".btn-adicionar-carrinho");
    if (botao) carrinho.adicionar(botao.dataset.id);
  });

  inicializarCatalogoJogos();
  inicializarPaginaModeloJogo();
  inicializarPaginaCarrinho();
});