import { useContext } from "react"
import CardItem from "../components/CardItem"
import { cardContext } from "../Context/CardContext"

export default function MyCards() {

    const context = useContext(cardContext)
    if (!context) return <p>Loading...</p>
    const { cards, editCard, removeCard } = context

    // Rendering the cards
    const RenderedCards = cards.map(card =>
        <CardItem
            key={card.id}
            card={card}
            question={card.question}
            answer={card.answer}
            removeCard={removeCard}
            editCard={editCard} />
    )
    return (
        <>
            <div className="cards-container">
                {RenderedCards}
            </div>
        </>
    )
}