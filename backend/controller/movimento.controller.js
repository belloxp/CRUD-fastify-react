const Movimento = require('../models/Movimento')
const Usuario = require('../models/Usuario')
const Camiseta = require('../models/Camiseta')

const LOTE_MIN = 100
const LOTE_MAX = 1000

function calcularDesconto(tipo, quantidade){
    if(tipo === 'VENDA'){
        if(quantidade <= 300) return 0.97
        if(quantidade <= 600) return 0.95
        return 0.92
    }
    if(quantidade <= 300) return 0.90
    if(quantidade <= 600) return 0.85
    return 0.80
}

const cadastrar = async(request,reply)=>{
    const valores = request.body
    try{
        if(!valores.idUsuario || !valores.idCamiseta || !valores.tipo || !valores.quantidade || !valores.data){
            return reply.code(400).send({message: "Todos os campos são obrigatórios!!"})
        }

        if(valores.tipo !== 'COMPRA' && valores.tipo !== 'VENDA'){
            return reply.code(400).send({message: "Tipo deve ser COMPRA ou VENDA!"})
        }

        const usuario = await Usuario.findByPk(valores.idUsuario)
        if(!usuario){
            return reply.code(404).send({message: "Usuario inexistente!"})
        }

        const camiseta = await Camiseta.findByPk(valores.idCamiseta)
        if(!camiseta){
            return reply.code(404).send({message: "Produto inexistente!"})
        }

        const quantidade = Number(valores.quantidade)
        if(quantidade < LOTE_MIN || quantidade > LOTE_MAX){
            return reply.code(400).send({message: `Quantidade fora do lote permitido (${LOTE_MIN} a ${LOTE_MAX})!`})
        }

        let novaQtde = camiseta.quantidadeEstoque
        if(valores.tipo === 'VENDA'){
            if(quantidade > camiseta.quantidadeEstoque){
                return reply.code(400).send({message: "Estoque insuficiente!!"})
            }
            novaQtde -= quantidade
        }else{
            novaQtde += quantidade
        }

        const valorTotal = quantidade * Number(camiseta.precoUnitario) * calcularDesconto(valores.tipo, quantidade)

        const movimento = await Movimento.create({
            idUsuario: valores.idUsuario,
            idCamiseta: valores.idCamiseta,
            tipo: valores.tipo,
            quantidade: quantidade,
            valorTotal: valorTotal.toFixed(2),
            data: valores.data
        })

        await camiseta.update({quantidadeEstoque: novaQtde})

        reply.code(201).send({message: "Sucesso ao cadastrar dados", movimento})
    }catch(err){
        reply.code(500).send({message: "Erro ao tentar cadastrar movimento"})
        console.error('Erro ao tentar cadastrar movimento',err)
    }
}

const listar = async(request,reply)=>{
    try{
        const dados = await Movimento.findAll()
        reply.code(200).send(dados)
    }catch(err){
        reply.code(500).send({message: "Erro ao tentar listar movimento!"})
        console.error('Erro ao tentar listar movimento!',err)
    }
}

module.exports = { cadastrar, listar }
