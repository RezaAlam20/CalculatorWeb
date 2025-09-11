



function addition(a,b) { 
    Math.floor(sum = a+b)
}
function substraction(a,b) { 

    Math.floor(sum = a-b)

}
function multiplication(a,b) { 
    Math.floor(sum = a*b)
}
function division(a,b){ 

    Math.floor(sum = a/b)
}


let sum  = ""
let num2 = ""  
let operator = false 
let display = document.querySelector(".textDisplay")
let opDisplay  = document.querySelector(".OpDisplay")
let dot = document.querySelector(".dot").addEventListener("click" , () =>{ 
    if (sum && num2 == false) { 
        sum += "."
        display.textContent = sum

    }
    else if (sum && num2){ 
        num2 += "."
        display.textContent = num2
    }
})




document.querySelectorAll(".operator").forEach(element => {
    element.addEventListener("click" , (e) => {operator = `${e.target.value}`
    opDisplay.textContent = `${operator}`} )});



document.querySelectorAll(".num").forEach(element => {
    element.addEventListener("click" , (e) => { 
        if (operator == false ) {
            sum += e.target.value
            display.textContent = sum



           
        }
        else if (operator){ 

            num2 += e.target.value
            display.textContent = num2





        }

       
    } )
    
});



document.querySelector(".calculate").addEventListener("click" , (e)=>{ 
    sum = parseFloat(sum)
    num2 = parseFloat(num2)

    calculate(sum,operator,num2)
    display.textContent = `${sum}`
    num2 = ""
    

    



})










function calculate(num1 , operator , num2 ){

    if (operator == "+"){ 
        addition(num1,num2)
    } 
    else if (operator == "-"){ 
        substraction(num1 , num2)
    }
    else if (operator == "×"){
        multiplication(num1 , num2)

    }
    else if (operator ==  "÷"){
        division(num1 , num2 )
    }

}

let numbers = document.querySelectorAll(".num")

numbers.forEach(button => {
    button.addEventListener("mouseenter" , (e) => { 
        e.target.style.backgroundColor = "#5a7acd"
        })
    button.addEventListener("mouseleave" ,(e) => { 
        e.target.style.backgroundColor = "#4a69bd"
    } )
    button.addEventListener("mousedown" , (e)=> { 
        e.target.style.backgroundColor = "#2a499d"
    } )
});



let Ops = document.querySelectorAll(".operator")

Ops.forEach(button => {
    button.addEventListener("mouseenter" , (e) => { 
        e.target.style.backgroundColor = "#7d5ccc"
        })
    button.addEventListener("mouseleave" ,(e) => { 
        e.target.style.backgroundColor = "#6d4cbc"
    } )
    button.addEventListener("mousedown" , (e)=> { 
        e.target.style.backgroundColor = "#4d3c9c"
    } )
});



let special = document.querySelectorAll(".special")

special.forEach(button => {
    button.addEventListener("mouseenter" , (e) => { 
        e.target.style.backgroundColor = "#44a8eb"
        })
    button.addEventListener("mouseleave" ,(e) => { 
        e.target.style.backgroundColor = "#3498db"
    } )
    button.addEventListener("mousedown" , (e)=> { 
        e.target.style.backgroundColor = "#1478bb"
    } )
});


