// ?Broser Object Model:
// console.log(window) //global objects or parent object provided by browser

// ?dialog methods:
// ?1. prompt():
// let a = Number(prompt("enter the value of a"));
// let b = Number(prompt("enter the value of b"));
// console.log(typeof a)
// console.log(typeof b)
// console.log(a+b);

// ?2. alert():
// alert("Don't Sleep in My class")

// ?3. confirm():
// let res=confirm("Are you sure you want sleep in class....?")
// console.log(res)

// ? Asynchronous Execution:
// ?1. setTimeout(callback, delay/timeout);

// let timeId=setTimeout(()=>{
//     console.log("javascript");
// },3000);

// clearTimeout(timeId);

// ?2. setInterval(callback, interval)
// let timeId2=setInterval(()=>{
//     console.log("javascript");
// }, 2000);

// clearInterval(timeId2);

// for (var a = 1; a < 5; a++){
//     setTimeout(() => {
//         console.log(a);
//     },2000);
// }

// for (let a = 1; a < 5; a++){
//     setTimeout(() => {
//         console.log(a);
//     },2000);
// }