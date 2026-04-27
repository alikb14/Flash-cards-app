import React, { useContext, useState } from "react"
import { cardContext } from "../Context/CardContext"
import { type NewCard } from "../Context/CardContext"
import { useNavigate } from "react-router-dom"


export default function Home() {
    const [question, setQuestion] = useState<string>('')
    const [answer, setAnswer] = useState<string>('')
    const navigate = useNavigate()

    const context = useContext(cardContext)
    if (!context) return <p>Loading...</p>
    const { addCard, cards } = context

    // handle new card data
    function submitHandler(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault()

        const newCard: NewCard = {
            question: question,
            answer: answer

        }
        addCard(newCard)
    }

    // Slice the first five cards to be shown
    const cardsToShow = cards.slice(0, 5)
    return (
        <div className="container">
            <form onSubmit={submitHandler} className="new-card-form">
                <label htmlFor="input-quesstion">Question:</label>
                <input id="input-quesstion"
                    type="text"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)} />

                <label htmlFor="input-response">Response:</label>
                <input id="input-response"
                    type="text"
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)} />
                <button>Add Card</button>
            </form>
            <div onClick={() => navigate('/cards')} className="cards-preview">
                {
                    cardsToShow.map(cart =>
                        <div key={cart.id} className="cart">
                            <p>{cart.question}</p>
                            <p>{cart.answer}</p>
                        </div>
                    )
                }
            </div>
            <div className="home-footer">
                <button id="practice-btn" onClick={() => navigate('/practice')}>Practice</button>
            </div>
        </div>
    )
}