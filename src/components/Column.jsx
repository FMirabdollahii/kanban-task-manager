import { useState } from 'react'
import styles from './Column.module.css'
import Task from './Task'
import AddTask from './AddTask'
function Column({ tasks , cardName , onAddTask , onDeletedTask , onMoveTask , onEditTask }) {
  const [showModal , setShowModel] = useState(false)

  const newTasks = tasks.map(task=>(
    <Task
      key={task.id}
      task={task}
      onDelete={onDeletedTask}
      onMove={onMoveTask}
      onEdit={onEditTask}
      />
  ))

  return (
    <div className={styles.columnContainer} >
        <div className={styles.columnHeader}>
            {cardName}
        </div>
        <div className={styles.tasksContainer}>
          {newTasks}
        </div>
        

      <button 
        onClick={() => setShowModel(true)}
        className={styles.addTaskBtn}>
        + Add Task 
      </button>
       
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