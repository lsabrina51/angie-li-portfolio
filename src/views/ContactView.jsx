import NavBar from '../components/NavBar'
import emailIcon from '../assets/email.svg'

function ContactView() {
    return (
        <div className="contact-page">
            <NavBar />
            <main className="contact-content">
                <h1>Contact</h1>
                <div className="contact-links">
                    <a href="mailto:angpiano@umich.edu">
                        Email
                        <img src={emailIcon} alt="" width="40" height="40" />
                    </a>
                    <a href="https://www.linkedin.com/in/angie-li-5b280021b/"
                        target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                        LinkedIn
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <circle cx="4" cy="4" r="2.3" />
                            <path d="M2 8h4v14H2zM9 8h4v2c1-1.6 2.5-2.4 4.4-2.4 3.5 0 5 2.2 5 6V22h-4.2v-7.8c0-2-.7-3-2.3-3-1.8 0-2.7 1.2-2.7 3.4V22H9z" />
                        </svg>
                    </a>
                    <a href="https://www.instagram.com/angie.photography15/"
                        target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                        Instagram
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" strokeWidth="2" aria-hidden="true">
                            <rect x="2" y="2" width="20" height="20" rx="6" />
                            <circle cx="12" cy="12" r="4.5" />
                            <circle cx="18" cy="6" r="1.3" fill="currentColor" stroke="none" />
                        </svg>
                    </a>
                </div>
            </main>
        </div>
    )
}

export default ContactView
