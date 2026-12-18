//how to pass data child to parent 
function ChildComp({sendData}) {
    return (
        <>
            <h2>hello</h2>
            <button onClick={() => sendData("Hello Parent")}>
                send Data
            </button>
        </>
    )
}

function ParentComp() {
    const handleData = (data) => {
        console.log(data);
    }

    return <ChildComp sendData={handleData}/>
}



export default ParentComp;