"use client"
import { Bell, User, LogOut,  UploadCloud, FileSpreadsheet } from "lucide-react";
import {useAuth} from "../../context/AuthContext";
import { useRef, useState } from "react";
import axios from "axios";
import Button from '@/app/components/button'

export default function Upload() {

   const allowedTypes = [
      "application/vnd.ms-excel",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "text/csv",
    ];

    const{isAuthenticated,userCred,logout}=useAuth();
   const [fileName,setfileName]=useState('');
    const [data,setData]= useState({file:''})
    const [mess,setMess]= useState({message:'',color:''})
 const [Isloading, setIsloading] = useState(false);
  const logOut=async()=>{
  logout();
  }

  const targetRef=useRef(null)
  const fake=()=>{
    if(targetRef.current){targetRef.current.click()}
  }

  const fileUpload=async(e)=>{
    e.preventDefault();

        setIsloading(true)


    if (data.file.length ===0) {
      setfileName("No File Chosen")
          setIsloading(false)

      return false
    }else{
      if (!allowedTypes.includes(data.file.type)) {
       setfileName("Only Excel files are allowed");
      e.target.value = "";
          setIsloading(false)

      return false ;
    }else{ const form=new FormData();
   form.append("file",data.file);


  try {
      const resp= await axios.post("https://backend-2uur.onrender.com/api/profile/upload",form,{withCredentials:true,headers:{"Content-Type":"multipart/form-data"}})

    console.log(resp)
    console.log(resp.status)
    
    if(resp.status===200){
      setIsloading(false)
  setMess({message:"File Uploaded Successfully",color:"green"})
  setData({file:''});
}else{
  
  }
  } catch (error) {
     console.log(error.status)
   
      setIsloading(false)
    setMess(error.response.data)
    setData({file:''});
  } 
}
    }
  
 
}


    
return (
  <div className="min-h-screen bg-gradient-to-br from-slate-950 via-zinc-900 to-slate-950 text-white px-6 py-14">

    {/* Toast */}
    {mess.message && (
      <div
        className={` fixed w-full z-10 mb-6 mx-auto max-w-3xl rounded-xl border px-4 py-3 text-sm text-center backdrop-blur 
        ${
          mess.color === "green"
            ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
            : "bg-rose-500/10 border-rose-500/30 text-rose-300"
        }`}
      >
        {mess.message}
      </div>
    )}

    {/* Header */}
    <div className="max-w-3xl mx-auto text-center mb-14">
      <h1 className="text-4xl font-extrabold bg-gradient-to-r from-indigo-400 to-purple-400 text-transparent bg-clip-text">
        Upload Employee Excel
      </h1>
      <p className="text-white/60 mt-4 text-lg leading-relaxed">
        Upload an Excel file containing employee data.  
        We’ll extract birthdays and notify you automatically.
      </p>
    </div>

    {/* Upload Card */}
    <div className="max-w-3xl mx-auto bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl p-10">

      <form onSubmit={fileUpload} className="space-y-8">

        {/* Drop Area */}
        <div
          onClick={fake}
          className="border-2 border-dashed border-white/15 rounded-2xl p-12 flex flex-col items-center justify-center bg-white/5 hover:bg-white/10 transition cursor-pointer"
        >
          <UploadCloud size={60} className="text-indigo-400 mb-4" />

          <h3 className="text-lg font-semibold text-white mb-1">
            Drag & drop your Excel file
          </h3>

          <p className="text-white/50 text-sm">
            or click to browse
          </p>

          <span className="mt-6 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold shadow-lg hover:opacity-90 transition">
            Choose File
          </span>

          <input
            type="file"
            ref={targetRef}
            className="hidden"
            onChange={(e) => {
              setfileName(e.target.files[0]?.name || "");
              setData((prev) => ({ ...prev, file: e.target.files[0] }));
            }}
          />
        </div>

        {/* Filename */}
        {fileName && (
          <p className="text-center text-sm text-white/60">
            Selected file: <span className="text-white font-medium">{fileName}</span>
          </p>
        )}

        {/* Accepted formats */}
        <div className="flex items-center gap-4 p-5 rounded-2xl bg-white/5 border border-white/10">
          <FileSpreadsheet size={34} className="text-indigo-400" />
          <div>
            <p className="font-semibold text-white">Accepted formats</p>
            <p className="text-sm text-white/50">.xlsx, .xls only</p>
          </div>
        </div>

        {/* Submit */}
        <div className="pt-2">
           <button type="submit"disabled={Isloading} className={`w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold  hover:from-blue-700 hover:to-purple-700  transition-all shadow-md  ${Isloading ? "opacity-80 cursor-not-allowed" : ""}`} >
      {Isloading && (
        <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
      )}
      <span>Upload File</span>
    </button>
        </div>

      </form>
    </div>
  </div>
);



    }