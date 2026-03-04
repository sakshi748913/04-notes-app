import React from 'react'
import { useState } from 'react'
const App = () => {
  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [task, setTask] = useState([])

  const submitHandler = (e) =>{
    e.preventDefault()

    const copyTask= [...task];
    copyTask.push({title,details})

    setTask(copyTask)
  
    console.log(title,details)
    setTitle('')
    setDetails('')

  }

  const dleteNote = (idx)=>{
const copyTask = [...task];

copyTask.splice(idx,1)

setTask(copyTask);
  }

  
  return (
    <div className='h-screen lg:flex   w-full bg-black text-white ' >
    
      
      <form onSubmit={(e)=>{
submitHandler(e)
      }} className='   flex gap-4 lg:w-1/2 flex-col  items-start   p-10 '>
      <h1 className='text-3xl font-bold text-white '>Add Notes</h1>

        {/* PAHLAEAA INPUT */}
        <input type="text" placeholder='Enter Notes Heading'  className='px-5 font-medium w-full outline-none py-2 border-2 rounded'
        value={title}
        onChange={(e)=>{
          setTitle(e.target.value)
        }}/>


        {/* DETAILS INPUT  */}
        <textarea type="text"  className='px-5 h-20 w-full font-medium py-2 border-2 outline-none rounded' placeholder='Write Details here'
        value={details}
        onChange={(e)=>{
          setDetails(e.target.value)}}/>
  
        <button className='bg-white active:scale-95  text-black px-5 outline-none font-medium  py-2 w-full rounded '
        
        
        
        >Add Notes</button>
        
        
        </form>
        
      <div className='  lg:w-1/2 lg:border-l-2 p-10'>
      <h1 className='text-4xl font-bold'>Recent Notes </h1>
      <div className='flex  items-start justify-start flex-wrap gap-5 mt-5 overflow-auto h-[90%]'>
        {task.map(function(elem,idx){
          return <div key={idx} className= ' flex justify-between flex-col items-start h-52 w-40 rounded-xl text-black bg-cover bg-center p-4 bg-[url(https://static.vecteezy.com/system/resources/thumbnails/071/295/010/small/old-torn-paper-page-with-spiral-binding-isolated-on-transparent-background-png.png)]'>
            <div>
            <h3 className='leading-tight text-xl font-bold'>{elem.title}</h3>
            <p className='mt-4 leading-tight ont-medium text-gray-700'>{elem.details}</p>
          </div>
          <button onClick={()=>{
            dleteNote(idx)
            }} className='w-full bg-red-500 py-1 cursor-pointer active:scale-95 text-xm  rounded-xl font-bold text-white'>Delete </button>
          </div>
        })}
        </div>
      </div>
</div>
  
  )
}

export default App