import { useContext, useState } from "react"
import { cardContext } from "../Context/CardContext"

const Practice = () => {
    const context = useContext(cardContext)
    if (!context) return
    const { cards } = context
    const [cartIndex, setCartIndex] = useState(0)

    function nextHandler() {
        if (cartIndex >= cards.length - 1) {
            alert('finish')
            setCartIndex(0)
            return
        }
        setCartIndex(prev => prev + 1)
    }
    function previousHandler() {
        if (cartIndex <= 0) return
        setCartIndex(prev => prev - 1)
    }
    return (
        <div className="practice-container">
            <div className="progress-bar">

            </div>
            <div className="practice-cart">
                <div className="front-cart">
                    <p>{cards[cartIndex]?.question}</p>
                </div>
                <div className="front-end">
                    <p>{cards[cartIndex]?.answer}</p>
                </div>
            </div>
            <div className="cart-footer">
                <button onClick={previousHandler} id="previous-btn">Previous</button>
                <span>Show Answer</span>
                <button onClick={nextHandler} id="next-btn">Next</button>
            </div>
        </div>
    )
}
export default Practice