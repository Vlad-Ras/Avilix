import { useState } from 'react'
import { ArrowDownRight, Plus, Minus } from 'lucide-react'

export default function ServiceList({ items, choose }) {
  const [detail, setDetail] = useState(null)
  return items.map(({ name, image, price, text }) => (
    <div key={name} className="service">
      <button
        aria-expanded={detail === name}
        onClick={() => setDetail(detail === name ? null : name)}
      >
        <img
          src={new URL(`../assets/${image}.jpg`, import.meta.url).href}
          alt=""
          loading="lazy"
        />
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
              choose
                ? '#contact'
                : '/request?service=' + encodeURIComponent(name)
            }
            onClick={choose ? () => choose(name) : undefined}
          >
            Обсудить услугу <ArrowDownRight size={17} />
          </a>
        </div>
      )}
    </div>
  ))
}
