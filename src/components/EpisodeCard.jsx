export default function EpisodeCard({ episode }) {
  return (
    <div className="episode-card">
      <h3 className="episode-title">{episode.name}</h3>

      <div className="episode-info">
        <p>
          <span>Code:</span> {episode.episode}
        </p>

        <p>
          <span>Air Date:</span> {episode.air_date}
        </p>
      </div>
    </div>
  );
}
