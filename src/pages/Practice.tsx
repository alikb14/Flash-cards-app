import { useContext, useEffect, useState, type CSSProperties } from "react"
import { cardContext } from "../Context/CardContext"
import type { Card } from "../Context/CardContext"
import FlashCard from "../components/FlashCard"

const Practice = () => {
    const context = useContext(cardContext)
    if (!context) return
    const { cards, showAnswer, animationHandler, nextAnimation, answerHandler } = context

    const [currentIndex, setcurrentIndex] = useState(0)
    const [previuosAnimation, setPreviuosAnimation] = useState(false)
    const [shuffle, setShuffle] = useState<Card[]>([])

    useEffect(() => {
        if (cards.length > 0) {
            setShuffle(shuffleCards(cards))
        }
    }, [cards])

    // Create a shuffled array of cards and assign repeating themes
    function shuffleCards(array: Card[]): Card[] {
        const theme = [{
            background: '#f4c2df',
            text: '#d3509b'
        },
        {
            background: '#cfecf3',
            text: '#69b5c6'
        },
        {
            background: "#daf9de",
            text: '#7dda8a'
        },
        {
            background: '#f7e8da',
            text: '#faad65'
        }]

        let newArr = [...array]
        let shuffle = []
        for (let i = 0; i < array.length; i++) {
            const rand = Math.floor(Math.random() * newArr.length)
            const selectedCard = newArr[rand]
            shuffle[i] = selectedCard
            newArr = newArr.filter(card => card.id !== selectedCard.id)
        }
        const finalCards = shuffle.map((card, index) => ({
            ...card,
            theme: theme[index % theme.length]
        }))

        return finalCards
    }

    function nextHandler() {
        if (shuffle.length == 0) {
            return
        } else if (currentIndex >= shuffle.length - 1) {
            alert('finish')
            return
        }
        animationHandler()
        setTimeout(() => {
            animationHandler()
        }, 700);
        setTimeout(() => {
            setcurrentIndex(prev => prev + 1)
        }, 700)

        if (showAnswer) answerHandler()
    }

    function previousHandler() {
        if (shuffle.length == 0) {
            return
        } else if (currentIndex == 0) {
            alert('no card to show')
            return
        }
        setPreviuosAnimation(true)
        setTimeout(() => {
            setPreviuosAnimation(false)
        }, 950);
        setTimeout(() => {
            setcurrentIndex(prev => prev - 1)
        }, 950)
        if (showAnswer) answerHandler()

    }

    function showHandler() {
        if (shuffle.length == 0) return
        answerHandler()
    }

    return (
        <div className="practice-container">
            <div className="progress-bar">
                <span>{shuffle.length == 0 ? 0 : currentIndex + 1}/{shuffle.length}</span>
                <div className="bar">
                    <div className="inner-bar" style={{ "--width": `${Math.floor((((currentIndex + 1) * 100) / shuffle.length))}%` } as CSSProperties & Record<string, string>}></div>
                </div>
            </div>
            {/* displaying the cards if exist */}
            <div className="practice-card">
                {shuffle.length > 0 ? <>
                    {shuffle[currentIndex + 3] &&
                        <FlashCard
                            key={shuffle[currentIndex + 3]?.id}
                            cards={shuffle}
                            currentIndex={currentIndex}
                            type={'zero'}
                        />}
                    {shuffle[currentIndex + 2] &&
                        <FlashCard
                            key={shuffle[currentIndex + 2]?.id}
                            cards={shuffle}
                            currentIndex={currentIndex}
                            type={'first'}
                        />
                    }
                    {shuffle[currentIndex + 1] &&
                        <FlashCard
                            key={shuffle[currentIndex + 1]?.id}
                            cards={shuffle}
                            currentIndex={currentIndex}
                            type={'second'}
                        />
                    }
                    <FlashCard
                        key={shuffle[currentIndex]?.id}
                        cards={shuffle}
                        currentIndex={currentIndex}
                        type={'third'}
                        showAnswer={showAnswer}
                        nextAnimation={nextAnimation}
                    />
                    <FlashCard
                        key={shuffle[currentIndex - 1]?.id}
                        cards={shuffle}
                        currentIndex={currentIndex}
                        type={'fourth'}
                        previuosAnimation={previuosAnimation}
                    />
                </> : <><h1>Please enter the first card</h1></>}
            </div>
            <div className="card-footer">
                <img onClick={previousHandler} id="previous-btn" src="./src/assets/previous.png" alt="previous-icon" />
                <button className="show-answer" onClick={showHandler}>{showAnswer ? 'Hide Answer' : 'Show Answer'}</button>
                <img onClick={nextHandler} id="next-btn" src="./src/assets/next.png" alt="next-icon" />
            </div>
        </div>
    )
}
export default Practice