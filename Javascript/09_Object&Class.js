//a js is a entity having state and behaviour(properties and method)
//js object has special property called prototype
// const student={
//     Name:"fizz",
//     marks:90,
//     printMarks:function(){
//         console.log("print marks : ",this.marks);
//     },
// };
// student.printMarks();
// const employee={
//     calcTax(){
//         console.log("tax is 10%");
//     },
// };
// const Rahim={
//     salary:50000,
// };
// const Rahim2={
//     salary:50000,
// };
// const Rahim3={
//     salary:50000,
//     calcTax(){
//         console.log("tax is 20%");
//     },
// };
// Rahim.__proto__=employee;
// Rahim2.__proto__=employee;
// Rahim.calcTax();
// Rahim3.__proto__=employee;
// Rahim3.calcTax();
//Main one has preference;
//class:
// class ToyotaCar{
//     start(){
//         console.log("start");
//     }
//     stop(){
//         console.log("Stop");
//     }
//     setbrand(brand){
//         this.brand=brand;
//     }
// }
// let fortuner=new ToyotaCar();
// let nesum=new ToyotaCar();
// fortuner.start();
// nesum.stop();
// nesum.setbrand("Brand_Name");
// console.log(nesum.brand);
// class ToyotaCar{
//     constructor (brand,milege){
//         this.brand=brand;
//         this.milege=milege;
//     }
//     start(){
//         console.log("start");
//     }
//     stop(){
//         console.log("Stop");
//     }
// }
// let fortuner=new ToyotaCar("Toto","100");
// console.log(fortuner.brand,fortuner.milege);
// fortuner.milege=120;
// console.log(fortuner.brand,fortuner.milege);

//Inheritence:
// class Parent{
//     hello(){
//         console.log("Hello");
//     }
// }
// class Child extends Parent{}
// let obj1=new Parent();
// obj1.hello();
// let obj2=new Child();
// obj2.hello();
// class person{
//     eat(){
//         console.log("eat");
//     }
//     sleep(){
//         console.log("sleep");
//     }
//     work(){
//         console.log("work");
//     }
// }
// class Engineer extends person{
//     work(){
//         console.log("wake up and build something");
//     }
// }
// class Doctor extends person{
//     work(){
//         console.log("treat patients");
//     }
// }
// let objEngineer=new Engineer();
// objEngineer.work();

//if both class has same method then child method is called;(method overriding)
//super keyword=the keyword is used to call the parent class constructor.to access the parent class properties and method.
// class person{
//     constructor(name){
//         this.species="Homo sapiens";
//         this.name=name;
//     }
//     eat(){
//         console.log("eat");
//     }
// }
// class Engineer extends person{
//     constructor(name){
//         super(name);//ivoke parent class constructor;
//     }
//     work(){
//         super.eat()
//         console.log("wake up and build something");
//     }
// }
// let objEngineer=new Engineer("Gupta");
// console.log(objEngineer.name);
// console.log(objEngineer.work());
//practice question:
//Q1:you are creating a website for your college.Create a class user with two properties.Name and email.
//it also have a method viewData.that allows users to view website data.
let data="text info";
class User{
    constructor(Name,Email){
        this.Name=Name;
        this.Email=Email;
    }
    viewData(){
        console.log("website data =",data);
    }
}
let s1=new User("Rahim","rahim.student");
console.log(s1.viewData());
//Q2:Create a new class called admin.which inherits from user.add a new method called editData to Admin that 
//allows it to edit website data.
class Admin extends User{
    editData(){
        data ="edited data";
    }
}
let s2=new Admin("Karim","Karim.student");
s2.editData();
console.log(s2.viewData());
console.log(s2.Name);