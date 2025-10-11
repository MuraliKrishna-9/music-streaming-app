import React, { useEffect, useState } from "react";
import api from "../services/api";

function TrackList() {
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/tracks")
      .then((res) => {
        setTracks(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching tracks:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading tracks...</p>;
  if (!tracks.length) return <p>No tracks found 🎶</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>🎵 Track List</h2>
      <ul>
        {tracks.map((track) => (
          <li key={track.id}>
            <strong>{track.title}</strong> — {track.artist}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TrackList;
