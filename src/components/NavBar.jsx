import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'

function NavBar() {
    const [open, setOpen] = useState(false)
    const { pathname } = useLocation()

    return (
        <header className="navbar-container" onKeyDown={event => {
            if (event.key === 'Escape') setOpen(false)
        }}>
            <nav id="navigation" className={open ? 'is-open' : ''} onClick={() => setOpen(false)}>
                <NavLink to="/welcome-page">Welcome page</NavLink>
                <NavLink to="/works/grad-photos">Grad Photos</NavLink>
                <NavLink to="/works/senior-photoshoot">Senior Photos</NavLink>
                <NavLink end to={pathname === '/' ? '/' : '/works'}>Work</NavLink>
                <NavLink to="/pricing">Pricing Grad</NavLink>
                <NavLink to="/contact">Contact</NavLink>
            </nav>
            <Link className="brand" to="/works" onClick={() => setOpen(false)}>Angie Li</Link>
            <button aria-label="Menu" aria-expanded={open} aria-controls="navigation"
                onClick={() => setOpen(!open)}>{open ? '×' : '☰'}</button>
        </header>
    )
}

export default NavBar
