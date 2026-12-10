import { img } from '../site'

const sauces = [
  ['toum', 'Toum', 'Ail fouetté façon syrienne'],
  ['blanche', 'Blanche', 'Yaourt et herbes fraîches'],
  ['piquante', 'Piquante', 'Piment rouge et paprika'],
  ['tahini', 'Tahini', 'Sésame et citron'],
]

export default function Sauces() {
  return (
    <section aria-labelledby="sauces-title" id="sauces" tabIndex={-1} className="shell sauces-section">
      <h2 id="sauces-title" className="reveal d section-title">Les sauces maison</h2>
      <ul className="sauce-list">{sauces.map(([id, name, description]) => (
        <li key={id} className="sauce tilt"><img className="drop" src={img('sauce-' + id)} alt="" width="400" height="400" loading="lazy" />
          <div><h3 className="d">{name}</h3><p>{description}</p></div>
        </li>
      ))}</ul>
    </section>
  )
}
