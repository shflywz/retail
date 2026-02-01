import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import IframeApp from './IframeApp'

const el = document.getElementById('iframe-root')
const initialPath = el.dataset.path

createRoot(el).render(
    <BrowserRouter>
        <IframeApp initialPath={initialPath} />
    </BrowserRouter>
)
