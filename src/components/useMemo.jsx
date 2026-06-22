import { useState, useMemo } from 'react';

export default function App() {
  const [num, setNum] = useState(5);
  const [text, setText] = useState(""); 

  const multipliedValue = useMemo(() => {
    console.log("Math is happening!");
    return num * 100;
  }, [num]); 

  return (
    <>
      <p>Result: {multipliedValue}</p>
      <button onClick={() => setNum(num + 1)}>Change Number</button>
      <input onChange={(e) => setText(e.target.value)} placeholder="Type here" />
    </>
  );
}