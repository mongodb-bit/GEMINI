import { createContext, useState } from "react";
import Main from "../config/api";

export const Contex =createContext();





const ContexProvider=(props)=>{

     const [input,setInput]=useState("");
    const [rPrompt,setRPrompt]=useState("");
    const [prevPrompt,setPrevPrompt]=useState([]);
    const [showResult,setShowResult]=useState(false);
     const [loading,setLoading]=useState(false);
     const [result,setResult]=useState('');





     const onSent =async(prompt)=>{
        setResult("");
        setLoading(true);
        setShowResult(true);
        
        let res ="";
        if (prompt!==undefined) {
            res= await Main(prompt);
            setRPrompt(prompt)
        }else{
           setPrevPrompt(oldarray=>[...oldarray,input]);
           setRPrompt(input);
           res=await Main(input);
           
        }

        
        
        console.log(prevPrompt);
        let text=res.split("**");
        let newtext="" ;
        for(let i=0;i<text.length;i++){
            if(i===0 ||  i%2!==1){
                newtext+=text[i];
            }else{
                newtext+="<b>" + text[i]  + "<b/>"
            }
            
        }
        
        for(let i=0;i<newtext.lenght ;i++){
            console.log(newtext[i]);
        }

        
         setResult({newtext});
         setLoading(false);
         setInput("");

     }
     
     
      

    const ContexValue ={
        onSent,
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
        setResult


    }

    return(
        <Contex.Provider value={ContexValue}>

          {props.children}

        </Contex.Provider>
    )


}

export default ContexProvider;