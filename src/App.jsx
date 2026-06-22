import React from 'react';
import ContextTask from './components/useContext';
import RefTask from './components/useRef';
import MemoTask from './components/useMemo';
import CallbackTask from './components/useCallback';


export default function App() {
  return (
    <div style={{ fontFamily: 'sans-serif', maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h3>Advanced React Hooks Assignment</h3>
      <hr />

      {/* Task 1: useContext */}
      <section style={{ marginBottom: '40px' }}>
        <ContextTask />
      </section>
      <hr />

      {/* Task 2: useRef */}
      <section style={{ marginBottom: '40px' }}>
        <RefTask />
      </section>
      <hr />

      {/* Task 3: useMemo */}
      <section style={{ marginBottom: '40px' }}>
        <MemoTask />
      </section>
      <hr />

      {/* Task 4: useCallback */}
      <section style={{ marginBottom: '40px' }}>
        <CallbackTask />
      </section>
    </div>
  );
}