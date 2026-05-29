const prisma = require('../data/prisma.js');

const cadastrar = async (req, res) => {
    try {
        const { nome, endereco } = req.body;

        if (!nome || !endereco) {
            return res.status(400).json({
                erro: 'Nome e endereço são obrigatórios'
            });
        }

        const escola = await prisma.escola.create({
            data: {
                nome,
                endereco
            }
        });

        res.status(201).json(escola);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            erro: 'Erro ao cadastrar escola'
        });
    }
};

const listar = async (req, res) => {
    try {
        const escolas = await prisma.escola.findMany({
            include: {
                alunos: true
            }
        });

        res.status(200).json(escolas);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            erro: 'Erro ao listar escolas'
        });
    }
};

const atualizar = async (req, res) => {
    try {
        const { id } = req.params;
        const { nome, endereco } = req.body;

        if (!nome || !endereco) {
            return res.status(400).json({
                erro: 'Nome e endereço são obrigatórios'
            });
        }

        const escola = await prisma.escola.update({
            where: {
                id: Number(id)
            },
            data: {
                nome,
                endereco
            }
        });

        res.status(200).json(escola);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            erro: 'Erro ao atualizar escola'
        });
    }
};

const deletar = async (req, res) => {
    try {
        const { id } = req.params;

        await prisma.escola.delete({
            where: {
                id: Number(id)
            }
        });

        res.status(200).json({
            mensagem: 'Escola deletada'
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            erro: 'Erro ao deletar escola'
        });
    }
};

module.exports = {
    cadastrar,
    listar,
    atualizar,
    deletar
};