import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// <div>
    // <div className='image-holder'>
    //   {data.map((item, index) => (
    //     <div key={index} className='image-container'>
    //       <img src={item.images} alt="" />
    //       <div className='box-holder'>
    //         <div className='text-style'>
    //           <h3>{textData[index]?.text}</h3>
    //           <p>
    //             {textData[index]?.subtext}
    //             <div className='box-icon'>
    //               <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
    //                 viewBox="0 0 24 24">
    //                 <path fill="none" stroke="#fff" strokeLinecap="round"
    //                   strokeLinejoin="round" strokeWidth="1.5"
    //                   d="m9 6l6 6l-6 6" />
    //               </svg>
    //             </div>
    //           </p>
    //         </div>
    //       </div>
    //     </div>
    //   ))}
    // </div>

    // </div>

    /* .image-holder{
  margin-bottom: 40px;
    display: flex;
    gap: 25px;
    justify-content: center; 
   /* transform: rotate(-5deg) */
     
    

/* img{
  width: 100%;
  height: fit-content; 
  object-fit: cover;
  vertical-align: middle;
  border-style: none;
  overflow-clip-margin: content-box;
  overflow: clip; 
  /* display: block; */
  

/* .box-holder{
 background: #0a0a0a;
  width:100%;
  height: 150px;
  left: -5px; 
  top: -6px;
  border-top: 6px solid #464646;
  transform: rotate(-5deg);
  position: relative;
  z-index: 1;
}
.text-style{
  position: relative;
  padding: 10px 30px 20px;
  transform: rotate(5deg);
  margin: 0px;
  text-align: center; 
   display: flex;
  flex-direction: column;
  justify-content: center;
  width: 100%;
  height: 100%;
  margin-top: 20px;
}
.text-style h3{
  color: #f36100;
  font-size: 12px;
  font-family:"Muli" sans-serif ;
  
}
.text-style p{
  color: #fff;
  font-size: 20px;
  font-family: "Oswald" sans-serif;
  text-transform: uppercase;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  
}
.box-icon{
  box-sizing: border-box;
  width: 10%;
  height: 30%;
  background-color: #464646;
   display: flex;
  justify-content: flex-end;
  align-items: center; 
  
} */ 
