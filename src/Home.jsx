import Contents from "./Contents"
import services from "./services"
 

export default function Home() {
    
    const displayItems = services.map((service) => {
    return (
        <Contents
        key = {service.id}
        img={service.image}
        title={service.title}
        description={service.description}
        price={service.price}
         />
         
           )
        }
        )
      
      return(
        <div className="contacts">
            {displayItems}
        </div>
        
      )
    }

       
    
    