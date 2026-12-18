export function ContactInfo() {
  const url = encodeURIComponent(location.origin + '/')
  return (
    <div className="reach">
      <small>Учебные контакты</small>
      <a href="tel:+70000000000">+7 (000) 000-00-00</a>
      <a href="mailto:hello@avilix.example">hello@avilix.example</a>
      <span>Поделиться</span>
      <a
        href={'https://vk.com/share.php?url=' + url}
        target="_blank"
        rel="noreferrer"
      >
        ВКонтакте
      </a>
      <a
        href={'https://t.me/share/url?url=' + url}
        target="_blank"
        rel="noreferrer"
      >
        Telegram
      </a>
    </div>
  )
}

export function Details() {
  return (
    <div className="details">
      <small>
        Учебные реквизиты · ООО «Авиликс» · ИНН 0000000000 · ОГРН 0000000000000
      </small>
      <small>Условный адрес · Петрозаводск, ул. Проектная, д. 1</small>
    </div>
  )
}
