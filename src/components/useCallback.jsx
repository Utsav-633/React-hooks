import { useState, useCallback, memo } from 'react';

const Child = memo(({ onLog }) => {
  console.log("Child Rendered!");
  return <button onClick={onLog}>Log Hello</button>;
});

export default function App() {
  const [text, setText] = useState("");

  const logMessage = useCallback(() => {
    console.log("Hello!");
  }, []);

  return (
    <>
      <input onChange={(e) => setText(e.target.value)} placeholder="Type here" />
      <Child onLog={logMessage} />
    </>
  );
}