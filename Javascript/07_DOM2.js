// let newBtn=document.createElement("button");
// newBtn.innerText="Click Me";
// let div=document.querySelector("div")
// div.append(newBtn);
// div.prepend(newBtn);
// // div.after(newBtn);
// // div.before(newBtn);
// let newH=document.createElement("h1");
// newH.innerHTML="<i>Hi, I am new!!</i>";
// document.querySelector("body").prepend(newH);
// let para=document.querySelector("p");
// para.remove();
//Q1,crate element button ,write click me on it,add it as the first element of the body.color background and text too.
 let newBtn=document.createElement("button");
 newBtn.innerText="Click Me";
 let body=document.querySelector("body");
 body.append(newBtn);
 newBtn.style.backgroundColor="red";
 newBtn.style.color="white";

 //Q2:create a para tag in html.give it a class and  some styling.now create a new class  in 
 // css and try to append it in html using js.did you notice how you overwrirte the previous class?
 //solve this problem using classlist.
 let para=document.querySelector("p");
 para.setAttribute("class","newclass");
 para.classList.add("myclass");

