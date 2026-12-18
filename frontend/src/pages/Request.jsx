import { useState } from 'react'
import { initialService, options } from '../catalog.js'
import Brief from '../components/Brief'

export default function Request() {
  const [choice, setChoice] = useState(initialService)
  return <Brief services={options} choice={choice} setChoice={setChoice} />
}
