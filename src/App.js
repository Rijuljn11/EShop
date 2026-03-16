import logo from './logo.svg';
import './App.css';
import HomePage from './Pages/HomePage';
import ProductsPage from './Pages/ProductsPage';
import ProductDetailPage from './Pages/ProductDetailPage';
import { BrowserRouter as Router , Routes , Route } from 'react-router-dom';
import ContactPage from './Pages/ContactPage';
import AboutPage from './Pages/AboutPage';
import LoginPage from './Pages/LoginPage';
import RegistrationPage from './Pages/RegistrationPage';



function App() {
  return (
    
    
    <Router> 
      <Routes>
  
  <Route path="/home" element= {<HomePage />} />
  <Route path ="/products" element={<ProductsPage />} />
  <Route path= "products/:id" element={<ProductDetailPage/>} />
  <Route path= "/contact" element ={<ContactPage />} />
   <Route path= "/about" element ={<AboutPage />} />
   <Route path= "/" element ={<LoginPage />} />
   <Route path= "/register" element ={<RegistrationPage/>} />

   </Routes>
  </Router>
 

  );
}

export default App;
