import { useState } from 'react'

export default function ConsultarUsuario() {
  const [id, setId] = useState('')
  const [usuario, setUsuario] = useState(null)
  const [resposta, setResposta] = useState('')

  function consultar(e) {
    e.preventDefault()
    setResposta('')

    setUsuario(null)

    fetch(`http://localhost:3000/usuario/${id}`)
      .then((res) => res.json())
      .then((dados) => {
        console.log(dados)
        if (dados.message) setResposta(dados.message)
        else setUsuario(dados)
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

      {usuario && (
        <div className="resposta">
          <p>Código: {usuario.codUsuario}</p>
          <p>Nome: {usuario.nome}</p>
          <p>Email: {usuario.email}</p>
        </div>
      )}
    </>
  )
}
