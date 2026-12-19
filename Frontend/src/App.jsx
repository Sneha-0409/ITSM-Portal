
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
import TicketDetails from './pages/TicketDetails.jsx';
import CreateRequest from './pages/CreateRequest.jsx';
import MyAssets from './pages/MyAssets.jsx';
import AssetDetails from './pages/AssetDetails.jsx';
import KnowledgeBase from './pages/KnowledgeBase.jsx';
import KnowledgeArticleDetails from './pages/KnowledgeArticleDetails.jsx';
import Announcements from './pages/Announcements.jsx';
import HelpSupport from './pages/HelpSupport.jsx';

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
          <Route path="/my-tickets/:ticketId" element={<TicketDetails />} />
          <Route path="/create-request" element={<CreateRequest />} />
          <Route path="/my-assets" element={<MyAssets />} />
          <Route path="/my-assets/:assetId" element={<AssetDetails />} />
          <Route path="/knowledge-base" element={<KnowledgeBase />} />
          <Route
            path="/knowledge-base/:articleId"
            element={<KnowledgeArticleDetails />}
          />
          <Route path="/announcements" element={<Announcements />} />
          <Route path="/help-support" element={<HelpSupport />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App
