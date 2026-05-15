import { createContext, useEffect, useState, type ReactNode } from "react";

export interface Card {
    id: string,
    question: string,
    answer: string,
    theme?: {
        background: string
        text: string
    }
}

export interface NewCard {
    question: string,
    answer: string
}

interface Prop {
    children: ReactNode
}

interface CardContextProp {
    cards: Card[],
    addCard: (card: NewCard) => Promise<void>,
    editCard: (card: Card) => Promise<void>,
    removeCard: (id: string) => Promise<void>,
    showAnswer: boolean,
    animationHandler: () => void,
    nextAnimation: boolean,
    answerHandler: () => void
}

export const cardContext = createContext<CardContextProp | undefined>(undefined)

// Providing add,editو remove, next animation and answer animation functions and cards list
const CardProvider = ({ children }: Prop) => {
    const [cards, setCards] = useState<Card[]>([])
    const [showAnswer, setShowAnswer] = useState(false)
    const [nextAnimation, setNextAnimation] = useState(false)

    useEffect(() => {
        async function fetchCards() {
            try {
                const res = await fetch('http://localhost:3000/cards')

                if (!res.ok) throw new Error("Couldn't fetch the cards, please refresh the page");

                const cards = await res.json()
                setCards(cards)
            } catch (error) {
                alert(error)
            }
        }
        fetchCards()

    }, [])

    async function addCard(card: NewCard) {
        const res = await fetch('http://localhost:3000/cards', {
            method: 'POST',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(card)
        })
        if (!res.ok) throw new Error("Couldn't add the acrt, please try again!");

        const newCard = await res.json()

        setCards(prev => [...prev, newCard])
    }

    async function editCard(card: Card) {
        try {
            const res = await fetch(`http://localhost:3000/cards/${card.id}`, {
                method: 'PUT',
                headers: { 'Content-type': 'application/json' },
                body: JSON.stringify(card)
            })

            if (!res.ok) throw new Error("Couldn't edit the card please try again")

            const data = await res.json()

            setCards(prev => prev.map(c => c.id == card.id ? data : c))
        } catch (error) {
            alert(error)
        }
    }

    async function removeCard(id: string) {
        const cardToermove = cards.find(c => c.id == id)

        const res = await fetch(`http://localhost:3000/cards/${id}`, {
            method: 'DELETE',
            headers: { 'Content-type': 'application/json' },
            body: JSON.stringify(cardToermove)
        })
        if (!res.ok) throw new Error("Couldn't remove the card, please try again")

        setCards(prev =>
            prev.filter(c =>
                c.id != id
            )
        )
    }
    function animationHandler() {
        setNextAnimation(prev => !prev)
    }
    function answerHandler() {
        setShowAnswer(prev => !prev)
    }
    return (
        <cardContext.Provider value={{ addCard, editCard, removeCard, cards, showAnswer, animationHandler, nextAnimation, answerHandler }}>
            {children}
        </cardContext.Provider>

    )
}
export default CardProvider