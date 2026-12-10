export const PHONE = '+212 6 00 00 00 00'
export const whatsapp = (message: string) => `https://wa.me/212600000000?text=${encodeURIComponent(message)}`
export const img = (name: string) => `${import.meta.env.BASE_URL}img/${name}.webp`

export const isOpenNow = () => parseInt(new Intl.DateTimeFormat('fr', {
  timeZone: 'Africa/Casablanca', hour: '2-digit', hourCycle: 'h23',
}).format(new Date()), 10) >= 12
