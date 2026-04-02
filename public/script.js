const API_URL = 'http://localhost:3000/api';

// Estado da aplicação
let usuarioEmEdicao = null;
let paginaAtual = 1;
let itensPorPagina = 10;
let buscaAtual = '';

// Elementos do DOM
const formulario = document.getElementById('formulario');
const inputNome = document.getElementById('nome');
const inputEmail = document.getElementById('email');
const inputTelefone = document.getElementById('telefone');
const listaUsuarios = document.getElementById('listaUsuarios');
const mensagem = document.getElementById('mensagem');
const btnSalvar = document.getElementById('btnSalvar');
const btnCancelar = document.getElementById('btnCancelar');
const inputBusca = document.getElementById('busca');
const selectItensPorPagina = document.getElementById('itensPorPagina');
const totalRegistros = document.getElementById('totalRegistros');
const paginacao = document.getElementById('paginacao');
const btnAnterior = document.getElementById('btnAnterior');
const btnProximo = document.getElementById('btnProximo');
const infoPaginacao = document.getElementById('infoPaginacao');

// Eventos
formulario.addEventListener('submit', salvarUsuario);
btnCancelar.addEventListener('click', cancelarEdicao);
inputBusca.addEventListener('input', buscarUsuarios);
selectItensPorPagina.addEventListener('change', mudarItensPorPagina);
btnAnterior.addEventListener('click', paginaAnterior);
btnProximo.addEventListener('click', proximaPagina);

// Carregar usuários ao iniciar
document.addEventListener('DOMContentLoaded', () => {
  carregarUsuarios();
});

// ==================== FUNÇÃO CRIAR/SALVAR ====================
async function salvarUsuario(e) {
  e.preventDefault();

  const nome = inputNome.value.trim();
  const email = inputEmail.value.trim();
  const telefone = inputTelefone.value.trim();

  // Validação front-end
  if (!nome) {
    mostrarMensagem('Nome é obrigatório', 'erro');
    return;
  }

  if (!email) {
    mostrarMensagem('Email é obrigatório', 'erro');
    return;
  }

  try {
    let resposta;

    if (usuarioEmEdicao) {
      // UPDATE - Atualizar usuário
      resposta = await fetch(`${API_URL}/usuarios/${usuarioEmEdicao}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, email, telefone })
      });
    } else {
      // CREATE - Criar novo usuário
      resposta = await fetch(`${API_URL}/usuarios`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, email, telefone })
      });
    }

    const dados = await resposta.json();

    if (dados.sucesso) {
      mostrarMensagem(dados.mensagem, 'sucesso');
      formulario.reset();
      cancelarEdicao();
      carregarUsuarios();
    } else {
      mostrarMensagem(dados.mensagem, 'erro');
    }
  } catch (erro) {
    mostrarMensagem('Erro ao salvar usuário: ' + erro.message, 'erro');
  }
}

// ==================== FUNÇÃO READ - CARREGAR ====================
async function carregarUsuarios() {
  try {
    const parametros = new URLSearchParams({
      pagina: paginaAtual,
      limite: itensPorPagina,
      busca: buscaAtual
    });

    const resposta = await fetch(`${API_URL}/usuarios?${parametros}`);
    const dados = await resposta.json();

    if (dados.sucesso) {
      exibirUsuarios(dados.usuarios);
      
      // Atualizar contador (DESAFIO EXTRA)
      totalRegistros.textContent = dados.paginacao.totalItens;

      // Atualizar paginação (DESAFIO EXTRA)
      atualizarPaginacao(dados.paginacao);
    }
  } catch (erro) {
    mostrarMensagem('Erro ao carregar usuários: ' + erro.message, 'erro');
  }
}

// ==================== FUNÇÃO EXIBIR USUÁRIOS ====================
function exibirUsuarios(usuarios) {
  if (usuarios.length === 0) {
    listaUsuarios.innerHTML = '<p class="vazio">Nenhum usuário encontrado</p>';
    return;
  }

  listaUsuarios.innerHTML = usuarios.map(usuario => {
    const dataCriacao = new Date(usuario.dataCriacao).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    return `
      <div class="usuario-card">
        <div class="usuario-info">
          <div class="info-item">
            <span class="info-label">👤 Nome</span>
            <span class="info-valor">${usuario.nome}</span>
          </div>
          <div class="info-item">
            <span class="info-label">✉️ Email</span>
            <span class="info-valor">${usuario.email}</span>
          </div>
          <!-- DESAFIO 1: Exibir Telefone -->
          <div class="info-item">
            <span class="info-label">📱 Telefone</span>
            <span class="info-valor">${usuario.telefone || 'Não informado'}</span>
          </div>
          <div class="info-item">
            <span class="info-label">📅 Data de Criação</span>
            <span class="info-valor">${dataCriacao}</span>
          </div>
        </div>
        <div class="usuario-acoes">
          <button class="btn btn-editar" onclick="editarUsuario('${usuario._id}', '${usuario.nome}', '${usuario.email}', '${usuario.telefone || ''}')">
            ✏️ Editar
          </button>
          <button class="btn btn-deletar" onclick="mostrarConfirmacaoDelecao('${usuario._id}', '${usuario.nome}')">
            🗑️ Deletar
          </button>
        </div>
      </div>
    `;
  }).join('');
}

// ==================== FUNÇÃO EDITAR ====================
function editarUsuario(id, nome, email, telefone) {
  usuarioEmEdicao = id;
  inputNome.value = nome;
  inputEmail.value = email;
  inputTelefone.value = telefone;
  btnSalvar.textContent = 'Atualizar';
  btnCancelar.style.display = 'inline-block';
  inputNome.focus();
}

// ==================== FUNÇÃO CANCELAR EDIÇÃO ====================
function cancelarEdicao() {
  usuarioEmEdicao = null;
  formulario.reset();
  btnSalvar.textContent = 'Salvar';
  btnCancelar.style.display = 'none';
}

// ==================== FUNÇÃO DELETE COM CONFIRMAÇÃO ====================
// DESAFIO EXTRA: Botão de confirmação antes de excluir
function mostrarConfirmacaoDelecao(id, nome) {
  const modal = document.createElement('div');
  modal.className = 'modal ativo';
  modal.innerHTML = `
    <div class="modal-conteudo">
      <h3>⚠️ Confirmar Exclusão</h3>
      <p>Deseja realmente excluir o usuário <strong>${nome}</strong>?</p>
      <p style="font-size: 0.85em; color: #999;">Esta ação não pode ser desfeita.</p>
      <div class="modal-botoes">
        <button class="btn-confirmacao" onclick="confirmarDelecao('${id}', this.parentElement.parentElement.parentElement)">
          Sim, Deletar
        </button>
        <button class="btn-cancelamento" onclick="this.parentElement.parentElement.parentElement.remove()">
          Cancelar
        </button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
}

async function confirmarDelecao(id, modal) {
  try {
    const resposta = await fetch(`${API_URL}/usuarios/${id}`, {
      method: 'DELETE'
    });

    const dados = await resposta.json();

    if (dados.sucesso) {
      mostrarMensagem('✅ ' + dados.mensagem, 'sucesso');
      modal.remove();
      carregarUsuarios();
    } else {
      mostrarMensagem('❌ ' + dados.mensagem, 'erro');
    }
  } catch (erro) {
    mostrarMensagem('Erro ao deletar usuário: ' + erro.message, 'erro');
  }
}

// ==================== DESAFIO 2: BUSCA POR NOME ====================
function buscarUsuarios() {
  buscaAtual = inputBusca.value.trim();
  paginaAtual = 1; // Voltar para primeira página ao buscar
  carregarUsuarios();
}

// ==================== DESAFIO EXTRA: PAGINAÇÃO ====================
function mudarItensPorPagina() {
  itensPorPagina = parseInt(selectItensPorPagina.value);
  paginaAtual = 1; // Voltar para primeira página
  carregarUsuarios();
}

function paginaAnterior() {
  if (paginaAtual > 1) {
    paginaAtual--;
    carregarUsuarios();
    window.scrollTo(0, 0);
  }
}

function proximaPagina() {
  paginaAtual++;
  carregarUsuarios();
  window.scrollTo(0, 0);
}

function atualizarPaginacao(paginacaoData) {
  const totalPaginas = paginacaoData.totalPaginas;

  if (totalPaginas > 1) {
    paginacao.style.display = 'flex';
    btnAnterior.disabled = paginaAtual === 1;
    btnProximo.disabled = paginaAtual === totalPaginas;
    infoPaginacao.textContent = `Página ${paginaAtual} de ${totalPaginas}`;
  } else {
    paginacao.style.display = 'none';
  }
}

// ==================== FUNÇÃO MOSTRAR MENSAGEM ====================
// DESAFIO EXTRA: Adicionar mensagem de sucesso
function mostrarMensagem(texto, tipo) {
  mensagem.textContent = texto;
  mensagem.className = `mensagem ${tipo}`;
  mensagem.style.display = 'block';

  setTimeout(() => {
    mensagem.style.display = 'none';
  }, 4000);
}
