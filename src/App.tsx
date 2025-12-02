import {Contact} from "./pages/Contact"
import { Products } from "./pages/Products"
import { ProductDetail } from "./pages/ProductDetail"
import { Register } from "./pages/Register"
import { Us } from "./pages/Us"
import { Login } from "./pages/Login"
import { Blog } from "./pages/Blog"
import { Layout } from "./layout/Layout"
import { Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import { Cart } from "./pages/Cart"
import Forbidden from "./pages/Forbidden"
import AdminRoute from "./components/AdminRoute"
import Admin from "./pages/Admin"

function App() {

  return (
    <>
    <Routes>
      <Route element={<Layout />}>
        <Route path="/403" element={<Forbidden/>}/>
      <Route path="/admin" element={<AdminRoute> <Admin/></AdminRoute>}/>
      
        <Route path="/" element={<Home/>} />
        <Route path="/products" element={<Products />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/us" element={<Us />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/Admin" element={<Admin />} />

      </Route>
    </Routes>
    
    </>
  )
}

export default App
