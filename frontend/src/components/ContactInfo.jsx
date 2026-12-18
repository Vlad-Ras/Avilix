export function ContactInfo() {
  return (
    <div className="reach">
      <small>Учебные контакты</small>
      <a href="tel:+70000000000">+7 (000) 000-00-00</a>
      <a href="mailto:hello@avilix.example">hello@avilix.example</a>
      <span>Соцсети</span>
      <a href={import.meta.env.VITE_VK_URL || '/contacts?channel=vk'}>
        ВКонтакте
      </a>
      <a
        href={import.meta.env.VITE_TELEGRAM_URL || '/contacts?channel=telegram'}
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
