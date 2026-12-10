/**
 * Frontend API URL — .env ছাড়া।
 * Live: `useLiveApi = true` + `liveApiUrl` সেট করুন।
 * Local: `npm run dev` — খালি base, Vite proxy ব্যবহার করে।
 */
export const appConfig = {
  useLiveApi: true,
  liveApiUrl: 'https://threedmodel-server-9l09.onrender.com',
};

export function getApiBaseUrl() {
  if (import.meta.env.DEV && !appConfig.useLiveApi) {
    return '';
  }
  if (appConfig.useLiveApi && appConfig.liveApiUrl) {
    return appConfig.liveApiUrl.replace(/\/$/, '');
  }
  return '';
}