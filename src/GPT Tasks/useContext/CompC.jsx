import React, { useContext } from 'react'
import { ThemeContext } from './CompA'

function CompC() {
  const { theme, setTheme } = useContext(ThemeContext);

  const bg = theme ? '#fff' : '#111';
  const text = theme ? '#111' : '#fff';

  return (
    <div
      style={{
        backgroundColor: bg,
        color: text,
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <p>Current Theme: {theme ? 'Light' : 'Dark'}</p>
      <button onClick={() => setTheme((t) => !t)}>
        Toggle Theme
      </button>
    </div>
  );
}

export default CompC;
