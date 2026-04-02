const Usuario = require('../models/Usuario');

// CREATE - Criar usuário
exports.criarUsuario = async (req, res) => {
  try {
    const { nome, email, telefone } = req.body;

    // Validação no back-end
    if (!nome || nome.trim() === '') {
      return res.status(400).json({ 
        sucesso: false, 
        mensagem: 'Nome é obrigatório' 
      });
    }

    if (!email || email.trim() === '') {
      return res.status(400).json({ 
        sucesso: false, 
        mensagem: 'Email é obrigatório' 
      });
    }

    const novoUsuario = new Usuario({
      nome: nome.trim(),
      email: email.trim(),
      telefone: telefone ? telefone.trim() : ''
    });

    await novoUsuario.save();

    res.status(201).json({
      sucesso: true,
      mensagem: 'Usuário criado com sucesso!',
      usuario: novoUsuario
    });
  } catch (erro) {
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao criar usuário',
      erro: erro.message
    });
  }
};

// READ - Listar todos os usuários com ordenação
exports.listarUsuarios = async (req, res) => {
  try {
    const { busca, pagina = 1, limite = 10 } = req.query;
    
    let filtro = {};

    // DESAFIO 2 - Busca por nome
    if (busca) {
      filtro.nome = { $regex: busca, $options: 'i' };
    }

    // DESAFIO 3 - Ordenar por data (mais recente primeiro)
    const skip = (pagina - 1) * limite;

    const usuarios = await Usuario.find(filtro)
      .sort({ dataCriacao: -1 })
      .skip(skip)
      .limit(parseInt(limite));

    // DESAFIO EXTRA - Contador de registros
    const total = await Usuario.countDocuments(filtro);

    res.json({
      sucesso: true,
      usuarios: usuarios,
      paginacao: {
        paginaAtual: parseInt(pagina),
        itensPorPagina: parseInt(limite),
        totalItens: total,
        totalPaginas: Math.ceil(total / limite)
      }
    });
  } catch (erro) {
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao listar usuários',
      erro: erro.message
    });
  }
};

// READ - Buscar usuário por ID
exports.buscarUsuarioPorId = async (req, res) => {
  try {
    const usuario = await Usuario.findById(req.params.id);
    
    if (!usuario) {
      return res.status(404).json({
        sucesso: false,
        mensagem: 'Usuário não encontrado'
      });
    }

    res.json({
      sucesso: true,
      usuario: usuario
    });
  } catch (erro) {
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao buscar usuário',
      erro: erro.message
    });
  }
};

// UPDATE - Atualizar usuário
exports.atualizarUsuario = async (req, res) => {
  try {
    const { nome, email, telefone } = req.body;

    // Validação
    if (nome !== undefined && (!nome || nome.trim() === '')) {
      return res.status(400).json({
        sucesso: false,
        mensagem: 'Nome não pode estar vazio'
      });
    }

    if (email !== undefined && (!email || email.trim() === '')) {
      return res.status(400).json({
        sucesso: false,
        mensagem: 'Email não pode estar vazio'
      });
    }

    const usuarioAtualizado = await Usuario.findByIdAndUpdate(
      req.params.id,
      {
        nome: nome ? nome.trim() : undefined,
        email: email ? email.trim() : undefined,
        telefone: telefone ? telefone.trim() : undefined
      },
      { new: true, runValidators: true }
    );

    if (!usuarioAtualizado) {
      return res.status(404).json({
        sucesso: false,
        mensagem: 'Usuário não encontrado'
      });
    }

    res.json({
      sucesso: true,
      mensagem: 'Usuário atualizado com sucesso!',
      usuario: usuarioAtualizado
    });
  } catch (erro) {
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao atualizar usuário',
      erro: erro.message
    });
  }
};

// DELETE - Excluir usuário
exports.excluirUsuario = async (req, res) => {
  try {
    const usuarioExcluido = await Usuario.findByIdAndDelete(req.params.id);

    if (!usuarioExcluido) {
      return res.status(404).json({
        sucesso: false,
        mensagem: 'Usuário não encontrado'
      });
    }

    res.json({
      sucesso: true,
      mensagem: 'Usuário excluído com sucesso!',
      usuario: usuarioExcluido
    });
  } catch (erro) {
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao excluir usuário',
      erro: erro.message
    });
  }
};
