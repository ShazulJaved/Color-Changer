import React from 'react'
import './App.css'
function App() {
  const [color, setColor] = React.useState("black")

  return (
    <div className="w-full h-screen duration-200" style={{ background: color }}>
      <div className='fixed flex flex-wrap justify-center bottom-12 inset-x-1 px-2 py-3'>

         <div className="flex flex-wrap justify-center gap-4 shadow-sm bg-slate-50 ps-3 py-2 rounded-3xl"> 

<button onClick={()=> setColor("pink")} style={{background:"pink"}}>Pink</button>
<button onClick={()=> setColor("blue")} style={{background:"blue"}}>Blue</button>
</div>
      </div>

    </div>
  )
}

export default App