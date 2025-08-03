import { useState } from "react"

import "./index.css"

const AppointmentForm = (props) => {
    const {timeDetails} = props;

    const [patientName, setPatientName] = useState("");
    const [email, setEmail] = useState("");
    const [desiredTime, setDesiredTime] = useState(timeDetails[0] || "");
    const [isSubmitted, setIsSubmitted] = useState(false);

    const appointmentSubmit = (event) => {
        event.preventDefault();
        if (patientName !== "" && email !== "" && desiredTime !== ""){
            setIsSubmitted(true);
        }
    }

    return (
        <>{!isSubmitted ? 
            <form onSubmit={appointmentSubmit} className="form-container">
                <label htmlFor="name" className="form-label">Patient Name</label>
                <input id="name" type="text" onChange={event => setPatientName(event.target.value)} className="form-input" />

                <label htmlFor="email" className="form-label">Email</label>
                <input id="email" type="text" onChange={event => setEmail(event.target.value)} className="form-input"/>

                <label htmlFor="time" className="form-label">Desired Time</label>
                <select id="time" onChange={event => setDesiredTime(event.target.value)} className="form-input">
                    {timeDetails.map((eachItem, index) => <option key={index} value={eachItem}>{eachItem}</option>)}
                </select>

                <button type="submit" className="form-submit-button">Submit</button>
            </form>
        :
            <div className="confimation-container">
                <img className="confirmation-image" src="https://media.istockphoto.com/id/1278801008/vector/calendar-and-check-mark-vector-icon.jpg?s=612x612&w=0&k=20&c=mb3TThoC0BJiFFB3JcwMPkTZULhSn5osrHK3o3gDUxg=" alt="booked"/>
                <h1 className="confirmation-heading">Appointment Confirmed!</h1>
                <p className="confirmation-text">
                    Thank you, {patientName}.<br />
                    We'll reach out to you at {email} for your slot at {desiredTime}.
                </p>
            </div>
        }</>
    )
}

export default AppointmentForm