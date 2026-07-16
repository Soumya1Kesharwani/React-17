import './index.css'
import {useState} from 'react'

const LightDarkMode=()=>{
    const [state,setState]=useState(true)

  const modeonoff=()=>{
    setState(!state)
  }
   

    return (
        <div className="background"
        style={{backgroundColor: state ? 'white' : 'black'}}>
        <h1 style={{color:state?'black':"white",paddingTop:"20px",textAlign:"center"}}>Click to change Mode</h1>
        {state?(<div style={{marginLeft: '150px', marginTop: '30px'}}>
            <button type="button" style={{  padding: '10px',
              borderRadius: '5px',
              backgroundColor: 'black',
              color: 'white'}} onClick={modeonoff}>Dark Mode</button>
        </div>
        ):(<div style={{marginLeft: '150px', marginTop: '30px'}}>
            <button  type="button"
            style={{
              padding: '10px',
              borderRadius: '5px',
              backgroundColor: 'white',
              color: 'black',
            }}
            onClick={modeonoff}
          >Light Mode</button>
        </div>
        )}
        </div>
    )
}

export default LightDarkMode