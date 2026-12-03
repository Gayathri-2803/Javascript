// ? Object: collection of key-value pairs // mutable// we can access by dot operator, []
// !Ways to create Object
// ?1. Using Literals:
// let  std={
//     name:'Gayathri',
//     course:'devops',
//     branch:'btm jspiders',
//     address:{
//         state:'karnataka',
//         city:'bangalore',
//         pincode:560068
//     },
    // skills:['js','java','css','html'],
    // isMaried:false
    //}
// ?reading:
// console.log(std.name)
// console.log(std['course'])
// console.log(std.address.state)
// console.log(std.address.city)

// ?update:
// std.name="Manikanta"
// std.address.state="UP"
// console.log(std)

// ?delete
// delete std.address.pincode
// delete std.isMaried
// console.log(std)

// ?2. Using new keyword:
// let std2=new Object({name:'abc'})
// std2.age=22
// console.log(std2)

// ?3. Using function Constructor:
// function student(sname,sid,course){
//     this.sname=sname
//     this.sid=sid
//     this.course=course
// }
// let s1=new student('Gayathri',101,'devops')
// let s2=new student('Manikanta',102,'devops')
// console.log(s1)
// console.log(s2)

// ?4. Using class: es6 version
// class person{
//     constructor(sname,sid,course){
//         this.sname=sname
//         this.sid=sid
//         this.course=course
//     }
// }
// let p1=new person('Mani',101,'Btech')
// let p2=new person('Sonu',101,'BE')
// console.log(p1)
// console.log(p2)

// ?Object Methods:
// let products={
//     name:'Lenova',:
//     price:35000,
//     color:'black',
//     processor:'i5',
//     ram:'16gb',
//     ssd:'512gb',
//     graphics:'nividia',
//     screen:'Oled',
// }

//? 1. Obect.keys(): returns array of keys
// console.log(Object.keys(products))
// 2. Object.values(): returns array of values
// console.log(Object.values(products))
//? 3. Object.entries(): returns array of key-value pairs
// console.log(Object.entries(products))
// //? 4. Object.seal(): prevents adding new properties to the object but we can update existing properties
// Object.seal(products)
// products.price=35000
// products.size=20
// delete products.name
// products.name='hp'
// console.log(products)
// ? 5. Object.freeze(): prevents adding new properties and updating existing properties
// Object.freeze(products)
// products.size=20
// delete products.name
// products.name='hp'
// console.log(products)
//?