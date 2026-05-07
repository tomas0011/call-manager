import axios, { AxiosError, AxiosRequestConfig } from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';
const WAKE_UP_URL = process.env.NEXT_PUBLIC_API_WAKE_UP || 'http://localhost:3001/api/wake-up';

let isAwake = false;
let wakeUpPromise: Promise<void> | null = null;

const api = axios.create({
  baseURL: `${API_URL}/api`,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    if (error.response?.status === 503 || error.code === 'ECONNABORTED') {
      if (!isAwake && !wakeUpPromise) {
        console.log('🔔 Backend asleep, waking up...');
        wakeUpPromise = wakeUpBackend();
      } else if (wakeUpPromise) {
        await wakeUpPromise;
        return api.request(error.config as AxiosRequestConfig);
      }
    }
    return Promise.reject(error);
  }
);

const wakeUpBackend = async (): Promise<void> => {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000);

    await axios.get(WAKE_UP_URL, {
      signal: controller.signal,
      timeout: 15000,
    });

    clearTimeout(timeoutId);
    isAwake = true;
    wakeUpPromise = null;
    console.log('✅ Backend awake');
  } catch (error) {
    console.error('❌ Failed to wake up backend:', error);
    wakeUpPromise = null;
    throw error;
  }
};

export const forceWakeUp = async (): Promise<void> => {
  if (!isAwake) {
    await wakeUpBackend();
  }
};

export const checkBackendStatus = async (): Promise<boolean> => {
  try {
    await axios.get(WAKE_UP_URL, { timeout: 5000 });
    isAwake = true;
    return true;
  } catch {
    isAwake = false;
    return false;
  }
};

export default api;