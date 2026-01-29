import "../styles/episodes.css";
import { useEffect, useState } from "react";
import { fetchEpisodes } from "../api";
import EpisodeCard from "../components/EpisodeCard";
import Loader from "../components/Loader";

export default function Episodes() {
  const [eps, setEps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEpisodes()
      .then((data) => {
        setEps(data.results);
        setLoading(false);
      })
      .catch(console.error);
  }, []);

  return (
    <div className="episodes-page">
      {loading ? (
        <Loader />
      ) : (
        <div className="episodes-grid">
          {eps.map((e) => (
            <EpisodeCard key={e.id} episode={e} />
          ))}
        </div>
      )}
    </div>
  );
}
