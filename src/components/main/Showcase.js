import "./Showcase.css";

export default function Showcase() {

    return (
        <div className="showcase">
            <h4>Showcase.</h4>
            <div id="red-line"></div>

            <div className="images">
                <div className="one-section">
                    <img src="https://www.w3schools.com/w3images/kitchenconcrete.jpg" />
                    <img src="https://www.w3schools.com/w3images/atrium.jpg" />
                </div>
                
                <div className="two-section">
                    <img src="https://www.w3schools.com/w3images/livingroom.jpg" />
                    <img src="https://www.w3schools.com/w3images/bedroom.jpg" />
                </div>

                <div className="thre-section">
                    <img src="https://www.w3schools.com/w3images/diningroom.jpg" />
                    <img src="https://www.w3schools.com/w3images/livingroom2.jpg" />
                </div>
            </div>
        </div>
    )
}