const FlashCard = ({ cards, currentIndex, type, showAnswer, setShowAnswer, nextAnimation, previuosAnimation }) => {

    // check and set the card based on the index
    const currentCard = type === 'zero' ? cards[currentIndex + 3]
        : type === 'first' ? cards[currentIndex + 2]
            : type === 'second' ? cards[currentIndex + 1]
                : type === 'third' ? cards[currentIndex] : cards[currentIndex - 1] && type === 'fourth' ? cards[currentIndex - 1] : cards[currentIndex]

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
                "--index": index,
                backgroundColor: currentCard.theme.background,
                opacity: type === 'zero' || type === 'fourth' ? 0 : undefined,
                transform: type === 'zero' ? 'scale(0.5)' : undefined,
                scale: type === 'fourth' ? 0.5 : undefined
            }}>
            <div className="card-content front">
                <label htmlFor=""
                    style={{ color: currentCard.theme.text }} >Question</label>
                <p
                    style={{ color: currentCard.theme.text, boxShadow: `inset 1px 1px 3px ${currentCard.theme.text}` }}
                >{currentCard.question}</p>
            </div>
            <div className="card-content back">
                <label htmlFor=""
                    style={{ color: currentCard.theme.text }}
                >Answer</label>
                <p
                    style={{ color: currentCard.theme.text, boxShadow: `inset 1px 1px 3px ${currentCard.theme.text}` }}
                >{currentCard.answer}</p>
            </div>
        </div>
    )
}
export default FlashCard