import { supabase } from '../../supabaseClient.js'

//defining todo struct
class Todo{
    constructor(text){
      this.text = text
      this.completed = false
      this.id = Date.now()
    }
    
}

let todoList =[] 
const listContainer = document.getElementById('listContainer')
async function displayList()
{
  //fetch from database then display
  const { data:Todos, error} = await supabase
  .from('Todos')
  .select('*')
  .order('completed', {ascending:true})

  if(error){
    console.error("Error fetching todos:", error)
    return
  }
  listContainer.textContent =""
  Todos.forEach(todo=>{
    //create the new todo
    const listItem = document.createElement('div');
    listItem.className ="listItem"

    //complete btn
    const completedBtn = document.createElement('button')
    completedBtn.className = "completedBtn" //name for css

    const completeBtnIcon = document.createElement('i')
    completeBtnIcon.classList.add("fa-solid", "fa-check")
    completedBtn.appendChild(completeBtnIcon)

  
    //mark as complete
    if(todo.completed == true)
    {
      completedBtn.style.backgroundColor ='rgb(130, 207, 170)'
      listItem.style.textDecoration='line-through'
    }
    
    const textSpan = document.createElement('span') //inline text
    textSpan.className = 'text'
    textSpan.textContent = todo.text

    listItem.appendChild(completedBtn)
    listItem.appendChild(textSpan)
    listContainer.appendChild(listItem)

    todoList = todoList.sort((a,b) => a.completed - b.completed)
  })
  
}
displayList()
setInterval(displayList, 300000)