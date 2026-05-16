import React, { useContext, useState } from "react"
import { cardContext } from "../Context/CardContext"
import { type NewCard, type Card } from "../Context/CardContext"
import { useNavigate } from "react-router-dom"
import FlashCard from "../components/FlashCard"

export default function Home() {

    // Real time answer and question text on the card
    const [question, setQuestion] = useState<string>('')
    const [answer, setAnswer] = useState<string>('')
    const [currentIndex, setCurrentIndex] = useState(0)
    const navigate = useNavigate()
    // sample cards used to preview the real flashcards
    const example = [
        {
            "id": "4",
            question: question,
            answer: answer,
            theme: {
                background: '#f4c2df',
                text: '#d3509b'
            }
        }, {
            "id": "3",
            question: question,
            answer: answer,
            theme: {
                background: '#cfecf3',
                text: '#69b5c6'
            }
        },
        {
            theme: {
                background: "#daf9de",
                text: '#7dda8a'
            },
            question: question,
            answer: answer,
            "id": "2"
        },
        {
            theme: {
                background: '#f7e8da',
                text: '#faad65'
            },
            question: question,
            answer: answer,
            "id": "1"
        }
    ]

    const [cardsToShow, setCardsToShow] = useState<Card[]>(example)

    const context = useContext(cardContext)
    if (!context) return <p>Loading...</p>
    const { addCard, showAnswer, animationHandler, nextAnimation, answerHandler } = context

    // handle new card data
    function submitHandler(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault()
        if (!question || !answer) return
        
        const newCard: NewCard = {
            question: question,
            answer: answer
        }

        addCard(newCard)

        // next animation
        animationHandler()
        setTimeout(() => {
            animationHandler()
        }, 700);

        // extend the array if reached the end
        setTimeout(() => {
            setCurrentIndex(prev => {
                if (prev >= cardsToShow.length - 1) setCardsToShow(prev => [...prev, ...example])

                return prev + 1

            })
        }, 700);
        setQuestion('')
        setAnswer('')
    }


    return (
        <div className="container page">
            <form onSubmit={submitHandler} className="new-card-form">
                <div>
                    <label htmlFor="input-question">Question:</label>
                    <input required id="input-question"
                        type="text"
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        autoComplete="off" />

                </div>
                <div>
                    <label htmlFor="input-response">Response:</label>
                    <input required id="input-response"
                        type="text"
                        value={answer}
                        onChange={(e) => setAnswer(e.target.value)}
                        onFocus={() => answerHandler()}
                        onBlur={() => answerHandler()}
                        autoComplete="off" />
                </div>
                <button>Add</button>
            </form>

            <div onClick={() => navigate('/cards')} className="cards-preview">
                <FlashCard
                    key={`${currentIndex + 3}`}
                    cards={cardsToShow}
                    currentIndex={currentIndex}
                    type={'zero'}
                />
                <FlashCard
                    key={`${currentIndex + 2}`}
                    cards={cardsToShow}
                    currentIndex={currentIndex}
                    type={'first'}
                />
                <FlashCard
                    key={`${currentIndex + 1}`}
                    cards={cardsToShow}
                    currentIndex={currentIndex}
                    type={'second'}
                />
                <FlashCard
                    key={`${currentIndex}`}
                    cards={cardsToShow}
                    currentIndex={currentIndex}
                    type={'third'}
                    showAnswer={showAnswer}
                    nextAnimation={nextAnimation}
                    liveQuestion={question}
                    liveAnswer={answer}
                />
            </div>
        </div>
    )
}