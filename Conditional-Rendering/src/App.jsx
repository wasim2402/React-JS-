import { useState } from "react";
import LoginBtn from "./components/LoginBtn";
import LogoutBtn from "./components/LogoutBtn";

function App() {
  const [isLoggedIn, setLoggedIn] = useState(true);

  //2.ternery operator
  // return <div>{isLoggedIn ? <LogoutBtn /> : <LoginBtn />}</div>;

  //1. if-else method
  //   if (isLoggedIn) {
  //     return <LogoutBtn />;
  //   } else {
  //     return <LoginBtn />;
  //   }
}

export default App;
