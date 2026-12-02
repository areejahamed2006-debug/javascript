//Create a JavaScript course registration program. Include student name, student age, course name, course fee,
//and registration status. Initialize all required values; update status from Pending to Approved; calculate a 10%
//discount and final course fee; print all student and payment information

// Student Information
const studentName = "Areej Ahamed";
const studentAge = 20;
const courseName = "Web Development";

// Course Fee
let courseFee = 10000;

// Registration Status
let registrationStatus = "Pending";

// Update Registration Status
registrationStatus = "Approved";

// Calculate 10% Discount
let discount = courseFee * 10 / 100;

// Calculate Final Course Fee
let finalCourseFee = courseFee - discount;

// Print Student Information
console.log("Student Name:", studentName);
console.log("Student Age:", studentAge);
console.log("Course Name:", courseName);

// Print Payment Information
console.log("Course Fee: Rs.", courseFee);
console.log("Discount: Rs.", discount);
console.log("Final Course Fee: Rs.", finalCourseFee);

// Print Registration Status
console.log("Registration Status:", registrationStatus);