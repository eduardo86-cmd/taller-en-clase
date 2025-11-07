function MayorMenor ({nombre,edad}){
    let mensaje;
    if (edad >= 18){
        mensaje = <p>{nombre}mayor de edad</p>
    }
    else{
        mensaje = <p>{nombre}menor de edad</p> 
    }
    return(
        <div>
        {mensaje}
            
        </div>
    )
}
export default MayorMenor