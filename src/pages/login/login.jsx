import { useState } from 'react'
import { useNavigate } from "react-router-dom";

function Login() {
    const [password, setPassword] = useState('')
    const [credential, setCredential] = useState('')
    const [error, setError] = useState('')

    const navigate = useNavigate();

    const ValidatePassword = (password) => {
        const regex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>])[A-Za-z\d!@#$%^&*(),.?":{}|<>]{8,}$/;
        return regex.test(password);
    };

    const mockLogin = () => {
        setError('')

        if (!password || !credential) {
            setError("No credentials were entered")
            return
        }

        if (!ValidatePassword(password)) {
            setError("Password is not strong enough")
            return
        }
        // ofcousre before proceeding if we need to validate the email incase the user needs to enter the email 
        // similarly with the user name 
        // both of them need to be validated with the users in the database if they are alread in use or not
        if (password === "Pass12345*" && credential === "ibrahim") {
            navigate("/home");
        } else {
            setError("Invalid credentials")
        }
    }

    return (
        <section>
            <div>
                <h1>Sign In</h1>

                <input
                    type="text"
                    placeholder="Username or email"
                    value={credential}
                    onChange={(e) => setCredential(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                {error && <p>{error}</p>}

                <button onClick={mockLogin}>
                    Sign In
                </button>
            </div>
        </section>
    )
}

export default Login