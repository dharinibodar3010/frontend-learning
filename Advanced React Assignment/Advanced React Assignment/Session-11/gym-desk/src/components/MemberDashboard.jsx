
import { useAuth } from "../context/AuthContext";

function MemberDashboard() {

    const { user } = useAuth();

    return (

        <div>

            <h1>Member Dashboard</h1>

            <h3>
                Welcome, {user.displayName || user.email}
            </h3>

            <p>You are successfully logged in.</p>

        </div>

    );
}

export default MemberDashboard;
