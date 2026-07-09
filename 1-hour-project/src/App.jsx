import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
import "./App.css";
import NavigantioBar from './NavigantioBar';
import Dashboard from './Dashboard';

function App() {
  return (
    <div style={{height:"96vh", 
      margin: "0",
      backgroundImage: 'linear-gradient(to bottom, #87CEEB, #FFFFFF)'
    }}>
      <NavigantioBar />
      <Dashboard />

    </div>
  )
}

export default App;
