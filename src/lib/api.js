import axios from "axios";

const BASE = (
    import.meta.env.VITE_API_URL ||
    import.meta.env.VITE_LOCAL_API_URL ||
    'https://appointment-backend.onrender.com/api/v1'
).replace(/\/$/, '');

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
            data: body,
            validateStatus: () => true,
        });
    } catch {
        throw new ApiError(0, 'Cannot reach the server. Check your connection and that the API is running.');
    }
    const data = res.status === 204 ? null : res.data;
    if (res.status < 200 || res.status >= 300) {
        if (res.status === 401 && token) window.dispatchEvent(new Event('auth:expired'));
        const detail = data?.details?.map((d) => `${d.field}: ${d.message}`).join('; ');
        throw new ApiError(res.status, detail ? `${data.error} (${detail})` : data?.error || `Request failed (${res.status})`, data?.details);
    }
    return data;
}
