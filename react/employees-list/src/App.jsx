import { useState } from "react";
import "./App.css";
import EmployeesList from "./components/EmployeesList/EmployeesList";

function App() {
  const [exists, setExists] = useState(true);
  return (
    <div>
      {exists && <EmployeesList></EmployeesList>}
      <button onClick={() => setExists(!exists)}></button>
    </div>
  );
}

export default App;
