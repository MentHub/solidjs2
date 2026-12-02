import axios from 'axios';

const root = import.meta.env.VITE_API_URL as string;

// `fetch` adapter (not XHR): during hydration Solid replays each async compute
// once with a fake `fetch` that never settles, so the request is not re-sent.
// XHR would bypass that and fire a duplicate request on every hydrated page.
export const authdApi = axios.create({
  baseURL: root,
  withCredentials: true,
  adapter: 'fetch',
});
// authdApi.interceptors.request.use(() => {
//   // add security header
//   // encode request body
//   // cache response in global store, resolve if already exists
//   // do ajax if missing in cache, resolve if complete, reject on error
// });  credentials: "include"

export const publicApi = axios.create({
  baseURL: root,
  withCredentials: true,
  adapter: 'fetch',
});
// publicApi.interceptors.request.use(() => {
//   // add security header if present
//   // encode request body
//   // cache response in global store, resolve if already exists
//   // do ajax if missing in cache, resolve if complete, reject on error
// });
