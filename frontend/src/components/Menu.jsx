import { NavLink, useLocation } from 'react-router-dom'

const submenus = {
  camiseta: ['cadastrar', 'consultar', 'listar', 'atualizar', 'apagar'],
  usuario: ['cadastrar', 'consultar', 'listar', 'atualizar', 'apagar'],
  movimento: ['cadastrar', 'listar'],
}

export default function Menu() {
  const location = useLocation()
  const secao = location.pathname.split('/')[1]

  return (
    <header>
      <nav>
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/camiseta">Camiseta</NavLink>
        <NavLink to="/usuario">Usuario</NavLink>
        <NavLink to="/movimento">Movimento</NavLink>
      </nav>

      {submenus[secao] && (
        <nav className="submenu">
          {submenus[secao].map((acao) => (
            <NavLink key={acao} to={`/${secao}/${acao}`}>
              {acao.charAt(0).toUpperCase() + acao.slice(1)}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}
