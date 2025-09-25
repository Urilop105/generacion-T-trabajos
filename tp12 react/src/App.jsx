import Usuario from './Usuario'
import './index.css'

export default function App() {
  const usuarios = [
    { id: 1, nombre: "Juan", edad: 25, email: "juan@mail.com" },
    { id: 2, nombre: "Ana",  edad: 30, email: "ana@mail.com" },
    { id: 3, nombre: "Pedro", edad: 22, email: "pedro@mail.com" }
  ];

  return (
    <div className="App">
      <h1>Lista de usuarios</h1>
      <div className="lista">
        {usuarios.map(u => (
          <Usuario key={u.id} {...u} />
        ))}
      </div>
    </div>
  )
}