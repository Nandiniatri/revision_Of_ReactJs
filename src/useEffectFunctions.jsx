// import { useEffect } from "react";

import { useEffect, useState } from "react";

// const ExampleCounter = () => {

//     useEffect(() => {

//         return (
//             console.log('component unmounted')
//         )
//     }, [])
// }

// export default ExampleCounter;




// import { useEffect } from "react";

// const ExampleCounter = () => {

//     useEffect(() => {

//         return () => {
//             console.log("Component Unmounted");
//         };

//     }, []);

//     return (
//         <h1>Hello Nandini</h1>
//     );
// };

// export default ExampleCounter;



const FetchMyNewData = () => {

    const [product , setProduct] = useState([]);

    // const fetchData = 

    useEffect(() => {
        fetch("https://dummyjson.com/products")
        .then(response => response.json())
        .then(data => setProduct(data))

    },[])

    return (
        <>
            <h3>Fetch My Data , {'https://dummyjson.com/products'}</h3>
        </>
    )
}

export default FetchMyNewData;