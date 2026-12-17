import { useState } from 'react'

export default function CadastrarMovimento() {
  const [idUsuario, setIdUsuario] = useState('')
  const [idCamiseta, setIdCamiseta] = useState('')
  const [quantidade, setQuantidade] = useState('')
  const [data, setData] = useState('')
  const [tipo, setTipo] = useState('COMPRA')
  const [resposta, setResposta] = useState('')

  function cadastrar(e) {
    e.preventDefault()
    setResposta('')

    const valores = { idUsuario, idCamiseta, tipo, quantidade, data }

    fetch(`http://localhost:3000/movimento`, {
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
        <label htmlFor="idUsuario">idUsuario</label>
        <input type="text" id="idUsuario" value={idUsuario} onChange={(e) => setIdUsuario(e.target.value)} />

        <label htmlFor="idCamiseta">idCamiseta</label>
        <input type="text" id="idCamiseta" value={idCamiseta} onChange={(e) => setIdCamiseta(e.target.value)} />

        <label htmlFor="quantidade">Quantidade</label>
        <input type="text" id="quantidade" value={quantidade} onChange={(e) => setQuantidade(e.target.value)} />

        <label htmlFor="data">Data</label>
        <input type="date" id="data" value={data} onChange={(e) => setData(e.target.value)} />

        <label htmlFor="tipo">Tipo</label>
        <select id="tipo" value={tipo} onChange={(e) => setTipo(e.target.value)}>
          <option value="COMPRA">COMPRA</option>
          <option value="VENDA">VENDA</option>
        </select>
        <br />
        <button type="submit">Cadastrar</button>
      </form>

      {resposta && <p className="resposta">{resposta}</p>}
    </>
  )
}
