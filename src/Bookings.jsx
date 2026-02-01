import Contents from "./Contents";
import {counter} from "react";


export default function Bookings() {
    
    return (
      <>
      <div className="booking-container">
      {counter > 0 ?
  <>
            <h2>You have {counter} items in your booking cart.</h2>
            <button onClick={removeFromCart}>Remove one item</button>
            <button onClick={resetCart}>Clear bookings</button>
    </> :     
      
      <>  
        <h1>My Bookings</h1>
        <p>You have no bookings at the moment.</p>
        </>} 
      </div>
      </>
    );
  }
