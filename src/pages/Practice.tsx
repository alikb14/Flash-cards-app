import { useContext, useEffect, useState } from "react"
import { cardContext } from "../Context/CardContext"
import FlashCard from "../components/FlashCard"

const Practice = () => {
    const context = useContext(cardContext)
    if (!context) return
    const { cards } = context
    const [currentIndex, setcurrentIndex] = useState(0)
    const [showAnswer, setShowAnswer] = useState(false)
    const [nextAnimation, setNextAnimation] = useState(false)
    const [previuosAnimation, setPreviuosAnimation] = useState(false)
    const [shuffle, setShuffle] = useState([])
    useEffect(() => {
        if (cards.length > 0) {
            setShuffle(shuffleCards(cards))
        }
    }, [cards])
    function shuffleCards(array) {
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
        if (currentIndex >= shuffle.length - 1) {
            alert('finish')
            return
        }
        setNextAnimation(true)
        setTimeout(() => {
            setNextAnimation(false)
        }, 700);
        setTimeout(() => {
            setcurrentIndex(prev => prev + 1)
        }, 700)

        if (showAnswer) setShowAnswer(false)
    }

    function previousHandler() {
        if (currentIndex == 0) {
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
        if (showAnswer) setShowAnswer(false)

    }

    function showHandler() {
        setShowAnswer(prev => !prev)
    }

    return (
        <div className="practice-container">
            <div className="progress-bar">
                <span>{((currentIndex + 1) * 100) / shuffle?.length}%</span>
                <div className="bar">
                    <div className="inner-bar"></div>
                </div>
            </div>
            <div className="practice-card">
                {shuffle.length > 0 ? <>
                    <FlashCard
                        key={shuffle[currentIndex + 3]?.id}
                        cards={shuffle}
                        currentIndex={currentIndex}
                        type={'zero'}
                    />
                    <FlashCard
                        key={shuffle[currentIndex + 2]?.id}
                        cards={shuffle}
                        currentIndex={currentIndex}
                        type={'first'}
                    />
                    <FlashCard
                        key={shuffle[currentIndex + 1]?.id}
                        cards={shuffle}
                        currentIndex={currentIndex}
                        type={'second'}
                    />
                    <FlashCard
                        key={shuffle[currentIndex]?.id}
                        cards={shuffle}
                        currentIndex={currentIndex}
                        type={'third'}
                        showAnswer={showAnswer}
                        setShowAnswer={setShowAnswer}
                        nextAnimation={nextAnimation}
                    />
                    <FlashCard
                        key={shuffle[currentIndex - 1]?.id}
                        cards={shuffle}
                        currentIndex={currentIndex}
                        type={'fourth'}
                        previuosAnimation={previuosAnimation}
                    />
                </> : ''}
            </div>
            <div className="card-footer">
                <button onClick={previousHandler} id="previous-btn">Previous</button>
                <button className="show-answer" onClick={showHandler}>{showAnswer ? 'Hide Answer' : 'Show Answer'}</button>
                <button onClick={nextHandler} id="next-btn">Next</button>
            </div>
        </div>
    )
}
export default Practice