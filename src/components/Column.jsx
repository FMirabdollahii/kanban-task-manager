import styles from './Column.module.css'
import Task from './Task'
function Column(props) {

  return (
    <div className={styles.columnContainer} >
        <div className={styles.columnHeader}>
            {props.name}
        </div>
        <Task title='title task'/>
    </div>
  )
}

export default Column