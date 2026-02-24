// let btn1=document.querySelector("#btn1");
// btn1.onclick=()=>{
//     console.log("hey,i am back");
// }
// let div=document.querySelector("div");
// div.onmouseover=()=>{
//     console.log("you are over mouse");
// }
// btn1.addEventListener("click",()=>{
//     console.log("event listener 1");
// });
// btn1.addEventListener("click",()=>{
//     console.log("event listener 2");
// });
// const handler3=()=>{
//     console.log("event listener 3 const");
// };
// btn1.addEventListener("click",handler3);
// btn1.addEventListener("click",()=>{
//     console.log("event listener 3");
// });
// btn1.addEventListener("click",()=>{
//     console.log("event listener 4");
// });
// btn1.removeEventListener("click",handler3);

//practice question: create a toggle button that changes the screen to dark mode when clicked and light mode when 
//clicked again;

let btn=document.querySelector("#mode");
let body=document.querySelector("body");
let currMode="light";
btn.addEventListener("click",()=>{
    if(currMode==='light'){
        currMode="dark";
        body.classList.remove("light");
        body.classList.add("dark");
    }
    else {
        currMode="light";
        body.classList.remove("dark");
        body.classList.add("light");
    }
    console.log(currMode);
});