import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import play_icon from "../../assets/play_icon.png";
import "./Details.css";

const Details = ({ film, onClose }) => {
  const [info, setInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const id = film.id;
  console.log("film id:", id);
  // let details = null;

  const navigate = useNavigate();

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      fetch(`/api/mvDetails?id=${id}`)
        .then((res) => res.json())
        .then((data) => {
          const details =
            Array.isArray(data) && data.length > 0 ? data[0] : data;

          if (details) {
            setInfo(details);
          }
          setLoading(false);
        });
    };

    fetchDetails();
  }, [id]);

  const handlePlay = () => {
    if (!info) return;
    onClose();
    navigate(`/watch/${info.id}`);
  };

  if (loading) {
    return <div className="player">Loading...</div>;
  }
  if (!film) {
    return <div className="player">Film non trouvé</div>;
  }

  return (
    <div className="film_details" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <img
          className="filmImageOnDetail"
          src={`http://localhost:3000${info.image_path}`}
          alt="image introuvable"
        />
        <div className="film_info">
          <h1 className="title">{info.title}</h1>
          <button className="play_btn" onClick={handlePlay}>
            <img src={play_icon} alt="" className="play_ic" />
            Play
          </button>
          <p>{info.description || "N/A"}</p>
          <p>années : {info.release_year}</p>
          <p>Créé le : {info.created_at}</p>
        </div>
        <button className="close-btn" onClick={onClose}>
          x
        </button>
      </div>
    </div>
  );
};

export default Details;
