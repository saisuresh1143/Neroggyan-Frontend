import { useState, useEffect, useCallback } from "react";

import {PuffLoader} from "react-spinners";

import DoctorItem from "../DoctorItem"

import "./index.css"

const locationConstants = {
    all: "",
    hyd: "Hyderabad",
    rjy: "Rajahmundry",
    kkd: "Kakinada",
    viz: "Vizag",
    vij: "Vijayawada"
}

const apiStatusConstants = {
    initial: "INITIAL",
    loading: "LOADING",
    success: "SUCCESS",
    failure: "FAILURE",
}

const Home = () => {
    const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial);
    const [doctorsData, setDoctorsData] = useState(null);
    const [filteredDoctorsData, setFilteredDoctorsData] = useState([]);
    const [locationFilter, setLocationFilter] = useState(locationConstants.all);
    const [searchFilter, setSearchFilter] = useState("");

    const getDoctorsData = useCallback(async () => {
        setApiStatus(apiStatusConstants.loading);

        const url = "https://neroggyan-backend.onrender.com/doctors";
        const response = await fetch(url);
        if (response.ok){
            const data = await response.json();
            const updatedData = data.map(eachItem => ({
                doctorId: eachItem.doctor_id,
                name: eachItem.name, 
                specialization: eachItem.specialization, 
                education: eachItem.education, 
                imageUrl: eachItem.image_url, 
                availability: eachItem.availability, 
                experience: eachItem.experience, 
                description: eachItem.description, 
                location: eachItem.location, 
                hospitalAddress:  eachItem.hospital_address, 
                hospitalName: eachItem.hospital_name, 
                hospitalTimings: eachItem.hospital_timings
            }));

            setDoctorsData(updatedData); 
            setApiStatus(apiStatusConstants.success);
        } else{
            setApiStatus(apiStatusConstants.failure);
        }
    }, [])

    useEffect(() => {
        getDoctorsData()
    }, [getDoctorsData]);

    useEffect(() => {
        if (doctorsData){
            let filteredData = doctorsData;
                
            filteredData = filteredData.filter(eachItem => eachItem.location.includes(locationFilter));
        
            filteredData = filteredData.filter(eachItem => eachItem.name.toLocaleLowerCase().includes(searchFilter.toLocaleLowerCase()) ||
                                                           eachItem.specialization.toLocaleLowerCase().includes(searchFilter.toLocaleLowerCase()));
            setFilteredDoctorsData(filteredData);
        }
    }, [doctorsData, locationFilter,searchFilter])

    const renderLoading = () => <div className="home-loader-container">
      <PuffLoader />
    </div>

    const renderSuccess = () => (
        <div>
            <div className="home-filter-container">
                <select onChange={(event) => setLocationFilter(event.target.value)} className="location-filter">
                    <option value={locationConstants.all}>All</option>
                    <option value={locationConstants.hyd}>{locationConstants.hyd}</option>
                    <option value={locationConstants.rjy}>{locationConstants.rjy}</option>
                    <option value={locationConstants.kkd}>{locationConstants.kkd}</option>
                    <option value={locationConstants.viz}>{locationConstants.viz}</option>
                    <option value={locationConstants.vij}>{locationConstants.vij}</option>
                </select>

                <input type="search" 
                    onChange={(event) => setSearchFilter(event.target.value)}
                    placeholder="Search name or specification"
                    className="search-filter"
                />
            </div>

            <ul className="home-doctors">{filteredDoctorsData.map(eachItem => <DoctorItem key={eachItem.doctorId} doctorDetails={eachItem}/>)}</ul>
        </div>
    );

    const renderFailure = () => (
        <div className="home-failure-container">
            <img src="https://res.cloudinary.com/dxvadraky/image/upload/v1751988229/3047124_zv0f1u.jpg" alt="failure" className="home-failure-image"/>
            <h1 className="home-failure-text">Something went wrong!!!</h1>
            <button type="button" className="home-failure-button" onClick={() => getDoctorsData()}>Retry</button>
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

export default Home