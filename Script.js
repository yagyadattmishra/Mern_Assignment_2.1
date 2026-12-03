
// Array containing marks of 5 students
let marks = [78, 45, 32, 90, 65];

// 1. Display original marks using forEach()
console.log("Original Marks:");

marks.forEach(function(mark) {
    console.log(mark);
});

// 2. Filter students who passed (marks >= 40)
let passedStudents = marks.filter(function(mark) {
    return mark >= 40;
});

// 3. Add 5 grace marks using map()
let updatedMarks = marks.map(function(mark) {
    return mark + 5;
});

// 4. Calculate average using reduce()
function calculateAverage() {
    let total = marks.reduce(function(sum, mark) {
        return sum + mark;
    }, 0);

    return total / marks.length;
}

// 5. Display results
console.log("Original Marks: " + marks.join(", "));
console.log("Passed Students: " + passedStudents.join(", "));
console.log("Updated Marks: " + updatedMarks.join(", "));
console.log("Average Marks: " + calculateAverage());
