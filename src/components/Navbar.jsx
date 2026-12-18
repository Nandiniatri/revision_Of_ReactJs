import { useContext } from "react";
import { UserContext } from "../context/userContext";

const Navbar = () => {
    const { user } = useContext(UserContext);

    return (
        <>
            <h3>My Name is , {user.name}</h3>

        </>
    )
}

export default Navbar;