const fastify = require('fastify')
const app = fastify()
const cors = require('@fastify/cors')

const conn = require('./db/conn')
require('./models/rel')
const camisetaController = require('./controller/camiseta.controller')
const usuarioController = require('./controller/usuario.controller')
const movimentoController = require('./controller/movimento.controller')
const hostname = 'localhost'
const PORT = 3000

app.register(cors, { methods: ['GET', 'POST', 'PUT', 'DELETE'] })
app.post('/camiseta', camisetaController.cadastrar)
app.get('/camisetas', camisetaController.listar)
app.get('/camiseta/:id', camisetaController.consultar)
app.delete('/camiseta/:id', camisetaController.deletar)
app.put('/camiseta/:id', camisetaController.atualizar)

app.post('/usuario', usuarioController.cadastrar)
app.get('/usuarios', usuarioController.listar)
app.get('/usuario/:id', usuarioController.consultar)
app.delete('/usuario/:id', usuarioController.deletar)
app.put('/usuario/:id', usuarioController.atualizar)

app.post('/movimento', movimentoController.cadastrar)
app.get('/movimentos', movimentoController.listar)

app.get('/', async(request, reply)=>{
    console.log('Aplicação rodando!!')
    reply.send({message: 'Aplicação rodando!!'})
})
conn.sync()
.then(()=>{
    app.listen({ port: PORT, host: hostname }, ()=>{
        console.log(`Servidor rodando em http://${hostname}:${PORT}`)
    })
})
.catch((err)=>{
    console.error('Erro ao tentar conectar com o banco de dados!',err)
})
