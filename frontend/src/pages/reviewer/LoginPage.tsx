import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch,useAppSelector } from '../../redux/hooks';
import { login } from '../../redux/slices/authSlice';
import { loginSchema } from '../../schemas/authSchema';
import { errorMessage } from '../../lib/api';
import { Feedback } from '../../components/common/Feedback';
export default function LoginPage(){const [email,setEmail]=useState('');const [password,setPassword]=useState('');const [error,setError]=useState('');const dispatch=useAppDispatch();const navigate=useNavigate();const loading=useAppSelector(s=>s.auth.loading);async function submit(){setError('');const r=loginSchema.safeParse({email,password});if(!r.success){setError(r.error.issues[0].message);return;}try{await dispatch(login(r.data)).unwrap();navigate('/reviewer',{replace:true});}catch(e){setError(errorMessage(e));}}return <section className="panel mx-auto max-w-md space-y-5"><h1 className="text-2xl font-bold">Reviewer sign in</h1><Feedback message={error} error/><form className="space-y-4" onSubmit={e=>{e.preventDefault();void submit();}}><label className="block">Email<input className="field" type="email" autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)}/></label><label className="block">Password<input className="field" type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)}/></label><button className="primary w-full" disabled={loading}>{loading?'Signing in…':'Sign in'}</button></form></section>;}
