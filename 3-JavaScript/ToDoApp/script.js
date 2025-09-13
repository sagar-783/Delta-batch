let todo= [];
let req = prompt("enter your request:");
while(true){
    if (req=="quit"){
        console.log("qutting the app");
        break; 
    }
    else if(req=="list"){
        console.log("_________");
        for(let i=0;i<todo.length;i++){
           console.log(`task are${i}:${todo[i]}`);
        }
        console.log("_________");
    }
    else if(req=="add"){
        let task=prompt("plaese enter the task you want to add:");
        todo.push(task);
        console.log("task added");
    }
    else if(req=="delete"){
        let idx=prompt("enter the index number of item u want to delete");
        todo.splice(idx,1);
        console.log("task deleted ");
    }
    else{
        console.log("invalid reuqest!!!!");
        
    }
    req = prompt("enter your request:");
}