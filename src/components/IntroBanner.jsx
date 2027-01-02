function IntroBanner() {
    return (
        <div className="info-banner-container">
            <h1>Hi, I'm Angie Li!</h1>
            <p>Scroll down to explore some of my work. Click on each piece to view it in detail.</p>
            <button
                type="button"
                className="cursor-pointer"
                aria-label="Scroll to albums"
                onClick={() => document.getElementById('albums')?.scrollIntoView()}
            />
        </div>
    )
}

export default IntroBanner
