import type { CSSProperties } from "react"
import type React from "react"
import type { Card } from "../Context/CardContext"
interface FlashCardProps {
    cards: Card[],
    currentIndex: number,
    type: string,
    showAnswer?: boolean,
    nextAnimation?: boolean,
    previuosAnimation?: boolean,
    liveQuestion?: string,
    liveAnswer?: string
}
const FlashCard = ({ cards, currentIndex, type, showAnswer, nextAnimation, previuosAnimation, liveQuestion, liveAnswer }: FlashCardProps) => {

    // check and set the card based on the index
    const currentCard: Card = type === 'zero' ? cards[(currentIndex + 3) % cards.length]
        : type === 'first' ? cards[(currentIndex + 2) % cards.length]
            : type === 'second' ? cards[(currentIndex + 1) % cards.length]
                : type === 'third' ? cards[currentIndex % cards.length] : cards[(currentIndex - 1) % cards.length] && type === 'fourth' ? cards[currentIndex - 1] : cards[currentIndex]

    // check and set the flip,next and the previous animation based on the index
    const answerStatus = type === 'third' && showAnswer ? 'flip' : ''
    const nextAnimationStatus = type === 'third' && nextAnimation ? 'next-animation' : ''
    const previousAnimationStatus = type === 'fourth' && previuosAnimation ? 'previous-animation' : ''
    const index = type === 'zero' ? 0
        : type === 'first' || type === 'fourth' ? 1
            : type === 'second' ? 2
                : type === 'third' ? 3 : ''
    return (
        <div className={`sticky-card ${type}-card ${answerStatus} ${nextAnimationStatus} ${previousAnimationStatus}`}
            style={{
                "--index": index as React.CSSProperties,
                backgroundColor: currentCard.theme?.background,
                opacity: type === 'zero' || type === 'fourth' ? 0 : undefined,
                // transform: type === 'zero' ? 'scale(0.5)' : undefined,
                scale: type === 'zero' || type === 'fourth' ? 0.5 : undefined
            } as CSSProperties}>
            <div className="card-content front">
                <label htmlFor=""
                    style={{ color: currentCard.theme?.text }} >Question</label>
                <p
                    style={{ color: currentCard.theme?.text, boxShadow: `inset 1px 1px 3px ${currentCard.theme?.text}` }}
                >{liveQuestion && type === 'third' ? liveQuestion : currentCard.question}</p>
            </div>
            <div className="card-content back">
                <label htmlFor=""
                    style={{ color: currentCard.theme?.text }}
                >Answer</label>
                <p
                    style={{ color: currentCard.theme?.text, boxShadow: `inset 1px 1px 3px ${currentCard.theme?.text}` }}
                >{liveAnswer && type === 'third' ? liveAnswer : currentCard.answer}</p>
            </div>
        </div>
    )
}
export default FlashCard