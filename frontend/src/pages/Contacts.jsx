import { ContactInfo, Details } from '../components/ContactInfo'

export default function Contacts() {
  return (
    <section className="split address">
      <div>
        <h2>Avilix</h2>
        <p>
          Разрабатываем сайты и программы для малого бизнеса в Петрозаводске.
        </p>
      </div>
      <div>
        <p>Это учебный сайт. Адрес, телефон и реквизиты вымышлены.</p>
        <ContactInfo />
        <Details />
        <a className="primary" href="/request">
          Оставить заявку
        </a>
      </div>
    </section>
  )
}
