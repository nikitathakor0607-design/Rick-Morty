import React, { useState } from "react";
import { motion } from "framer-motion";
import "../styles/CharacterCard.css";

function CharacterCard({ character, onView = () => {} }) {
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <motion.div
      className="char-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.25 }}
    >
      {/* Image Section */}
      <div className="card-image">
        {!imgLoaded && <div className="img-skeleton" />}
        <img
          src={character.image}
          alt={character.name}
          loading="lazy"
          onLoad={() => setImgLoaded(true)}
          className={imgLoaded ? "loaded" : ""}
        />
        <span className={`status-badge ${character.status.toLowerCase()}`}>
          {character.status}
        </span>
      </div>

      {/* Info */}
      <div className="card-info">
        <h3>{character.name}</h3>
        <p>{character.species}</p>
      </div>

      {/* View Details Button */}
      <div className="card-footer">
        <button onClick={() => onView(character)}>View Details</button>
      </div>
    </motion.div>
  );
}

export default React.memo(CharacterCard);
