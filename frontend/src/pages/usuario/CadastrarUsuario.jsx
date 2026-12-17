import { useState } from 'react'

export default function CadastrarUsuario() {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [resposta, setResposta] = useState('')

  function cadastrar(e) {
    e.preventDefault()
    setResposta('')

    fetch(`http://localhost:3000/usuario`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nome, email, senha }),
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
      <h1>Sistema de Usuarios</h1>
      <form onSubmit={cadastrar}>
        <label htmlFor="nome">Nome</label>
        <input type="text" id="nome" value={nome} onChange={(e) => setNome(e.target.value)} />

        <label htmlFor="email">Email</label>
        <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} />

        <label htmlFor="senha">Senha</label>
        <input type="password" id="senha" value={senha} onChange={(e) => setSenha(e.target.value)} />
        <br />
        <button type="submit">Cadastrar</button>
      </form>

      {resposta && <p className="resposta">{resposta}</p>}
    </>
  )
}
