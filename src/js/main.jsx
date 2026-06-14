import React from 'react'
import ReactDOM from 'react-dom/client'

//Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap"

// index.css'
import '../styles/index.css'

// components
import Home from './components/Home';

import SecondsCounter from './components/SecondsCounter';

import Button from './components/Button';





let tiempo = 0;

let pausado = false;





const renderizar = () => {



  root.render(


    <React.StrictMode>


      <SecondsCounter contador={contador} />


      <div className="container d-flex justify-content-center mt-3 gap-3">


        {pausado ? (<Button texto='Continuar' color='success' accion={iniciar} />) :



          <Button texto='Iniciar' color='primary' accion={iniciar} />


        }
        <Button texto='Pausar' color='warning' accion={pausar} />

        <Button texto='Reiniciar' color='secondary' accion={reiniciar} />


        <Button texto='Detener' color='danger' accion={detener} />


        




      </div>












    </React.StrictMode>,
  )


}
const iniciar = () => {

  if (tiempo > 0) {

    return;
  }
  else {


    console.log("Creando intervalo");

    pausado = false;
    renderizar();


    tiempo = setInterval(() => {




      renderizar();


      contador++;




    }, 1000);



  }


}


const pausar = () => {

  console.log('pausado');

  console.log(tiempo);

  clearInterval(tiempo);

  tiempo = 0;

  pausado = true;
  renderizar();



}

const reiniciar = () => {


  contador = 0;

  iniciar();
}





const detener = () => {

  clearInterval(tiempo);
  tiempo = 0;
  contador = 0;
  renderizar();






}

function continuar() {





}

let contador = 3599;

const root = ReactDOM.createRoot(document.getElementById('root'));



renderizar();



