import { useEffect,useState } from 'react'
import './App.css'
import Column  from './components/Column'
function App() {

  const columns  = ['To Do' , 'Doing' , 'Done' ]

  const [searchTerm, setSearchTerm] = useState('')

  const [darkMode, setDarkMode] = useState(() => {
   const savedTheme = localStorage.getItem('kanban-theme')
   return savedTheme ? JSON.parse(savedTheme) : true
  })

  const [tasks , setTasks] = useState(() =>{
    const savedData = localStorage.getItem('kanban-tasks');
    return savedData ? JSON.parse(savedData) : []
  })

  useEffect(() =>{
    localStorage.setItem('kanban-tasks' , JSON.stringify(tasks))
    console.log('Data Saved to lcoalStorage')
  } , [tasks])

  useEffect(() => {
  if (darkMode) {
    document.documentElement.setAttribute('data-theme', 'dark')
  } else {
    document.documentElement.setAttribute('data-theme', 'light')
  }
  localStorage.setItem('kanban-theme', JSON.stringify(darkMode))
  }, [darkMode])

  const toggleTheme = () => setDarkMode(prev => !prev)
  

  const addTask = (newTask) => {
    setTasks(prevTasks => [...prevTasks , newTask])
  }

  const editTask = (editTask)=> {
    const updatedTasks = tasks.map(task => task.id === editTask.id ? editTask : task )
    setTasks(updatedTasks)
    console.log('editTask')
}

  const deleteTask= (taskId)=> {
    const updatedTasks = tasks.filter(task => task.id != taskId)
    setTasks(updatedTasks)
  }

  const moveTask = (taskId) =>{
    setTasks(preveTasks => preveTasks.map(task => {
      if(task.id === taskId){
        let nextLabel;
        if(task.label === 'To Do') nextLabel = 'Doing'
        else if (task.label === 'Doing' ) nextLabel = 'Done'
        else return task;

        return{...task , label: nextLabel}
      }
      return task
    }))
  }

  // Search logic: Filter by title, description, and subtasks
const query = searchTerm.trim().toLowerCase()
const filteredTasks = tasks.filter((task) => {
  if (!query) return true

  const matchTitle = task.title?.toLowerCase().includes(query)
  const matchDesc = task.description?.toLowerCase().includes(query)
  const matchSubtasks = task.subtasks?.some((sub) =>
    sub.title?.toLowerCase().includes(query)
  )

  return matchTitle || matchDesc || matchSubtasks
})

  const NewColumn = columns.map(column => (
    <Column 
      key={column}
      cardName={column}
      onAddTask={addTask}
      onDeletedTask={deleteTask}
      onMoveTask={moveTask}
      onEditTask={editTask}
     tasks={filteredTasks.filter(task => task.label === column)}/>
  ))

  useEffect(()=> {
    console.log(tasks)
  }, [tasks])

  return (
    <>
      <header className="board-header">
        <h1 className="board-title">KANBAN BOARD</h1>

        <div className="search-wrapper">
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          {searchTerm && (
            <button
              type="button"
              className="clear-search-btn"
              onClick={() => setSearchTerm('')}
            >
              ✕
            </button>
          )}
        </div>
         <button 
  type="button"
  className="theme-toggle-btn" 
  onClick={toggleTheme}
  title="Toggle Theme"
>
  <span className="theme-text">{darkMode ? 'LIGHT' : 'DARK'}</span>
</button>
      </header>

      <div className='columns-wrapper'>
        {searchTerm && filteredTasks.length === 0 ? (
        <div className="no-results-card">
          <span className="no-results-icon">🔎</span>
          <h3>No Tasks Found</h3>
          <p>We couldn't find any task matching "<span>{searchTerm}</span>"</p>
        </div>
      ) : (
        NewColumn
      )}
      </div> 
    </>
  )
}

export default App
