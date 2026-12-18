import { PAGE_ROUTES } from './constants/pageRoutes';
import { Routes,Route,Link } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import HomePage from './pages/HomePage';
import ApplicationPage from './pages/business/ApplicationPage';
import RecoveryPage from './pages/business/RecoveryPage';
import LoginPage from './pages/reviewer/LoginPage';
import DashboardPage from './pages/reviewer/DashboardPage';
import ApplicationDetailPage from './pages/reviewer/ApplicationDetailPage';
export default function App(){return <Routes><Route element={<Layout/>}><Route index element={<HomePage/>}/><Route path={PAGE_ROUTES.APPLY} element={<ApplicationPage/>}/><Route path={PAGE_ROUTES.RESUME} element={<ApplicationPage/>}/><Route path={PAGE_ROUTES.RECOVER} element={<RecoveryPage/>}/><Route path={PAGE_ROUTES.LOGIN} element={<LoginPage/>}/><Route element={<ProtectedRoute/>}><Route path={PAGE_ROUTES.REVIEWER} element={<DashboardPage/>}/><Route path={PAGE_ROUTES.DETAIL} element={<ApplicationDetailPage/>}/></Route><Route path={PAGE_ROUTES.NOT_FOUND} element={<div>Page not found. <Link to={PAGE_ROUTES.HOME}>Go home</Link></div>}/></Route></Routes>;}
