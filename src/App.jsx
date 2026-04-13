import React from 'react';
import Navbar from './components/Navbar';
import Home from './Pages/Home';
import About from './Pages/About';
import Contact from './Pages/Contact';
import { BrowserRouter, Routes ,Route} from 'react-router-dom';
import Intro from './components/intro';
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
     {!showHome && <Intro/>}   {/* Only intro */}
      {showHome && <Home />}
    
    </>
   
    
  )
}

export default App;
