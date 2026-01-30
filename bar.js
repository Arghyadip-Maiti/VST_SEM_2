// let searchQuery = " Learn JavaScript Functions Arrow IIFE ";

// //--------------------------------------------------

// let newstr=searchQuery.trim();
// console.log(newstr);

// //--------------------------------------------------

// let lower=searchQuery.toLowerCase();
// console.log(lower);

// //--------------------------------------------------

// let upper=searchQuery.toUpperCase();
// console.log(upper);

// //--------------------------------------------------

// let js1=newstr.substring(6,16);
// console.log(js1);

// //--------------------------------------------------

// let js2=newstr.slice(6,16);
// console.log(js2);

// //--------------------------------------------------

// let isPresent1=newstr.includes('functions');
// console.log(isPresent1);

// let isPresent11=lower.includes('functions'.toLowerCase());
// console.log(isPresent11);

// //--------------------------------------------------

// let isPresent2=newstr.includes('arrow');
// console.log(isPresent2);

// let isPresent22=lower.includes('arrow'.toLowerCase());
// console.log(isPresent22);

// //--------------------------------------------------

// let isPresent3=newstr.includes('iife');
// console.log(isPresent3);

// let isPresent33=lower.includes('iife'.toLowerCase());
// console.log(isPresent33);

// //--------------------------------------------------

// let char=searchQuery.charAt(6);
// console.log(char);

// //--------------------------------------------------

// let code=searchQuery.charCodeAt(6);
// console.log(code);

// //--------------------------------------------------

// let caseinsensitive=newstr.toLowerCase().includes('javascript'.toLowerCase());
// console.log(caseinsensitive);

//=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-

//slice returns a new array...
//splice updates the original array...

// let arr=[0,1,2,3,4,5,6,7,8,9];
// let newarr=arr.splice(3,4);
// console.log(newarr);
// console.log(arr);

//--------------------------------------------------------

// let a={
//     name:'asfg'
// };
// let b=a;
// b.name="betty";
// console.log(a.name);


//========----==== spread operator ====-----========
// let a={
//     name:'asfg',
//     age:12
// };
// let b={...a};------spread operator{...variable};
// b.name="betty";
// b.age=123;
// console.log(a.name);
// console.log(a.age);

//========-----=====Deep Object=====------=========

// let data={
//     name:'adm',
//     age:20,
//     adress:{
//         state:'delhi',
//         city:'asdf',
//         l1:{L1:'p',L2:'s'}
//     }
// }

// let b={...data};
// b.name='betty';
// b.adress.city='pune';//---spread operator kaj korbe na ... shallow copy tei thakbe...

// console.log(data.name,data.adress.city);



// //\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\
// \\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//

//  /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\
//  \/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/



const employee={
    calcTax(){
        console.log('tax rate is 10%');
    }
}

