// Functions:
// functions demo(){
//     console.log("demo executed");
// }
// demo()
// hoisting is possible only in normal functions

// Parameterized function:
// parameters: variables which are passed during function declaration.
// arguments: values which are passed during function invokation.

// function add(a,b)
// {
//     console.log("add executed");
// }
// add(15,17)

// default values:
// function sub(a,b)
// {
//     console.log("sub executed")
//     console.log(a-b);
// }
// sub(15,5)

// function sub(a,b=10)
// {
//     console.log(a-b);
// }
// sub(15,undefined)

// function sub(a,b=10)
// {
//     console.log(a-b);
// }
// sub(15,null)

// ? return type:
// function mul(a,b)
// {
//     console.log(a*b)
//     // return a*b
// }
// let res=mul(10,20)
// console.log(res)
// or
// console.log(mul(10,20))

//? default return value is undefined for every function
// function mul(a,b)
// {
//     return
// }
// console.log(mul(10,20))

//? Anonymous function: function which is declared with function keyword without the function name.
// let function ()
// {
//     console.log(object);
// }
// anyms()

// ? arrow function:
// let test=()=>{
//     console.log("arrow function")
// }
// test()

// ? Characteristics:
// ?1. No parameters:
// let test()=>{
//     console.log("arrow function");
// }
// test()

// ? 2. Single parameters:
// let add=a=>{
//     console.log(a)
// }
// add(10)

// ? 3. More than one parameter:
// let sub=(a,b)=>{
//     console.log(a-b)
// }
// sub(10,5)

// ? 4. Implicit return:
// let sub=(a,b)=>a-b
// console.log(sub(10,5))

// ?5. Explicit return:
// let op=(a,b)=>{
//     console.log(a+b)
//     console.log(a-b)
    // console.log(arguments) // reference error
//     return a*b
// }
// let mul1=op(10,30)
// console.log(mul1)
// console.log(op.length) // length depends on number of parameters except default values

// ! Limitations:
// no "this" keyword in arrow function.
// cannot be used as constructor.
// no arguments object in arrow function.


// ;(function demo(){
//     console.log("demo")
// })()
// ;
// (()=>{
//     console.log("arrow using IIFE") // iife interview question
// })();

// (function(){
//     console.log("anonymous");
// })()

// ?Higher Order Function: 
// Function which accepts another function as argument
// Ex-1: example we can write for call back function
function students(){
    console.log("we are students");
}

// function jsp(a){
//     a()
    // console.log(typeof a)
//     console.log("students comes to jspiders")
// }
// jsp(students)

// Ex-2:
// function jspiders(jsp){
//     console.log("jspiders")
//     jsp()
// }
// jspiders(()=>console.log("students from blr"))

// ? Function which returns another function
// Ex-1:
// function burgerking(){
//     console.log("place an order")
//     return ()=>{
//         console.log("order placed")
//     }
// }
// let order=burgerking()
// order()


// ? Callback function:
// function which is passed as an argument to another function


//? Nested Function: function inside another function
//closure and write one ex
// higher order (HOF), arrows, IIFE is 100 sure they will ask in interview.
// function outer(){
//     console.log("outer function")
//     function inner(){
//         console.log("inner function")
//     }
//     inner()
// }
// outer()

// var a=10
// let b=20
// const c=30
// console.log(a)
// console.log(b)
// console.log(c)

// function demo(){
//     console.log("demo executed")
// }
// demo()

// function demo(a,b){
//     let x=100
//     var y=200
//     console.log("demo executed");
// }
// demo(10,20)

// function outer(){
//     let a=10
//     console.log("outer function")
//     function inner(){
//         let b=20
//         console.log("inner function")
//         console.log(a+b);
//     }
//     return inner
// }
// let inner=outer()
// inner()
// inner()
// inner()

// closer:
// function jsp(name){
//     function test(){
//         console.log(object)
//     }
//     test()
// }
// jsp("jspiders")

// ?create counter example using closure
// function counter(){
//     let count=0
//     function increaseCount(){
//         count++
//         console.log(count)
//     }
//     return increaseCount
// }
// let incCount=counter()
// incCount()
// incCount()
// incCount()
// incCount()
// incCount()
// incCount()


