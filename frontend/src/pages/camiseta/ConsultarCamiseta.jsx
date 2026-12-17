import { useState } from 'react'

export default function ConsultarCamiseta() {
  const [id, setId] = useState('')
  const [camiseta, setCamiseta] = useState(null)
  const [resposta, setResposta] = useState('')

  function consultar(e) {
    e.preventDefault()
    setResposta('')

    setCamiseta(null)

    fetch(`http://localhost:3000/camiseta/${id}`)
      .then((res) => res.json())
      .then((dados) => {
        console.log(dados)
        if (dados.message) {
          setResposta(dados.message)
        } else {
          setCamiseta(dados)
        }
      })
      .catch((err) => {
        console.error('Erro ao consultar os dados!', err)
        setResposta('Erro ao conectar com a API')
      })
  }

  return (
    <>
      <h1>Consultar</h1>
      <form onSubmit={consultar}>
        <label htmlFor="id">ID</label>
        <input type="number" id="id" value={id} onChange={(e) => setId(e.target.value)} />
        <br />
        <button type="submit">Consultar</button>
      </form>

      {resposta && <p className="resposta">{resposta}</p>}

      {camiseta && (
        <div className="resposta">
          <p>Código: {camiseta.codCamiseta}</p>
          <p>Nome: {camiseta.nomeCamiseta}</p>
          <p>Tipo: {camiseta.tipo}</p>
          <p>Preço unitário: {camiseta.precoUnitario}</p>
          <p>Quantidade em estoque: {camiseta.quantidadeEstoque}</p>
        </div>
      )}
    </>
  )
}
