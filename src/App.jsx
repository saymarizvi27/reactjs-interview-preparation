import React , { useState , useRef } from 'react';
import { ToggleGroup } from './component/ToggleGroup';
import './App.css'

function App() {
  const [ activeId , setActiveId ] = useState(null);

  const OPTIONS = [
    { id : "low" , label : "Low"},
    { id : "med" , label : "Medium"},
    { id : "high" , label : "High"},
    { id : "ultra" , label : "Ultra"},
  ];

  return (
    <main className='app'>
      <h1>Active Button Toggle</h1>
      <ToggleGroup 
         options={OPTIONS}
         value={activeId}
         onChange={setActiveId}
         allowDeselect={true}
      />
      <p className='hint'>Selected : <strong>{ activeId ?? "None" }</strong></p>
    </main>
  )
}

export default App
