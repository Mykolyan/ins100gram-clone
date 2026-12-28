import { useState } from "react";
import type { FormEvent } from "react";

interface AuthFormProps {
    title: string;
    // Возвращает текст ошибки или null, если всё получилось
    onSubmit: (username: string, password: string) => Promise<string | null>;
}

function AuthForm({ title, onSubmit }: AuthFormProps) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [pending, setPending] = useState(false);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setError(null);
        setPending(true);
        try {
            setError(await onSubmit(username, password));
        } catch {
            setError("Server is unavailable");
        } finally {
            setPending(false);
        }
    }

    return (
        <div>
            <h1>{title}</h1>
            <form className="form" onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Username"
                    autoComplete="username"
                    required
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                />
                <br /><br />
                <input
                    type="password"
                    placeholder="Password"
                    required
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                />
                <br /><br />
                <button type="submit" disabled={pending}>{title}</button>
            </form>
            {error && <p>{error}</p>}
        </div>
    );
}

export default AuthForm;
