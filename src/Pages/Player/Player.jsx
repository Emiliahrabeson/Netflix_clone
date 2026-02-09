import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import back_buttom from "../../assets/back-button.png";

import "./Player.css";

const Player = () => {
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  const nav = useNavigate();

  useEffect(() => {
    fetch(`/api/watch/${id}`)
      .then((res) => res.json())
      .then((data) => {
        const vraiMovie =
          Array.isArray(data) && data.length > 0 ? data[0] : data;
        if (vraiMovie) {
          setMovie(vraiMovie);
        }

        console.log("movie reçu :", data);
        setLoading(false);
      })
      .catch((err) => {
        console.log("erreur :", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <div className="player">Loading...</div>;
  }
  if (!movie) {
    return <div className="player">Film non trouvé</div>;
  }

  return (
    <div className="player">
      <img
        src={back_buttom}
        alt="back"
        className="retour"
        onClick={() => nav(-1)}
      />

      <video
        controls
        autoPlay
        preload="metadata"
        src={`http://localhost:3000${movie.video_url}`}
        style={{ width: "100%", maxWidth: "800px" }}
      >
        Your browse can't play this movie
      </video>
    </div>
  );
};

export default Player;
