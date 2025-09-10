let sum ; 



function addition(a,b) { 
    return sum =  a+b
}
function substraction(a,b) { 
    return sum = a-b
}
function multiplication(a,b) { 
    return sum = a*b
}
function division(a,b){ 
    return   sum = a/b
}


let num1 = false 
let num2 = false  
let operator = false 

document.querySelectorAll(".operator").forEach(element => {
    element.addEventListener("click" , (e) => { 
        operator = e.target.value
    } )
    
});



document.querySelectorAll(".num").forEach(element => {
    element.addEventListener("click" , (e) => { 
        if (num1 == false) { 
            num1 = parseInt(e.target.value) 

        }
        else if (num1 && num2 == false) { 
            num2 = parseInt(e.target.value) 
        }

        calculate(num1 , num2 )
        sum = num1
        num2 = false 
        console.log(sum)

       
    } )
    
});


function calculate(num1 , operator , num2 ){
    if (operator == "+"){ 
        return addition(num1,num2)
    } 
    else if (operator == "-"){ 
        return division(num1 , num2)
    }
    else if (operator == "×"){
        return multiplication(num1 , num2)

    }
    else if (operator ==  "÷"){
        return division(num1 , num2 )
    }

}

