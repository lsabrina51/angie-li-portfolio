import downArrow from "../assets/down-arrow.svg";

function InfoBanner() {
    
    return (
    <div class="info-banner-container">
        <h1>Hi, I'm Angie Li!</h1>
        <p>Scroll down to explore some of my work. Click on each piece to view it in detail.</p>
        <img src={downArrow} width="32" height="32" alt="" />
    </div>
    )
}

export default InfoBanner
