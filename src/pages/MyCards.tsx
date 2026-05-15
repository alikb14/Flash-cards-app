import { useContext, useState } from "react"
import CardItem from "../components/CardItem"
import { cardContext } from "../Context/CardContext"

export default function MyCards() {

    const context = useContext(cardContext)
    if (!context) return <p>Loading...</p>
    const { cards, editCard, removeCard } = context
    const [editingId, setEditingId] = useState<string | null>(null)


    const colors = ['#f4c2df', '#cfecf3', '#daf9de', '#f7e8da']
    // Rendering the cards
    const RenderedCards = cards.map((card, index) =>
        <CardItem
            key={card.id}
            style={colors[index % 4]}
            className={index % 4}
            card={card}
            question={card.question}
            answer={card.answer}
            removeCard={removeCard}
            editCard={editCard}
            editingId={editingId}
            setEditingId={setEditingId}
        />
    )
    return (
        <>
            <div className="cards-container page">

                {cards.length == 0
                    ? <h1>Please enter the first card</h1>
                    : RenderedCards}
            </div>
        </>
    )
}