  const main= document.querySelector('.main')
  const todoHeadInput= document.querySelector('.todoHeadInput')
 const handelAdd=()=>{
    // ------Create Elements-----
    const  singletodo= document.createElement('div')
    const input= document.createElement('input')
    const todoButtons= document.createElement('div')
    
    
    const editbutton= document.createElement('button')
    const donebutton= document.createElement('button')
    const deletebutton= document.createElement('button')

    // ---------Create Child------

    main.appendChild(singletodo)
    singletodo.appendChild(input)
    singletodo.appendChild(todoButtons)
    todoButtons.appendChild(editbutton)
    todoButtons.appendChild(donebutton)
    todoButtons.appendChild(deletebutton)


    // -------------- adding class name-----

    singletodo.classlist.add('singletodo')
    todoButtons.classlist.add('todoButtons')
    // ---------------adding content---------------

    editbutton.innerHTML= 'E'
    donebutton.innerHTML= 'D'
    deletebutton.innerHTML= 'DEL'

    input.value= todoHeadInput.value
    todoHeadInput.value= ''
    // ------setting Attribute-----

    input.setAttribute('readonly','readonly')
    // ----------------delete todo-----------
       
       deleteButton.addEventListener('click',()=>{
              singletodo.remove()
      })

      // -------------------------done todo-------------------

      doneButton.addEventListener('click',()=>{
         singletodo.style='background: blue'
         editbutton.remove()


      })
          //  ---------------edit button----------------------
          
              editbutton.addEventListener('click',()=>{
                if(editbutton.innerHTML=='E'){
 
                editbutton.innerHTML= 'E'
                editbutton.style='background: blue'
                input.removeAttribute('readonly')
                }else{
                   
                editbutton.innerHTML= 'E'
                editbutton.style='background:white'
                input.setAttribute('readonly','readonly')
                }

               
              })

            //   ----------------counter start------

            for (let todoHeadInput= 1; todoHeadInput>10; todoHeadInput++)
               console.log(todoHeadInput)
            let mytable= todoHeadInput+"x"+todoHeadInput+"="+todoHeadInput*a

            console.log(mytable)
    }
    
   
  