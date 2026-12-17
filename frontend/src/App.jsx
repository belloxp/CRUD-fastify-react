import { Routes, Route, Navigate } from 'react-router-dom'
import Menu from './components/Menu.jsx'
import Home from './pages/Home.jsx'

import CadastrarCamiseta from './pages/camiseta/CadastrarCamiseta.jsx'
import ConsultarCamiseta from './pages/camiseta/ConsultarCamiseta.jsx'
import ListarCamiseta from './pages/camiseta/ListarCamiseta.jsx'
import AtualizarCamiseta from './pages/camiseta/AtualizarCamiseta.jsx'
import ApagarCamiseta from './pages/camiseta/ApagarCamiseta.jsx'

import CadastrarUsuario from './pages/usuario/CadastrarUsuario.jsx'
import ConsultarUsuario from './pages/usuario/ConsultarUsuario.jsx'
import ListarUsuario from './pages/usuario/ListarUsuario.jsx'
import AtualizarUsuario from './pages/usuario/AtualizarUsuario.jsx'
import ApagarUsuario from './pages/usuario/ApagarUsuario.jsx'

import CadastrarMovimento from './pages/movimento/CadastrarMovimento.jsx'
import ListarMovimento from './pages/movimento/ListarMovimento.jsx'

export default function App() {
  return (
    <>
      <Menu />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/camiseta" element={<Navigate to="/camiseta/cadastrar" />} />
          <Route path="/camiseta/cadastrar" element={<CadastrarCamiseta />} />
          <Route path="/camiseta/consultar" element={<ConsultarCamiseta />} />
          <Route path="/camiseta/listar" element={<ListarCamiseta />} />
          <Route path="/camiseta/atualizar" element={<AtualizarCamiseta />} />
          <Route path="/camiseta/apagar" element={<ApagarCamiseta />} />

          <Route path="/usuario" element={<Navigate to="/usuario/cadastrar" />} />
          <Route path="/usuario/cadastrar" element={<CadastrarUsuario />} />
          <Route path="/usuario/consultar" element={<ConsultarUsuario />} />
          <Route path="/usuario/listar" element={<ListarUsuario />} />
          <Route path="/usuario/atualizar" element={<AtualizarUsuario />} />
          <Route path="/usuario/apagar" element={<ApagarUsuario />} />

          <Route path="/movimento" element={<Navigate to="/movimento/cadastrar" />} />
          <Route path="/movimento/cadastrar" element={<CadastrarMovimento />} />
          <Route path="/movimento/listar" element={<ListarMovimento />} />

          <Route path="*" element={<h1>Página não encontrada</h1>} />
        </Routes>
      </main>
    </>
  )
}
