import { useCallback, useEffect, useState } from "react";
import {useParams, useNavigate} from "react-router-dom"

import { MdLocationOn, MdClose } from "react-icons/md";

import { BsArrowLeft } from "react-icons/bs";

import { PuffLoader } from "react-spinners";

import AppointmentForm from "../AppointmentForm";

import Popup from "reactjs-popup";

import "./index.css"

const apiStatusConstants = {
    initial: "INITIAL",
    loading: "LOADING",
    success: "SUCCESS",
    failure: "FAILURE",
}

const Doctor = () => {
    const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial);
    const [doctorData, setDoctorData] = useState({});
    const navigate = useNavigate();
    const {id} = useParams();

    const getDoctorData = useCallback(async () => {
        setApiStatus(apiStatusConstants.loading);

        const url = `https://neroggyan-backend.onrender.com/doctors/${id}`;

        const response = await fetch(url);
        if (response.ok){
            const data = await response.json();
            
            const updatedData = {
                doctorId: data.doctor_id,
                name: data.name, 
                specialization: data.specialization, 
                education: data.education, 
                imageUrl: data.image_url, 
                availability: data.availability, 
                experience: data.experience, 
                description: data.description, 
                location: data.location, 
                hospitalAddress:  data.hospital_address, 
                hospitalName: data.hospital_name, 
                hospitalTimings: JSON.parse(data.hospital_timings)
            }

            setDoctorData(updatedData)
            setApiStatus(apiStatusConstants.success);
        }else{
            setApiStatus(apiStatusConstants.failure);
        }

    }, [id])

    useEffect(() => {
        getDoctorData()
    }, [getDoctorData])

    const backToHome = () => {
        
        navigate(-1);
    }

    const renderLoading = () => <div className="doctor-loader-container">
      <PuffLoader />
    </div>;

    const renderSuccess = () => (
            <div className="doctor-main-container">
                <button type="button" onClick={backToHome} className="go-back-button">
                    <BsArrowLeft className="go-back-icon"/>
                </button>

                <div className="doctor-details-container">
                    <div className="doctor-image-container">
                        <img src={doctorData.imageUrl} alt={doctorData.name} className="doctor-image"/>
                    </div>

                    <div className="doctor-container">
                        <h1 className="doctor-name">{doctorData.name}</h1>
                        <p className="doctor-specialization">{doctorData.specialization}</p>
                        <p className="doctor-education">{doctorData.education}</p>
                        <p className="doctor-experience">{doctorData.experience} years experience</p>

                        <div className="doctor-location-container">
                            <MdLocationOn className="doctor-location-icon" />
                            <p className="doctor-location">{doctorData.location}</p>
                        </div>
                        <p className="hospital-address"><span className="doctor-subheading">Address:</span> &nbsp;&nbsp; {doctorData.hospitalAddress}</p> {/*&nbsp is for multiple spaces */}
                        <p className="hospital-name"><span className="doctor-subheading">Hospital Name:</span> &nbsp;&nbsp; {doctorData.hospitalName}</p>

                        <p className="doctor-description"><span className="doctor-subheading">Description:</span> &nbsp;&nbsp; {doctorData.description}</p>

                        <p className="doctor-availabilty">Availability:</p>
                        {doctorData.availability === "Available Today" ? 
                            <ul className="available-slots-container">{doctorData.hospitalTimings.map((eachItem, index) => <li key={index} className="available-slots">{eachItem}</li>)}</ul>
                        : 
                            <p className="not-available">Not available</p>
                        }

                        <Popup 
                            modal
                            trigger={<button type="button" className="doctor-appointment-button" disabled={doctorData.availability !== "Available Today"}>Book Appointment</button>}
                            overlayStyle={{ background: 'rgba(0, 0, 0, 0.5)' }}
                        >{ close => (
                            <>
                                <div className="popup-container">
                                    <div className="close-button-container">
                                        <button
                                            type="button"
                                            className="trigger-button"
                                            onClick={() => close()}
                                            >
                                            <MdClose />
                                        </button>
                                    </div>
                                    <AppointmentForm timeDetails={doctorData.hospitalTimings}/>
                                </div>
                            </>
                           )
                         }
                        </Popup>
                        
                    </div>
                </div>
            </div>
    );

    const renderFailure = () => (
        <div className="home-failure-container">
            <img src="https://res.cloudinary.com/dxvadraky/image/upload/v1751988229/3047124_zv0f1u.jpg" alt="failure" className="home-failure-image"/>
            <h1 className="home-failure-text">Something went wrong!!!</h1>
            <button type="button" className="home-failure-button" onClick={() => getDoctorData()}>Retry</button>
        </div>
    );

    const renderViews = () => {
        switch (apiStatus){
            case apiStatusConstants.loading:
                return renderLoading();
            case apiStatusConstants.success:
                return renderSuccess();
            case apiStatusConstants.failure:
                return renderFailure();
            default:
                return null;
        }
    }

    return <div>{renderViews()}</div>
}

export default Doctor