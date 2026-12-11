import { Link } from "react-router-dom"
import SEOHead from "../../components/SEOHead/SEOHead"
import { publicUrl } from "../../utils/publicUrl"
import "../page.scss"
import "./booking-confirmation.scss"
import { PHONE_HREF } from "../FAQs/faqData"
import { useNewTabOnDesktop } from "../../utils/useMediaQuery"

const EMAIL = 'swssdesk@gmail.com'
const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Studio+Within+Salon+5720+N+Western+Ave+Chicago+IL+60659'

const BookingConfirmed = () => {
    const newTab = useNewTabOnDesktop()
    return (
        <div className="page" id="bookingConfirmation">
            <SEOHead title="Booking Confirmation" noIndex />
            <div className="booking-intro">
                <h1 className="booking-title">Thanks for booking with us</h1>
                <p className="booking-subtitle">Your appointment is confirmed. A confirmation email is on its way.</p>
            </div>
            <div className="booking-row">
                <img src={publicUrl('/images/meet_the_team/pugs_cropped.webp')} alt="" />
                <div className="contact">
                    <h2 className="contact__title">Finding us</h2>
                    <div className="contact__details">
                        <address>
                            <a href={MAPS_URL} {...newTab}>
                                5720 N Western Ave<br />Chicago, IL 60659
                            </a>
                            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                            <span className="contact__phone">
                                <a href={PHONE_HREF}>773-348-9323</a>
                                <span>call or text</span>
                            </span>
                        </address>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default BookingConfirmed
