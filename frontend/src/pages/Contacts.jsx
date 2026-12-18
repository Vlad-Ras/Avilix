import { ContactInfo, Details } from '../components/ContactInfo'

export default function Contacts() {
  const channel = new URLSearchParams(location.search).get('channel')
  const url = encodeURIComponent(location.origin + '/')
  const vk = channel === 'vk'

  if (vk || channel === 'telegram') {
    return (
      <section className="split address">
        <div>
          <small>Учебная страница · {vk ? 'ВКонтакте' : 'Telegram'}</small>
          <h2>AVILIX</h2>
          <p>Студия разработки в Петрозаводске</p>
          <a href="/contacts">Все контакты</a>
        </div>
        <div>
          {vk ? (
            <>
              <h3>Как устроен NO LIMIT</h3>
              <p>
                Загрузите ролик со своего заезда. Сервис сам выберет обложку из
                первого кадра, а зрители смогут оценить трюк и обсудить его.
              </p>
              <a href="/projects#no-limit">Посмотреть проект</a>
            </>
          ) : (
            <>
              <h3>Что указать в заявке на сайт</h3>
              <p>
                Расскажите, кто будет пользоваться сайтом, что посетители должны
                уметь делать и к какой дате нужен запуск.
              </p>
              <a href="/request">Обсудить проект</a>
            </>
          )}
          <p>
            <a
              href={
                (vk
                  ? 'https://vk.com/share.php?url='
                  : 'https://t.me/share/url?url=') + url
              }
              target="_blank"
              rel="noreferrer"
            >
              Поделиться сайтом
            </a>
          </p>
        </div>
      </section>
    )
  }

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
