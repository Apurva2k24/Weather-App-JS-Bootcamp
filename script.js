// function sayHi() {
//     alert('Hello! You clicked the button.');}
// let a=10;
// const name="John";
// var age=27;
// console.log("a is : ",a,"\nname is ", name, "\nage is ", age);
// if (a==5){
//     console.log("YOU ARE 5");
// }
// else if (a==10){
//     console.log("YOU ARE 10");
// }
// else{
//     console.log("YOU ARE ELSE");
// }
// for(let i=1;i<=100;i++){
//     console.log(i);
// }
// let i=1;
// while (i<=100){
//     console.log(i);
//     i++;
// }
// function subtract(a,b){
//     return a-b;
// }
// console.log(subtract(10,5));

// var res=(a,b)=>a-b;
// console.log(res(20,8));
// let fruits=["Apple","Banana","Mango","Orange"];
// fruits.push("Pineapple");
// // fruits.pop();
// // fruits.pop();
// fruits.push("Grapes");
// fruits.shift();
// fruits.unshift("Strawberry");
// fruits.forEach((i) => 
//     console.log(i));

// map- transform each element and return a new array does not change the original array
// upperfruit= fruits.map(fruit=> fruit.toUpperCase());
// console.log(upperfruit);
// console.log(fruits);

// filter- return a new array after filtering based on condition does not change the original array

// let a=[10,15,20,25,30,35,40,45,50];
// let filteredA=a.filter(num=>num>25);
// console.log(filteredA);

// reduce- reduces the array to a single value based on the logic provided
// let a=[1,2,3,4,5];
// let sum=a.reduce((accumulator,currentValue)=>accumulator+currentValue,0);
// console.log(sum);
// let mixedFruits=["Apple",123,"Banana",456,"Mango",789];
// let onlyFruits=mixedFruits.filter(item=>typeof item==="string");
// console.log(onlyFruits);

// objects - key-value pairs
// let person={
//     name:"Alice",
//     age:30,
//     city:"New York",
// };
// // console.log(person.name);
// // console.log(person["age"]);
// person.age=31;
// person.income=20000;
// delete person.city;
// console.log(person);
// console.log(Object.keys(person));

// ACCESSING DOM ELEMENTS
// const header=document.getElementById("title");
// const btn = document.getElementById("btn");
// header.innerText="Welcome to DOM Manipulation";
// btn.addEventListener("mouseover",function(){
//     alert("You hovered over the button!");
// });
// btn.addEventListener("click",function(){
//     alert("Button Clicked!");
// });

const api= "https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}";
const api_key = "270b161eb5cb0db24ab8d3937054f3b9";
const inputValue = document.querySelector(".input");
const temperature = document.querySelector(".temp");
const humidity = document.querySelector(".humidity");
const windSpeed = document.querySelector(".windspeed");
const description = document.querySelector(".description");
function input(e){
    e.preventDefault();
    const city = document.querySelector("#city").value;
    fetch("https://api.openweathermap.org/data/2.5/weather?q=" + city + "&appid=" + api_key).then(response => response.json()).then(data => {
        const temp=data.main.temp;
        const hum=data.main.humidity;
        const wind=data.wind.speed;
        const desc=data.weather[0].description;
        temperature.innerHTML = "Temperature: " + Math.floor(temp-273.15) + "°C";
        humidity.innerHTML = "Humidity: " + hum + "%";
        windSpeed.innerHTML = "Wind Speed: " + wind + " m/s";
        description.innerHTML = "Description: " + desc;
    });}
inputValue.addEventListener('submit', input);