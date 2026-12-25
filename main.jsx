import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';
import logo from './logo.png';

document.head.append(Object.assign(document.createElement('link'), { rel: 'icon', href: logo }));

createRoot(document.getElementById('root')).render(<App />);
