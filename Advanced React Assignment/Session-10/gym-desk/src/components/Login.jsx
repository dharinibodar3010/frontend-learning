
import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { NavLink } from "react-router-dom";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();
        setMessage("");

        try {

            const result = await signInWithEmailAndPassword(
                auth,
                email,
                password
            );

            setMessage(
                "Welcome back, " + (result.user.displayName || email)
            );

        } catch (error) {

            console.log(error.code);

            if (error.code === "auth/invalid-credential") {
                setMessage("Invalid email or password. Please try again.");
            } else if (error.code === "auth/invalid-email") {
                setMessage("Please enter a valid email.");
            } else if (error.code === "auth/too-many-requests") {
                setMessage("Too many attempts. Please try again later.");
            } else {
                setMessage("Login failed. Please try again.");
            }
        }
    };

    return (
        <div>
            <h2>Login</h2>

            <form onSubmit={handleLogin}>

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <br /><br />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <br /><br />

                <button type="submit">Login</button>

            </form>

            <p>{message}</p>

            <p>
                Don't have an account?
                <NavLink to="/signup"> Sign Up</NavLink>
            </p>
        </div>
    );
}

export default Login;
