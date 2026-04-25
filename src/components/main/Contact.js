import "./Contact.css";

export default function Contact() {

    return (
        <div className="contact">
            <h4>Contact.</h4>
            <div id="red-line"></div>

            <p>
                Do you want us to style your home? Fill out the form and 
                fill me in with the details :)
                We love meeting new people!
            </p>

            <div className="check">
                Name
                <input type="text" />

                Email
                <input type="text" />

                Message
                <input type="text" />

                <button>Send Message</button>
            </div>
        </div>
    )
}