import { nanoid } from "nanoid"


function AddTask({ onSave , card , onClose}){
    function handleSubmit(event){

        event.preventDefault()
        const formData = new FormData(event.target)
    
        const newTask = {
          id: nanoid(),
          title: formData.get('task'),
          description:formData.get('description'),
          label:card
        
        }

        onSave(newTask)
        onClose()
        event.target.reset()
    }
  return (
        <>
      <form onSubmit={handleSubmit}>
        <label htmlFor="task">Task:</label>
        <input
         name='task'
         id='task'  
         type="text"   
         placeholder='What do you do today?' 
         required
         />

        <label htmlFor="description">Description:</label>
        <textarea 
        name="description" 
        id="description"
        placeholder="Enter more details about this task..."
        rows='5'
        />

        <button type="submit">Create Task</button>
      </form>

      <button onClick={onClose}>close</button>
    </>
    
  );
}export default AddTask