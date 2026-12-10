import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Here everything is getting imported from App.jsx and then we are rendering it to the root element of index.html i.e. in <div id="root"></div> which is present in index.html file
// We can say that index.html is the parent of main.jsx and main.jsx is the parent of App.jsx
createRoot(document.getElementById('root')).render(<App />)
