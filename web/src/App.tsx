import {Routes,Route} from 'react-router-dom';import Layout from './components/Layout';
import Home from './pages/Home';import Shop from './pages/Shop';import Product from './pages/Product';import Cart from './pages/Cart';import Custom from './pages/Custom';import {About,Contact} from './pages/Info';
export default function App(){return <Routes><Route element={<Layout/>}><Route path="/" element={<Home/>}/><Route path="/shop" element={<Shop/>}/><Route path="/product/:slug" element={<Product/>}/>
<Route path="/cart" element={<Cart/>}/><Route path="/custom-order" element={<Custom/>}/><Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/></Route></Routes>;}
