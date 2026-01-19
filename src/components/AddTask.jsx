import { useState } from "react"
import { nanoid } from "nanoid"
import SubtaskManager from "./SubtaskManager"
import styles from './AddTask.module.css'


function AddTask({ onSave= ()=>{} ,onEdit= ()=>{} , editTask= null ,card , onClose}){
    const [error , setError] = useState(false)
    const isEdit = Boolean(editTask)
    // Toggles the visibility of the custom column selector
    const [isOpen , setIsOpen] = useState(false)
    // Initializes the selected value based on the context (Edit mode vs. Create mode)
    const [selectedLabel , setSelectedLabel] = useState(isEdit? editTask.label : card)

    const [subtasks , setSubtasks] = useState(isEdit ? editTask.subtasks : [])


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
          label:selectedLabel,
          subtasks:subtasks
        }

        isEdit ? onEdit(Task): onSave(Task)
        setError(false)
        onClose()
        event.target.reset()
    }

    const labelSelector = (
      <div className={styles.customSelectWrapper}>
        <label>Move to:</label>
          <div 
            className={styles.customSelect}
            onClick={() => setIsOpen(!isOpen)} >
            {selectedLabel}
            <span className={styles.arrow}>{isOpen ? '▲' : '▼'}</span>
          </div>
          {isOpen && (
            <ul className={styles.selectOptions}>
              {['To Do' , 'Doing' , 'Done'].map((label)=> (
                <li
                  key={label}
                  onClick={() =>{
                    setSelectedLabel(label);
                    setIsOpen(false)
                  }}>
                    {label}
                </li>
              ))}
            </ul>
          )}
        <input type="hidden" name="label" value={selectedLabel} />
      </div>
    )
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

        <SubtaskManager
          subtasks={subtasks} 
          setSubtasks={setSubtasks}/>

        <div className={styles.actionRow}>
          {isEdit && (labelSelector)}
          <button type="submit" className={styles.glassSubmitBtn} >{isEdit? 'Update Task':'Create Task'}</button>
        </div>
        
        </form>
      </div>
    </div>
    
  );
}export default AddTask