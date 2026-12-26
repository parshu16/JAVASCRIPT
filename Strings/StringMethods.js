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