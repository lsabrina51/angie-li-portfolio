import { Link } from "react-router"
import portrait from "../assets/welcome-img.png"

function WelcomePageView() {
    return (
        <main className="welcome-page">
            <img className="welcome-portrait" src={portrait} alt="Angie Li in graduation attire" />
            <section className="welcome-intro">
                <h1>Introduction</h1>
                <p>Hello! My name is Angie. I am an aspiring photographer for Ann Arbor, Michigan, and Salt Lake City, Utah. I am currently taking photos for fun. But I would love to do more work on people and landscapes down the road. If you would like to book a session or know more about charges, navigate to the contacts tab. Click on the works button below if you would like to see the work I have done. I look forward to working with you to make amazing memories!</p>

                <nav aria-label="Photo galleries" className="welcome-galleries">
                    <Link to="/works">Works</Link>
                    <Link to="/works/grad-photos">Grad Photos</Link>
                    <Link to="/works/senior-photoshoot">Senior Photos</Link>
                </nav>

                <div className="welcome-social">
                    <a href="https://www.linkedin.com/in/angie-li-5b280021b/"
                        target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <circle cx="4" cy="4" r="2.3" />
                            <path d="M2 8h4v14H2zM9 8h4v2c1-1.6 2.5-2.4 4.4-2.4 3.5 0 5 2.2 5 6V22h-4.2v-7.8c0-2-.7-3-2.3-3-1.8 0-2.7 1.2-2.7 3.4V22H9z" />
                        </svg>
                    </a>
                    <a href="https://www.instagram.com/angie.photography15/"
                        target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" strokeWidth="2" aria-hidden="true">
                            <rect x="2" y="2" width="20" height="20" rx="6" />
                            <circle cx="12" cy="12" r="4.5" />
                            <circle cx="18" cy="6" r="1.3" fill="currentColor" stroke="none" />
                        </svg>
                    </a>
                </div>
            </section>
        </main>
    )
}

export default WelcomePageView
