import './Tarjeta.css'

function Tarjeta(props) {
    return(
        <div className='tarjeta'>
            <img className="imagen-perfil"  alt="imagen-perfil" src={props.imagen}></img>
            <h2>{props.nombre}</h2>
            <h3>{props.profesion}</h3>
            <p>{props.descripcion}</p>
        </div>
    )
}
export default Tarjeta