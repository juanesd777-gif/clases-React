//mostarr variables de distintos tipos

{/*esto es un comenatio dentro de la llave*/}

const texto = 'esto es una cadena de texto';
const numero = 12345;
const arreglo = ['uno', 'dos', 'tres', '      ', 'six', 'seven'];
const booleano = true;
const sumar = () => 2+2;
const objeto = {nombre: 'juan', edad: 30};
const fecha = new Date()

export const Leccion = () => {
// <> </> esto es un fragmento que agrupa varios elementos sin cerar un <div> de mas
    return(
        <>        
            <h1 style={{color: 'yellow'}}> JSX y variables </h1>
            {/* entre llaves se escribe JavaScript  */}
            <h2>texto</h2>
            <p>{texto}</p>

            <h2 style={{color: 'blue'}}>numero</h2>
            <p>{numero}</p>

            <h2 style={{color: 'red'}}>Arreglo o arrays(se muestran sus elementos seguidos)</h2>
            <p> {arreglo}</p>

            <h2 style={{color: 'yellow'}}> Booleano (no se ve nada)</h2>
            <p data-testid="booleano" >{booleano}</p>

            <h2 style={{color: 'yellow'}}>resultado de una funcion</h2>
            <p data-testid="suma" >{sumar()}</p>

            <h2 style={{color: 'blue'}}> objeto  (hay que convertirlo a texto)</h2>
            <p data-testid="objeto" >{JSON.stringify(objeto)}</p>

            <h2 style={{color: 'red'}}>fecha</h2>
            <p data-testid="fecha" >{fecha.toLocaleDateString('es-CO')}</p>
        </>
    )
}