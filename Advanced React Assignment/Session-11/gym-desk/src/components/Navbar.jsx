
import { NavLink, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useAuth } from "../context/AuthContext";

function Navbar() {

    const { user } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {

        try {
            await signOut(auth);
            navigate("/login");
        } catch (error) {
            console.log(error);
        }

    };

    return (

        <nav>

            {user ? (

                <>
                    <span>
                        Hello, {user.displayName || user.email}
                    </span>

                    {" "}

                    <button onClick={handleLogout}>
                        Logout
                    </button>
                </>

            ) : (

                <>
                    <NavLink to="/login">Login</NavLink>

                    {" | "}

                    <NavLink to="/signup">SignUp</NavLink>
                </>

            )}

        </nav>

    );
}

export default Navbar;
