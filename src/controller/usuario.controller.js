

const prisma = require('../data/prisma.js');

const cadastrar = async (req, res) =>{
    const data = req.body;

    const item = await prisma.usuario.create({
        data
    });

    res.status(201).json(item).end();
};

const listar = async (req, res) => {
    const itens = await prisma.usuario.findMany();

    res.status(200).json(itens).end();
};

const atualizar = async (req, res) => {
    const { id } = req.params;
    const data = req.body;

    const item = await prisma.usuario.update({
        where: {
            id: Number(id)
        },
        data
    });

    res.status(200).json(item).end();
};

const deletar = async (req, res) => {
    const { id } = req.params;

    await prisma.usuario.delete({
        where: {
            id: Number(id)
        }
    });

    res.status(200).json({
        mensagem: 'Usuário deletado'
    }).end();
};

module.exports = {
    cadastrar,
    listar,
    atualizar,
    deletar
}
