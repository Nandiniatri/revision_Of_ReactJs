import { useState } from "react";

const Counter = () => {
    const [count, setCount] = useState(0);

    function handleCount() {
        setCount(count + 1);
    }

    function handleCountMinus() {
        setCount(count - 1);
    }

    return (
        <>
            <button onClick={() => handleCount()}>count Me</button>
            <p>{count}</p>
            <button onClick={() => handleCountMinus()}>count Minus</button>
        </>
    )
}

export default Counter;