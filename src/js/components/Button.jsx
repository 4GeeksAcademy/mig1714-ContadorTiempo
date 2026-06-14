


function Button(props){



    return <button type="button" onClick={props.accion} className={`btn btn-${props.color}`}>{props.texto}</button>;
}


export default Button;



