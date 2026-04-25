import "./Packages.css";

export default function Packages() {

    return (
        <div className="packages">
            <h4>Packages.</h4>
            <div id="red-line"></div>

            <p>
                Some text our prices. Lorem ipsum consectetur 
                adipiscing elit, sed do eiusmod tempor incididunt 
                ut labore et dolore magna aliqua. Ut enim ad minim 
                veniam, quis nostrud exercitation ullamco laboris 
                nisi ut aliquip ex ea commodo consequat. 
                Duis aute irure
            </p>

            <div className="bundle">
                <div className="basic">
                    <div id="hedBasic">Basic</div>
                    <div>Floorplanning</div>
                    <div>10 hours support</div>
                    <div>Photography</div>
                    <div>20% furniture discount</div>
                    <div>Good deals</div>
                    <div id="price">
                        $ 199 <br/> 
                        <span>per room</span>
                    </div>
                    <div className="btnBasic">
                        <button>Sign Up</button>
                    </div>
                </div>

                <div className="pro">
                    <div id="hedPro">Pro</div>
                    <div>Floorplanning</div>
                    <div>50 hours support</div>
                    <div>Photography</div>
                    <div>50% furniture discount</div>
                    <div>GREAT deals</div>
                    <div id="price">
                        $ 249 <br/>
                        <span>per room</span>
                    </div>
                    <div className="btnPro">
                        <button>Sign Up</button>
                    </div>
                </div>
            </div>
        </div>
    )
}