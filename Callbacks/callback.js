// callback = a function that is passed as an argument
//            to another function.
// used to handle asynchronous operations:
// 1. Reading
// 2. Network requests
// 3. Interacting with database

// "Hey, when you're done, call this next."
// We are pretending like the hello function had a longertime to complete function
hello();
goodbye();

function hello(){
    setTimeout(
        function (){
            console.log("Hello");
        },3000);
}

function goodbye(){
    console.log("Good bye!");
}

// simple example of a callback function
greet(leave);

function greet(callback) {
    console.log("Hello from the other side..");
    callback();
}

function leave(){
    console.log("Leave!");
}



// another callback function
// callback  = a function that is passed as n argument
// to another function

sum(displayConsole , 5, 4);

function sum(callback, x, y){
    let result = x + y;
    callback(result);
}


function displayConsole(result){
    console.log(result);
}

function displayPage(){
    document.getElementById("myH1").textContent = result  ;
}