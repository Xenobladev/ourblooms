import {Routes, Route} from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import './App.css';
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Gallery from './pages/Gallery.jsx'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import Account from './pages/Account.jsx'
import ResetPassword from './pages/ResetPassword.jsx';
import ForgotPassword from './pages/ForgotPassword.jsx'
import '../supabase/supabase.js'

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element ={<Home />}/>
        <Route path="/about" element ={<About />}/>
        <Route path="/gallery" element ={<Gallery />}/>
        <Route path="/login" element ={<Login />}/>
        <Route path="/signup" element ={<Signup />}/>
        <Route path="/account" element = {<Account />}/>
        <Route path="/reset-password" element = {<ResetPassword />}/>
        <Route path="/forgot-password" element ={<ForgotPassword />}/>
      </Routes>
    </>
  );
}

export default App;