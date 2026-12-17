//ii)Function that return another function

//Example
function outer(){
    console.log("Outer function executed");
    return function inner(){
        console.log("inner function executed...")
    }
}
//Way:1
let r1=outer()
r1()
//Way:2
outer()()

//Example:2
function qspiders(){
    let trainer="pavan"
    return ()=>{
        let subject="CoreJava"
        return ()=>{
            let noofDays=90
            return ()=>{
                console.log(trainer+" Having "+subject+" took classes for "+noofDays+" to complete..")
            }
        }
    }
}
//Way:1
let q1=qspiders()
let q2=q1()
let q3=q2()
q3()
//Way:2
qspiders()()()()

//Example:3
function breakfast(){
    return function lunch(){
        return function dinner(){
            return "Chicken";
        }
    }
}
//Way:1
let b1=breakfast()
let l1=b1()
console.log(l1())
//Way:2
console.log(breakfast()()())

//Currying

//->It is the process of transforming the function taking multiple arguements into 
//nested series of function each taking single arguement

//Function taking multiple arguements

function add1(a,b,c){
    return a+b+c
}
console.log(
add1(10,20,30))

//Nested series of function each taking single arguement
let result= a=> b=> c=> d=> a+b+c+d
console.log(result(1)(2)(3)(4))