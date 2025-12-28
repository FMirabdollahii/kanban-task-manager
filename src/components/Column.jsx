import styles from './Column.module.css'
import Task from './Task'
import AddTask from './AddTask'
function Column({cardName , onAddTask , onDeletedTask , tasks }) {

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

        <AddTask 
          onSave={onAddTask}
          card={cardName}/>
  </div>
  )
}

export default Column