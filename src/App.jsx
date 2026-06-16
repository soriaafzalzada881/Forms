import { useState } from "react";
import "./App.css";
import Form from "./schema-validation/Form";
import Form2 from "./schema-validation/Form2";
function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Form2 />
      <Form />
    </>
  );
}

export default App;
