import React, { useEffect,useRef } from "react";
import './TitleCards.css'
import { Link } from "react-router-dom";

const TitleCards = ({title,category}) => {
    const cardsRef = useRef();

    const cards = category || [];

    console.log('Cards:',cards);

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
