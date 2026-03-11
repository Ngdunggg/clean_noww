/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import StaffJobBoard from './pages/StaffJobBoard';
import CustomerDashboard from './pages/CustomerDashboard';
import BookingFlow from './pages/BookingFlow';
import StaffEarnings from './pages/StaffEarnings';
import AdminUserManagement from './pages/AdminUserManagement';
import AdminOperations from './pages/AdminOperations';
import StaffWorkManagement from './pages/StaffWorkManagement';
import StaffRegistration from './pages/StaffRegistration';

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/staff/register" element={<StaffRegistration />} />

        {/* Customer Routes */}
        <Route path="/customer" element={<CustomerDashboard />} />
        <Route path="/customer/bookings" element={<CustomerDashboard />} />
        <Route path="/booking" element={<BookingFlow />} />

        {/* Staff Routes */}
        <Route path="/staff" element={<StaffJobBoard />} />
        <Route path="/staff/jobs" element={<StaffJobBoard />} />
        <Route path="/staff/earnings" element={<StaffEarnings />} />
        <Route path="/staff/work" element={<StaffWorkManagement />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminOperations />} />
        <Route path="/admin/users" element={<AdminUserManagement />} />
        <Route path="/admin/revenue" element={<AdminOperations />} />
      </Routes>
    </Router>
  );
}

