import { useState } from "react";
import api from "../services/api";
import { useAuth } from "./auth.context";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = async () => {
        const res = await api.post("/auth/login", { email, password });
        const { token, id, email: userEmail, role } = res.data.data;
        login({token,  id,email: userEmail,role,  });
        navigate("/dashboard");
    };

    return (
        <div>
            <h2>Login</h2>

            <input placeholder="Email" value={email}
                onChange={(e) => setEmail(e.target.value)} />

            <input type="password"  placeholder="Password" value={password}
                onChange={(e) => setPassword(e.target.value)}  />

            <button onClick={handleLogin}>Login</button>
        </div>
    );
}
