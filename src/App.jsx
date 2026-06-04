import React, { useEffect, useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from "./assets/pages/Home"
import About from "./assets/pages/About"
import Service from "./assets/pages/Service"
import Gallery from "./assets/pages/Gallery"
import Product from "./assets/pages/Product"
import Contact from "./assets/pages/Contact"

function App() {
  return (
    <>
      <nav>
        <div>
          <h1 className='logo'>AKEJU</h1>
        </div>
        <ul>
          <li><Link to="/" className="">HOME</Link></li>
          <li><Link to="/about" className={location.pathname == "/about" ? "active" : ""}>ABOUT</Link></li>
          <li><Link to="/service" className={location.pathname == "/service" ? "active" : ""}>SERVICES</Link></li>
          <li><Link to="/product" className={location.pathname == "/product" ? "active" : ""}>PRODUCTS</Link></li>
          <li><Link to="/gallery" className={location.pathname == "/gallery" ? "active" : ""}>GALLERY</Link></li>
        </ul>
        <div>
          <button><Link to="/contact">CONTACT US</Link></button>
        </div>
      </nav>


      <div>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/service' element={<Service />} />
          <Route path='/gallery' element={<Gallery />} />
          <Route path='/product' element={<Product />} />
          <Route path='/contact' element={<Contact />} />
        </Routes>
      </div>
    </>
  )
}



export default App


// import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
// import ProductsPage from "./assets/ProductsPage";
// import CartPage from "./assets/CartPage";
// // import AccountPage from "./assets/AccountPage";
// import { CartProvider } from "./assets/CartContext";

// function App() {
//   return (
//     <CartProvider>
//       <Router>
//         <nav className="p-4 bg-gray-800 text-white flex gap-4">
//           <Link to="/">Products</Link>
//           <Link to="/cart">Cart</Link>
//           {/* <Link to="/account">Account</Link> */}
//         </nav>
//         <Routes>
//           <Route path="/" element={<ProductsPage />} />
//           <Route path="/cart" element={<CartPage />} />
//           {/* <Route path="/account" element={<AccountPage />} /> */}
//         </Routes>
//       </Router>
//     </CartProvider>
//   );
// }

// export default App;
