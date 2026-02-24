//DOM=>Document object model
//the html becomes object in js 
console.dir(document.body);//show the body
//access elements for changes:
//1->selecting with id(unique):
let heading= document.getElementById("demo");
console.dir(heading);
//id is represet followed by #(in css too for design)
//2->class(for multiple same things):
let classes=document.getElementsByClassName("demo_class")
console.dir(classes)

//3->get elements by tags:
let ele=document.getElementsByTagName("h1")
console.dir(ele)
//4->QuerySelector(automatically select id|class|tag):use . for class and # for id
ele=document.querySelector("h1");//first_element
console.dir(ele);
ele=document.querySelectorAll("h1");//All_elements
console.dir(ele);

/*let div=document.querySelector("div")
let k=div.innerText;
console.log(k)
*/
let head=document.querySelector("h1");
let p=head.innerText
head.innerText="New Heading"
//1.practice question:Create a H2 hasing element name JavaScript.Append from "Student" to this text using js
//2.Create 3 div with common class name "box".access them and add some unique text to each of them
//1:
head=document.querySelector("h2");
p=head.innerText
head.innerText=p+ " from Student"
//2.
head=document.querySelectorAll("div")
let d=head[0].innerText;
head[0].innerText=d+ "Belive me ,its unique"
let i=1;
for(divs of head){
    divs.innerText="unique value " + i;
    i++;
}