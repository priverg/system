const getEnv = (key: string, fallback = ''): string => {
  return process.env[key as keyof NodeJS.ProcessEnv] ?? fallback;
};

export const API_BASE_URL = getEnv('REACT_APP_API_BASE_URL', 'http://localhost:4000');
export const WS_URL = getEnv('REACT_APP_WS_URL', 'ws://localhost:4000');
export const STAGE = getEnv('REACT_APP_STAGE', 'development');
