Name="Iron man";
console.log(Name);
age=24;
height=56.4;
console.log(age);
console.log(height)
address=null;
console.log(address);
follow=true;
console.log(follow);
//var="variable can be updated and re declared,a global scope variable"
//let="variable cannot be redeclard but can be updated,block scope variable";
//const="cannot be re declared and cannot be updated";
{
    let a="name";
    //let a="hello";Error;
    console.log(a);
}
{
    let a="NAME";
    console.log(a);
}
//primitive date type={number,string ,boolean,undefined,null,bigInt,symble}
let k=BigInt("123");
console.log(typeof(k));
k=Symbol("sym");
console.log(typeof(k));
//non-primitive={object(array,functions)};
//object=collection of values;
const student={
    fullName:"Rahul",
    age:24,
    cgpa:3.5,
    isPass:true
};
console.log(student);
console.log(student["cgpa"]);
console.log(student.cgpa);
console.log("abcd"+123);
console.log("123"+456);