import { useNavigate } from "react-router-dom";
import AuthForm from "../components/AuthForm";
import { login } from "../auth";

interface LoginProps {
    onLogin: () => void;
}

function Login({ onLogin }: LoginProps) {
    const navigate = useNavigate();

    async function handleLogin(username: string, password: string) {
        if (!(await login(username, password))) {
            return "Login failed: check username and password";
        }
        onLogin();
        navigate("/");
        return null;
    }

    return <AuthForm title="Log in" onSubmit={handleLogin} />;
}

export default Login;
