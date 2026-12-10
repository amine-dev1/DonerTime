import { DISHES } from '../data/plats'
import { isOpenNow } from '../site'
import Embers from './Embers'
import { Arrow } from './Icons'
import Pic from './Pic'

const featured = DISHES.find(d => d.slug === 'le-berlinois')!

export default function Hero() {
  const open = isOpenNow()
  return (
    <section aria-labelledby="hero-title" id="accueil" tabIndex={-1} className="hero">
      <Embers />
      <div className="shell hero-grid relative">
        <div className="hero-copy">
          <p className="service hero-in"><span className={open ? 'open' : ''} />Casablanca <span aria-hidden="true">/</span> {open ? 'Ouvert jusqu’à minuit' : 'Ouverture à midi'}</p>
          <h1 id="hero-title" className="d"><span className="hero-line inline-block">C’est l’heure</span><br /> <span className="hero-line inline-block">du <em>döner.</em></span></h1>
          <p className="hero-description hero-in">Le döner de Berlin et le shawarma de Damas, taillés à la minute à Casablanca.</p>
          <div className="hero-actions hero-in"><a href="#menu" className="magnet btn btn-primary">Voir le menu <Arrow /></a><a href="#signatures" className="magnet btn btn-secondary">Nos signatures</a></div>
        </div>
        <a className="hero-feature" href={'#plat-' + featured.slug} data-cursor="Voir le plat" aria-label={featured.name + ', ' + featured.price + ' DH, voir le plat'}>
          <Pic dish={featured} eager className="hero-photo" />
          <div className="hero-caption hero-in"><div><span className="eyebrow">Recette de Berlin</span><strong className="d">{featured.name}</strong></div><span className="hero-price d">{featured.price} DH</span><Arrow /></div>
        </a>
      </div>
    </section>
  )
}
