import axios from "axios";

const API_ORIGIN = (
    import.meta.env.API_URL ||
    'https://appointment-backend-ye88.onrender.com'
).replace(/\/+$/, '').replace(/\/api\/v1$/i, '');
const BASE = `${API_ORIGIN}/api/v1`;

const TOKEN_KEY = 'appointment_token';
const USER_KEY = 'appointment_user';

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

export const getStoredUser = () => {
    try {
        const value = localStorage.getItem(USER_KEY);
        return value ? JSON.parse(value) : null;
    } catch {
        return null;
    }
};

export const setStoredUser = (user) => {
    try {
        if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
        else localStorage.removeItem(USER_KEY);
    } catch {
        // Storage can be unavailable in privacy-restricted browsers.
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
        res = await axios(`${BASE}${path}`, {
            method,
            timeout: 60000,
            headers: { ...(body && { 'Content-Type': 'application/json' }), ...(token && { Authorization: `Bearer ${token}` }) },
            data: body,
            validateStatus: () => true,
        });
    } catch (error) {
        if (axios.isAxiosError(error) && error.code === 'ECONNABORTED') {
            throw new ApiError(0, 'The server did not respond in time. It may be waking up; please try again.');
        }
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
