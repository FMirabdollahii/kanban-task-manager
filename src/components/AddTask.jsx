import { useState } from "react"
import { nanoid } from "nanoid"
import styles from './AddTask.module.css'


function AddTask({ onSave , card , onClose}){
    const [error , setError] = useState(false)
    function handleSubmit(event){

        event.preventDefault()
        const formData = new FormData(event.target)
        const task = formData.get('task')



        if(!task || !task.trim()){
          setError(true)
          return
        }

        const newTask = {
          id: nanoid(),
          title: task,
          description:formData.get('description'),
          label:card
          
        }
        onSave(newTask)
        setError(false)
        onClose()
        event.target.reset()
    }
  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <button className={styles.closeX} onClick={onClose}>&times;</button>
        <form onSubmit={handleSubmit} className={styles.taskForm} noValidate>

        <h2 className={styles.formTitle}>New Task in {card} List</h2>
        <label htmlFor="task">Task:</label>
        <input
         name='task'
         id='task'  
         type="text"   
         placeholder='What do you do today?'
         />

        {error && <p className={styles.errorText}>Please enter a task</p> }

        <label htmlFor="description">Description:</label>
        <textarea 
        name="description" 
        id="description"
        placeholder="Enter more details about this task..."
        rows='5'
        />

        <button type="submit" className={styles.createBtn} >Create Task</button>
        </form>
      </div>
    </div>
    
  );
}export default AddTask