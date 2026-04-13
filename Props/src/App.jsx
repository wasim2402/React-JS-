import "./App.css";
import UserCard from "./components/UserCard";

function App() {
  return (
    <div className="conatiner">
      <UserCard name="Wasim" desc="Description 1" />
      <UserCard name="Sam" desc="Description 2" />
      <UserCard name="Ram" desc="Description 3" />
    </div>
  );
}

export default App;
