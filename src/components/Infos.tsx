import { isOpenNow, PHONE, whatsapp } from '../site'
import { Chat } from './Icons'

export default function Infos() {
  const open = isOpenNow()
  return (
    <footer aria-labelledby="infos-title" id="infos" tabIndex={-1}>
      <div className="shell">
        <div className="infos-layout">
          <div><h2 id="infos-title" className="reveal d section-title">À Casablanca,<br />de midi à minuit.</h2>
            <a href={whatsapp('Bonjour Döner Time, je voudrais commander : ')} className="magnet btn btn-order btn-lg mt-6"><Chat />Commander sur WhatsApp</a>
          </div>
          <dl className="contact-list">
            <div><dt>Adresse</dt><dd>12 Boulevard Exemple — Casablanca</dd></div>
            <div><dt>Horaires</dt><dd>Tous les jours, 12h00 – 00h00<br /><span className="status">{open ? 'Ouvert maintenant' : 'Fermé actuellement'}</span></dd></div>
            <div><dt>Téléphone</dt><dd><a href={'tel:' + PHONE.replace(/\s/g, '')} className="link">{PHONE}</a></dd></div>
          </dl>
        </div>
        <div className="colophon"><span>© 2026 Döner Time</span><span>Maquette — plats, prix et coordonnées d’exemple</span><a href="#accueil" className="link">Haut de page ↑</a></div>
      </div>
    </footer>
  )
}
