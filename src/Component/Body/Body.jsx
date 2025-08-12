import React from 'react'
import "./Body.css"
import { cardData, cardImage, imageCard } from '../Cards/Cards'
import { boxItem, itemBox } from '../Box'
import Card from '../Cards/Card'



const Body = () => {
  return (
    <div className='Body-holder'>
  <div className='holder'>
    <h4>Our classes</h4>
    <h2>What we can offer</h2>
    <Card data={imageCard} textData={boxItem} />
   <Card data={cardImage} textData={itemBox} />
  </div>
  <section className='section-container'>
    <div className='banner-style'>
      <img src='/Image/gallery-1.jpg' alt='banner' />
      <div className='banner-content'>
      <h1>registration now to get more deals</h1>
      <span>Where health, beauty and fitness meet.</span>
      <button>APPOINTMENT</button>
      </div>
    </div>
    </section>
    <article className='article-wrapper'>
      <section className='article-container'>
      <h4>Our Plan</h4>
    <h2>Choose your pricing plan</h2>
    <div className='card-list'>
      {cardData.map((card, index)=>( <div key={index} className='card-container'
     
          title={card.title}
          price={card.price}
          subtitle={card.subtitle}
          features={card.features}>
            <div className='card-content'>
              <h3>{card.title}</h3>
              <h1>{card.price}</h1>
              <span>{card.subtitle}</span>
              <ul className='list-style'>
                {card.features.map((feature, i) => (
            <li key={i}>{feature}</li>
             ))}
             
               <svg xmlns="http://www.w3.org/2000/svg" className='card-icon' width="80" height="80" viewBox="0 0 24 24"><path fill="#f36100" d="M4.616 19q-.691 0-1.153-.462T3 17.384V6.616q0-.691.463-1.153T4.615 5h14.77q.69 0 1.152.463T21 6.616v10.769q0 .69-.463 1.153T19.385 19zm0-1h14.769q.23 0 .423-.192t.192-.424V6.616q0-.231-.192-.424T19.385 6H4.615q-.23 0-.423.192T4 6.616v10.769q0 .23.192.423t.423.192M4 18V6zm8.116-1.038h6.076q.349 0 .578-.23t.23-.578v-4.077q0-.348-.23-.578t-.578-.23h-6.076q-.349 0-.578.23t-.23.578v4.077q0 .348.23.578t.578.23m.192-1v-3.693H18v3.692z"/></svg>
                </ul>
               </div>      
           <button className='card-button'>ENROLL NOW </button>
          </div>))}
          </div> 
    </section>
    </article>
</div>
  )}

export default Body;


        
            
        