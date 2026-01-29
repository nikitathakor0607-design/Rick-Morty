import { useEffect, useState } from "react";
import { fetchCharacters } from "../api";
import CharacterCard from "../components/CharacterCard";
import CharacterModal from "../components/CharacterModal";
import Loader from "../components/Loader";
// import "../styles/alivedead.css";

export default function AliveDead() {
  const [alive, setAlive] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedChar, setSelectedChar] = useState(null);

  useEffect(() => {
    fetchCharacters()
      .then((data) => {
        // Alive + Unknown (Not Dead)
        setAlive(data.results.filter((c) => c.status !== "Dead"));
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
    <div className="aliveDead-page">
      {loading ? (
        <Loader />
      ) : (
        <div className="aliveDead-grid">
          {alive.map((c) => (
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
