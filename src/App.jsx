import { useEffect } from 'react'
import bodyMarkup from './body.html?raw'
import featureScript from './features.js?raw'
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

    const features = document.createElement('script')
    features.textContent = featureScript
    document.body.appendChild(features)
  }, [])

  return <div dangerouslySetInnerHTML={{ __html: bodyMarkup }} />
}
