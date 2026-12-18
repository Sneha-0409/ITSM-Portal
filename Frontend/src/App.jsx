
// import heroImg from './assets/heroImg.png'
// import nclLogo from './assets/nclLogo.png'
// import { useState, useEffect } from 'react'
// import './App.css'
// import axios from 'axios'
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Login from './pages/LoginPage.jsx'
import Employee from './pages/EmployeePage.jsx';
import MyTickets from './pages/MyTickets.jsx';
import EmployeeLayout from './components/EmployeeLayout.jsx';

// function App() {
//   const [userAuthentication, setUserAuthentication] = useState([])

//   useEffect(() => {
//     axios.get('/api/userAuthentication')
//       .then((response) => {
//         console.log("Backend response:", response.data)
//         setUserAuthentication(response.data)
//       }).catch((error) => {
//         console.log(error)
//       })
//   }, [])

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

      <Route element={<EmployeeLayout />}>
        <Route path="/employee" element={<Employee />} />
        <Route path="/my-tickets" element={<MyTickets />} />
      </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App
