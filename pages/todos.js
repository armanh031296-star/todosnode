const todosBox = document.querySelector(".todosBox")

const create=document.getElementById("createTodos")

const user = document.getElementById("user")

 const createTodos = (obj)=>{

    const div = document.createElement("div")
    div.classList = "todo-item"
    const title = document.createElement("p")
    const id = document.createElement("p")
    const created = document.createElement("p")
    const button = document.createElement("button")
    const edit = document.createElement("button")
    const input = document.createElement("input")
    const save = document.createElement("button")
    const updated = document.createElement("p")
    const inputEdit = document.createElement("input")
    inputEdit.type = "text"
    inputEdit.value = obj.title
    save.textContent = "save"
    edit.textContent="edit"
    save.style.display="none"
    inputEdit.style.display="none"
    input.type = "checkbox"

    updated.textContent=obj.updated ?? "none"

    title.textContent = obj.title

    id.textContent = `id: ${obj.id}`

    created.textContent = obj.created

    button.textContent = "delete"

    edit.textContent = "edit"

    input.checked = obj.isDone


    button.addEventListener("click",(e)=>{

        fetch(`http://localhost:3000/api/todos/${obj.id}`,{
            method:"DELETE"
        }).then(res=>res.json()).then(res=>console.log(res)).catch(err=> console.log(err))

    })


    edit.addEventListener("click",(e)=>{
       

        title.style.display="none"
        edit.style.display="none"

        save.style.display = "block"
        inputEdit.style.display ="block"

       

    })

    save.addEventListener("click",(e)=>{
        const date = new Date()
        const day = String(date.getDate()).padStart(2, "0")        // день, 2 цифры
const month = String(date.getMonth() + 1).padStart(2, "0") // месяц (0–11, поэтому +1)
const year = String(date.getFullYear()).slice(2)           // последние 2 цифры года

const formatted = `${day}-${month}-20${year}`
       const newOBJ = {
        title:inputEdit.value,
        id:obj.id,
        created:obj.created,
        updated:formatted
       }

        fetch(`http://localhost:3000/api/todos/${obj.id}`,{
            method:"PUT",
            headers:{
                "content-type":"application/json"
            },
            body:JSON.stringify(newOBJ)
        }).then(res=>res.json()).then(res=>console.log(res)).catch(err=>console.log(err))
    })

    div.append(title,id,created,input,button,edit,inputEdit,save,updated)



    return div

}


const createProfile=(obj)=>{

    const div = document.createElement("div")
    const name = document.createElement("p")

    const button =document.createElement("button")
    button.textContent ="delete"
    name.textContent = obj.email
    button.addEventListener("click",(e)=>{
        fetch(`http://localhost:3000/auth/user/${obj.email}`,{
            method:"DELETE"
        }).then(res=>{
            if(res.ok){
                window.location.href = "http://localhost:3000"
            }
        }).catch(err=>console.log(err))

    })

    div.append(name,button)
    return div

}


fetch("http://localhost:3000/api/todos").then(res=>res.json()).then(res=>res.forEach((elm)=>{
    todosBox.append( createTodos(elm))
}))




create.addEventListener("submit",(e)=>{
    e.preventDefault()
    const title = e.target.title.value
  const date = new Date()

const day = String(date.getDate()).padStart(2, "0")        // день, 2 цифры
const month = String(date.getMonth() + 1).padStart(2, "0") // месяц (0–11, поэтому +1)
const year = String(date.getFullYear()).slice(2)           // последние 2 цифры года

const formatted = `${day}-${month}-20${year}`

    const todo = {
        title,
        created:formatted,
        id:new Date().getTime()
    }
  
    fetch("http://localhost:3000/api/todos",{
        method:"POST",
        headers:{
            "content-type":"application/json"
        },
        body:JSON.stringify(todo)
    }).then(res=>res.json()).then(res=>console.log(res)).catch(err=>console.log(err))
})



fetch("http://localhost:3000/auth/user").then(res=>res.json()).then(res=>{
    console.log(res)
   user.append( createProfile(res))
})




