////Synchronus:Synchornus means the code runs in a particular sequence of instructions given in the 
// program. Each instructions wait for the previous instructions to complete its execution.
//// Asynchronus:Due to syn programming some important instructions get blocked due to some previous instructions,which 
// cause a delay in the UI.Async help execute next instructions immediately without blocking previous.
// setTimeout(()=>{
//     console.log("Hello");
// },4000)//executes afete 4s;

////Callback
// function sum(a,b){
//     console.log(a+b);
// }
// function calculator(a,b,sumCallback){
//     sumCallback(a,b);
// }
// calculator(5,3,sum);

////callback hell:
//Nested callback stacked below one another forming a pyramid structure.This style of programming 
//becomes difficult to understand and manage.
// function getData(dataId,getNextData){
//     setTimeout(()=>{
//         console.log("data",dataId);
//         if(getNextData){
//             getNextData();
//         }
//     },2000);
// }
//callback hell;
// getData(1,()=>{
//     getData(2,()=>{
//         getData(3);
//     });
// });
//to solve callback hell,we use promises.
////promises:it is for eventual completion of task.it is an object in js;It is solution to callback hell.

// let promise= new Promise((resolve,reject)=>{
//     console.log("I am  a promise");
//     resolve();
// });
// function getData(dataId,getNextData){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data",dataId);
//             resolve("success");
//             if(getNextData){
//                 getNextData();
//             }
//         },5000);
//     });
// }
// const getPromise=()=>{
//     return new Promise((resolve,reject)=>{
//         console.log("I am a promise");
//         //resolve("success");
//         reject("error");
//     });
// };
// let promise=getPromise();
// promise.then(()=>{
//     console.log("promise fulfilled");
// });

// promise.catch(()=>{
//     console.log("there is an error");
// });
////How promises works:
// function async1(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log(
//                 "gettng data 1"
//             );
//             resolve("success");
//         },3000);
//     });
// }
// function async2(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log(
//                 "gettng data 2"
//             );
//             resolve("success");
//         },3000);
//     });
// }
// console.log("fetching data1....");
// async1().then((res)=>{
//     console.log("fetching data2....");
//     async2().then((res)=>{});    
// })
//promise chain:
//// function getData(dataId){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data",dataId);
//             resolve("success");
//         },2000);
//     });
// }
// getData(1).then((res)=>{
//     return getData(2);
// }).then((res)=>{
//     return getData(3);
// }).then((res)=>{
//     console.log(res);
// });
//Async and await:
//Async function always returns a promise;
//await pauses the execution of its surrounding async function until the promise is settled;
// function api(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("Weather data");
//             resolve("success");
//         },2000);
//     });
// }
// async function getWeatherData() {
//     await api();
//     await api();
// }

function getData(dataId){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("data",dataId);
            resolve("success");
        },2000);
    });
}
async function getAllData() {
    console.log("getting data 1....");
    await getData(1);
    console.log("getting data 2....");
    await getData(2);
}