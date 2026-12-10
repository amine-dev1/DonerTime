const CITIES = ['Berlin', 'Damas', 'Casablanca', 'Berlin', 'Damas', 'Casablanca']

export default function Marquees() {
  return (
    <div className="city-strip" aria-hidden="true">
      {/* two identical halves: sliding by one half loops without a jump */}
      <div id="marquee" className="d">
        {[...CITIES, ...CITIES].map((city, i) => <span key={i}>{city}<i>✦</i></span>)}
      </div>
    </div>
  )
}
