import { useState } from "react";

const button = ()=>{
    const [count , setCount] = useState(0);

    function handleCount(){
        setCount(count+1);
    }

    return(
        <button onClick={() => handleCount()}>count</button>
    )
}

export default button;