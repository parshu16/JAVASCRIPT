//ii)ArrowFunction
//ES6(2015)
//shoter syntax to create a function
//doesnot have function keyword as well as function name
//modern js and react applications
//lambda expressions


//Example:(Normal Arrow FUnction)
let breakfast=()=>{
    console.log("Had Breakfast?")
}
breakfast()

//Example:2(Parameterized Arrow Function)
let div=(a,b)=>{
    console.log(a/b)
}
div(9,3)
div(81,9)

//Types(Based on return Keyword)

//a)Explicit Return Arrow Function
//if you need to return a value and if you use return keyword then it is a explicit return arrow function
let explicit=(a,b)=>{
    return a+b
}
console.log(explicit(2,3))

//b)Implicit Return ArrowFunction
//If you need to return a value and we dont use return keyword then it is a implicit return arrow function
//single line expression
//remove return keyword as well as curly braces
let implicit=(a,b)=>a+b
console.log(implicit(2,3))

//Behaviour
//a)Single Parameter (No need to specify paranthesis for parameters)

const askSomething=msg=>msg
console.log(askSomething("How is your life going on?"))

//b)No Parameters(if there are no parameters then we can replace paranthesis with underScore)

const hadChai=_=>true
console.log(hadChai())