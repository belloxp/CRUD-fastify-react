const Camiseta = require('../models/Camiseta')

const cadastrar = async(request,reply)=>{
    const valores = request.body
    console.log(valores)

    try{

        if(!valores.nomeCamiseta || !valores.tipo || !valores.precoUnitario || valores.quantidadeEstoque === undefined || valores.quantidadeEstoque === ''){
             return reply.code(400).send({message: "Todos os campos são obrigatórios!!"})
        }else{

            await Camiseta.create(valores)
            reply.code(201).send({message: "Dados cadastrados com sucesso"})
        }
    }catch(err){
        reply.code(500).send({message: "Erro ao tentar cadastrar camiseta!"})
        console.error('Erro ao tentar cadastrar camiseta!',err)
    }
}

const listar = async(request,reply)=>{
    try{
        const dados = await Camiseta.findAll()
        reply.code(200).send(dados)
    }catch(err){
        reply.code(500).send({message: "Erro ao tentar listar camiseta!"})
        console.error('Erro ao tentar listar camiseta!',err)
    }
}

const consultar = async(request,reply)=>{
    const id = request.params.id
    try{
        const dados = await Camiseta.findByPk(id)
        if(!dados){
            reply.code(400).send({message : 'camiseta nao encontrada'})
        }else{
            reply.code(200).send(dados)
        }
    }catch(err){
        reply.code(500).send({message : `erro ao buscar camisa`, err})
    }
}

const deletar = async(request,reply)=>{
    const id = request.params.id
    try{
        const dados = await Camiseta.findByPk(id)
        if(!dados){
            reply.code(400).send({message : 'camiseta nao inexistente'})
        }else{
            await Camiseta.destroy({where: {codCamiseta : id}})
            reply.code(201).send({message : 'camiseta deletada com sucesso'})
        }
    }catch(err){
        reply.code(500).send({message : `erro ao deletar camisa`, err})

    }
}

const atualizar = async(request,reply)=>{
    const id = request.params.id
    const valores = request.body
    try{
        const dados = await Camiseta.findByPk(id)
        if(!dados){
            reply.code(400).send({message : 'camiseta nao inexistente'})
        }else{
            await Camiseta.update(valores, {where: {codCamiseta : id}})
            const dados2 = await Camiseta.findByPk(id)
            reply.code(201).send({message : `camiseta atualizada com sucesso`, dados2})
        }
    }catch(err){
        reply.code(500).send({message : `erro ao atualizar camisa`, err})

    }
}

module.exports = { cadastrar, listar, consultar, deletar, atualizar }