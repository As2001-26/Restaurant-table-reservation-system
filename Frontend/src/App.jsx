import React from 'react'
import "./App.css";
import {BrowserRouter as Router, Routes, Route} from "react-router-dom"
import { Toaster } from "react-hot-toast";
import Home from '../Home';
import Success from '../Success';
import NotFound from '../NotFound';
const App = () => {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Home/>}/>
         <Route path='/success' element={<Success/>}/>
          <Route path='*' element={<NotFound/>}/>
      </Routes>
      <Toaster/>
    </Router>
  )
}

export default App
