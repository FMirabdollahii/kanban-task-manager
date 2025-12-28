import styles from './Task.module.css';
import { FiTrash2 } from 'react-icons/fi';
function Task({task , onDelete }){
    return(
        <>
        <div className={styles.card}>
            <span className={styles.taskText}>{task.title}</span>
            <button  className={styles.deleteBtn} onClick={() => onDelete(task.id)}>
                <FiTrash2/>
            </button>
        </div>
        </>
    )
}
export default Task