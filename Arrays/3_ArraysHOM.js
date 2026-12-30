//Higher Order Methods

// accept callback functions as an argument.
// they simplying the concept of looping.
// widely used in modern javascript and react applications.

//11)forEach(fn(element,index,array))

// itterates upon the array elements and perform a specific operartion.
// it cannot return values if returned give undefined.
let trainers = ["Monty", "Pavan", "Deva"]
trainers.forEach((element,index,array) => {
  console.log(element+" *")
  console.log(element.toUpperCase())
  console.log(element.length)
  console.log(element[0])
  console.log(index)
  console.log(array)
})

let forEachOutput = trainers.forEach((hero) => {
  return `Namaste ${hero}`
})
console.log(forEachOutput)

//12)map(fn(element,index,array))

// itterates upon the array elements and perform a specific operartion.
// it returns an array of transformed elements
trainers = ["Monty", "Pavan", "Deva"]
trainers.map((element,index,array) => {
  console.log(element+" *")
  console.log(element.toUpperCase())
  console.log(element.length)
  console.log(element[0])
  console.log(index)
  console.log(array)
})

let mapOutput = trainers.map((hero) => {
  return `Namaste ${hero}`
})
console.log(mapOutput)