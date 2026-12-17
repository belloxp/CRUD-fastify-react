import { useState } from 'react'

export default function ListarMovimento() {
  const [movimentos, setMovimentos] = useState([])
  const [resposta, setResposta] = useState('')

  function listar(e) {
    e.preventDefault()
    setResposta('')

    fetch(`http://localhost:3000/movimentos`)
      .then((res) => res.json())
      .then((dados) => setMovimentos(dados))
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

      {movimentos.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>ID USUARIO</th>
              <th>ID CAMISETA</th>
              <th>TIPO</th>
              <th>QUANTIDADE</th>
              <th>VALOR TOTAL</th>
            </tr>
          </thead>
          <tbody>
            {movimentos.map((el) => (
              <tr key={el.codMovimento}>
                <td>{el.idUsuario}</td>
                <td>{el.idCamiseta}</td>
                <td>{el.tipo}</td>
                <td>{el.quantidade}</td>
                <td>{el.valorTotal}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  )
}
