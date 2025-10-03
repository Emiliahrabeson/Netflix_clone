import React from "react";
import './Homes.css'
import Navbar from '../../Components/Navbar/Navbar'
import Footer from "../../Components/Footer/Footer";
import protector_img from '../../assets/protector.jpg'
import protector_title from '../../assets/protector_title.png'
// import netflix_logo from '../../assets/netflix_logo.png'
import play_icon from '../../assets/play_icon.png'
import info_icon from '../../assets/info_icon.png'
import TitleCards from "../../Components/TitleCards/TitleCards";
import data_image from "../../assets/cards/cards_data";
import data_image2 from "../../assets/cards/cards_data2";
import data_image3 from "../../assets/cards/cards_data3";


const Home = () => {
    return (
        <div className="home">
            <Navbar/>
            <div className="protector">
                <img src={protector_img} alt="" className="protector_img"/>
                <div className="protector_text">
                    {/* <img src={netflix_logo} alt="" className="netflix_logo" /> */}
                    <img src={protector_title} alt="" className="caption_img"/>
                    <p className="texte">Discovering his ties to a secret ancient order,
                        a young man living in modern Istanbul embarks on a quest
                        to save the city from an immortal enemy</p>
                    <div className="bouton_protect">
                        <button className="play_btn">
                            <img src={play_icon} alt="" className="play_ic"/>
                            Play
                        </button>
                        <button className="info_btn">
                            <img src={info_icon} alt="" className="info_ic"/>
                            More info
                        </button>
                    </div>
                </div>
            </div>
            <TitleCards title={"Popular on Netflix"} category={data_image}/>

            <div className="more_list">
                <TitleCards title={"Blockbuster movies"} category={data_image2} />
                <TitleCards title={"Only on Netflix"} category={data_image3}/>
                
            </div>
            <Footer/>
        </div>
    )
}

export default Home
