import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './Pages/Home';
import MoodTracker from './Pages/MoodTracker';
import ViewJournalPage from './Components/MoodTracker/ViewJournalPage';
import AboutUs from './Pages/AboutUs';
import ChatbotUI from './Pages/Chatbot';
import LoginPage from './Pages/Login';
import RegisterPage from './Pages/Register';
import TestimonialForm from './Pages/TestimonialForm';
import UserProfile from './Pages/Profile';
import DoctorDashboard from './Pages/Doctor/DoctorDashboard';
import AdminDashboard from './Pages/AdminDashboard';
import ContactPage from './Pages/ContactUs';
import RegisterDoctorPage from './Pages/RegisterDoctorPage';
import ForgotPasswordPage from './Pages/ForgetPassword';
import ResetPasswordPage from './Pages/ResetPasswordPage';
import Test from './Pages/Test'
import './App.css';
import { AuthProvider } from './Context/AuthContext';
import ProtectedRoute from './Components/ProtectedRoute';
import RoleProtectedRoute from './Components/RoleProtected';
import ManageUsers from './Pages/ManageUser';
import ManageDoctor from './Pages/ManageDoctor';
import ManageAdmin from './Pages/ManageAdmin';
import Setting from './Pages/Setting';
import Announcement from './Pages/Announcement';
import UserProfileAdmin from './Pages/UserProfileAdmin';
import DoctorProfile from './Pages/DoctorProfile';
import Appointments from './Pages/Doctor/Appointments';
import PatientList from './Pages/Doctor/PatientList';
import Message from './Pages/Doctor/Message';
import DoctorPage from './Pages/DoctorPage';
import PatientRequest from './Pages/Doctor/PatientRequest';
import PatientDetails from './Pages/Doctor/PatientDetails';
import UserChatPage from "./Pages/UserChatPage";
import DoctorChatPage from "./Pages/DoctorChatPage";
import DoctorProfileUser from './Pages/DoctorProfileUser'
import AIReport from "./Pages/Doctor/AIReport";

import DoctorOwnProfile from './Pages/Doctor/Profile';
import MoodReport from './Pages/MoodReport';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/test" element={<Test />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/register-doctor" element={<RegisterDoctorPage />} />
          <Route path="/forget-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password/:resetToken" element={<ResetPasswordPage />} />


          {/* <Route
            path="/"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          /> */}

          {/* User routes */}
          <Route
            path="/"
            element={
              <RoleProtectedRoute roles={['user']}>
                <Home />
              </RoleProtectedRoute>
            }
          />
          <Route
            path="/mood-tracker"
            element={
              <RoleProtectedRoute roles={['user']}>
                <MoodTracker />
              </RoleProtectedRoute>
            }
          />

          <Route
            path="/view-journal"
            element={
              <RoleProtectedRoute roles={['user']}>
                <ViewJournalPage />
              </RoleProtectedRoute>
            }
          />

          <Route
            path="/about-us"
            element={
              <ProtectedRoute>
                <AboutUs />
              </ProtectedRoute>
            }
          />

          <Route
            path="/chatbot"
            element={
              <RoleProtectedRoute roles={['user']}>
                <ChatbotUI />
              </RoleProtectedRoute>
            }
          />

          <Route
            path="/doctor"
            element={
              <RoleProtectedRoute roles={['user']}>
                <DoctorPage />
              </RoleProtectedRoute>
            }
          />

          <Route
            path="/testimonial-form"
            element={
              <RoleProtectedRoute roles={['user']}>
                <TestimonialForm />
              </RoleProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <RoleProtectedRoute roles={['user']}>
                <UserProfile />
              </RoleProtectedRoute>
            }
          />
          <Route
            path="/contact"
            element={
              <RoleProtectedRoute roles={['user']}>
                <ContactPage />
              </RoleProtectedRoute>
            }
          />
          {/* User Chat Page */}
          <Route
            path="/user/chat/:doctorId"
            element={
              <RoleProtectedRoute roles={['user']}>
                <UserChatPage />
              </RoleProtectedRoute>
            }
          />


          <Route path="/doctor-details/:id" element={
            <RoleProtectedRoute roles={['user']}>
                <DoctorProfileUser />
              </RoleProtectedRoute>} />
 




             <Route path="/mood-reports" element={
            <RoleProtectedRoute roles={['user']}>
                <MoodReport />
              </RoleProtectedRoute>} />

        
        
          {/* Doctor routes */}
          <Route
            path="/doctor/dashboard"
            element={
              <RoleProtectedRoute roles={['doctor']}>
                <DoctorDashboard />
              </RoleProtectedRoute>
            }
          />


          {/* Doctor Chat Page */}
          <Route
            path="/doctor/chat/:userId"
            element={
              <RoleProtectedRoute roles={['doctor']}>
                <DoctorChatPage />
              </RoleProtectedRoute>
            }
          />

          <Route
            path="/doctor/patients-request"
            element={
              <RoleProtectedRoute roles={['doctor']}>
                <PatientRequest />
              </RoleProtectedRoute>
            }
          />

<Route path="/patients/:userId/ai-report" element={<AIReport />} />



          <Route
            path="/doctor/patients"
            element={
              <RoleProtectedRoute roles={['doctor']}>
                <PatientList />
              </RoleProtectedRoute>
            }
          />
          <Route
            path="/doctor/messages"
            element={
              <RoleProtectedRoute roles={['doctor']}>
                <Message />
              </RoleProtectedRoute>
            }
          />

          <Route
            path="/doctor/patient-details/:userId"
            element={<RoleProtectedRoute roles={['doctor']}>
              <PatientDetails />
            </RoleProtectedRoute>
            }
          /> 
          
                  <Route
            path="doctor/profile"
            element={
              <RoleProtectedRoute roles={['doctor']}>
                <DoctorOwnProfile />
              </RoleProtectedRoute>
            }
          /> 

          {/* Admin routes */}
          {/* Admin Dashboard Home */}
          <Route
            path="/admin/dashboard"
            element={
              <RoleProtectedRoute roles={['admin']}>
                <AdminDashboard />
              </RoleProtectedRoute>
            }
          />

          {/* Admin Manage Doctors */}
          <Route
            path="/admin/manage-admin"
            element={
              <RoleProtectedRoute roles={['admin']}>
                <ManageAdmin />
              </RoleProtectedRoute>
            }
          />
          <Route
            path="/admin/manage-doctors"
            element={
              <RoleProtectedRoute roles={['admin']}>
                <ManageDoctor />
              </RoleProtectedRoute>
            }
          />

          {/* Admin Manage Users */}
          <Route
            path="/admin/manage-users"
            element={
              <RoleProtectedRoute roles={['admin']}>
                <ManageUsers />
              </RoleProtectedRoute>
            }
          />
          <Route
            path="/admin/users/:id"
            element={
              <RoleProtectedRoute roles={['admin']}>
                <UserProfileAdmin />
              </RoleProtectedRoute>
            }
          />
          <Route
            path="/admin/doctors/:id"
            element={
              <RoleProtectedRoute roles={['admin']}>
                <DoctorProfile />
              </RoleProtectedRoute>
            }
          />



          {/* Admin Announcements */}
          <Route
            path="/admin/announcements"
            element={
              <RoleProtectedRoute roles={['admin']}>
                <Announcement />
              </RoleProtectedRoute>
            }
          />

          {/* Admin Settings */}
          <Route
            path="/admin/settings"
            element={
              <RoleProtectedRoute roles={['admin']}>
                <Setting />
              </RoleProtectedRoute>
            }
          />


          {/* Catch-all route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;