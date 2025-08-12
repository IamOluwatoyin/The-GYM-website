import React from 'react'
import { cardImage, imageCard } from './Cards'
import { cardData } from './Cards'
import "./Card.css"
import { boxItem } from '../Box'

const Card = ({data, textData}) => {
  return (
    
     
           <div style={{display:"flex", alignItems:"center", justifyContent:"center", gap:"25px", width:"100%"}}>
          {data.map((item, index)=>(
            <div key={index} className="offer-card">
              <img src={item.images} alt="Boxing match" />
                <div className="overlay" >
                <div className="text-block">
                <h3>{textData[index]?.text}</h3>
                <p>{textData[index]?.subtext}</p>
            </div>
            <div
              className="arrow-box"
              title="See details"
              role="button"
              aria-label="Open"
          >
             ›
          </div>
          </div>
          </div>

            
        ))}
      </div> 

  )
}

export default Card



