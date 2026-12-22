
const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface ApiError {
    detail?: string;
    message?: string;
}

export async function apiRequest<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<T> {
    if (!API_URL) {
        throw new Error("A variável NEXT_PUBLIC_API_URL não foi configurada.");
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options.headers,
        },
    });

    if (!response.ok) {
        let errorMessage = `Erro na API: ${response.status}`;

        try {
            const error = (await response.json()) as ApiError;
            errorMessage = error.detail ?? error.message ?? errorMessage;
        } catch {
            // Mantém a mensagem padrão caso a resposta não seja JSON.
        }

        throw new Error(errorMessage);
    }

    if (response.status === 204) {
        return undefined as T;
    }

    return (await response.json()) as T;
}
