import "./Header.css"

export default function Header() {

    return (
        <div className="header">
            <div className="company-name">
                <h2>MoodCraft <br/> interior</h2>
            </div>

            <div className="menu">
                <div>Home</div>
                <div>Showcase</div>
                <div>Service</div>
                <div>Designers</div>
                <div>Packages</div>
                <div>Contact</div>
            </div>
        </div>
    )
}