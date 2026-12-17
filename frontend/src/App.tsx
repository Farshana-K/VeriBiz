import { Routes,Route,Link } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import HomePage from './pages/HomePage';
import ApplicationPage from './pages/business/ApplicationPage';
import RecoveryPage from './pages/business/RecoveryPage';
import LoginPage from './pages/reviewer/LoginPage';
import DashboardPage from './pages/reviewer/DashboardPage';
import ApplicationDetailPage from './pages/reviewer/ApplicationDetailPage';
export default function App(){return <Routes><Route element={<Layout/>}><Route index element={<HomePage/>}/><Route path="apply" element={<ApplicationPage/>}/><Route path="resume/:token" element={<ApplicationPage/>}/><Route path="recover" element={<RecoveryPage/>}/><Route path="reviewer/login" element={<LoginPage/>}/><Route element={<ProtectedRoute/>}><Route path="reviewer" element={<DashboardPage/>}/><Route path="reviewer/applications/:id" element={<ApplicationDetailPage/>}/></Route><Route path="*" element={<div>Page not found. <Link to="/">Go home</Link></div>}/></Route></Routes>;}
