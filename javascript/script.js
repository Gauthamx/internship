// // // A R I T H E M E T I C   O P E R A T I O N S
// // let a = 10;
// // let b = 20;
// // console.log(a+b);
// // console.log(a-b);
// // console.log(a*b);
// // console.log(a**b);
// // console.log(a/b);
// // console.log(a%b)

// // // C O M P A R I S O N   O P E R A T I O N S

// // console.log(a>b);
// // console.log(a<b);
// // console.log(a>=b);
// // console.log(a<=b);
// // console.log(a==b);
// // console.log(a!=b);
// // console.log(a===b);
// // console.log(a!==b);

// // // L O G I C A L   O P E R A T I O N S
// // let x = true;
// // let y = false;
// // console.log(x && y);
// // console.log(x || y);
// // console.log(!x);
// // console.log(!y);

// // // A S S I G N M E N T   O P E R A T I O N S
// // let c = 5;
// // c += 10;
// // console.log(c);
// // c -= 5;
// // console.log(c);
// // c *= 2;
// // console.log(c);
// // c /= 5;
// // console.log(c);
// // c %= 3;
// // console.log(c);
// // c **= 2;
// // console.log(c);

// let n = 15;
// if(n%2==0){
//     console.log("Even Number");
// }else{
//     console.log("Odd Number");
// }

// let p = 80;
// let q = 90;
// let r = 100;
// if(p>q){
//     if(p>r){
//         console.log("P is the largest number");
//     }else{
//         console.log("r is the largest  number");
//     }
// }
// else if(q>r){
//     console.log("q is the largest number");
// }else{
//     console.log("r is the largest number");
// }

// let day = "Monday";
// switch(day){
//     case "Monday":
//         console.log("First day of the week");
//         break;  
//     case "wednesday":
//         console.log("Third day of the week");       
//         break;
//     case "Saturday":
//         console.log("Weekend day");
//         break;
//     default:
//         console.log("Just another day");
// }

console.log(document.getElementById("home").innerHTML);
console.log(document.getElementById("home").innerText);
console.log(document.getElementById("home").textContent);

document.getElementById('btn').addEventListener('mouseover', function(){
    document.querySelector('h1').textContent = "He is a Boy";
});

let arr = ["Fidha","Ridhwana","Athmaja","Rashmi","Sanjana","Sakshi","Shreya","Siddharth","Soham","Sonal","Srishti","Tanya","Tanishka","Tanya","Vanshika"];
// // console.log(arr[0]);
// // console.log(arr[1]);

// // arr[1] = "Akhil";
// // console.log(arr[1]);

// // //ADD ELEMENTS
// // //push() - adds element at the end of the array
// // arr.push("Satyarth");
// // console.log(arr);

// // //unshift() - adds element at the beginning of the array
// // arr.unshift("Satyarth");
// // console.log(arr);

// // //REMOVE ELEMENTS
// // //pop() - removes element from the end of the array
// // arr.pop();
// // console.log(arr);
// // //shift() - removes element from the beginning of the array
// // arr.shift();
// // console.log(arr);

// // //Splice() - removes element from the middle of the array
// // arr.splice(2,1);
// // console.log(arr); 

// // forEach() - iterates over the array and executes a function for each element
// arr.forEach((element,index,array) => {
//     console.log(element,index);
// });

let numbers = [1,2,3,4,5,6,7,8,9,10];
// numbers.forEach((n)=>{
//     console.log(n*2);
// });

// //map() - creates a new array with the results of calling a function for every array element
// let squaredNumbers = numbers.map((n)=>n*n);
// console.log(squaredNumbers);

// //filter() - creates a new array with all elements that pass the test implemented by the provided function
// let evenNumbers = numbers.filter((n) => n%2 == 0);
// console.log(evenNumbers);

// //find() - returns the value of the first element that passes the test implemented by the provided function
// let firstEvenNumber = numbers.find((n) => n%2 == 0);
// console.log(firstEvenNumber);

// //reduce() - executes a reducer function on each element of the array, resulting in a single output value
// let sum = numbers.reduce((acc,element) => acc + element, 0);
// console.log(sum);

// function isPrime(num) {
//     if (num <= 1) return false;

//     for (let i = 2; i <= Math.sqrt(num); i++) {
//         if (num % i === 0) {
//             return false;
//         }
//     }

//     return true;
// }

// let primeNumbers = numbers.filter(isPrime); 
// console.log(primeNumbers);

//Spread
let a = [...numbers]
a[0] = 89
console.log(a)
console.log(numbers)

//Array destructing 
let p = arr[0]
let q = arr[1]

let [x,,y] = arr;
console.log(x)
console.log(y)