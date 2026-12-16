import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
//importamos desed la ruta donde tenemos ubicado el script {practica} from './lecciones/03-jsx-variables/Leccion.jsx'
import { Leccion } from './lecciones/03-jsx-variables/Leccion.jsx'
import { Lecciones } from './lecciones/04-estilos/Lecciones.jsx'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  
  <StrictMode>
    
    <b> <br />--------------------------------------------------<br /> </b>

    <Leccion/>

    <b> <br />--------------------------------------------------<br /> </b>

    <Lecciones/>

    


    <b> <br />--------------------------------------------------<br /> </b>
     
    <> 👾👾👽👽👾👾👽👽👽👻👻👻☠☠☠👾👾👾👽👽👽🙀🙀🙀😽😽😼😻😻😻😹😹😹</>




  </StrictMode>,
)
