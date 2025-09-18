
class Student {
    constructor(id, name, age, course) {
        this.id = id;
        this.name = name;
        this.age = age;
        this.course = course;
    }

    introduce() {
        return `Hi, my name is ${this.name}, I am ${this.age} years old, and I am enrolled in ${this.course}.`;
    }
}

class Instructor {
    constructor(id, name, subject) {
        this.id = id;
        this.name = name;
        this.subject = subject;
    }

    teach() {
        return `I am ${this.name} and I teach ${this.subject}.`;
    }
}


const fetchDataWithPromises = () => {
    return fetch("students.json")
        .then(res => res.json())
        .then(data => {
            console.log("Promise Version:", data);
            return data;
        });
};

const fetchDataWithAsync = async () => {
    const response = await fetch("students.json");
    const data = await response.json();
    console.log("Async/Await Version:", data);
    return data;
};


async function displayData() {
    const data = await fetchDataWithAsync();

    const students = data.students.map(s => new Student(s.id, s.name, s.age, s.course));
    const instructors = data.instructors.map(i => new Instructor(i.id, i.name, i.subject));

    let output = "<h2>Students:</h2><ul>";
    students.forEach(student => {
        const highlight = student.age > 21 ? "class='bold'" : "";
        output += `<li ${highlight}>${student.name} (${student.age}) - ${student.course}</li>`;
    });
    output += "</ul>";

    output += "<h2>Courses:</h2><ul>";
    data.courses.forEach(course => {
        output += `<li><strong>${course.title}</strong>: ${course.description}</li>`;
    });
    output += "</ul>";

    output += "<h2>Instructors:</h2><ul>";
    instructors.forEach(inst => {
        output += `<li>${inst.name} - ${inst.subject}</li>`;
    });
    output += "</ul>";


    output += "<h2>Student → Course → Description:</h2><ul>";
    students.forEach(student => {
        const course = data.courses.find(c => c.title === student.course);
        output += `<li>${student.name} → ${course.title} → ${course.description}</li>`;
    });
    output += "</ul>";

    output += "<h2>Course → Instructor:</h2><ul>";
    data.courses.forEach(course => {
        const instructor = data.instructors.find(inst => inst.subject.toLowerCase().includes(course.title.toLowerCase().split(" ")[0]));
        output += `<li>${course.title} → Taught by ${instructor ? instructor.name : "Unknown"}</li>`;
    });
    output += "</ul>";

    document.getElementById("output").innerHTML = output;
}

displayData();
fetchDataWithPromises();
