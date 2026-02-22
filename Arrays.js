let students = ["Ram", "Sam", "John", "Ravi", "Anu"];

// add
students.push("Priya");

// remove
students.splice(2, 1); // remove John

// display
for (let s of students) {
    console.log(s);
}