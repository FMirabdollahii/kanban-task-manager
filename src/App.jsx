import { useEffect,useState } from 'react'
import './App.css'
import Column  from './components/Column'
function App() {

  const [columns , setColumns] = useState(['To Do' , 'Doing' , 'Done' ])

  const [tasks , setTasks] = useState(() =>{
    const savedData = localStorage.getItem('kanban-tasks');
    return savedData ? JSON.parse(savedData) : []
})

  useEffect(() =>{
    localStorage.setItem('kanban-tasks' , JSON.stringify(tasks))
    console.log('Data Saved to lcoalStorage')
  } , [tasks])
  

  const handleAddNewTask = (newTask) => {
    setTasks(prevTasks => [...prevTasks , newTask])
  }

  const deleteTask= (taskId)=> {
    const updatedTasks = tasks.filter(task => task.id != taskId)
    setTasks(updatedTasks)
    console.log('deleteTask')
  }

  const NewColumn = columns.map(column => (
    <Column 
      cardName={column}
      onAddTask={handleAddNewTask}
      onDeletedTask={deleteTask}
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
