import "./Designers.css";

export default function Designers() {
    
    const fotoInfo = [
        "https://www.w3schools.com/w3images/team2.jpg",
        "https://www.w3schools.com/w3images/team1.jpg",
        "https://www.w3schools.com/w3images/team3.jpg"
    ];

    return (
        <div className="designers">
            <h4>Designers.</h4>
            <div id="red-line"></div>

            <p>The best team in the world.</p>
            <p>
                We are lorem ipsum consectetur adipiscing elit, 
                sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris 
                nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in 
                reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla 
                pariatur. Excepteur sint occaecat cupidatat non proident, 
                sunt in culpa qui officia deserunt mollit anim id est laborum 
                consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore 
                et quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. 
            </p>

            <h3>Our designers are thoughtfully chosen:</h3>

            <div className="profile">

                <div className="john">
                    <div className="img">
                        <img src="https://www.w3schools.com/w3images/team2.jpg"/>
                    </div>
                    <div className="info">
                        <h1>John Doe</h1>
                        <span>CEO & Founder</span>
                        <p>
                            Phasellus eget enim eu lectus 
                            faucibus vestibulum. Suspendisse 
                            sodales pellentesque elementum.
                        </p>
                    </div>
                </div>

                <div className="jane">
                    <div className="img">
                        <img src="https://www.w3schools.com/w3images/team1.jpg" />
                    </div>
                    <div className="info">
                        <h1>Jane Doe</h1>
                        <span>Designer</span>
                        <p>
                            Phasellus eget enim eu lectus 
                            faucibus vestibulum. Suspendisse 
                            sodales pellentesque elementum.
                        </p>
                    </div>
                </div>

                <div className="mike">
                    <div className="img">
                        <img src="https://www.w3schools.com/w3images/team3.jpg" />
                    </div>
                    <div className="info">
                        <h1>Mike Ross</h1>
                        <span>Architect</span>
                        <p>
                            Phasellus eget enim eu lectus 
                            faucibus vestibulum. Suspendisse 
                            sodales pellentesque elementum.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}