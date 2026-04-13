import { useState } from "react";
import Card from "./components/card";

function App() {
  // create state
  //manage state
  //change state
  //distribute state and sync with child

  const [name, setName] = useState("");
  return (
    <div>
      <Card title="Card1" name={name} setName={setName} />
      <Card title="Card2" name={name} setName={setName} />
      <p>parent value- {name}</p>
    </div>
  );
}

export default App;
