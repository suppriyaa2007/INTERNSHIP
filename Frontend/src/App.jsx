import './App.css';
import Register from './components/Register';
import Count from './components/Count';
import About from './pages/About';
import Products from './pages/Product';
import ProductDetails from './pages/ProductDetails';
import Contact from './pages/Contact';
import Service from './pages/Service';
import Navbar from './pages/Navbar';
import { Route, Routes } from 'react-router-dom';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <main className="app-container">
              <Register />
              <Count />
            </main>
          }
        />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route
          path="/productDetails/:id"
          element={<ProductDetails />}
        />
        <Route path="/contact" element={<Contact />} />
        <Route path="/service" element={<Service />} />
      </Routes>
    </>
  );
}

export default App;
