import { useEffect, useState } from "react";
import { fetchCharacters } from "../api";
import CharacterCard from "../components/CharacterCard";
import CharacterModal from "../components/CharacterModal";
import Loader from "../components/Loader";
import "../styles/characters.css";

export default function Characters() {
  const [chars, setChars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedChar, setSelectedChar] = useState(null);

  useEffect(() => {
    fetchCharacters()
      .then((data) => {
        setChars(data.results);
        setLoading(false);
      })
      .catch(console.error);
  }, []);

  const handleViewDetails = (character) => {
    setSelectedChar(character);
  };

  const closeModal = () => {
    setSelectedChar(null);
  };

  return (
    <div className="characters-page">
      {loading ? (
        <Loader />
      ) : (
        <div className="characters-grid">
          {chars.map((c) => (
            <CharacterCard
              key={c.id}
              character={c}
              onView={handleViewDetails}
            />
          ))}
        </div>
      )}

      {selectedChar && (
        <CharacterModal
          character={selectedChar}
          onClose={closeModal}
        />
      )}
    </div>
  );
}
