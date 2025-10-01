import React from 'react'
import  {assets } from '../../assets/assets.js'
import './main.css'
import { useContext } from 'react'
import { Contex } from '../contex/contex.jsx'



  

const Main = () => {

  const {  onSent, 
         input,
        setInput,
        prevPrompt,
        setPrevPrompt,
        rPrompt,
        setRPrompt,
        loading,
        setLoading,
        showResult,
        setShowResult,
        result,
        setResult } = useContext(Contex);





  return (
    <div className='main'>
        <div className="nav">
            
            <p>Gemini</p>
            
            
            <img src={assets.user_icon} alt="" />
            
        </div>
      {!showResult ? <>
     <div className="container">
        <div className="greet">
            <p><span>Hi there</span></p>
            <p><span>How can i help you</span></p>
        </div>
        <div className="cards">
        <div className="card">
            <p>Suggest beautiful places to go</p>
            <img src={assets.compass_icon}alt="" />
            


        </div>
        <div className="card">
            <p>Brainstorm team bonding ideas for our work.</p>
            <img src={assets.bulb_icon}alt="" />
            


        </div>
        <div className="card">
            <p>Briefly summarize the PDF</p>
            <img src={assets.message_icon}alt="" />
            


        </div>
                <div className="card">
            <p>Correct the code</p>
            <img src={assets.code_icon} alt="" />
            


        </div>
        </div>  
      
      </div> </> :
      <>
      <div className="result">
        <div className='rprompt'>
          <img src={assets.user_icon} alt="" />
          <p>{rPrompt}</p>
          {/* {console.log(result)} */}
          
          
        </div>
        <div className="response">
          <img src={assets.gemini_icon} alt="" />
          {/* <p>{result.result}</p> */}
          {loading ? <>
          <p>loading</p>
          </>:<>
          {console.log(result)}
          <p dangerouslySetInnerHTML={{ __html: result.newtext }}></p>
          </>
          }
 
          
        </div>
       </div>
      </>
      }
      <div className="bottom_main">
        <div className="search_bar">
        <input  onChange={(e)=>setInput(e.target.value) }  value={input}  type="text" />
        <img src={assets.gallery_icon} alt="" />
        <img src={assets.mic_icon} alt="" />
        <img  onClick={()=>onSent()} src={assets.send_icon} alt="" />
        </div>
      </div>
    </div>
  )
}

export default Main
