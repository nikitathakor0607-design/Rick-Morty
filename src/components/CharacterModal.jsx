import { motion } from "framer-motion";
import "../styles/CharacterModal.css";

export default function CharacterModal({ character, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <motion.div
        className="modal"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
      >
        <img src={character.image} alt={character.name} />
        <h2>{character.name}</h2>
        <p><strong>Status:</strong> {character.status}</p>
        <p><strong>Species:</strong> {character.species}</p>
        <p><strong>Gender:</strong> {character.gender}</p>
        <p><strong>Origin:</strong> {character.origin?.name}</p>
        <p><strong>Location:</strong> {character.location?.name}</p>
        <button onClick={onClose}>Close</button>
      </motion.div>
    </div>
  );
}
