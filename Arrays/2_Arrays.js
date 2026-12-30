//Methods:

//1.Push():---> adds an element into an array at the end

let movies=["Darling","Mirchi"];
console.log(movies)// ['Darling', 'Mirchi']


movies.push("Raghavendra","Rebel")
console.log(movies)//(4) ['Darling', 'Mirchi', 'Raghavendra', 'Rebel']


//2.pop():--->removes an element from the end of an array

movies.pop()
console.log(movies)//['Darling', 'Mirchi', 'Raghavendra']


//3.Unshift():--->adds element at starting of an array

movies.unshift("Salaar","Kalki","Spirit")
console.log(movies)// ['Salaar', 'Kalki', 'Spirit', 'Darling', 'Mirchi', 'Raghavendra']

//4.Shift():--->remove the starting element of an array

movies.shift()
console.log(movies)// ['Kalki', 'Spirit', 'Darling', 'Mirchi', 'Raghavendra']



//5.Array.isArray():

//checks weather the given value is an array or not
//if it is an array returns true else false

console.log(Array.isArray(movies))//true
console.log(Array.isArray(["sprite"]))//true
console.log(Array.isArray([]))//true
console.log(Array.isArray({}))//false

//6.toString():

//converts given array to String

let heros1=["Prabhas","Darling","Deva"]
console.log(heros1.toString())//Prabhas,Darling,Deva
console.log(typeof heros1.toString())//String

//7.concat():

//combine one more array to new Array

let heroins=["Tillu","Abhi","Karthik","bharath"]
// let heros=["Nakshatra","Rakshitha","Manogna"]
// console.log(heroins.concat(heros))// ['Tillu', 'Abhi', 'Karthik', 'bharath', 'Nakshatra', 'Rakshitha', 'Manogna']
// console.log(heros.concat(heroins))//['Nakshatra', 'Rakshitha', 'Manogna', 'Tillu', 'Abhi', 'Karthik', 'bharath']
// console.log(heros.concat("Nithin","Akash",heroins))// ['Nakshatra', 'Rakshitha', 'Manogna', 'Nithin', 'Akash', 'Tillu', 'Abhi', 'Karthik', 'bharath']

//8.join(separator):

//combines the array elements based on the separator in between
//output will be returned in the form of string

// console.log(heroins.join("@"))//Tillu@Abhi@Karthik@bharath
// console.log(heroins.join("😎"))//Tillu😎Abhi😎Karthik😎bharath

//9.reverse():

//reverses the array

console.log(heroins)//['Tillu', 'Abhi', 'Karthik', 'bharath']
console.log(heroins.reverse())//['bharath', 'Karthik', 'Abhi', 'Tillu']

//10.includes(searchValue,startIndex):

//checks weather tbe searchElement is present or not
//returns true if it is present else false
//supports negative indexing

let lunch=["Biryani","FriedRice","WhiteRice","CurdRice"]
console.log(lunch.includes("Egg"))//false
console.log(lunch.includes("WhiteRice"))//true
console.log(lunch.includes("WhiteRice",2))//true
console.log(lunch.includes("WhiteRice",-4))//true
console.log(lunch.includes("WhiteRice",-1))//false
console.log(lunch.includes("Biryani",2))//false

//11.indexOf(searchValue,StartIndex):

//return the index of firstOccurence of an element in an array
// if the element present returns index else returns -1
//supports negative indexing

let distraction = ["Instagram", "Call", "Late", "Girls", "Call"];

console.log(distraction.indexOf("Instagram"));    // 0
console.log(distraction.indexOf("Call"));         // 1
console.log(distraction.indexOf("Whatsapp"));     // -1
console.log(distraction.indexOf("Call", 2));      // 4
console.log(distraction.indexOf("Late", 3));      // -1
console.log(distraction.indexOf("Late", -4));     // 2
console.log(distraction.indexOf("Late", -2));     // -1

//12.slice(startIndex,endIndex):

//extract a portion id an array and returns a new array
//startIndex is include whereas endIndex is excluded
//supports negative indexing
//if startIndex is greater than endIndex it returns empty array
//doesn't modify original array

let chocolates=["melody","Cadbury","5star","Silk"]
console.log(chocolates.slice(1,1))//[]
console.log(chocolates.slice(1,4))// ['Cadbury', '5star', 'Silk']
console.log(chocolates.slice(2,3))//['5star']
console.log(chocolates.slice(-4,3))//['melody', 'Cadbury', '5star']
console.log(chocolates.slice(4,0))//[]
console.log(chocolates)// ['melody', 'Cadbury', '5star', 'Silk']


//13.splice(startIndex,deleteCount,elementsToBeadded):

//used to modify the elements of an array
//which means this method helps to add,update,delete the elements of an array
//supports negative indexing
//splice method returns array of deleted elements
//modifies original array
let newYear=["gym","wakeup"]
console.log(newYear)//['gym', 'wakeup']

//@Add
newYear.splice(1,0,"EatHelthy","StopDrinking")
console.log(newYear)//['gym', 'EatHelthy', 'StopDrinking', 'wakeup']

//@Update:
newYear.splice(3,1,"WakeupLate")
console.log(newYear)//['gym', 'EatHelthy', 'StopDrinking', 'WakeupLate']

//@Delete:
newYear.splice(1,2)
console.log(newYear)//['gym', 'WakeupLate']

//@NegativeIndexing:
newYear.splice(-2,1,"LearnNewSkill","EarnMoney")
console.log(newYear)//['LearnNewSkill', 'EarnMoney', 'WakeupLate']









