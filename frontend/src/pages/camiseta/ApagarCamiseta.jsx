import { useState } from 'react'

export default function ApagarCamiseta() {
  const [id, setId] = useState('')
  const [resposta, setResposta] = useState('')

  function apagar(e) {
    e.preventDefault()
    setResposta('')

    fetch(`http://localhost:3000/camiseta/${id}`, { method: 'DELETE' })
      .then((res) => res.json())
      .then((dados) => {
        console.log(dados)
        setResposta(dados.message)
      })
      .catch((err) => {
        console.error('Erro ao excluir os dados!', err)
        setResposta('Erro ao conectar com a API')
      })
  }

  return (
    <>
      <h1>Excluir</h1>
      <form onSubmit={apagar}>
        <label htmlFor="id">ID</label>
        <input type="number" id="id" value={id} onChange={(e) => setId(e.target.value)} />
        <br />
        <button type="submit">Apagar</button>
      </form>

      {resposta && <p className="resposta">{resposta}</p>}
    </>
  )
}
