'use client'


import { useAuth } from '@/app/context/AuthContext'
import axios from 'axios'
import Button from '@/app/components/button'
import  { useRouter } from 'next/navigation'
import {useState}  from 'react'


export default function Login() {
  const router=useRouter()
  const [data, setdata] = useState({email:'',password:""})
  const [error, seterror] = useState({email:'',password:"",color:"",message:'',gen:''})
  const [Isloading, setIsloading] = useState(false);
 
const {login}=useAuth();

   const submit = async (e: { preventDefault: () => void }) => {
            e.preventDefault();
            setIsloading(true);
        try {
        const rep = await axios.post("https://backend-2uur.onrender.com/api/auth/login", data, { withCredentials: true });
        login(rep.data);
        router.push("/Dashboard")
        } catch (err) {
          if (axios.isAxiosError(err) && err.response?.status === 400) {
            seterror(err.response.data as {  email: string; password: string; color: string, message: string;gen:string });
          } else  if (axios.isAxiosError(err) && err.response?.status === 500) {
                      seterror(err.response.data as {  email: string; password: string; color: string, message: string;gen:string });

          }
          setIsloading(false);
        }

    }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-purple-50 to-pink-100">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 space-y-6">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full mb-4 text-3xl">
            🔑
          </div>
          <h1 className="text-3xl font-bold text-gray-800">Welcome Back</h1>
          <p className="text-gray-500 mt-2">Log in to see upcoming birthdays</p>
        </div>

        <form className="space-y-4" onSubmit={submit}>
          {error.message&& <div className="bg-red-100 text-red-700 border border-red-300 rounded-lg px-4 py-3">    <p className="text-sm">{error.message}</p></div>}
           
          <div>
            <label className="block text-gray-600 text-sm mb-1">Email</label>
            <input type="email"  placeholder="you@example.com" value={data.email} onChange={(e)=>setdata(prev=>({...prev,email:e.target.value}))}   className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition"  />
                <p className='text-red-600'>{error['email']}</p>
          </div>

          <div>
            <label className="block text-gray-600 text-sm mb-1">Password</label>
            <input type="password" placeholder="••••••••" value={data.password} onChange={(e)=>{setdata(prev=>({...prev,password:e.target.value}))}}   className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition" />
                <p className='text-red-600'>{error['password']}</p>
          </div>

          <Button word="Log In" loading={Isloading} />
        </form>

        <p className="text-center text-gray-500 text-sm">
          Don’t have an account?{" "}
          <a
            href="Register"
            className="text-blue-600 font-medium hover:underline"
          >
            Sign Up
          </a>
        </p>
      </div>
    </div>
  )
}
