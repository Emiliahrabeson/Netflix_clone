//tsy mandeh,,,movie_id introuvable

import React, { useEffect, useState } from "react";
import './Player.css'
import back_buttom from '../../assets/back-button.png'
import { useNavigate, useParams } from "react-router-dom";

const Player = () => {
    const {id} = useParams();  
    const nav = useNavigate()
    
    const [apiData,setApiData] = useState({
        name:"",
        id:"",
        key:"",
        type:"",
        published_at:""
    })

    const url = `https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`;
    const options = {
        method: 'GET',
        headers: {
            accept: 'application/json',
            Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkZDljNjZmMjg4MmM5YzE0YTRmZDNmMDMxZmMxNzRmZCIsIm5iZiI6MTc1NzUyNzg4MS41MzYsInN1YiI6IjY4YzFiZjQ5OThjMTdlYTg2ZDA2YWVkYyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.r2hdC45xQ9lvLp-MTQot-cUbx5p9M9gX0JgutG4E4NU'
        }
    };
    
    useEffect(() => {
        fetch(url, options)
        .then(res => res.json())
        .then(res => setApiData(res.results[0]))
        .catch(err => console.error(err));
    }, [])
    

    return (
        <div className="player">
            <img src={back_buttom} alt="back" onClick={() => nav(-1)} />
            <iframe width='90%' height='90%' src={`https://www.youtube.com/embed/${apiData.key}`} title="trailer" allowFullScreen></iframe>
            <div className="player_info">
                <p>{apiData.published_at}</p>
                <p>{apiData.name}</p>
                <p>{apiData.type}</p>
                <p>{apiData.id}</p>
            </div>
        
        </div>
    )
}

export default Player;

