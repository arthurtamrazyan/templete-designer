import Contact from "./Contact";
import Designers from "./Designers";
import Packages from "./Packages";
import Services from "./Services";
import Showcase from "./Showcase";

export default function Main() {

    return (
        <div className="main">
            <h1>Interior Design</h1>

            <Showcase />
            <Services />
            <Designers />
            <Packages />
            <Contact />
            
        </div>
    )
}