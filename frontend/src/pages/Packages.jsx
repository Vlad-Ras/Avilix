import Slides from '../components/Slides'
import { packs } from '../catalog.js'

export default function Packages({ choose }) {
  return (
    <section id="packages">
      {choose && <h2>Пакеты</h2>}
      <Slides items={packs} choose={choose} />
    </section>
  )
}
