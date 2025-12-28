function AddTask({ onSave }){
    function handleSubmit(event){

        event.preventDefault()
        const formData = new FormData(event.target)
    
        const newTask = formData.get('task')

        onSave(newTask)
        event.target.reset()
    }
  return (
        <>
      <form onSubmit={handleSubmit}>
        <label htmlFor="">Task:</label>
        <input name='task'  type="text"   placeholder='What do you do today?'/>

        <button type="submit" >Create Task</button>
      </form>
    </>
    
  );
}export default AddTask