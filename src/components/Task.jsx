import styles from './Task.module.css';
function Task({task , onDelete }){
    return(
        <>
        <div className={styles.card}>
            <span className={styles.taskText}>{task.title}</span>
            <button onClick={() => onDelete(task.id)}>Delete</button>
        </div>
        </>
    )
}
export default Task