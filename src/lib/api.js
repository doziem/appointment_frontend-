import axios from "axios";

const BASE = (import.meta.env.API_URL || '/api').replace(/\/$/, '');
const TOKEN_KEY = 'appointment_token';

export const getToken = () => {
    try { return localStorage.getItem(TOKEN_KEY); }
    catch { return null; }
};
export const setToken = (t) => {
    try { t ? localStorage.setItem(TOKEN_KEY, t) : localStorage.removeItem(TOKEN_KEY); }
    catch {
    //
    }
};

export class ApiError extends Error {
    constructor(status, message, details) {
        super(message);
        this.status = status;
        this.details = details;
    }
}

export async function api(path, { method = 'GET', body } = {}) {
    const token = getToken();
    let res;
    try {
        res = await axios(BASE + path, {
            method,
            headers: { ...(body && { 'Content-Type': 'application/json' }), ...(token && { Authorization: `Bearer ${token}` }) },
            body: body ? JSON.stringify(body) : undefined,
        });
    } catch {
        throw new ApiError(0, 'Cannot reach the server. Check your connection and that the API is running.');
    }
    let data = null;
    if (res.status !== 204) {
        try { data = await res.json(); } catch { /* not json */ }
    }
    if (!res.ok) {
        if (res.status === 401 && token) window.dispatchEvent(new Event('auth:expired'));
        const detail = data?.details?.map((d) => `${d.field}: ${d.message}`).join('; ');
        throw new ApiError(res.status, detail ? `${data.error} (${detail})` : data?.error || `Request failed (${res.status})`, data?.details);
    }
    return data;
}
