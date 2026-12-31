//4.filter(fn(element,index,array)):

//return all the  array of elements that satisfy the specified condition
//if None of the elements satisfy the condition it returns empty
let marks=[10,45,23,65,98]
let ans1=marks.filter((element)=>{
    return element>50;

})
console.log(ans1)// [65, 98]


//4.find(fn(ele,index,array)):

//return first element that satisfy the condition
//if NOne of the elements satisfy the condition it return Undefined
let ans2=marks.find((mark)=>{
    return mark>45
})
console.log(ans2);//65

//5.some(fn(ele,index,array)):

//return true if atleast one of the array element satisfy the condition
//if none of the elements satisfy then returns false

let ans3=marks.some((value)=>{
    return value>50
})
console.log(ans3)//true

//6.every(fn(ele,index,array)):

//returns true if all the elements of the array satisy the condition else return false

let ans4=marks.every((value)=>{
    return value<10;
})
console.log(ans4)//false

//7.reduce(fn(accumulator,element,index,array),initialValue):

//transforms entire array into single value
let ans5=marks.reduce((sum,element,index,array)=>{
    return sum+=element;
},0)
console.log(ans5)//241

//8.sort(Comparefn):

//arranges the array elements in ascending order

//Note:

//a-b=>Ascending Order
//b-a=>Descending Order
//--->If compareFunction returns a negative value 'a' comes before 'b'
//--->If compareFunction returns a positive value 'b' comes before 'a'
//--->If compareFunction return 0,positions remainUnchanged

console.log(marks.sort((a,b)=>a-b))//[10, 23, 45, 65, 98]
console.log(marks.sort((a,b)=>b-a))// [98, 65, 45, 23, 10]



