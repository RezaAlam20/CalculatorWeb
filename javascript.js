let sum ; 



function addition(a,b) { 
    sum = a+b
}
function substraction(a,b) { 
    sum = a-b
}
function multiplication(a,b) { 
    sum = a*b
}
function division(a,b){ 
    sum = a/b
}


let num1 = ""
let num2 = ""  
let operator = false 

document.querySelectorAll(".operator").forEach(element => {
    element.addEventListener("click" , (e) => operator = `${e.target.value}` )});



document.querySelectorAll(".num").forEach(element => {
    element.addEventListener("click" , (e) => { 
        if (operator == false ) {
            num1 += e.target.value
            console.log(num1)

           
        }
        else if (operator){ 

            num2 += e.target.value
            console.log(num2)

        }

       
    } )
    
});



document.querySelector(".calculate").addEventListener("click" , (e)=>{ 
    num1 = parseInt(num1)
    num2 = parseInt(num2)

    calculate(num1,operator,num2)
    
    console.log(sum)


})










function calculate(num1 , operator , num2 ){

    if (operator == "+"){ 
        addition(num1,num2)
    } 
    else if (operator == "-"){ 
        division(num1 , num2)
    }
    else if (operator == "×"){
        multiplication(num1 , num2)

    }
    else if (operator ==  "÷"){
        division(num1 , num2 )
    }

}


