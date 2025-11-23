import React, { createContext, useState } from 'react'
import CompB from './CompB'

export const ThemeContext = createContext();

function CompA() {
  const [theme, setTheme] = useState(true);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <CompB />
    </ThemeContext.Provider>
  );
}

export default CompA;
