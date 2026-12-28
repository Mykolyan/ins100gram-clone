const API_URL = "http://localhost:3001";
const TOKEN_KEY = "token";

export function saveToken(token: string): void {
    localStorage.setItem(TOKEN_KEY, token);
}

export function getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
}

export function clearToken(): void {
    localStorage.removeItem(TOKEN_KEY);
}

// Общий запрос для входа и регистрации: у них одинаковые метод, заголовок и тело
function postCredentials(path: string, username: string, password: string): Promise<Response> {
    return fetch(API_URL + path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
    });
}

function isTokenResponse(value: unknown): value is { token: string } {
    return (
        typeof value === "object" &&
        value !== null &&
        "token" in value &&
        typeof value.token === "string"
    );
}

// Сетевую ошибку (сервер выключен) здесь не ловим: её обрабатывает вызывающий код
export async function login(username: string, password: string): Promise<boolean> {
    const response = await postCredentials("/login", username, password);
    if (!response.ok) {
        return false;
    }

    const data: unknown = await response.json();
    if (!isTokenResponse(data)) {
        return false;
    }

    saveToken(data.token);
    return true;
}

export async function register(username: string, password: string): Promise<boolean> {
    const response = await postCredentials("/register", username, password);
    return response.status === 201;
}

// Заголовок для защищённых запросов; без токена он пустой, и сервер ответит 401
export function authHeaders(): Record<string, string> {
    const token = getToken();
    return token ? { Authorization: "Bearer " + token } : {};
}
