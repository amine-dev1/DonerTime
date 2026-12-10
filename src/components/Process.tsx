const steps = [
  ['Mariner', 'La veille, avec les épices, le yaourt et l’ail.'],
  ['Monter', 'Chaque matin, couche par couche sur la broche.'],
  ['Dorer', 'Au feu, pour une croûte dorée et un cœur tendre.'],
  ['Tailler', 'À la minute, au moment de votre commande.'],
]

export default function Process() {
  return (
    <section className="process"><div className="shell">
      <h2 className="reveal d section-title">De la broche à votre main</h2>
      <div id="pline" />
      <ol>{steps.map(([title, text], i) => <li key={title} className="step"><span aria-hidden="true">0{i + 1}</span><div><h3 className="d">{title}</h3><p>{text}</p></div></li>)}</ol>
    </div></section>
  )
}
