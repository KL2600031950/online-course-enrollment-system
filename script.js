
// (a) Array of Objects

const enrollments = [
    {studentName:"Arun", rollNumber:"101", courseName:"JavaScript", department:"CSE", status:"Enrolled"},
    {studentName:"Priya", rollNumber:"102", courseName:"React JS", department:"CSE", status:"Enrolled"},
    {studentName:"Kumar", rollNumber:"103", courseName:"JavaScript", department:"CSE", status:"Pending"},
    {studentName:"Divya", rollNumber:"104", courseName:"Python", department:"IT", status:"Enrolled"},
    {studentName:"Ravi", rollNumber:"105", courseName:"Python", department:"IT", status:"Enrolled"}
];


// (b) filter() - Filter students by department

const selectedDepartment = "CSE";

const filteredStudents = enrollments.filter(e =>
    e.department === selectedDepartment
);

console.log("Selected Department:", selectedDepartment);
console.log("Students:");

filteredStudents.forEach(e => {
    console.log(e.studentName);
});


// map() - Get JavaScript student names

const jsStudents = enrollments
    .filter(e => e.courseName === "JavaScript")
    .map(e => e.studentName);

console.log("JavaScript Students:", jsStudents);


// reduce() - Count enrolled students in JavaScript

const total = enrollments.reduce((count, e) => {
    if(e.courseName === "JavaScript" &&
       e.status === "Enrolled") {
        return count + 1;
    }
    return count;
}, 0);

console.log("Total Enrolled in JavaScript:", total);


// (c) Dynamic Output Display

function display() {

    const dept = document.getElementById("department").value;

    const result = enrollments.filter(e =>
        dept === "All" || e.department === dept
    );

    document.getElementById("output").innerHTML =
        result.map(e =>
            `<p>${e.studentName} - ${e.rollNumber} -
            ${e.courseName} - ${e.status}</p>`
        ).join("");
}
