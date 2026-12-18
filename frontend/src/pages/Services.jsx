import { useState } from 'react'
import ServiceList from '../components/ServiceList'
import { services } from '../catalog.js'

const categories = new Set(services.map((service) => service.category))
const pageSize = 2

export default function Services() {
  const [category, setCategory] = useState('Все')
  const [page, setPage] = useState(0)
  const filtered = services.filter(
    (s) => category === 'Все' || s.category === category,
  )

  const pageCount = Math.ceil(filtered.length / pageSize)
  const visible = filtered.slice(page * pageSize, (page + 1) * pageSize)
  return (
    <section id="services">
      <label>
        Категория
        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value)
            setPage(0)
          }}
        >
          {['Все', ...categories].map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </label>
      <ServiceList key={category} items={visible} />
      <div className="actions">
        {pageCount > 1 &&
          Array.from({ length: pageCount }, (_, n) => (
            <button key={n} disabled={n === page} onClick={() => setPage(n)}>
              Страница {n + 1}
            </button>
          ))}

        <a href="/#services">На главную</a>
      </div>
    </section>
  )
}
