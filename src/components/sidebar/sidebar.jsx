import React, { useContext } from 'react'
import  {assets } from '../../assets/assets.js'
import './Sidebar.css'
import { useState } from 'react'
import { Contex } from '../contex/contex.jsx'
const Sidebar = () => {

 const[menu_bool,set_menu]=useState(false);
 const [extent,setextent]=useState(false);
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


  const loaddata=async (prompt)=>{
    setRPrompt(prompt);
    await onSent(prompt);

       
  }

  return (
    <div className='sidebar'>
       <div className="top">
           <img onClick={()=>set_menu(!menu_bool)} className='menu' src={assets.menu_icon} alt="" />
           <div onClick={()=>setShowResult(false)} className="new-chat">
            <img src={assets.plus_icon} alt="" />
           { menu_bool? <p>New-chat</p> : null}

           </div>

           { menu_bool ?

           
           <div className="recent">
            <p   className='recent-title'>Recent</p>
               {prevPrompt.map((item,index)=>{
                return(<div onClick={()=>loaddata(item)} className="recent-history">
                <img className="menu" src={assets.message_icon} alt="" />
                 <p>{item.slice(0,15)}...</p>
              </div>)
               })}
              
           </div> : null}

       </div>

       <div className="bottom">
        <div className="question">
          <img src={assets.question_icon} alt="" />
         { menu_bool ? <p>Help</p> :null}
        </div>
        <div className="history">
          <img src={assets.history_icon} alt="" />
        { menu_bool ?  <p>History</p>:null}
        </div>
        <div className="settings">
          <img src={assets.setting_icon} alt="" />
          { menu_bool ? <p>Settings</p> :null}
        </div>
       </div>



      
    </div>
  )
}

export default Sidebar
