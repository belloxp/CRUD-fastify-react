import { useState } from 'react'

export default function AtualizarUsuario() {
  const [id, setId] = useState('')
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [resposta, setResposta] = useState('')

  function atualizar(e) {
    e.preventDefault()
    setResposta('')

    const valores = {
      nome: nome,
      email: email,
      senha: senha,
    }

    fetch(`http://localhost:3000/usuario/${id}`, {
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

        <label htmlFor="nome">Nome</label>
        <input type="text" id="nome" value={nome} onChange={(e) => setNome(e.target.value)} />

        <label htmlFor="email">Email</label>
        <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} />

        <label htmlFor="senha">Senha</label>
        <input type="password" id="senha" value={senha} onChange={(e) => setSenha(e.target.value)} />
        <br />
        <button type="submit">Atualizar</button>
      </form>

      {resposta && <p className="resposta">{resposta}</p>}
    </>
  )
}
