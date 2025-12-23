import { useState } from 'react'
import './App.css'
import Column  from './components/Column'

function App() {

  const [columns , setColumns] = useState(['To Do' , 'Doing' , 'Done' ])

  const NewColumn = columns.map(column => (
    <Column name={column}/>
  ))

  return (
    <>
    <h1>KANBAN BOARD</h1>
    {NewColumn}
    </>
  )
}

export default App
