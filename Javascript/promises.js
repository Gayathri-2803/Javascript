// ? Promises: it is a placeholder for future task
// introduced in es6 version
// part of asynchronous javascript
// let prom=new Promise((resolve,reject)=>{
//     let a=10
//     if(a==10){
//         resolve("promise resolved")
//     }else{
//         reject("Promise rejected")
//     }
// })
// console.log(prom)
// prom.then(msg=>{
//     console.log(msg)
// }).catch(err=>{
//     console.log(err)
// })

//ex:2
// let prom2=new Promise((resolve,reject)=>{
//     setTimeout(() => {
//         res("prfomise resolved")
//     }, 2000);
// })
// prom2
// .then(mszg=>console.log(msg))
// .catch(err=>console.log(err))

// ? Promise methods:
// ? 1. Promise.all():
// let p1=Promise.reject("rejected")
// let p2=Promise.resolve("resolved")
// let p3=Promise.reject("rejected")

// Promise.all([p1,p2,p3])
// .then(msg=>{
//     console.log(msg)
// }).catch(err=>{
//     console.log(err)
// })

// ? 2. Promise.any:
// Promise.any([p1,p2,p3])
// .then(msg=>{
//     console.log(msg)
// }).catch(err=>{
//     console.log(err)
// })

//? 3.Promise.allSettled:
// Promise.all([p1,p2,p3])
// .then(msg=>{
//     console.log(msg)
// }).catch(err=>{
//     console.log(err)
// })

//? 4. Promise.race:
// let car=new Promise(res=>{
//     setTimeout(()=>{
//         res("car finished the race")
//     },2000)})

// let bike=new Promise(res=>{
//     setTimeout(()=>{
//         res("bike finished the race")
//     },2000)})

// let horse=new Promise(res=>{
//     setTimeout(()=>{
//         res("horse finished the race")
//     },2000)})

// Promise.race([car,bike,horse])
// .then(msg=>{
//     console.log(msg)
// }).catch(err=>{
//     console.log(err)
// })

// ?fetch("url"): very imp for mock and interview if they ask for syntax write this
// in mock he will ask yhis code to write

// let container=document.createElement('div')
// container.classList.add('container')

// let fetchData=fetch("https://fakestoreapi.com/products")
// .then(response=>{
//     return response.json()
// }).then(finalData=>{
    // console.log(finalData)
    // finalData.forEach(el => {
        // console.log(e1.title)
        // console.log(e1.price)
//         let img=document.createElement('img')
//         img.src=el.image

//         let title=document.createElement('h3')
//         title.textContent=el.title.slice(0,25)

//         let price=document.createElement('h4')
//         price.textContent=el.price

//         let desc=document.createElement('p')
//         desc.textContent=el.description.slice(0,50)

//         container.append(img,title,price,desc)
//     });
// })
// .catch(err=>{
//     console.log(err)
// })
// document.body.appendChild(container)

// ?Promise chaining: usage of multiple then() blocks
// to overcome promise chaining we have to use async and await
// ? async & await
// keywords
// es-6 version
// perform  asynchronous operation

// let fetchData2=async()=>{
//     try{}
//     let urldata=await fetch("https://fakestoreapi.com/products")
//     // console.log(urldata)
//     let data=await urldata.json()
//     console.log(data)
// }catch(error)

// fetchData2()

// console.log("1");
// setTimeout(() => {
//   console.log("2");
// }, 0);
// console.log("3");


// console.log("1");
// Promise.resolve().then(() => {
//   console.log("2");
// });
// setTimeout(() => {
//   console.log("3");
// }, 0);
// console.log("4");


// console.log("1");
// setTimeout(() => {
//   console.log("2");
// }, 0);
// Promise.resolve().then(() => {
//   console.log("3");
// });
// setTimeout(() => {
//   console.log("4");
// }, 0);
// Promise.resolve().then(() => {
//   console.log("5");
// });
// console.log("6");


// console.log("A");
// Promise.reject("B").catch(console.log)
// Promise.resolve("C").then(console.log);
// console.log("D");


// console.log("start");
// Promise.resolve().then(() => {
//   console.log("A");
//   Promise.resolve().then(() => {
//     console.log("B");
//   });
//   console.log("C");
// });
// console.log("end");


// function greet(callback) {
//     console.log("greet")
//   setTimeout(() => {
//     console.log("Hello");
//     callback();
//   }, 1000);
//   console.log("jsp")
// }
// console.log("Start");
// greet(() => {
//   console.log("Callback finished");
// });
// console.log("End");


// console.log("1");
// setTimeout(() => {
//   console.log("2");
//   Promise.resolve().then(() => {
//     console.log("3");
//   });
// }, 0);
// Promise.resolve().then(() => {
//   console.log("4");
//   setTimeout(() => {
//     console.log("5");
//   }, 0);
// });
// console.log("6");


// console.log("start")
// Promise.resolve("resolved").then(console.log)
// setTimeout(() => {console.log("timeout 1")});
// Promise.reject("rejected").catch(console.log)
// console.log("middle")
// Promise.resolve("resolved").then(console.log)
// console.log("end")
// for(let i=0;i<5;i++){
//     console.log(i)
// }
// setTimeout(() => {
//     console.log("timeout 2")
// },1000);










