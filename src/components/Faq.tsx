const QUESTIONS = [
  ['Peut-on commander à emporter ?', 'Oui. Envoyez votre commande sur WhatsApp et passez la récupérer.'],
  ['Avez-vous des options sans viande ?', 'Oui : le sandwich Le Vert et les assiettes falafel.'],
  ['Livrez-vous ?', 'Demandez-nous les zones et les délais par téléphone ou WhatsApp.'],
  ['Acceptez-vous les groupes ?', "Oui, prévenez-nous à l'avance pour les commandes de plus de 10 personnes."],
]

export default function Faq() {
  return (
    <section id="questions" className="shell faq-layout">
      <h2 className="reveal d section-title">Questions fréquentes</h2>
      <div className="faq">
        {QUESTIONS.map(([question, answer]) => (
          <details key={question} >
            <summary className="flex items-center justify-between gap-4 font-bold cursor-pointer list-none">
              {question}
              <span aria-hidden="true" className="plus">+</span>
            </summary>
            <p className="pb-5 text-stone-300">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
