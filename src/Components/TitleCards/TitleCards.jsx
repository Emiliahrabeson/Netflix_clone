import React, { useEffect,useRef } from "react";
import './TitleCards.css'
import { Link } from "react-router-dom";

const TitleCards = ({title,category}) => {
    const cardsRef = useRef();
    
    const cards = category || [];   //pour changer le tableau 

    console.log('Cards:',cards);

    //scroll
    const handleWheel = (e) => {
        e.preventDefault();
        cardsRef.current.scrollLeft += e.deltaY;
    }

    useEffect(() => {
        cardsRef.current.addEventListener('wheel',handleWheel);
    },[])

    return (
        <div className="titleCards">
            <h1>{title?title:"Popular on Netflix"}</h1>
            <div className="list_popular" ref={cardsRef}>
                {cards.map((card,index) => {
                    return (
                        //div 
                        <Link to={`/player/${card.id}`} className="card" key={index}>
                            <img src={card.pic} alt="" />
                        </Link>
                    )
                })}
            </div>
        </div>
    )
}

export default TitleCards
