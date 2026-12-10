const words = (text: string) => text.split(' ').map((word, i) => <span key={i} className="mw inline-block">{word}&nbsp;</span>)

export default function Manifesto() {
  return (
    <div className="manifesto">
      <div className="shell"><p className="d">{words('Deux traditions.')}<br />{words('Une seule broche.')}</p>
        <p>{words('Douze heures de marinade, du feu et une découpe à la minute. C’est ce qui donne à la viande ses bords croustillants et son cœur tendre.')}</p>
      </div>
    </div>
  )
}
