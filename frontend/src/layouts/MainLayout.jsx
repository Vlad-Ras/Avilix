import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import Account from '../components/Account'
import { ContactInfo, Details } from '../components/ContactInfo'

const nav = {
  projects: 'Проекты',
  services: 'Услуги',
  packages: 'Пакеты',
  about: 'О студии',
  contacts: 'Контакты',
}
function Brand() {
  return (
    <a className="brand" href="/">
      <img src="/avilix.webp" alt="" />
      AVILIX
    </a>
  )
}
function Links({ close }) {
  return Object.entries(nav).map(([id, name]) => (
    <a
      key={id}
      href={'/' + id}
      aria-current={route === id ? 'page' : undefined}
      onClick={close}
    >
      {name}
    </a>
  ))
}
const route = location.pathname.slice(1)
const title = route === 'request' ? 'Заказать проект' : nav[route]
if (title) document.title = title + ' — Avilix'

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false)
      }}
    >
      <ContactInfo />
      <Brand />
      <nav className={open ? 'open' : ''}>
        <Links close={() => setOpen(false)} />
        <Account />
      </nav>
      <a className="outline" href="/request" onClick={() => setOpen(false)}>
        Оставить заявку <ArrowUpRight size={17} />
      </a>
      <button
        className="menu"
        aria-label="Меню"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  )
}

export default function MainLayout({ children }) {
  return (
    <div className="wrap" id="top">
      <Header />
      <main>
        {title && (
          <div className="page-title">
            <a href="/">← Главная</a>
            <h1>{title}</h1>
          </div>
        )}
        {children}
      </main>
      <footer>
        <Brand />
        <Links />
        <a href="/request">Заказать проект</a>
        <ContactInfo />
        <Details />
      </footer>
    </div>
  )
}
