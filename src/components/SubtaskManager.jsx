import { useRef, useState } from "react";
import { nanoid } from "nanoid";
import styles from './SubtaskManager.module.css'
import { FiX , FiCheckCircle , FiCircle} from "react-icons/fi";

function SubtaskManager({subtasks ,setSubtasks}) {
  const [showList , setShowList] = useState(false)

  const inputRef = useRef(null)

  function addSubtask(){
    const title = inputRef.current.value

    if (title){
     const newSubtask={
     id: nanoid(),
     title: title,
     isDone: false}   

     setSubtasks((prevSubtasks) => [...prevSubtasks , newSubtask])
     inputRef.current.value =""
     
    }
  }

  function deleteSubtask(id){
    setSubtasks(prevSubtasks => prevSubtasks.filter(subtask => 
      subtask.id != id
    ))
  }

  function tickSubtask(id){
    setSubtasks(prevSubtask => prevSubtask.map(subtask=>
      subtask.id === id ? {...subtask , isDone: !subtask.isDone}: subtask
    ))
  }

  const list = (
    <div className={styles.customSelectWrapper}>

       <div 
       style={{cursor:"pointer"}}
       className={styles.customSelect}
       onClick={() => setShowList(!showList)} >
       <span className={styles.arrow}>{showList ? '▲' : '▼'}</span>
       </div>
       {showList && 
        <ul>
          {subtasks.map(subtask =>(
            <div style={{display: "flex"}}>
            <>
            <button 
             className={styles.doneSubtask}
             type="button"
             onClick={() => tickSubtask(subtask.id)}>
             {subtask.isDone ? <FiCheckCircle/> : <FiCircle/> }
            </button>
          <li
             style={{ textDecoration: subtask.isDone ? 'line-through' : 'none' }}
             key={subtask.id}>
             {subtask.title}
             <button type='button' className={styles.deleteSubtask} onClick={() => deleteSubtask(subtask.id)}><FiX/></button>
           </li>
           </>
          </div>
          ))}
        </ul>  }
    </div>
  )

  return (
    <>
     <div style={{display: "flex"}}>
       <input 
       type="text" 
       ref={inputRef}
       placeholder="+ add subtask"
       />
       <button 
       type="button" 
       onClick={()=>{
        addSubtask() ,
        setShowList(true)}} 
       className={styles.glassSubmitBtn} >Add</button>
      </div>

      {list}

    </>
  )
} export default SubtaskManager