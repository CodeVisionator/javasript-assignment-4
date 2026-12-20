// // chapter 17 to 20

// part. 1--------------->

// let arr = [
//     [0, 1, 2, 3],
//     [1, 0, 1, 2],
//     [2, 1, 0, 1],
// ];

// document.write(arr);


// part. 2--------------->

// for (let i = 1; i <=10 ; i++) {
//     document.write(i+"<br>")
// }


// part. 3--------------->

// let num = prompt("Enter a number")
// let length = prompt("Enter a length")

// document.write("Multiplication table of " + num + "<br>");
// document.write("Length " + length + "<br><br>");

// for (let i = 1; i <= length; i++) {
//     document.write(num + " x " + i + " = " + (num * i) + "<br>");
// }


// part. 4--------------->

// let fruits = ["apple", "banana", "mango", "orange", "strawberry"];

// for (let i = 0; i < fruits.length; i++) {
//     document.write(fruits[i] + "<br>");
// }

// document.write("<br>");

// for (let i = 0; i < fruits.length; i++) {
//     document.write(fruits[i]+" at index " + i + "<br>");
// }


// part. 5---------------------------------------------------------->

// document.write("<b>Counting:</b><br>");

// for (let i = 1; i <= 10; i++) {
//     document.write(i + ", ");
// }

// document.write("<br><br><b>Reverse counting:</b><br>");

// for (let i = 10; i >= 1; i--) {
//     document.write(i + ", ");
// }


// document.write("<br><br><b>Even:</b><br>");

// for (let i = 0; i <= 20; i += 2) {
//     document.write(i + ", ");
// }

// document.write("<br><br><b>Odd:</b><br>");

// for (let i = 1; i <= 19; i += 2) {
//     document.write(i + ", ");
// }



// part. 6------------------------------------------------------------------>

// let items = ["cake", "apple pie", "cookie", "chips", "patties"];

// let search = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?");

// let found = false;

// for (let i = 0; i <= items.length; i++) {
//     if (items[i] === search) {
//         document.write(search + " is available at our bakery");
//         found = true;
//         break;
//     }
// }

// if (found === false) {
//     document.write("We are sorry. " + search + " is not available in our bakery");
// }




// part. 7----------------------------------------------------->

// let A = [24, 3, 58, 99, 120];

// let largest = A[0];

// for (let i = 1; i <= A.length; i++) {
//     if (A[i] >= largest) {
//         largest = A[i];
//     }
// }

// document.write("Array items: " + A + "<br>");
// document.write("The largest number is " + largest);





// part. 8---------------------------------------------------->

// let A = [24, 3, 58, 99, 120];

// let smallest = A[0];

// for (let i = 1; i <= A.length; i++) {
//     if (A[i] >= smallest) {
//         smallest = A[i];
//     }
// }

// document.write("Array items: " + A + "<br>");
// document.write("The largest number is " + smallest);



// part. 9-------------------------------------------------------------->

// let num= +prompt("Enter a number")

// for (let i = num; i <= 100; i += num) {
//     document.write(i + ", ");
// }


















