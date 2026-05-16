import React, { useRef } from "react"
import { type Card } from "../Context/CardContext"

interface CardItemProps {
    card: Card,
    question: string,
    answer: string,
    editCard: (card: Card) => Promise<void>,
    removeCard: (id: string) => Promise<void>,
    className: number,
    editingId: string | null,
    setEditingId: React.Dispatch<React.SetStateAction<string | null>>,
    style: string
}

const CardItem = ({ card, question, answer, editCard, removeCard, className, style, editingId, setEditingId }: CardItemProps) => {

    const questionInputRef = useRef<HTMLParagraphElement>(null)
    const answerInputRef = useRef<HTMLParagraphElement>(null)
    const isEditing = editingId === card.id

    function editHandler() {

        const questionInput = questionInputRef.current
        const answerInput = answerInputRef.current

        if (!questionInput || !answerInput) return
        if (!isEditing && editingId !== null) return

        if (!isEditing) {
            setEditingId(card.id)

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
            setEditingId(null)
        }

    }
    function cancelHandler(card: Card) {
        const questionInput = questionInputRef.current
        const answerInput = answerInputRef.current
        if (!questionInput || !answerInput) return

        questionInput.textContent = card.question
        answerInput.textContent = card.answer

        setEditingId(null)
    }
    function removeHandler() {
        removeCard(card.id)
        setEditingId(null)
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
        // specify the class for the styling depending on the index of the card
        <div className="test">
            <div className={`card ${className == 0 ? 'fourth-card' :
                className == 1 ? 'third-card' :
                    className == 2 ? 'second-card' :
                        className == 3 ? 'first-card' : ''
                }`} style={{ backgroundColor: style }}>
                <div className="card-content">
                    <label htmlFor="">Question</label>
                    <p ref={questionInputRef} onKeyDown={keydownHandler} className={isEditing ? 'is-editable' : ''}>{question}</p>
                    <label htmlFor="">Answer</label>
                    <p ref={answerInputRef} className={isEditing ? 'is-editable' : ''}>{answer}</p>
                </div>
            </div>
            <div className="btn-container">
                {/* edit and save Btns */}
                <button
                    onClick={editHandler}
                    className={isEditing ? 'fade-out' : 'fade-in'}>
                    {isEditing ? 'Save' : 'Edit'}
                </button>
                {/* displaying cancel btn if the card is editable */}
                <button onClick={() => cancelHandler(card)} className={`${isEditing ? 'cancel-edit' : 'hide-cancel'}`} > Cancel</button>
                <button onClick={removeHandler}>Remove</button>
            </div>
        </div >
    )
}
export default CardItem