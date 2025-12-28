import styles from './Task.module.css';
function Task(props){
    return(
        <>
        <div className={styles.card}>
            <span className={styles.taskText}>{props.task}</span>
            
        </div>
        {/* <div className={styles.card}>
            <span className={styles.taskText}>{props.title}</span>
           
        </div>
        <div className={styles.card}>
            <span className={styles.taskText}>{props.title}</span>
            
        </div> */}
        </>
        
    )
}
export default Task