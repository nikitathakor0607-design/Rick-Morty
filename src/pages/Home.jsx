import "../styles/home.css";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1>Rick & Morty Info App</h1>
          <p>
            Explore the multiverse of Rick and Morty. Discover characters,
            episodes, and track who’s alive or dead — all in one place.
          </p>

          <button
            className="hero-btn"
            onClick={() => navigate("/characters")}
          >
            Explore Now
          </button>
        </motion.div>

        <motion.img
          src="https://rickandmortyapi.com/api/character/avatar/1.jpeg"
          alt="Rick and Morty"
          className="hero-img"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        />
      </section>

      {/* Info Section */}
      <section className="info">
        <h2>What You Can Explore</h2>

        <div className="cards">
          <div className="card">
            <h3>🧬 Characters</h3>
            <p>
              Browse all Rick & Morty characters with images, species,
              status, and origin details.
            </p>
          </div>

          <div className="card">
            <h3>📺 Episodes</h3>
            <p>
              View all episodes with air dates, episode codes, and character
              appearances.
            </p>
          </div>

          <div className="card">
            <h3>❤️ Alive / Dead</h3>
            <p>
              Instantly check which characters are alive, dead, or unknown
              in the multiverse.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
