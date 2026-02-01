import {UseState} from "react";
import React from "react";

export default function Contents (props) {

    const handleClick =() => {
    
        const [counter, setCounter] = React.useState(0);
          const addToCart = () => setCounter(counter + 1);
          const removeFromCart = () => setCounter(counter - 1);
          const resetCart = () => setCounter(0);
    
          return (
            <div className="count">{counter}
            </div>)}
        //alert("Redirecting to booking for" +" " + props.title )

        return (            
             
            <article className="contact-card">
            <img
                src={props.img}
                alt={"Photo of" + props.title}
            />
            <div className="info-group">
              <h3>{props.title}</h3>
              </div> 
              < div className="info-group"> 
                <p>{props.description}</p>
            </div>
            <div className="info-group">
                <p>{"KSH" +" "+ props.price}</p>
            </div>
            <div className="info-group" onClick={handleClick}>
                <button className="book-btn">Book Now</button>
            </div>
            <div className="count">{counter}</div>
        </article>

        )
}
