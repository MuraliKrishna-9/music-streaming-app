import React, { useEffect, useState } from "react";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:8081/api/tracks";

function TrackList() {
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch tracks");
        }
        return res.json();
      })
      .then((data) => {
        setTracks(data);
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
