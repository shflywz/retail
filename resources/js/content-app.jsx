import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import LoadContentApp from './LoadContentApp'

const el = document.getElementById('iframe-root')
const initialPath = el.dataset.path

createRoot(el).render(
    <BrowserRouter>
        <LoadContentApp initialPath={initialPath} />
    </BrowserRouter>
)
