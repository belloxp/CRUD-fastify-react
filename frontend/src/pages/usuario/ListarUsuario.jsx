import { useState } from 'react'

export default function ListarUsuario() {
  const [usuarios, setUsuarios] = useState([])
  const [resposta, setResposta] = useState('')

  function listar(e) {
    e.preventDefault()
    setResposta('')

    fetch(`http://localhost:3000/usuarios`)
      .then((res) => res.json())
      .then((dados) => setUsuarios(dados))
      .catch((err) => {
        console.error('Erro ao listar os dados!', err)
        setResposta('Erro ao conectar com a API')
      })
  }

  return (
    <>
      <h1>Listar</h1>
      <form onSubmit={listar}>
        <button type="submit">Listar</button>
      </form>

      {resposta && <p className="resposta">{resposta}</p>}

      {usuarios.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>CÓDIGO</th>
              <th>NOME</th>
              <th>EMAIL</th>
              <th>SENHA</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map((el) => (
              <tr key={el.codUsuario}>
                <td>{el.codUsuario}</td>
                <td>{el.nome}</td>
                <td>{el.email}</td>
                <td>{el.senha}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  )
}
