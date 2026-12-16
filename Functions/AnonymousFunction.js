// FunctionExpression

//if the functions are stored in a variable,they are referred as function expression
//Functions are treated as values

//*Example

let ex=function demo(){
    console.log("hello");
}
ex()

//i)->AnonymousFunction:
//they are the type of function which donot have a function name
//store them in a function,commonly used as callback functions

let ex1=function(){
    console.log("Hii Welcome to Js")
}
ex1()

const sum=function(a,b){
    console.log(a+b)
}
sum(21,3)

const prod=function(a,b){
    return a*b
}
console.log(prod(2,3))