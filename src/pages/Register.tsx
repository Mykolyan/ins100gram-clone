import { useNavigate } from "react-router-dom";
import AuthForm from "../components/AuthForm";
import { login, register } from "../auth";

interface RegisterProps {
    onLogin: () => void;
}

function Register({ onLogin }: RegisterProps) {
    const navigate = useNavigate();

    async function handleRegister(username: string, password: string) {
        if (!(await register(username, password))) {
            return "Registration failed: the username may be taken";
        }
        // Сразу входим, чтобы не заполнять форму второй раз
        if (await login(username, password)) {
            onLogin();
            navigate("/");
        } else {
            navigate("/login");
        }
        return null;
    }

    return <AuthForm title="Sign up" onSubmit={handleRegister} />;
}

export default Register;
