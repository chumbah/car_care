export default function Contents (props) {
    function bookAlert() {
        alert("Redirecting to booking for" +" " + props.title )
    }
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
            <div className="info-group" onClick={bookAlert}>
                <button className="book-btn">Book Now</button>
            </div>
        </article>

        )
}
