import Saludo from "./Saludo"
import Nombre from "./Nombre"
import ListaNombres from "./ListaNombres"
import MayorMenor from "./MayorMenor"
import TarjetaUsuario from "./TarjetaUsuario"

function App(){
  const lista=[
    {nombre:"alexandra"},
     {nombre:"cristian"},
     {nombre:"carlos"},
     {nombre:"jose"}
     ]



  return(
    <div>
      <Saludo></Saludo>
      <Nombre nombre={"cristhian"}> </Nombre>
      <ListaNombres user={lista}></ListaNombres>
      <MayorMenor nombre = "maria " edad={25} ></MayorMenor>
      <MayorMenor nombre = "cristhian" edad={20} ></MayorMenor>
      <TarjetaUsuario nombre="Alexandra" edad={20} ciudad="Medellín" />
      <TarjetaUsuario nombre="Cristian" edad={16} ciudad="Bogotá" />
      <TarjetaUsuario nombre="Laura" edad={25} ciudad="Cali" ></TarjetaUsuario>
    </div>
  )
}
export default App
