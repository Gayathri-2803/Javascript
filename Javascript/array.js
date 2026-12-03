// ?Arrays:
// non-primitive DT
// mutable in nature
// dynamic in nature(no fixed length)
// collection of both homogeneous and heterogeneous datatypes
// index based and stores from 0

// ? creating  array by using literals
// let arr=[10,"jspiders",true,undefined,null,()=>{},[],'a',20.44]
// console.log(arr)
// console.log(arr.length)
// console.log(arr[0])
// console.log(arr[9])
// console.log(arr[90])

// ?creating array using new keyword:
// let arr2=new Array()

// ?Update:
// let nums=[10,20,30,40,50]
// console.log(nums)
// nums[0]="jspiders"
// nums[4]="jspiders"

// nums[40]="jspiders"
// console.log(nums)
// console.log(nums.length)

//? delete:
// delete nums[2]
// delete nums[3]
// console.log(nums)
// console.log(nums.length)

// let arr=[]
// arr[100]=10
// console.log(arr.length)

// !Array methods:
// ?Mutating Methods of array:
// ?push():
// add elements at the end of array
//returns new length of array
// let nums=[10,20,30,40,50]
// nums.push(60)
// nums.push(70,80,90,100,200,300,400)
// console.log(nums)

//  ?pop():
// nums.pop()
// nums.pop()
// nums.pop()
// nums.pop(5)
// console.log(nums.pop())
// console.log(nums)

// ? unshift():
// nums.unshift("Mani","Gayathri","sonu","Ammu")
// console.log(nums)

// ?shift():
// nums.shift()
// nums.shift()
// nums.shift()
// console.log(nums.shift())

// ?splice():
// let nums2=[10,20,30,40,50]
// console.log(nums2.splice(3))
// nums2.splice(2,2)
// nums2.splice(1,3,100,200,300)
// nums2.splice(1,0,100,200,300)
// console.log(nums2)

// ? sort():
// let names=['gayathri','mani','arjun','ammu','teju','sonu','mansi','sakhi','sakha','yashu']
// console.log(names.sort())

// let numbers=[100,10,1,20,50,5,3,9,200,400]
// console.log(numbers.sort((a,b)=>a-b))
// console.log(numbers.sort((a,b)=>b-a))

// ?reverse():
// let sortedArr=names.sort()
// console.log(sortedArr.reverse())
// console.log(numbers.reverse())

// console.log(names.sort().reverse()) // chaining

// ? Non-Mutating Methods:
// let nums3=[10,20,30,40,50]
// console.log(nums3.toString())

// // ? join("Separatort"):
// console.log(nums3.join())
// console.log(nums3.join(""))
// console.log(nums3.join(" "))
// console.log(nums3.join("@"))

// let str="we are indians"
// console.log(str.split(" ").reverse(" ").join(" "))

// console.log(str.split("").reverse().join(""))

// console.log(str.split("").reverse().join("").split(" ").reverse().join(" ")) 

// ?includes():
// let nums4=[10,20,30,40,50,10,60]
// console.log(nums4.includes(30))
// console.log(nums4.includes(100))

// ?indexOf():
// console.log(nums4.indexOf(10))
// console.log(nums4.indexOf(60))
// console.log(nums4.indexOf(160))

// ?lastIndexOf():
// console.log(nums4.lastIndexOf(10))
// console.log(nums4.lastIndexOf(60))
// console.log(nums4.lastIndexOf(600))

// ?at(index):
// console.log(nums4.at(4))
// console.log(nums4.at(6))
// console.log(nums4.at(10))

// ?concat():
// let str=['a','b','c']
// let num=[1,2,3]
// console.log(num.concat(str))
// console.log(num.concat(num))

// slice:
// in interview they will ask diff between slice and splice
// let nums5=[10,20,30,40,50,60]
// console.log(nums5.slice(3,6))
// console.log(nums5.slice(1,5))
// console.log(nums5.slice(6,2))

//? flat:
// let num6=[10,[20,[30,[40,[50,[60],70]],80],90],100]
// console.log(num6.length)
// console.log(num6.flat())
// console.log(num6.flat(1))
// console.log(num6.flat(2))
// console.log(num6.flat(3))

// ?when we don't know depth
// console.log(num6.flat(Infinity))

// ? array advance methods:
// ?forEach():
let num=[0,10,20,10,5,2,30,40,7,9,50]
// let res=num.forEach((ele,index,arr)=>{
//     console.log(ele)
//     console.log(index)
//     console.log(arr)
//     // return ele // undefined
// })
// console.log(res)// undefined because forEach will not support return

// let arr=[1,2,3,4];
// let sum=0;
// arr.forEach(value=>{
//     sum+=value;
// });
// console.log(sum);

// ?find(): returns 1st matching element
console.log(num.find(el=>el>20))

console.log(num.find(el=>el%2!=0))
console.log(num.find(el=>el%2==0))

console.log(num.find(el=>el%2==0))// returns first truthy value

// ?filter(): returns array of elements which are satisfying the condition
// console.log(num.filter(el=>el>20))

// console.log(num.filter(el=>el%2==0))

// console.log(num.filter(el=>el%2!=0))

// let num=[20,10,NaN,0,undefined,7,null,50]// imp for interview
// console.log(num.filter(el=>el))// returns all truthy values

// console.log(num.filter((el,index)=>index))// returns all elements except 1st element because index of 1st element is 0 which is falsy value

// ?map(): returns new array of elements after performing the operation on each element
// let num=[1,2,3,4,5]
// console.log(num.map(el=>el*el))

// console.log(num.map(el=>el>0)) // boolean values
// console.log(num)

// ? cube elements if its even else square it
// console.log(num.map(el=>{
//     if(el%2==0){
//         return el**3
//     }else{
//         return el**2
//     }
// }))

// ?find elements greater than 3 and square it
// console.log(num.filter(el=>el>3).map(el=>el**2))

// ?some(): atleast one element should satisfy the condition to return true // they will ask in interview what is the difference between some and every
// let num=[10,20,30,40,50]
// console.log(num.some(el=>el%2==0))

// console.log([].some(el=>el>0))// false because array is empty

// ?every(): all elements should satisfy the condition to return true
// console.log(num.every(el=>el%2!=0))

// console.log([].every(el=>el>0)) // true because array is empty and there is no element to check the condition so it will return true

// ?reduce(): returns single value after performing the operation on each element
// let number1=[10,20,30,40,50]
// sum of elements
// console.log(number1.reduce((acc,el)=>acc+el,0))
// console.log(number1.reduce((acc,el)=>acc*el))

// let number2=[10,2,3,4,5]
// sum of squares of all elements
// console.log(number2.map(el=>el**2).reduce((acc,el)=>acc+el))

//?without using map
// console.log(number2.reduce((acc,el)=>acc+el**2,0))

//? product of the square of all elements
// console.log(number2.reduce((acc,el)=>acc*el**2,1))

// ?occurences of each element:
// let elements=[10,'a','b','c',20,30,10,'a','c',30,10,'a','b']
// console.log(elements.reduce((acc,ele)=>{
//     acc[ele]=(acc[ele]||0)+1
//     return acc
// }





