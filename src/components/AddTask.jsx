import { useState } from "react"
import { nanoid } from "nanoid"
import styles from './AddTask.module.css'


function AddTask({ onSave= ()=>{} ,onEdit= ()=>{} , editTask= null ,card , onClose}){
    const [error , setError] = useState(false)
    const isEdit = Boolean(editTask)


    function handleSubmit(event){

        event.preventDefault()
        const formData = new FormData(event.target)
        const title = formData.get('title')



        if(!title || !title.trim()){
          setError(true)
          return
        }

        const Task = {
          id: isEdit? editTask.id: nanoid(),
          title: title,
          description:formData.get('description'),
          label:isEdit?formData.get('label') : card
          
        }
        isEdit ? onEdit(Task): onSave(Task)
        setError(false)
        onClose()
        event.target.reset()
    }
  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <button className={styles.closeX} onClick={onClose}>&times;</button>
        <form onSubmit={handleSubmit} className={styles.taskForm} noValidate>

        <h2 className={styles.formTitle}>{isEdit? `Edit  ${editTask.title}`:`New Task in ${card} List`} </h2>
        <label htmlFor="title">Task:</label>
        <input
         name='title'
         id='title'  
         type="text" 
         defaultValue={isEdit? editTask.title : undefined}
         placeholder={!isEdit? 'What do you do today' : undefined}
         />

        {error && <p className={styles.errorText}>Please enter a task</p> }

        <label htmlFor="description">Description:</label>
        <textarea 
        name="description" 
        id="description"
        defaultValue={isEdit? editTask.description : undefined}
        placeholder={!isEdit? "Enter more details about this task..." : undefined}
        rows='5'
        />
        <div className={styles.actionRow}>
          {isEdit && (
            <div className={styles.selectWrapper}>
            <label htmlFor="label">Move to Column:</label>

             <select 
               name="label" 
               id="label" 
               className={styles.glassSelect}
               defaultValue={editTask.label}
             >
               <option value="To Do">To Do</option>
               <option value="Doing">Doing</option>
               <option value="Done">Done</option>
             </select>
             </div>
          )}

          <button type="submit" className={styles.glassSubmitBtn} >{isEdit? 'Update Task':'Create Task'}</button>
        </div>
        </form>
      </div>
    </div>
    
  );
}export default AddTask