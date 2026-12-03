// ? DOM (Document Object Model):
// ?1. document.getElementById('id'):
// let h1=document.getElementById('dom')
// console.log(h1)

// ?reading content:
// ? innerHTML: returns all html tags/attributes along with content
// console.log(h1.innerHTML)

// ?innerText:returns only the visible content without html tags/attributes
// console.log(h1.innerText)

// ?textContent:returns hidden content also
// console.log(h1.textContent)

// let div=document.getElementById('div')
// console.log(div)
// console.log(div.innerHTML)
// console.log(div.innerText)
// console.log(div.textContent)

// ? document.getElementsByClassName('class'): returns HTML Collection which looks similar to array but not original array so we can access elements only using index values
// let paras=document.getElementsByClassName('para')
// console.log(paras)
// console.log(paras[0].textContent)
// console.log(paras[1].textContent)
// console.log(paras[2].textContent)

// ?3. document.getElementsByTagName('tag'): returns HTML Collection which looks similar to array but not original array so we can access elements only using index values

// let allParaTags=document.getElementsByTagName('p')
// console.log(allParaTags)

// >4. document.querySelector('CSS selector'): 
// let heading=document.querySelector('#dom')
// console.log(heading)
// console.log(heading.textContent)

// let p=document.querySelector('.para')
// console.log(p)

// ?5.document.querySelectorAll("CSS selector"): returns NodeList which looks similar to array but not original array so we can access elements by using index values forEach()
// let allParas=document.querySelectorAll('.para')
// console.log(allParas)
// console.log(allParas[0])
// console.log(allParas[1])
// console.log(allParas[2])
// allParas.forEach((e1)=>{console.log(e1.textContent)})

// ? Modification:
// let h1=document.querySelector('h1')
// console.log(h1)
// h1.textContent="Document Object Model"

// let h3=document.querySelectorAll('h3')
// console.log(h3)
// h3.textContent="We are jspider students"

// let par=document.querySelectorAll('p')
// console.log(para)
// para[3].textContent="We live in btm"

// ?CSS styling:
// let head=document.querySelector('h1')
// console.log(h1)
// head.style.backgroundColor="purple"
// head.style.color="white"
// head.style.fontSize="20px"
// head.style.fontFamily="sans-serif"
// head.style.fontStyle="italic"

// ? attributes:
// let h2=document.querySelector('h2')
// h2.setAttribute("id","h2")
// h2.setAttribute("id","h3") // it overrides previous attribute
// console.log(h2)

// let p1=document.querySelector('p')
// p1.setAttribute("class","para1")
// p1.setAttribute("class","para2") // to add multiple classes use classList property
// console.log(p1)

// ?classList:
// let p1=document.querySelector('p')
// p1.classList.add('test')
// p1.classList.add('demo')
// p1.classList.add('fun')
// console.log(p1);

 // ?create:
//  let h1=document.createElement('h1')
//  h1.textContent="DOM"
//  h1.setAttribute('id','dom')
//  h1.removeAttribute('id')
//  console.log('id')
//  document.body.append(h1)
//  h1.remove()

// ?
// let div=document.createElement('div')
// div.setAttribute('id','div')

// let h3=document.createElement('h3')
// h3.setAttribute('id','h3')
// h3.textContent="I am h3 inside div"

// let p=document.createElement('p')
// p.classList.add('para')
// p.textContent="I am para inside div"

// let span=document.createElement('span')
// span.classList.add('span')
// span.style.display="none"
// span.textContent="I am span inside div"

// div.append(h3,p,span)
// document.body.append(div)

// <P class="para">I am para1</P>
// <P class="para">I am para2</P>
// <P class="para">I am para3</P>
// <P class="para">I am para4</P>

// <h2>javascript</h2> //
// <p>javascript is scripting language</p> //

// Get the container
let container = document.getElementById("container");

// 50 Heading Tags
// for (let i = 1; i <= 50; i++) {
//     let h1 = document.createElement("h1");
//     h1.innerText = "Heading " + i;
//     container.appendChild(h1);
// }

// 100 Button Tags
// for (let i = 1; i <= 100; i++) {
//     let button = document.createElement("button");
//     button.innerText = "Button " + i;
//     container.appendChild(button);
// }

// 200 Paragraph Tags
// for (let i = 1; i <= 200; i++) {
//     let para = document.createElement("p");
//     para.innerText = "Paragraph " + i;
//     container.appendChild(para);
// }
