//5.Slice(startIndex,EndIndex):

//extract a portion of String
//StartIndex is included whereas EndIndex is excluded
//extraction always takes from left to right side
//-ve index values are accepted(Considered from the end)
//If startIndex is greaterthan EndIndex it returns emptyString
//doesn't effect Orginal String

let user="parshuram";
console.log(user.slice(2,3))//r
console.log(user.slice(2,2))//""
console.log(user.slice(2,9))//rshuram
console.log(user.slice(-3,-1))//ra
console.log(user.slice(-3,8))//ra
console.log(user.slice(6,3))//""
console.log(user.slice(-13,3))//par

//6.substring(startIndex,EndIndex):

//extract a portion of String
//StartIndex is included whereas EndIndex is excluded
//extraction always takes from left to right side
//-ve index values are converted to zero(0)
//If startIndex is greaterthan EndIndex it swaps the index.
//doesn't effect Orginal String

let icecream="Chocolate";

console.log(icecream.substring(2,3))//r
console.log(icecream.substring(2,2))//""
console.log(icecream.substring(2,9))//rshuram
console.log(icecream.substring(-3,-1))//ra
console.log(icecream.substring(-3,8))//ra
console.log(icecream.substring(6,3))//""
console.log(icecream.substring(-13,3))//Cho

//7.replace(oldString,newSTring):
//replaces only the first Ocuurence of oldSTring with a new String
//replaceAll()-->replaces all the occurences of the oldString with a new STring

let proposal="I Love you I Love you too";
console.log(proposal.replace("Love","Hate"))
console.log(proposal.replaceAll("Love","Hate"))

//8.includes(searchString,startIndex):

//Checks weather the given String is present in the Original String or not
//if present return true else return false
//-ve index are convreted to zero

let subject="Core Java";
console.log(subject.includes("r"))//true
console.log(subject.includes("z"))//true
console.log(subject.includes("re",2))//true
console.log(subject.includes("re",3))//false
console.log(subject.includes("ava",-100))//true


//9.indexOf(searchString,startIndex):

//returns the index of the first Occurrence of a String
//if present it returns index else return -1.
// -ve index are converted to zero

let trainer="Pavan Sir";
console.log(trainer.indexOf("a"))//1
console.log(trainer.indexOf("a",0))//1
console.log(trainer.indexOf("a",3))//3
console.log(trainer.indexOf("a",2))//3
console.log(trainer.indexOf("t"))//-1
console.log(trainer.indexOf("a",4))//-1
console.log(trainer.indexOf("a",-100))//1


//10.split(separator):

//divides the string based on the separator and returns output in the form of array

let str="Hi! there Welcome to Qspiders ";
console.log(str.split(" "))//['Hi!','there','welcome','to','Qspiders','']