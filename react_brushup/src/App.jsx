import React from "react";
import Greeting from "./components/Greeting";
import Profile from "./components/Profile";
import Counter from "./components/Counter";
import Timer from "./components/Timer";

function App() {
  return (
    <div>
      <Greeting name="Alice" />
      <Profile
        firstName="Johnte"
        lastName="Fresh"
        age={30}
        bio="A software developer from NY."
      />
      <Counter />
      <Timer />
    </div>
  );
}

export default App;
