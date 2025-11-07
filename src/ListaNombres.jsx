function  ListaNombres({user}){
    return(
        <div>
            {user.map((u)=>(
                <p>{u.nombre}</p>
            ))

            }
 </div>
    )
}
export default ListaNombres