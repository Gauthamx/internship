const person = {
    name: "Gautham",
    age: 20,
    greet() {
        console.log(`Hello,${this.name}`);
    }
};

console.log(person.name)
console.log(person.age)
person.id = 123456726
person.age = 21

console.log(person)
console.log(person['name'])
console.log("--------------------------------------")
for(let key in person){
    console.log(person[key]);
}

person.greet();

//spread
let p1 = {...person}
p1.name = "Amal";
console.log(p1);
console.log(person);

//Object destructuring
// let {name,age} = 
