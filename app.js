// --- Task 1 ---
var arr = [1, 2, 3, 4, 5];
var sum = 0;
for (var i = 0; i < arr.length; i++) {
    sum += arr[i];
}
document.getElementById("task1-result").innerHTML = "Sum of the numbers = " + sum;


// --- Task 2 ---
var arr2 = [1, 2, 3, 4, 5];
var sum2 = 0;
for (var i = 0; i < arr2.length; i++) {
    sum2 += arr2[i];
}
var Average = sum2 / arr2.length; 
document.getElementById("task2-result").innerHTML = "Average = " + Average;


// --- Task 3 ---
var username = "kashif";
var password = "12345";

var email = prompt("Enter email (Task 3):");
var password1 = prompt("Enter password (Task 3):");

if (username === email && password === password1) {
    alert("Login successful");
    document.getElementById("task3-result").innerHTML = "Status: Login Successful";
    document.getElementById("task3-result").style.color = "#2ecc71";
} else {
    alert("Invalid credentials");
    document.getElementById("task3-result").innerHTML = "Status: Invalid Credentials";
    document.getElementById("task3-result").style.color = "#e74c3c";
}


// --- Task 4 ---
var total = +prompt("Enter total bill amount (Task 4):");
var task4Output = document.getElementById("task4-result");

if (total >= 5000) {
    task4Output.innerHTML = "You will get a 20% discount: " + (total * 0.2);
} 
else if (total >= 2000 && total <= 4999) { 
    task4Output.innerHTML = "You will get a 10% discount: " + (total * 0.1);
} 
else {
    task4Output.innerHTML = "You are not eligible for a discount.";
}