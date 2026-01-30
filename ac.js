let abcd=document.querySelector("#search");
let btn=document.querySelector("#btn");
let loc=document.querySelector(".loc");
btn.addEventListener("click",()=>{
    let c=abcd.value.trim();
    if(c!==""){
        loc.innerText=c;
        abcd.value = "";
    }
})