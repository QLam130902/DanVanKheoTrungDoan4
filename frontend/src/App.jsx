import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import CreatePost from './pages/CreatePost'
import PostDetail from './pages/PostDetail'
import SubmitRequest from './pages/SubmitRequest'
import OfficerDashboard from './pages/OfficerDashboard'
import AdminDashboard from './pages/AdminDashboard'
import EditPost from './pages/EditPost'
import ManageRequests from './pages/ManageRequests'
import RequestDetails from './pages/RequestDetails'
import LocalityHistory from './pages/LocalityHistory'
import './index.css'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/create-post" element={<CreatePost />} />
        <Route path="/edit-post/:id" element={<EditPost />} />
        <Route path="/posts/:id" element={<PostDetail />} />
        <Route path="/submit-request" element={<SubmitRequest />} />
        <Route path="/admin" element={<OfficerDashboard />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/manage-requests" element={<ManageRequests />} />
        <Route path="/requests/:id" element={<RequestDetails />} />
        <Route path="/locality-history" element={<LocalityHistory />} />
      </Routes>
    </Router>
  )
}

export default App
