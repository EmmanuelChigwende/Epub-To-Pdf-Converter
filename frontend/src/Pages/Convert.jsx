import React from 'react'
import axios from 'axios'
import { useState } from 'react'

const Convert = () => {

  const [uploaded,setUploaded] = useState(null)
  const [loading,setLoading] = useState(true)
  const [book,setBook] = useState(null)
 
  function Upload(e){
   setUploaded(e.target.files[0])
  }

  async function sendToBack() {
    const formdata = new FormData()
    formdata.append('epub',uploaded)

    try{
      await axios.post('http://localhost:1200/epub', formdata,{
        headers:{'Content-Type': 'multipart/form-data'}
      }).then(
        (res)=>{
          console.log(res.data)
          const blob = new Blob([res.data],{type: 'application/epub+zip'})
          const url = URL.createObjectURL(blob)
          setBook(url)
          setLoading(false)
        }
      )
    }
    catch(err){
      console.log(err)
    }
  }

  return (
    <div>
      <div>
        <input type="file" name="" id="" accept='.epub' onChange={Upload} />
      </div>
      <div>
        <button onClick={sendToBack}>
          submit
        </button>
      </div>
      <div>
        {
          loading ? (<></>) : (<div>
            <p>
          Book Title: 
            </p>
          </div>)
        }
        <div>
          {
            loading ? (<></>) : (
              <div>
                <button href={book} download='test.pdf' >
                  download
                </button>
              </div>
            )
          }
        </div>
      </div>
    </div>
  )
}

export default Convert
