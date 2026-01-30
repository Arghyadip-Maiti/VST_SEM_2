
//    class 1        //

// var val=10;
// function display(){
//     val=20;
//     console.log(val);
// } 
// display();
// console.log(val);


// let val=10;
// function display(){
//     let val=20;
//     console.log(val);
// } 
// display();
// console.log(val);


// var x=10;
// let y=55;
// function outer(){
//     let y=20;
//     function inner(){
//         let z=30;
//         console.log(x,y,z);
//     }
//     inner();
// }
// outer();


//function a(){
  // console.log(x);//not 20 20 20 as fun a is not inside fun b...so the ans is 20 10 20
//}
// function b(){
//     let x=20;
//     console.log(x);
//     a();
//     console.log(x);
// }
// let x=10;
// b();


//     class 2.   //


// greet(3);
// function greet(a){
//   console.log("parameter",a);
//   return a;
// }
// greet("aaa");
// greet();
// greet(3,"aaa");


// function greet(a){
//   console.log("parameter",arguments[2]);//---you can access any argument you want.
//   console.log("parameter",arguments[2]+arguments[3]);//---you can access any argument you want.
// }
// greet(1,2,"aaa",3,4);

// function noOfArg(){
//   console.log(arguments.length);
// }
// noOfArg(1,2);
// // using rest operator
// function finArg(...arg){
//   console.log(arg);
// }
// finArg(1,2,3);
// function finArg(a,b,...arg){
//   console.log(arg);
//   console.log(a,b,arg);
// }
// finArg(1,2,3,4,5,6);

//for arrow func and functional expression this syntax of argument will not work..



// ----class task----//

// let fh=500;
// let gst=18;
// let dis=10;
// function price(a){
//   let p;
//   p=fh*a;p+=p*gst/100;
//   if(a>=10){p-=p*dis/100;}
//   return p;
// }
// console.log(price(2));

// let fh=500;
// let gst=18;
// let dis=10;
// let price=(a)=>{
//   let p;
//   p=fh*a;p+=p*gst/100;
//   if(a>=10){p-=p*dis/100;}
//   return p;
// }
// console.log(price(20));

// let x=10;
// let outer=()=>{
//   let x=20;
//   let inner=()=>{
//     console.log(x);
//   }
//   inner();
// }
// outer();

//  -------------//


//------------------- class 3 --------------------//


// console.log('asdfee'.substring(1,23));
// console.log('asdfee'.slice(1,23));
// console.log('asdfee'.slice(-));
// let s;
// console.log(s+7);

//--------------- class 4 ---------------//

//-------Asynchronus Programming--------//
console.log('a');

function fun(){
  console.log('b');
}

setTimeout(fun,0);//---give this task to web API...baki gulo js nije korche...tai seguli taratari korche...

console.log('c');
console.log('c');
console.log('c');

//-------callback queue-----------//

//imp things ;- Call Stack -> Web API(browser) -> Callback Queue -> Event Loop -> Call Stack

//* callstack has to be clear then only event loop will move the ans from callbackqueue

//----Quiz 1-----//
console.log('start');
setTimeout(()=>{
  console.log('First');

})


