import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import our new layout components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Scholarships from './pages/Scholarships';

// Import our Page components
import Home from './pages/Home';
import About from './pages/About';
import GetInvolved from './pages/GetInvolved';

// Temporary placeholders for the remaining pages


function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col font-sans bg-slate-50">
        <Navbar />
        
        {/* Main Content Area */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/scholarships" element={<Scholarships />} />
            <Route path="/about" element={<About />} />
            <Route path="/get-involved" element={<GetInvolved />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;