
import Icono from './Icono';

import Digito from './Digito';





function formatearTiempo(tiempo) {

    return String(tiempo).padStart(2, '0');


}



function SecondsCounter(props) {


    let segundos = props.contador % 60;

    let seconds = formatearTiempo(segundos);



    let minutos = Math.floor((props.contador % 3600) / 60);
    let minutes = formatearTiempo(minutos);




    let horas = Math.floor(props.contador / 3600);
    let hours = formatearTiempo(horas);


    return (


        <div>{`${hours}:${minutes}:${seconds}`}


            <div className="d-flex justify-content-center align-items-center gap-2 bg-black" style={{height:"200px"}}>
                <Icono/>
                <Digito valor={hours[0]}/>
                <Digito valor={hours[1]}/>
                <Digito valor={minutes[0]}/>
                <Digito valor={minutes[1]}/>

                <Digito valor={seconds[0]}/>
                <Digito valor={seconds[1]}/>


            </div>





        </div>
















    )


}


export default SecondsCounter;