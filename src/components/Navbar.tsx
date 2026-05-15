import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
    const [width, setWidth] = useState(0)
    const [left, setLeft] = useState(0)
    const location = useLocation()

    // line position
    useEffect(() => {
        document.fonts.ready.then(() => {
            const active = document.querySelector('.active') as HTMLElement

            if (active) {
                setWidth(active.offsetWidth)
                setLeft(active.offsetLeft)
            }
        })
    }, [location])

    return (
        <nav>
            <Link to={'/'} className={location.pathname === '/' ? 'active' : ''}>
                Home
            </Link>
            <Link to={'/cards'} className={location.pathname === '/cards' ? 'active' : ''}>
                Cards
            </Link >
            <Link to={'/practice'} className={location.pathname === '/practice' ? 'active' : ''} >
                Practice
            </Link >
            <div style={{ width: width, left: left }} className="line"></div>
        </nav >
    )
}