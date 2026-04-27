import React, { useRef, useState } from "react"
import { type Card } from "../Context/CardContext"
interface CardItemProps {
    card: Card,
    question: string,
    answer: string,
    editCard: (card: Card) => Promise<void>,
    removeCard: (id: string) => Promise<void>
}
const CardItem = ({ card, question, answer, editCard, removeCard }: CardItemProps) => {
    const questionInputRef = useRef<HTMLParagraphElement>(null)
    const answerInputRef = useRef<HTMLParagraphElement>(null)
    const [isEditable, setIsEditable] = useState(false)

    function editHandler() {
        const questionInput = questionInputRef.current
        const answerInput = answerInputRef.current
        if (!questionInput || !answerInput) return

        if (!isEditable) {
            setIsEditable(true)

            questionInput.contentEditable = 'true'
            questionInput.focus()
            answerInput.contentEditable = 'true'

            const range = document.createRange()
            const selection = window.getSelection()

            range.selectNodeContents(questionInput)
            range.collapse(false)

            selection?.removeAllRanges()
            selection?.addRange(range)
        } else {
            const newCard = {
                id: card.id,
                question: questionInput.textContent,
                answer: answerInput.textContent

            }
            editCard(newCard)
            questionInput.contentEditable = 'false'
            answerInput.contentEditable = 'false'
            setIsEditable(false)
        }

    }
    function keydownHandler(e: React.KeyboardEvent<HTMLParagraphElement>) {
        if (e.key === 'Enter') {
            e.preventDefault()

            const answerInput = answerInputRef.current
            if (!answerInput) return
            answerInput.focus()

            const range = document.createRange()
            const selection = window.getSelection()

            range.selectNodeContents(answerInput)
            range.collapse(false)

            selection?.removeAllRanges()
            selection?.addRange(range)
        }
    }
    return (
        <div className="card">
            <p ref={questionInputRef} onKeyDown={keydownHandler} className={isEditable ? 'is-editable' : ''}>{question}</p>
            <p ref={answerInputRef} className={isEditable ? 'is-editable' : ''}>{answer}</p>
            <button
                onClick={editHandler}
                className={isEditable ? 'fade-out' : 'fade-in'}>
                {isEditable ? 'Save' : 'Edit'}
            </button>
            <button onClick={() => removeCard(card.id)}>Remove</button>
        </div>
    )
}
export default CardItem