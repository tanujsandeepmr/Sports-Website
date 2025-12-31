import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import 'bootstrap-icons/font/bootstrap-icons.css';


// Ensure there is no extra "/Components" in the middle of the path
import Header from './components/Header';
import Hero from './components/Hero';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      
      {/* As we build more sections (About, Ministry), we just add them here */}
      <div className="py-5 text-center text-muted">
        Next: About Us Section...
      </div>
    </div>
  );
}

export default App;