import { Link } from 'react-router'
// Navigation bar
function NavBar() {

    
    return (
    <div class = "navbar-container">
            
        <div class ="navbar-link">
            <Link to = "/welcome-page}">Welcome Page</Link>
            <Link to = "/works/grad-photos">Grad Photos</Link>
            <Link to = "/works/senior-photos">Senior Photos</Link>
            <Link to = "/pricing">Pricing</Link>
            <Link to ="/contact">Contact</Link>
            <Link to ="/works">Angie Li</Link>
        </div>
        
    </div>
    )
}

export default NavBar
