export const STORAGE_KEYS = {
    VERCEL_TOKEN: 'unidash_vercel_token',
    FIREBASE_API_KEY: 'unidash_firebase_api_key',
};

export function getVercelToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(STORAGE_KEYS.VERCEL_TOKEN);
}

export function setVercelToken(token: string) {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEYS.VERCEL_TOKEN, token);
}

export function getFirebaseApiKey(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(STORAGE_KEYS.FIREBASE_API_KEY);
}

export function setFirebaseApiKey(key: string) {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEYS.FIREBASE_API_KEY, key);
}
