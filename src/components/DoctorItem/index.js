import { Link } from "react-router-dom"

import { MdLocationOn } from "react-icons/md";


import "./index.css"

const DoctorItem = (props) => {
    const {doctorDetails} = props
    const {doctorId, name, imageUrl, location, specialization,experience, availability} = doctorDetails

    return <li className="doctor-item">
                <div className="doctor-item-image-container">
                    <img className="doctor-item-image" src={imageUrl} alt={name}/>
                </div>

                <h1 className="doctor-item-name">{name}</h1>

                <div>  
                    <p className="doctor-item-specialization">{specialization}<br/><br/> {experience} years</p>
                    <div className="doctor-item-location-container">
                        <MdLocationOn className="doctor-item-location-icon" />
                        <p className="doctor-item-location">{location}</p>
                    </div>
                    
                </div>

                <p className="doctor-item-availability">{availability}</p>

                <Link to={`/${doctorId}`} className="links">
                    <div className="doctor-item-button-container">
                        <button type="button" className="doctor-item-button">More Details</button>
                    </div>
                </Link>
            </li>
}

export default DoctorItem