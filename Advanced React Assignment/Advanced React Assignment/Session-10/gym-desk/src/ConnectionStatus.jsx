import { app, auth, db, getMissingConfig } from "./firebase";

function ConnectionStatus() {

    const missingConfig = getMissingConfig();

    return (
        <div>
            <h2>Firebase Connection Status</h2>

            <p>Project ID: {app.options.projectId || "Not configured"}</p>

            {missingConfig.length > 0 ? (
                <div style={{ color: "red" }}>
                    <h3>Missing Configuration:</h3>

                    {missingConfig.map(function (name) {
                        return <p key={name}>{name}</p>;
                    })}
                </div>
            ) : (
                <div>
                    <p>Auth ready</p>
                    <p>Database ready</p>
                </div>
            )}
        </div>
    );
}

export default ConnectionStatus;