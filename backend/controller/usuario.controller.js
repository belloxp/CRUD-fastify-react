const Usuario = require('../models/Usuario')

const cadastrar = async(request,reply)=>{
    const valores = request.body
    console.log(valores)

    try{

        if(!valores.nome || !valores.email || !valores.senha ){
             return reply.code(400).send({message: "Todos os campos são obrigatórios!!"})

        }else{
            await Usuario.create(valores)
            reply.code(201).send({message: "Dados cadastrados com sucesso"})
        }
    }catch(err){
        reply.code(500).send({message: "Erro ao tentar cadastrar Usuário!"})
        console.error('Erro ao tentar cadastrar Usuário!',err)
    }
}

const listar = async(request,reply)=>{
    try{
        const dados = await Usuario.findAll()
        reply.code(200).send(dados)
    }catch(err){
        reply.code(500).send({message: "Erro ao tentar listar Usuario!"})
        console.error('Erro ao tentar listar Usuario!',err)
    }
}

const consultar = async(request,reply)=>{
    const id = request.params.id
    try{
        const dados = await Usuario.findByPk(id)
        if(!dados){
            reply.code(400).send({message : 'Usuario nao encontrado'})
        }else{
            reply.code(200).send(dados)
        }
    }catch(err){
        reply.code(500).send({message : `erro ao buscar usuario`, err})
    }
}

const deletar = async(request,reply)=>{
    const id = request.params.id
    try{
        const dados = await Usuario.findByPk(id)
        if(!dados){
            reply.code(400).send({message : 'Usuario inexistente'})
        }else{
            await Usuario.destroy({where: {codUsuario : id}})
            reply.code(201).send({message : 'Usuario deletada com sucesso'})
        }
    }catch(err){
        reply.code(500).send({message : `erro ao deletar usuario`, err})

    }
}

const atualizar = async(request,reply)=>{
    const id = request.params.id
    const valores = request.body
    try{
        const dados = await Usuario.findByPk(id)
        if(!dados){
            reply.code(400).send({message : 'Usuario inexistente'})
        }else{
            await Usuario.update(valores, {where: {codUsuario : id}})
            const dados2 = await Usuario.findByPk(id)
            reply.code(201).send({message : `Usuario atualizada com sucesso`, dados2})
        }
    }catch(err){
        reply.code(500).send({message : `erro ao atualizar camisa`, err})

    }
}

module.exports = { cadastrar, listar, consultar, deletar, atualizar }