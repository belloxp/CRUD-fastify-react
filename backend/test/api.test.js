const URL = 'http://localhost:3000'

test('cadastrar camiseta sem campos devolve 400', async () => {
    const res = await fetch(`${URL}/camiseta`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nomeCamiseta: 'Lisa' })
    })
    const dados = await res.json()

    expect(res.status).toBe(400)
    expect(dados.message).toBe('Todos os campos são obrigatórios!!')
})

test('cadastrar e consultar uma camiseta', async () => {
    const res = await fetch(`${URL}/camiseta`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nomeCamiseta: 'Teste Jest', tipo: 'POLO', precoUnitario: 50, quantidadeEstoque: 10 })
    })
    expect(res.status).toBe(201)

    const lista = await (await fetch(`${URL}/camisetas`)).json()
    const ultima = lista[lista.length - 1]
    expect(ultima.nomeCamiseta).toBe('Teste Jest')

    const consulta = await fetch(`${URL}/camiseta/${ultima.codCamiseta}`)
    expect(consulta.status).toBe(200)
})

test('consultar camiseta que não existe devolve 400', async () => {
    const res = await fetch(`${URL}/camiseta/999999`)
    const dados = await res.json()

    expect(res.status).toBe(400)
    expect(dados.message).toBe('camiseta nao encontrada')
})

test('movimento com tipo errado devolve 400', async () => {
    const res = await fetch(`${URL}/movimento`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idUsuario: 1, idCamiseta: 1, tipo: 'TROCA', quantidade: 100, data: '2026-12-16' })
    })
    const dados = await res.json()

    expect(res.status).toBe(400)
    expect(dados.message).toBe('Tipo deve ser COMPRA ou VENDA!')
})

test('movimento fora do lote devolve 400', async () => {
    const res = await fetch(`${URL}/movimento`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idUsuario: 1, idCamiseta: 1, tipo: 'COMPRA', quantidade: 50, data: '2026-12-16' })
    })
    const dados = await res.json()

    expect(res.status).toBe(400)
    expect(dados.message).toBe('Quantidade fora do lote permitido (100 a 1000)!')
})
