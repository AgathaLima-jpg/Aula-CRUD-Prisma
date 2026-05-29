const prisma = require('../data/prisma.js');

const cadastrar = async (req, res) => {
    try {
        const { nome, email } = req.body;

   
        if (!nome || !email) {
            return res.status(400).json({
                erro: 'Nome e email são obrigatórios'
            });
        }

        const item = await prisma.usuario.create({
            data: {
                nome,
                email
            }
        });

        res.status(201).json(item);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            erro: 'Erro ao cadastrar usuário'
        });
    }
};

const listar = async (req, res) => {
    try {
        const itens = await prisma.usuario.findMany();

        res.status(200).json(itens);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            erro: 'Erro ao listar usuários'
        });
    }
};

const atualizar = async (req, res) => {
    try {
        const { id } = req.params;
        const { nome, email } = req.body;

       
        if (!nome || !email) {
            return res.status(400).json({
                erro: 'Nome e email são obrigatórios'
            });
        }

        const item = await prisma.usuario.update({
            where: {
                id: Number(id)
            },
            data: {
                nome,
                email
            }
        });

        res.status(200).json(item);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            erro: 'Erro ao atualizar usuário'
        });
    }
};

const deletar = async (req, res) => {
    try {
        const { id } = req.params;

        await prisma.usuario.delete({
            where: {
                id: Number(id)
            }
        });

        res.status(200).json({
            mensagem: 'Usuário deletado'
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            erro: 'Erro ao deletar usuário'
        });
    }
};

module.exports = {
    cadastrar,
    listar,
    atualizar,
    deletar
};