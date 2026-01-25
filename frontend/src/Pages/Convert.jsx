import React from 'react'
import axios from 'axios'
import { useState } from 'react'
import toast from 'react-hot-toast'
import GitHubLogo from '../assets/Github.png'
import {useNavigate} from 'react-router-dom'

const Convert = () => {

  const [uploaded,setUploaded] = useState(null)
  const [loading,setLoading] = useState(true)
  const [book,setBook] = useState(null)
 
  function Upload(e){
   setUploaded(e.target.files[0])
  }
  function Redirect(e){
    toast.success("taking you there")
    window.location.href='https://github.com/EmmanuelChigwende'
  }

  async function sendToBack() {
    if(!uploaded){
      toast.error('you should probably upload something first')
    }
    else{
          const formdata = new FormData()
          formdata.append('epub',uploaded)

          try{
            await axios.post('http://localhost:1200/epub', formdata,{
              headers:{'Content-Type': 'multipart/form-data'},
              responseType: 'blob'
            }).then(
              (res)=>{
                console.log(res.data)
                const blob = new Blob([res.data],{type: 'application/pdf'})
                const url = URL.createObjectURL(blob)
                setBook(url)
                setLoading(false)
              }
            )
            toast.success("working on your file")
          }
          catch(err){
            console.log(err)
          }
    }
  }

  return (
    <div className='relative bg-white h-auto w-[90%] max-w-[500px] rounded-[20px] p-4 shadow-lg mx-auto'>
      <h1 className='text-[1.5rem] sm:text-[2rem] mb-[10px] text-center font-bold'>
        Convert Epub Files to Pdf
      </h1>
      <p className='text-center text-[0.8rem] sm:text-[1rem] font-bold mt-[5px] mb-[5px]'>
        This app helps you convert epub files to pdf.
        New features like cbz to pdf coming soon.... 
      </p>

      <div className='mb-[10px] pl-0 sm:pl-4 grid grid-rows-2'>
        <label className='text-[1rem] sm:text-[1.5rem] mb-[10px] font-bold' htmlFor="">Upload File</label>
        <input type="file" accept='.epub' onChange={Upload} className='w-full'/>
      </div>
      <div className='pl-0 sm:pl-4'>
        <button className='hover:shadow-lg w-full bg-[#007FFF] text-white text-[1.2rem] sm:text-[1.5rem] p-2 rounded-[10px]' onClick={sendToBack}>
          Convert
        </button>
      </div>

      <div>
        <div className='mt-[10px]'>
         <div>
          {
            loading ? (<></>) : (
              <h1 className='text-[1.2rem] sm:text-[1.5rem] font-bold pl-0 sm:pl-4'>
                Download File Here
              </h1>
            )
          }
         </div>
          {
            loading ? (<></>) : (
              <div className='pl-0 sm:pl-4'>
                <a className='hover:shadow-lg w-full block text-center bg-[#00FF40] text-[1.2rem] sm:text-[1.5rem] p-2 mt-[10px] rounded-[10px] text-white' href={book} download='test.pdf'>
                  Download
                </a>
              </div>
            )
          }
        </div>
      </div>
      <p className='mt-[10px] text-center text-[0.8rem] sm:text-[1rem]'>
          <span className='font-bold'>
            NB:
          </span>
          Any uploaded files are not stored or redistributed
      </p>

      <div onClick={Redirect} className='cursor-pointer relative sm:absolute sm:top-[100%] h-[80px] mt-[10px] mx-auto justify-self-center bg-white w-[90%] sm:w-[300px] rounded-[10px] shadow-lg p-1'>
        <div className='flex text-center gap-1 items-center justify-center'>
          <div className='p-2'>
            <img src={GitHubLogo} className='h-[40px] sm:h-[50px]' alt="" />
          </div>
          <p className='text-[1.2rem] sm:text-[1.5rem] font-bold'>
            Visit my Github
          </p>
        </div>
      </div>
    </div>
  )
}

export default Convert