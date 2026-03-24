import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.min.js'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Signup from './components/Signup'
import Signin from './components/Signin';
import MpesaPayment from './components/Mpesapayment';
import Adddevices from './components/Adddevices';
import Getdevices from './components/Getdevices';

function App() {
   return (
    <Router>
    <div className="App">
      <div className='app-header'>
        <h1 className='text-secondary bg-light'>Electrics Technology</h1>
      </div>
      {/* Links to connect the routes */}
      <nav>
        <Link to='/signup' className='btn btn-outline-primary ms-2'>Signup</Link> 
        <Link to='/signin' className='btn btn-outline-primary ms-2'>Signin</Link>
        <Link to='/adddevice' className='btn btn-outline-primary ms-2'>Add Devices</Link>
        <Link to='/' className='btn btn-outline-primary ms-2'>Get Devices</Link>
        

      </nav>
      

    
      {/* Routing the components */}
      <Routes>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/signin' element={<Signin/>}/>
        <Route path='/adddevice' element={<Adddevices/>}/>
        <Route path='/' element={<Getdevices/>}/>
        <Route path='/makepayment' element={<MpesaPayment/>}/>
      </Routes>

      
    </div>
    </Router>
  
  );
}



export default App;
