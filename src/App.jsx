import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import BlogPost from "./pages/BlogPost";
import Footer from "./components/Footer";

function App() {
  return (
    <BrowserRouter>
    <div className="flex flex-col min-h-screen"> 
       <Navbar />
      
      <main className="flex-1">    
        {/* App routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/post/:id" element={<BlogPost />} />
        </Routes>  
      </main>
    

       <Footer/>  
      
      </div>
    </BrowserRouter>
  );
}

export default App;
