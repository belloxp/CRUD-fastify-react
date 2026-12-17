import { useState } from 'react'

export default function AtualizarCamiseta() {
  const [id, setId] = useState('')
  const [nomeCamiseta, setNomeCamiseta] = useState('')
  const [precoUnitario, setPrecoUnitario] = useState('')
  const [quantidadeEstoque, setQuantidadeEstoque] = useState('')
  const [tipo, setTipo] = useState('REGATA')
  const [resposta, setResposta] = useState('')

  function atualizar(e) {
    e.preventDefault()
    setResposta('')

    const valores = {
      nomeCamiseta: nomeCamiseta,
      tipo: tipo,
      precoUnitario: precoUnitario,
      quantidadeEstoque: quantidadeEstoque,
    }

    fetch(`http://localhost:3000/camiseta/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(valores),
    })
      .then((res) => res.json())
      .then((dados) => {
        console.log(dados)
        setResposta(dados.message)
      })
      .catch((err) => {
        console.error('Erro ao atualizar os dados!', err)
        setResposta('Erro ao conectar com a API')
      })
  }

  return (
    <>
      <h1>Atualizar</h1>
      <form onSubmit={atualizar}>
        <label htmlFor="id">ID</label>
        <input type="number" id="id" value={id} onChange={(e) => setId(e.target.value)} />

        <label htmlFor="nomeCamiseta">Nome da Camiseta</label>
        <input type="text" id="nomeCamiseta" value={nomeCamiseta}
          onChange={(e) => setNomeCamiseta(e.target.value)} />

        <label htmlFor="precoUnitario">Preco Unitario</label>
        <input type="text" id="precoUnitario" value={precoUnitario}
          onChange={(e) => setPrecoUnitario(e.target.value)} />

        <label htmlFor="quantidadeEstoque">Quantidade Estoque</label>
        <input type="text" id="quantidadeEstoque" value={quantidadeEstoque}
          onChange={(e) => setQuantidadeEstoque(e.target.value)} />

        <label htmlFor="tipo">Tipo</label>
        <select id="tipo" value={tipo} onChange={(e) => setTipo(e.target.value)}>
          <option value="REGATA">REGATA</option>
          <option value="POLO">POLO</option>
          <option value="TSHIRT">TSHIRT</option>
        </select>
        <br />
        <button type="submit">Atualizar</button>
      </form>

      {resposta && <p className="resposta">{resposta}</p>}
    </>
  )
}
