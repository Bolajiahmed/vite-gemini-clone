import { createContext, use, useState } from "react";
import { generateText } from "../config/gemini";

export const Context = createContext();

const contextProvider = (props)=>{

    const [input, setInput] = useState('');

    const [recentPrompts, setRecentPrompts] = useState('');

    const [prevPrompts, setPrevPrompts] = useState('');

    const [showResults, setShowResults] = useState(false);
    const [loading, setLoading] = useState(false);
    const [resultData, setResultData] = useState('');
   
    const onSent = async(prompt)=>{
        setResultData('');
        setLoading(true);
        setShowResults(true);
       const response = await generateText(input);
       setResultData(response);
       setLoading(false);
       setInput('');
    }

    

    const contextValue = {
        prevPrompts,
        setPrevPrompts,
        onSent,
        setRecentPrompts,
        recentPrompts,
        showResults,
        setShowResults,
        loading,
        resultData,
        input,
        setInput
    }

    return (
        <Context.Provider value={contextValue}>
            {props.children}
        </Context.Provider>
    )
}
export default contextProvider;