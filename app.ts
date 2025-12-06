
const firstInput = document.getElementById("first") 
const secondInput = document.getElementById("second") 
const totalInput = document.getElementById("total") 
const addBtn = document.getElementById("addBtn") 


function addition(a:number,b:number):number{
    return a + b
}

function add(){
    let res = addition(+firstInput.value, +secondInput.value)
    if(totalInput){
        totalInput.value = res
    }
    firstInput.value = "";
    secondInput.value = "";
}



addBtn?.addEventListener("click", add);


