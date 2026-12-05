
import { useState } from "react";
import {
    createUserWithEmailAndPassword,
    updateProfile
} from "firebase/auth";
import { auth } from "../firebase";
import { NavLink } from "react-router-dom";

function SignUp() {

    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleSignUp = async (e) => {
        e.preventDefault();
        setMessage("");

        if (password.length < 6) {
            setMessage("Password must be at least 6 characters.");
            return;
        }

        if (password !== confirmPassword) {
            setMessage("Passwords do not match.");
            return;
        }

        try {
            const result = await createUserWithEmailAndPassword(
                auth,
                email,
                password
            );

            await updateProfile(result.user, {
                displayName: fullName
            });

            setMessage("Account created for " + fullName);

        } catch (error) {

            console.log(error.code);

            if (error.code === "auth/email-already-in-use") {
                setMessage("This email is already registered. Please login.");
            } else if (error.code === "auth/invalid-email") {
                setMessage("Please enter a valid email address.");
            } else if (error.code === "auth/weak-password") {
                setMessage("Password must be at least 6 characters.");
            } else {
                setMessage("Something went wrong. Please try again.");
            }
        }
    };

    return (
        <div>
            <h2>Sign Up</h2>

            <form onSubmit={handleSignUp}>

                <input
                    type="text"
                    placeholder="Full Name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                />

                <br /><br />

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

                <input
                    type="password"
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                />

                <br /><br />

                <button type="submit">Create Account</button>

            </form>

            <p>{message}</p>

            <p>
                Already have an account?
                <NavLink to="/login"> Login</NavLink>
            </p>
        </div>
    );
}

export default SignUp;
