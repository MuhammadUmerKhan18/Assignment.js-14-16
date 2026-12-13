// alert("Welcome umer");

//Chapter 14-16 Array

// Question 01
// var studentNames = [];
// console.log(studentNames);

// Question 02
// var studentNames = Array();
// console.log(studentNames);

// Question 03
// var str = ["Umer", "Ali", "Hamza"];
// console.log(str);

// Question 04
// var number = [1, 2, 3, 4, 5];
// console.log(number);

// Question 05
// var boolean = [true, false];
// console.log(boolean);

// Question 06
// var mixedArray = ["Umer", 18, true, undefined, null];
// console.log(mixedArray);

// Question 07
// var educationQualification = [ "SSC" , "HSC" , "BCS" , "BS" , "BCOM" , "MS" , "M. Phil.","PhD"];
// document.write("<h2>Qualification</h2>");
// document.write(`<b> 1) ${educationQualification[0]} </b> <br>`);
// document.write(`<b> 2) ${educationQualification[1]} </b> <br>`);
// document.write(`<b> 3) ${educationQualification[2]} </b> <br>`);
// document.write(`<b> 4) ${educationQualification[3]} </b> <br>`);
// document.write(`<b> 5) ${educationQualification[4]} </b> <br>`);
// document.write(`<b> 6) ${educationQualification[5]} </b> <br>`);
// document.write(`<b> 7) ${educationQualification[6]} </b> <br>`);
// document.write(`<b> 8) ${educationQualification[7]} </b> <br>`);

// Question 08
// var studentNames = ["Umer", "Ali", "Hamza"];
// var studentScore = [320, 230, 480];
// document.write(
//   `Score of ${studentNames[0]} is ${studentScore[0]} Percentage ${(studentScore[0] / 500) * 100}% <br>`,
// );
// document.write(
//   `Score of ${studentNames[1]} is ${studentScore[1]} Percentage ${(studentScore[1] / 500) * 100}% <br>`,
// );
// document.write(
//   `Score of ${studentNames[2]} is ${studentScore[2]} Percentage ${(studentScore[2] / 500) * 100}% <br>`,
// );

// Question 09
// var userColorName1 = prompt("Enter your first color Name");
// var userColorName2 = prompt("Enter your end color Name");
// var userColorName3 = +prompt("Enter your color index for add");
// var userColorName4 = prompt("Enter your color Name");
// var userColorName5 = +prompt("Enter your color index for delete");
// var userColorName6 = +prompt("Enter your color Quntity for delete");
// var colorNames = ["Red", "Green", "Blue"];
// document.write(colorNames + "<br>");
// var colorName1 = colorNames.unshift(userColorName1);
// document.write(colorNames + "<br>");
// var colorName2 = colorNames.push(userColorName2);
// document.write(colorNames + "<br>");
// var colorName3 = colorNames.unshift("Purple", "Pink");
// document.write(colorNames + "<br>");
// var colorName4 = colorNames.shift();
// document.write(colorNames + "<br>");
// var colorName5 = colorNames.pop();
// document.write(colorNames + "<br>");
// var colorName6 = colorNames.splice(userColorName3, 0, userColorName4);
// document.write(colorNames + "<br>");
// var colorName7 = colorNames.splice(userColorName5, userColorName6);
// document.write(colorNames + "<br>");

// Question 10
// var studentScore = [320, 230, 480, 120];
// document.write("Scores of Student: " + studentScore + "<br>");
// var result = studentScore.sort((a, b) => a - b);
// document.write("Ordered Scores of Student: " + result);

// Question 11
// var cityNames = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
// var selectedCities = cityNames.slice(2, 4);
// document.write("Cities list: <br>" + cityNames + "<br>");
// document.write("Selected Cities list: <br>" + selectedCities);

// Question 12
// var arr = ["This", "is", "my", "cat"];
// var result = arr.join(" ");
// document.write("Array: <br> " + arr + "<br>");
// document.write("String: <br> " + result);

// Question 13
// var newArray = new Array("keyboard", "mouse", "printer", "monitor");
// document.write("Devices: <br>" + newArray + "<br><br>");
// document.write("out: <br>" + newArray[0] + "<br>");
// document.write("out: <br>" + newArray[1] + "<br>");
// document.write("out: <br>" + newArray[2] + "<br>");
// document.write("out: <br>" + newArray[3] + "<br>");

// Question 14
// var newArray2 = new Array("keyboard", "mouse", "printer", "monitor");
// document.write("Devices: <br>" + newArray2 + "<br> <br>");
// document.write("out: <br>" + newArray2[3] + "<br>");
// document.write("out: <br>" + newArray2[2] + "<br>");
// document.write("out: <br>" + newArray2[1] + "<br>");
// document.write("out: <br>" + newArray2[0] + "<br>");

// Question 15
// var phoneManuafacturers = [ "Apple" , "Samsung" , "Motorola" , "Nokia" , "Sony" , "Haier" ];
// document.write(
//   `
//     <select name="" id="">
//         <option value="">${phoneManuafacturers[0]}</option>
//         <option value="">${phoneManuafacturers[1]}</option>
//         <option value="">${phoneManuafacturers[2]}</option>
//         <option value="">${phoneManuafacturers[3]}</option>
//         <option value="">${phoneManuafacturers[4]}</option>
//         <option value="">${phoneManuafacturers[5]}</option>
//     </select>
//     `,
// );
