//Arrays:

//Arrays are special Objects used to store multiple values into a single variable
//can store different datatypes
//are mutable (once created can be changed)
//are dynamic in size (no need to fix the length of an array)

//Creation of an Array:

//1.Using ArrayLiteral:

let trainers=["Monty","Pavan","Ajith","Rahul"];
console.log(trainers)
console.log(typeof trainers)

//2.Using ArrayConstructor:
let breakFast= new Array("Vada","Bonda","Puri","Dosa");
console.log(breakFast)
console.log(typeof breakFast)

//Accessing the Elements of an Array:

//Using Indexing
//index values starts from zero
//if the index value is equal or greater than the length it return Undefined
//[] doesn't support negative indexing

console.log(breakFast[0])
console.log(breakFast[-1])

//Length:


//is a property used to determine the no.of elements present in an Array

console.log(breakFast[breakFast.length])
console.log(breakFast[breakFast.length-1])
console.log(breakFast[breakFast.length-2])

//Mutable:

//Once created can be changed

breakFast[1]="Chapathi"
console.log(breakFast)


