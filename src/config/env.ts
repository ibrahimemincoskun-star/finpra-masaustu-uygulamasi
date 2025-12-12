// Environment configuration
const getEnvVar = (key: string, defaultValue: string): string => {
  if (typeof import.meta !== 'undefined' && import.meta.env) {
    return import.meta.env[key] || defaultValue;
  }
  return defaultValue;
};

export const ENV = {
  API_URL: getEnvVar('VITE_API_URL', 'http://88.222.220.224:8080'),
  IS_PRODUCTION: typeof import.meta !== 'undefined' && import.meta.env?.PROD === true,
  IS_DEVELOPMENT: typeof import.meta !== 'undefined' && import.meta.env?.DEV === true,
} as const;

// Log environment (only in development)
if (ENV.IS_DEVELOPMENT) {
  console.log('🔧 Environment Config:', {
    API_URL: ENV.API_URL,
    IS_PRODUCTION: ENV.IS_PRODUCTION,
    IS_DEVELOPMENT: ENV.IS_DEVELOPMENT,
  });
}