import { useState } from "react";
import "./App.css";
import Modal from "./components/Modal";

function App() {
  const [show, setShow] = useState(false);

  return (
    <div className="App">
      {!show && (
        <button onClick={() => setShow(true)} className="show">
          Show Content
        </button>
      )}

      {show && (
        <Modal onClose={() => setShow(false)} />
      )}
    </div>
  );
}

export default App;
