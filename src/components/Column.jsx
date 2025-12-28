import styles from './Column.module.css'
import Task from './Task'
import AddTask from './AddTask'
function Column({name , onAddTask , tasks}) {

  const newTasks = tasks.map(task=>(
    <Task
      task={task}/>
  ))


  return (
    <div className={styles.columnContainer} >
        <div className={styles.columnHeader}>
            {name}
        </div>

        {newTasks}

        <AddTask 
          onSave={onAddTask}
          columnName={name}/>
  </div>
  )
}

export default Column