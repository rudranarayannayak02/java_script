// // function name(){
// //     console.log("r");
// //     console.log("u");
// //     console.log("d");
// //     console.log("r");
// //     console.log("a");
// // }
// // name();

// function add(a,b){
//   return a+b;
// }
// console.log(add(3,4));

// let result = add(5,7);
// console.log(result);
// // in a function after return kuch v print nehi hoga

// function loogedIn(userName){
//    return `${userName} is logged` 
// }
// console.log(loogedIn())//undeifined is looged
// console.log(loogedIn(""))// is looged
// console.log(loogedIn("rudra"))// rudra is logged

// let arr=[34,45,67,89];

// function getSecondNum(anyArray){
//      return anyArray[1];
// }
// console.log(getSecondNum(arr));

// // obj5={
// //     name:"er rudra",
// //     age:20
// // }

// function getName(xyz){
//     return `${xyz.name}`
// }
// console.log(getName({
//     name:"er rudra",
//     age:20
// }))


// //~============This Keyword======================
// console.log(" let study this keyword");
// console.log(this);

// let man= {
//     name:"maku",
//     age:20,
//     greet: ()=>{
//         console.log(this.name)
//     }
// };
// man.greet();

// // !correct way
// let men2={
//     name:"santosh",
//     age:23,
//     greet:function(){
//        let arrow= ()=>console.log(this.name);
//         arrow();
//     }
// };
// men2.greet();