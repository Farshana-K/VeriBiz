import { useEffect } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAppDispatch,useAppSelector } from '../../redux/hooks';
import { checkSession } from '../../redux/slices/authSlice';
export function ProtectedRoute() { const dispatch=useAppDispatch(); const {checked,reviewer}=useAppSelector(s=>s.auth); useEffect(()=>{if(!checked) void dispatch(checkSession());},[checked,dispatch]); if(!checked) return <p>Checking session…</p>; return reviewer ? <Outlet/> : <Navigate to="/reviewer/login" replace/>; }
