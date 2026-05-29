const prisma = require('../data/prisma.js');

const cadastrar = async (req, res) => {
    try {
        const { nome, idade, escolaId } = req.body;

        if (!nome || !idade || !escolaId) {
            return res.status(400).json({
                erro: 'Nome, idade e escolaId são obrigatórios'
            });
        }

        const aluno = await prisma.aluno.create({
            data: {
                nome,
                idade,
                escolaId
            }
        });

        res.status(201).json(aluno);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            erro: 'Erro ao cadastrar aluno'
        });
    }
};

const listar = async (req, res) => {
    try {
        const alunos = await prisma.aluno.findMany({
            include: {
                escola: true
            }
        });

        res.status(200).json(alunos);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            erro: 'Erro ao listar alunos'
        });
    }
};

const atualizar = async (req, res) => {
    try {
        const { id } = req.params;
        const { nome, idade, escolaId } = req.body;

        if (!nome || !idade || !escolaId) {
            return res.status(400).json({
                erro: 'Nome, idade e escolaId são obrigatórios'
            });
        }

        const aluno = await prisma.aluno.update({
            where: {
                id: Number(id)
            },
            data: {
                nome,
                idade,
                escolaId
            }
        });

        res.status(200).json(aluno);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            erro: 'Erro ao atualizar aluno'
        });
    }
};

const deletar = async (req, res) => {
    try {
        const { id } = req.params;

        await prisma.aluno.delete({
            where: {
                id: Number(id)
            }
        });

        res.status(200).json({
            mensagem: 'Aluno deletado'
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            erro: 'Erro ao deletar aluno'
        });
    }
};

module.exports = {
    cadastrar,
    listar,
    atualizar,
    deletar
};