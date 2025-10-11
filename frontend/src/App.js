import React, { useState } from "react";
import TrackList from "./components/TrackList";
import Login from "./components/Login";

function App() {
  const [authed, setAuthed] = useState(!!localStorage.getItem('token'));
  return (
    <div>
      <h1>Music Streaming App</h1>
      {!authed ? (
        <Login onLogin={() => setAuthed(true)} />
      ) : (
        <>
          <button onClick={() => { localStorage.removeItem('token'); setAuthed(false); }}>Logout</button>
          <TrackList />
        </>
      )}
    </div>
  );
}

export default App;
