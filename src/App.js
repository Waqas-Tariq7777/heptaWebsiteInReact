import { Routes, Route } from "react-router-dom";
import Home from './pages/home';
import About from './pages/about';
import Hotel from './pages/hotels';
import Gallery from './pages/gallery';
import News from './pages/News';
import Contact from './pages/contact';
function App() {
  return (
    <div className="App">   
    <Routes>
      <Route path="/" element={<Home />} /> 
      <Route path="/About" element={<About />}/>
      <Route path="/Hotel" element={<Hotel />}/>
      <Route path="/Gallery" element={<Gallery />}/>
       <Route path="/News" element={<News />}/>
       <Route path="/Contact" element={<Contact />}/>
    </Routes>
    </div>
  );
}

export default App;
