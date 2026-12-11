import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import SymptomChecker from './pages/SymptomChecker'
import Register from './pages/Register'
import Dashboard from "./pages/DashBoard";
import Chat from './pages/Chat'
import ProtectedRoute from './components/ProtectedRoute'
import AppLayout from './layouts/AppLayout'
import Medicine from './pages/Medicine'
import ImageAnalysis from './pages/ImageAnalysis'
import DocumentDecoder from './pages/DocumentDecoder'
import SOS from './pages/SOS'
import AdminDashboard from './pages/AdminDashboard'
import MedicalReport from './pages/MedicalReport'
import Appointments from './pages/Appointments'

function App() {
    return (
        <Routes>
            {/* Public routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected routes */}
            <Route element={<ProtectedRoute />}>
                <Route element={<AppLayout />}>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/chat" element={<Chat />} />
                    <Route path="/symptoms" element={<SymptomChecker />} />
                    <Route path="/medicine" element={<Medicine />} />
                    <Route path="/image-analysis" element={<ImageAnalysis/>} />
                    <Route path="/document-decoder" element={<DocumentDecoder />} />
                    <Route path="/sos" element={<SOS />} />
                    <Route path="/admin" element={<AdminDashboard />} />
                    <Route path="/report" element={<MedicalReport />} />
                    <Route path="/appointments" element={<Appointments />} />
                </Route>
            </Route>

            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
    )
}

export default App
