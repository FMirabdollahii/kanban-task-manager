import { useState } from 'react'
import styles from './Column.module.css'
import Task from './Task'
import AddTask from './AddTask'
function Column({cardName , onAddTask , onDeletedTask , tasks }) {
  const [showModal , setShowModel] = useState(false)

  const newTasks = tasks.map(task=>(
    <Task
      task={task}
      onDelete={onDeletedTask}
      />
  ))

  return (
    <div className={styles.columnContainer} >
        <div className={styles.columnHeader}>
            {cardName}
        </div>

        {newTasks}

      <button onClick={() => setShowModel(true)}>add</button>
       
       {showModal && (      
        <AddTask 
          onSave={onAddTask}
          card={cardName}
          onClose={() => setShowModel(false)}
          />
          )}
   
        
   
       
       
       
  </div>
  )
}

export default Column