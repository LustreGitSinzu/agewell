import { useEffect } from 'react'
import bodyMarkup from './body.html?raw'
import originalScript from './original-script.js?raw'
import './styles.css'

let legacyScriptMounted = false

export default function App() {
  useEffect(() => {
    if (legacyScriptMounted) return

    legacyScriptMounted = true
    const script = document.createElement('script')
    script.textContent = originalScript
    document.body.appendChild(script)
  }, [])

  return <div dangerouslySetInnerHTML={{ __html: bodyMarkup }} />
}
