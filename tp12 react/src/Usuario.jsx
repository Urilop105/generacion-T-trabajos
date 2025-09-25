export default function Usuario({ nombre, edad, email }) {
  return (
    <article className="usuario">
      <h3>{nombre}</h3>
      <p>Edad: {edad}</p>
      <p>{email}</p>
    </article>
  )
}