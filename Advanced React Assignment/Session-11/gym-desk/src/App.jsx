
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import SignUp from "./components/SignUp";
import Login from "./components/Login";
import Navbar from "./components/Navbar";
import MemberDashboard from "./components/MemberDashboard";

import { useAuth } from "./context/AuthContext.jsx";

function ProtectedRoute({ children }) {

    const { user, loading } = useAuth();

    if (loading) {
        return <h2>Checking session...</h2>;
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return children;
}

function App() {

    return (

        <BrowserRouter>

            <Navbar />

            <Routes>

                <Route
                    path="/"
                    element={<Navigate to="/login" replace />}
                />

                <Route
                    path="/signup"
                    element={<SignUp />}
                />

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <MemberDashboard />
                        </ProtectedRoute>
                    }
                />

            </Routes>

        </BrowserRouter>

    );
}

export default App;
