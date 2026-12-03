// ? Destructuring:(very imp for interview)
// extracting or unpacking the values from array or object
// ?array
// let arr=[10,20,30,40,50]

// console.log(arr)

// ? rest operator:
// let arr=[10,20,30,40,50]

// let [a,b,...args]=arr
// console.log(a)
// console.log(b)
// console.log(args)

// let {name,salary,...details}=person
// console.log(name)
// console.log(salary)
// console.log(details)

// ?spread operator:
// ...
// console.log()

// function demo(a,b,...args){
//     console.log(a)
//     console.log(b)
//     console.log(c)
//     console.log(d)
//     console.log(e)
//     console.log(args)
//     args.forEach(el=>{
//         console.log(el)
//     })
// }
// demo(...arr)


// ?shallow copy:
// let arr2=[...arr]
// arr2[0]=2000
// console.log(arr2)
// console.log(arr)

// let student={...person}
// student.name="Mani"
// student.salary=25000
// student.address="KA"
// student.address.state="KA"
// student.address.city="Blr"

// console.log("original object: ",person)
// console.log("copied object:",student)

// ? deep copy:
// in two ways
// 1. by using JSON(JavaScript Object Notation) Methods
// ?JSON.stringify():takes input as js object and converts into json string
// console.log(JSON.stringify(person))

// ?JSON.parse():takes input as json string and converts into js object
// console.log(JSON.parse(JSON.stringify(person)))

// let deepCopy=JSON.parse(JSON.stringify(person))

// deepCopy.name="Mani"
// deepCopy.salary=25000
// deepCopy.address="KA"
// deepCopy.address.state="KA"
// deepCopy.address.city="Blr"
// console.log(original object,deepCopy)
// console.log(copied object,deepCopy)

// age:22,
// salary:200000,
// address:{

// },
// company:undefined,
// role:null,
// dob:new Date("2026/9/21")

// ? Limitations on JSON Methods:
// key with undefined as a value is remobved
// date is converted to string
// function are removed

// ? 2. by using structuredClone():
// let strCopy=structuredCole(person)
// console.log("structured Cone: ",strCopy)

// !Note: function is not allowed  in both ways because we cannot create a copy for function.

let str="JavaScript"
let result=str.slice(-6);
console.log(result)

let str1="ap&ple,ban&ana,man&go";
let result1=str1.split(",");
console.log(result1);
console.log(str1.split("&"));