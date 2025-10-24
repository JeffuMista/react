import React from 'react';
import '../index.css';
function Greeting (props) {
    return(
        <div className='greeting' >
        <h1>Hello, {props.name}!</h1>
        <p>Welcome to ReactJS!</p>
        </div>
    )
}

export default Greeting;
