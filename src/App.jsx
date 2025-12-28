import { useEffect,useState } from 'react'
import './App.css'
import Column  from './components/Column'
function App() {

  const [columns , setColumns] = useState(['To Do' , 'Doing' , 'Done' ])

  const [tasks , setTasks] = useState([])


  const handleAddNewTask = (newTask) => {
    setTasks(prevTasks => [...prevTasks , newTask])
  }

  const NewColumn = columns.map(column => (
    <Column 
      cardName={column}
      onAddTask={handleAddNewTask}
      tasks={tasks.filter(task => task.label === column) } />
  ))

  useEffect(()=> {
    console.log(tasks)
  }, [tasks])

  return (
    <>
    <h1 className='board-title'>KANBAN BOARD</h1>
    <div className='columns-wrapper'>
      {NewColumn}
    </div> 
    </>
  )
}

export default App
