import { useState } from 'react'

export default function CadastrarCamiseta() {
  const [nomeCamiseta, setNomeCamiseta] = useState('')
  const [precoUnitario, setPrecoUnitario] = useState('')
  const [quantidadeEstoque, setQuantidadeEstoque] = useState('')
  const [tipo, setTipo] = useState('POLO')
  const [resposta, setResposta] = useState('')

  function cadastrar(e) {
    e.preventDefault()
    setResposta('')

    const valores = { nomeCamiseta, tipo, precoUnitario, quantidadeEstoque }

    fetch(`http://localhost:3000/camiseta`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(valores),
    })
      .then((res) => res.json())
      .then((dados) => {
        console.log(dados)
        setResposta(dados.message)
      })
      .catch((err) => {
        console.error('Erro ao cadastrar os dados!', err)
        setResposta('Erro ao conectar com a API')
      })
  }

  return (
    <>
      <h1>Sistema de Camisetas</h1>
      <form onSubmit={cadastrar}>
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
          <option value="POLO">POLO</option>
          <option value="TSHIRT">TSHIRT</option>
          <option value="REGATA">REGATA</option>
        </select>
        <br />
        <button type="submit">Cadastrar</button>
      </form>

      {resposta && <p className="resposta">{resposta}</p>}
    </>
  )
}
