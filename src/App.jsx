import { useState } from "react";
import "./App.css";

function App() {
  const [display, setDisplay] = useState(false);
  return (
    <>
      <p>Hi</p>
      <button
        onClick={() => {
          setDisplay(!display);
        }}
      >
        Save
      </button>

      {display && (
        <>
          <h3>Welcome to the Application </h3>
          <img
            src="https://imgs.search.brave.com/SvFq2Ld2oL2NdsGmO0TX-4FZf1CNXNFys43a8DLDwP0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4z/LmVtb2ppLmdnL3Vu/aWNvZGUvZmFjZWJv/b2svZmlyZS5wbmc"
            alt="Fire"
          />
        </>
      )}
    </>
  );
}

export default App;
