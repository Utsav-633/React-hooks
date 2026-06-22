import { useRef } from 'react';

export default function App() {
  const inputRef = useRef(null);

  const handleFocus = () => {
    inputRef.current.focus(); 
  };

  return (
    <>
      <input ref={inputRef} placeholder="I am an input" />
      <button onClick={handleFocus}>Focus the input</button>
    </>
  );
}