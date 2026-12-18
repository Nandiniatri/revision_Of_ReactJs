import { createContext } from "react";
import ChildA from "./childA";

const data = createContext();

const ParentComponent = () => {

    const name = "Nandini";

    return (
        <>
            <data.Provider>
                <ChildA />
            </data.Provider>
        </>
    )
}


export default ParentComponent;