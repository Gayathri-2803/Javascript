// ? Strings:
// let fname='Pawan'
// let lname="Kalyan"
// let surname=`Konidela`

// console.log(typeof fname)
// console.log(typeof lname)
// console.log(typeof surname)

// console.log("My name is "+fname+" "+lname+" "+surname+" and I am serving as Deputy CM of AP")

// console.log(`My name is ${fname} ${lname} ${surname} and I am serving as Deputy CM of AP`) // string interpolation

// console.log(surname.length)
// console.log(fname[0])
// console.log(lname[0])
// console.log(surname[0])

// ?String Methods:
// let str="jspiders"
// let newstr=str.toUpperCase()
// console.log(newstr)
// console.log(newstr.toLowerCase())
// console.log(str)

// let str1="    jspiders    "
// console.log(str1.trimStart()) // removes spaces from starting of string
// console.log(str1.trimEnd()) // removes spaces from ending of string
// console.log(str1.trim()) // removes spaces from starting and ending of string
// console.log(str1)

// let str2="javascript"
// console.log(str2.replace("j","J"))
// console.log(str2.replace("j","l"))
// console.log(str2.replace("java","bhava"))
// console.log(str2.replace("js","bava")) // no change
// console.log(str2.replace("a","i"))

// let str3="    js  pi  de  rs    "
// console.log(str3.replaceAll(" ",""))

// let num=10
// console.log(num)
// console.log(typeof num.toString())
// console.log(typeof num)
// console.log(null.toString()) //?error
// console.log(undefined.toString()) //?error

//? slice():
// let str4="javascript"
// console.log(str4.slice(2))
// console.log(str4.slice(0,4))
// console.log(str4.slice(4,10))
// console.log(str4.slice(4,30))
// console.log(str4.slice(4,3))
// console.log(str4.slice(-4,-3))
// console.log(str4.slice(-4,-10))

// ? split():
// converts string to array
// based on separtor
// let str5='javascript'
// console.log(str5.split())
// console.log(str5.split(""))

// console.log('ja va sc ri pt'.split(" "))
// console.log('ja@va@s@c@rip@t'.split("@"))

// ?concat():
let fname="Pawan"
let lname="Kalyan"

// console.log(fname.concat(" ",lname))
// console.log(fname.concat(" ",lname, "Konidela"))

// ?charAt:
// console.log(fname.charAt(0))
// console.log(fname.charAt(3))
// console.log(fname.charAt(13))

// ?indexOf():
// console.log(fname.indexOf('P'))
// console.log(fname.indexOf('n'))
// console.log(fname.indexOf('a'))
// console.log(fname.indexOf('k')) // -1

// // ?lastIndexOf():
// console.log(fname.lastIndexOf('P'))
// console.log(fname.lastIndexOf('n'))
// console.log(fname.lastIndexOf('a'))
// console.log(fname.lastIndexOf('k')) //-1

//? includes():
// console.log(lname.includes('K'))
// console.log(lname.includes('k'))
// console.log(lname.includes('a'))
// console.log(lname.includes('an'))
// console.log(lname.includes('and'))

// // ? startsWith():
// console.log(lname.startsWith('K'))
// console.log(lname.startsWith('k'))
// console.log(lname.startsWith('Ka'))
// console.log(lname.startsWith('Kal'))
// console.log(lname.startsWith('Kan'))

// ?endswith():
// console.log(lname.endsWith('n'))
// console.log(lname.endsWith('an'))
// console.log(lname.endsWith('yan'))
// console.log(lname.endsWith('yn'))
// console.log(lname.endsWith('Kal'))

// ?repeat(number):
// console.log(lname.repeat(2))
// console.log(lname.repeat(5))
// console.log(lname.repeat(10))
// console.log(lname.repeat(10.56))
// console.log(lname.repeat(-5))// error


