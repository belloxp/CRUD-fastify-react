import { useState } from 'react'

export default function ListarCamiseta() {
  const [camisetas, setCamisetas] = useState([])
  const [resposta, setResposta] = useState('')

  function listar(e) {
    e.preventDefault()
    setResposta('')

    fetch(`http://localhost:3000/camisetas`)
      .then((res) => res.json())
      .then((dados) => setCamisetas(dados))
      .catch((err) => {
        console.error('Erro ao consultar os dados!', err)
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

      {camisetas.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>CÓDIGO</th>
              <th>NOME</th>
              <th>TIPO</th>
              <th>PREÇO UNIT</th>
              <th>QTD. ESTOQUE</th>
            </tr>
          </thead>
          <tbody>
            {camisetas.map((el) => (
              <tr key={el.codCamiseta}>
                <td>{el.codCamiseta}</td>
                <td>{el.nomeCamiseta}</td>
                <td>{el.tipo}</td>
                <td>{el.precoUnitario}</td>
                <td>{el.quantidadeEstoque}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  )
}
