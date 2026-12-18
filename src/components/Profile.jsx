import { useContext } from "react";
import { UserContext } from "../context/userContext";

const Profile = () => {
    const {user} = useContext(UserContext);

    return (
        <>
            <h4>my email is , {user.email}</h4>
        </>
    )
}

export default Profile;