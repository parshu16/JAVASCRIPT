//HOF(HigherOrderFunction)

//A function can be called as hof if:
//i)Function take another function as an arguement
//ii)Function return another function

//i)Function take another function as an arguement

//Example:1

function user(triner,msg,fn){
    fn(triner,msg)
}
function askQuestion(triner,msg){
    console.log("Hello "+triner+" "+msg)
}
user("Pavan Sir","How is your Life going?",askQuestion)

//Example:2
let add=(a,b)=>a+b;
let sub=(a,b)=>a-b;
let mul=(a,b)=>a*b;
let div=(a,b)=>a/b;
let calculator=(a,b,fn)=>{
    return fn(a,b)
}
console.log(calculator(20,30,add));
console.log(calculator(20,30,sub));
console.log(calculator(20,30,mul));
console.log(calculator(20,30,div));

//Note:Function which is passed as an arguement to hof is called as callback function
//hof->calculator,,,,calback->add,sub,mul,div

