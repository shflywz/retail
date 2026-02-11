import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import LoadContentApp from './LoadContentApp'

const el = document.getElementById('iframe-root')
const initialPath = el.dataset.path
const data = el.dataset.data ? JSON.parse(el.dataset.data) : null

createRoot(el).render(
  <BrowserRouter>
    <LoadContentApp initialPath={initialPath} data={data}/>
  </BrowserRouter>
)
