import "./App.css";
import { Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import About from "./pages/About";
import Portfolio from "./pages/Portfolio";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import Blog from "./pages/Blog";
import BlogDetail from "./pages/BlogDetail";
import BlogAdmin from "./pages/BlogAdmin";
import Footer from "./components/Footer";
import AIChat from "./section/AIChat";

function App() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/blog/admin");

  return (
    <div>
      {!isAdminRoute && <Navbar />}
      {!isAdminRoute && <AIChat />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/admin" element={<BlogAdmin />} />
        <Route path="/blog/:slug" element={<BlogDetail />} />
        <Route
          path={"*"}
          element={
            <div>
              <h1>Page not found</h1>
            </div>
          }
        />
      </Routes>
      {!isAdminRoute && <Footer />}
    </div>
  );
}

export default App;
