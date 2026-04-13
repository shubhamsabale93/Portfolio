import React from 'react';
import Navbar from './components/Navbar';
import Home from './Pages/Home';
import About from './Pages/About';
import Contact from './Pages/Contact';
import { BrowserRouter, Routes ,Route} from 'react-router-dom';
import Introuce from './components/Introduce.jsx';
import { useState,useEffect } from 'react';
function App() {


  const [showHome, setShowHome] = useState(false);

  useEffect(() => {
    
    const timer = setTimeout(() => {
      setShowHome(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
     {!showHome && <Introuce/>}   {/* Only intro */}
      {showHome && <Home />}
    
    </>
   
    
  )
}

export default App;
