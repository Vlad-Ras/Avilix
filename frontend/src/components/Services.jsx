import { useState } from 'react'
import { ArrowDownRight, Plus, Minus } from 'lucide-react'
import { services } from '../catalog.json'

const categories = new Set(services.map((service) => service.category))
const pageSize = 2

export default function Services({ catalog, choose }) {
  const [category, setCategory] = useState('Все')
  const [page, setPage] = useState(0)
  const filtered = services.filter(
    (s) => category === 'Все' || s.category === category,
  )
  const [detail, setDetail] = useState(null)
  const pageCount = Math.ceil(filtered.length / pageSize)
  const visible = catalog
    ? filtered.slice(page * pageSize, (page + 1) * pageSize)
    : services.slice(0, 3)
  return (
    <section id="services">
      {!catalog && <h2>Услуги</h2>}
      {catalog && (
        <label>
          Категория
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value)
              setPage(0)
              setDetail(null)
            }}
          >
            {['Все', ...categories].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
      )}
      {visible.map(({ name, image, price, text }) => (
        <div key={name} className="service">
          <button
            aria-expanded={detail === name}
            onClick={() => setDetail(detail === name ? null : name)}
          >
            <img src={'/assets/' + image + '.jpg'} alt="" loading="lazy" />
            <b>{name}</b>
            <strong>{price}</strong>
            <span className="more">
              {detail === name ? (
                <>
                  Свернуть <Minus />
                </>
              ) : (
                <>
                  Подробнее <Plus />
                </>
              )}
            </span>
          </button>
          {detail === name && (
            <div className="desc">
              <p>{text}</p>
              <a
                href={
                  !catalog
                    ? '#contact'
                    : '/request?service=' + encodeURIComponent(name)
                }
                onClick={catalog ? undefined : () => choose(name)}
              >
                Обсудить услугу <ArrowDownRight size={17} />
              </a>
            </div>
          )}
        </div>
      ))}
      <div className="actions">
        {catalog &&
          pageCount > 1 &&
          Array.from({ length: pageCount }, (_, n) => (
            <button key={n} disabled={n === page} onClick={() => setPage(n)}>
              Страница {n + 1}
            </button>
          ))}
        <a href={catalog ? '/#services' : '/services'}>
          {catalog ? 'На главную' : 'Все услуги'}
        </a>
      </div>
    </section>
  )
}
