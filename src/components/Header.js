import { useState } from "react"
import "./Header.css"

export default function Header() {
    const [open, setOpen] = useState(false);

    return (
        <div className="header">

            <div className="menu-btn" onClick={() => 
                setOpen(!open)}> ≡ 
            </div>

            <div className="company-name">
                <h2>MoodCraft  interior</h2>
            </div>

            <div className="menu-desktop">
                <div>Home</div>
                <div>Showcase</div>
                <div>Service</div>
                <div>Designers</div>
                <div>Packages</div>
                <div>Contact</div>
            </div>

            {open && (
        <div className="menu-mobile">
          <div>Home</div>
          <div>Showcase</div>
          <div>Service</div>
          <div>Designers</div>
          <div>Packages</div>
          <div>Contact</div>
        </div>
      )}
        </div>
    )
}