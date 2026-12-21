import { config } from '../ui-shared/vite.js';
import { createRequestHandler } from './server.js';
export default config(createRequestHandler, import.meta.dirname, 5173);
