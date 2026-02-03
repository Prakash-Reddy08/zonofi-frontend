import * as ReactDOM from 'react-dom/client';
import App from './app/app';
import { debugSharedModules } from '../../../tools/mf-shared';
import './app/fonts.css';
import './app/animations/animations.css';
import './app/app.scss';

// Only run MF debug logs in development
if (process.env.NODE_ENV === 'development') {
  debugSharedModules();
}

const container = document.getElementById('root') as HTMLElement;

ReactDOM.createRoot(container).render(<App />);
