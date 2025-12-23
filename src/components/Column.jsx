import styles from './Column.module.css'
function Column(props) {

  return (
    <div className={styles.columnContainer} >
        <div className={styles.columnHeader}>
            {props.name}
        </div>
    </div>
  )
}

export default Column