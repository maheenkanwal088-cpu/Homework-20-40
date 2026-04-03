////////////// STRING MENTHODS //////////////

// Question 1 //
// var firstName = prompt("Enter your first Name");
// var lastName = prompt("Enter your last Name");
// var fullName = firstName + lastName;
// alert("Hello" + firstName + " " + lastName);

// Question 2 //
// var phoneModel = prompt("Enter your favourite mobile phone model");
// document.writeln("My favourite phone is:" + phoneModel + "<br>");
// document.writeln("Lenght of string:" + phoneModel.length);

// Question 3 //
// var index = "Pakistani";
// document.writeln("String: " + index + "<br>" + "Index of 'n': " + index.indexOf("n"))

// Question 4 //
// var index = "Hello World";
// document.writeln("String: " + index + "<br>" + "Last index of 'l': " + index.lastIndexOf("l"));

// Question 5 //
// var index = "Pakistani";
// document.writeln("String:" + index + "<br>" + "character at index 3" + index.charAt(3));

// Question 6 // 
// var firstName = prompt("Enter your first Name");
// var lastName = prompt("Enter your last Name");
// var fullName = firstName.concat(lastName);
// alert("Hello " + fullName);

// Question 7 //
// var city ="Hyderabad";
// document.writeln("String:" + city + "<br>" + "After Replace: " + city.replace("Hyderabad","Islamabad"));

// Question 8 //
// var message = "Ali and Sami are best friends.They play cricket and football together";
// document.writeln("Original message:" + message + "<br>" + "Recieved message: " + message.replace(/and/g,"&"));

// Question 9 //
// var str ="472";
// var num = parseInt(str);
// document.writeln("Value: " + str + "<br>" + "Type: " + typeof str + "<br>" + "Value: " + str + "<br>" + "Type: " + typeof num);

// Question 10 //
// var input = prompt("Enter a word");
// var uppercase = input.toUpperCase();
// document.writeln("UserInput: " + input + "<br>" + "Uppercase: " + uppercase );

// Question 11 //
// var input = prompt("Enter a word");
// var titleCase = input
//   .toLowerCase()
//   .split(" ")
//   .map(word => word.charAt(0).toUpperCase() + word.slice(1))
//   .join(" ");
// document.writeln("User input: " + input + "<br>" + "Title Case: " + titleCase);

// Question 12 //
// var num = 35.36;
// var str = num.toString();
// var result = str.replace(".","");
// document.writeln("Number: " + num + "<br>" + "Result: " + result);

// Question 13 //
// var input = prompt("Enter your username");
// if(/[@.,!]/.test(input)){
// alert("Please enter a valid username");
// document.writeln("! =", '!'.charCodeAt(0) + "<br>"); 
// document.writeln(", =", ','.charCodeAt(0) + "<br>"); 
// document.writeln(". =", '.'.charCodeAt(0) + "<br>"); 
// document.writeln("@ =", '@'.charCodeAt(0));
// }else{
//     alert("Valid username: " + input);
// }

// Question 14 //
// var A = ["cake" , "apple pie" , "cookie" , "chips" , "patties"];
// var userInput = prompt("Welcome to ABC Bakery!\nWhat would you like to order?");
// var searchItem = userInput.toLowerCase();
// var found = false;
// var index;
// for(var i = 0;i < A.length;i++){
//     if(A[i].toLowerCase() === searchItem){
//         found = true;
//         index = i;
//         break;
//     }
// }
// if (found) {
//     alert(userInput + " is available at index " + index + " in our bakery.");
// } else {
//     alert("We are sorry. " + userInput + " is not available in our bakery.");
// }

// Question 15 //
// var password = prompt("Enter password:");
// var isValid = false;

// while (isValid === false) {
//     var hasNumber = false;
//     var hasAlphabet = false;

//     if (password.length < 6) {
//         alert("Password must be at least 6 characters long");
//     } 
    
//     else if (password.charCodeAt(0) >= 48 && password.charCodeAt(0) <= 57) {
//         alert("Password can not begin with a number\nPlease enter a valid password");
//     } 
    
//     else {
//         for (var i = 0; i < password.length; i++) {
//             var code = password.charCodeAt(i);
            
//             if (code >= 48 && code <= 57) {
//                 hasNumber = true;
//             }
            
//             if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122)) {
//                 hasAlphabet = true;
//             }
//         }

//         if (hasNumber && hasAlphabet) {
//             isValid = true;
//             alert("Password is valid!");
//             break; 
//         } else {
//             alert("Password must contain alphabets and numbers");
//         }
//     }

//     if (!isValid) {
//         password = prompt("Enter a valid password:");
//     }
// }

// Question 16 //
// var university = "University of Karachi";
// var resArray = university.split("");
// for (var i = 0; i < resArray.length; i++) {
//     document.writeln(resArray[i] + "<br>");
// }

// Question 17 //
// var userInput = prompt("Enter some text:");
// var lastChar = userInput.charAt(userInput.length - 1);
// document.writeln("User input: " + userInput + "<br>");
// document.writeln("Last character of input: " + lastChar);

// Question 18 //
var text = "The quick brown fox jumps over the lazy dog";
var words = text.toLowerCase().split(" ");
var count = 0;
for (var i = 0; i < words.length; i++) {
    if (words[i] === "the") {
        count++;
    }
}
document.write("Text: " + text + "<br>");
document.write("There are " + count + " occurrence(s) of word 'the'");



