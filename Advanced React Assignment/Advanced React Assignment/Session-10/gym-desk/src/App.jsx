
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";

import SignUp from "./components/SignUp";
import Login from "./components/Login";

function App() {

    return (
        <BrowserRouter>

            <nav>
                <NavLink to="/signup">Sign Up</NavLink>
                {" | "}
                <NavLink to="/login">Login</NavLink>
            </nav>

            <Routes>

                <Route path="/signup" element={<SignUp />} />

                <Route path="/login" element={<Login />} />

            </Routes>

        </BrowserRouter>
    );
}

export default App;
