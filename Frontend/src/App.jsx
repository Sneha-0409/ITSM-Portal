
// import heroImg from './assets/heroImg.png'
// import nclLogo from './assets/nclLogo.png'
// import { useState, useEffect } from 'react'
// import './App.css'
// import axios from 'axios'
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Login from './pages/LoginPage.jsx'
import Employee from './pages/Employee Dashboard files/EmployeePage.jsx';
import MyTickets from './pages/Employee Dashboard files/MyTickets.jsx';
import EmployeeLayout from './components/EmployeeLayout.jsx';
import TicketDetails from './pages/Employee Dashboard files/TicketDetails.jsx';
import CreateRequest from './pages/Employee Dashboard files/CreateRequest.jsx';
import MyAssets from './pages/Employee Dashboard files/MyAssets.jsx';
import AssetDetails from './pages/Employee Dashboard files/AssetDetails.jsx';
import KnowledgeBase from './pages/Employee Dashboard files/KnowledgeBase.jsx';
import KnowledgeArticleDetails from './pages/Employee Dashboard files/KnowledgeArticleDetails.jsx';
import Announcements from './pages/Employee Dashboard files/Announcements.jsx';
import HelpSupport from './pages/Employee Dashboard files/HelpSupport.jsx';

import AdminLayout from './components/AdminLayout.jsx';
import AdminDashboard from './pages/admin files/AdminDashboard.jsx';
import AllTickets from './pages/admin files/AllTickets.jsx';
import UserManagement from './pages/admin files/UserManagement.jsx';
import TechnicalEngineers from './pages/admin files/TechnicalEngineers.jsx';
import SLAManagement from './pages/admin files/SLAManagement.jsx';
import AdminKnowledgeBase from './pages/admin files/AdminKnowledgeBase.jsx';
import AdminAnnouncements from './pages/admin files/AdminAnnouncements.jsx';
import AuditLogs from './pages/admin files/AuditLogs.jsx';
import AdminSettings from './pages/admin files/AdminSettings.jsx';

import { AdminDataProvider } from './context/AdminDataContext.jsx';
// import { LanguageProvider } from './context/LanguageContext.jsx';

import EngineerLayout from './components/EngineerLayout.jsx';

import EngineerDashboard from './pages/engineer files/EngineerDashboard.jsx';
import EngineerTickets from './pages/engineer files/EngineerTickets.jsx';
import EngineerHistory from './pages/engineer files/EngineerHistory.jsx';
import EngineerKnowledgeBase from './pages/engineer files/EngineerKnowledgeBase.jsx';
import EngineerProfile from './pages/engineer files/EngineerProfile.jsx';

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
      <AdminDataProvider>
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

            <Route element={<AdminLayout />}>
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/tickets" element={<AllTickets />} />
              <Route path="/admin/users" element={<UserManagement />} />
              <Route path="/admin/engineers" element={<TechnicalEngineers />} />
              <Route path="/admin/sla" element={<SLAManagement />} />
              <Route path="/admin/knowledge-base" element={<AdminKnowledgeBase />} />
              <Route path="/admin/announcements" element={<AdminAnnouncements />} />
              <Route path="/admin/audit-logs" element={<AuditLogs />} />
              <Route path="/admin/settings" element={<AdminSettings />} />
            </Route>

            <Route path="/engineer" element={<EngineerLayout />}>
              <Route index element={<EngineerDashboard />} />
              <Route path="tickets" element={<EngineerTickets />} />
              <Route path="history" element={<EngineerHistory />} />
              <Route path="knowledge-base" element={<EngineerKnowledgeBase />} />
              <Route path="profile" element={<EngineerProfile />} />
            </Route>

        </Routes>
      </AdminDataProvider>
    </BrowserRouter>
  );
}

export default App
