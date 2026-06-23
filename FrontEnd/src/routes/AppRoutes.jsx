import { Route, Routes } from "react-router-dom";
import Shopery from "../pages/Home/Shop";
import ProductDetail from "../pages/ProductsDetails/ProductDetail";
import Login from "../pages/Login/login";
import Register from "../pages/Register/register";
import AdminDashboard from "../pages/Admin/AdminDashboard";
import AboutUs from "../pages/About/AboutUs";
import ContactUs from "../pages/Contact/ContactUs";
import OrderHistory from "../pages/OrderHistory/OrderHistory";

export default function AppRoutes(){

    return(
        
        <Routes>

            <Route path="/" element= {<Shopery/>}/>
            <Route path="products/detail/:id" element ={<ProductDetail/>}/>
           <Route path="/login" element ={<Login/>}/>
           <Route path="/register" element ={<Register/>}/>
           <Route path="/admin" element ={<AdminDashboard/>}/>
           <Route path="/about" element ={<AboutUs/>}/>
           <Route path="/contact" element ={<ContactUs/>}/>
           <Route path="/orders" element ={<OrderHistory/>}/>

        </Routes>
    );
}