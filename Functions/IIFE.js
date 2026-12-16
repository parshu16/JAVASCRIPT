//iii)->Immediate invoked FUnction Expression

//this type of functions are executed immediately after their declaration
//this type of functions are wrapped inside () and executed immediately using the same pair of paranthesis
//single time Use
//avoids global scope pollution

//Example:1

(()=>{
    console.log("please dont be late to the class");
})
();

//Example:2
(function(a,b){
    console.log(a+b)
})(20,10);

//Example:3
(()=>{
var trainer="ajith"
console.log(trainer)
})()

console.log(trainer)