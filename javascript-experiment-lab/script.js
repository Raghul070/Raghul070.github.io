

var students = [

    { id: 1, name: "Asha", subject: "Computer Science", mark: 92 },

    { id: 2, name: "Ravi", subject: "Mathematics", mark: 84 },

    { id: 3, name: "Kumar", subject: "Java Programming", mark: 75 },

    { id: 4, name: "Priya", subject: "Database", mark: 88 },

    { id: 5, name: "Arun", subject: "Computer Networks", mark: 65 }

];
 
var sampleStudents = [

    { id: 1, name: "Asha", subject: "Computer Science", mark: 92 },

    { id: 2, name: "Ravi", subject: "Mathematics", mark: 84 },

    { id: 3, name: "Kumar", subject: "Java Programming", mark: 75 },

    { id: 4, name: "Priya", subject: "Database", mark: 88 },

    { id: 5, name: "Arun", subject: "Computer Networks", mark: 65 }

];
 
var studentForm = document.getElementById("studentForm");

var studentList = document.getElementById("studentList");

var searchInput = document.getElementById("search");

var fileInput = document.getElementById("fileInput");

var message = document.getElementById("message");
 
var nextId = 6;
 
function getGrade(mark) {

    if (mark >= 90) {

        return "A+";

    } else if (mark >= 80) {

        return "A";

    } else if (mark >= 70) {

        return "B";

    } else if (mark >= 60) {

        return "C";

    } else if (mark >= 50) {

        return "D";

    } else {

        return "Fail";

    }

}
 
function calculateAverage() {

    if (students.length == 0) {

        return 0;

    }
 
    var total = students.reduce(function(sum, student) {

        return sum + student.mark;

    }, 0);
 
    return (total / students.length).toFixed(2);

}
 
function findHighestMark() {

    if (students.length == 0) {

        return 0;

    }
 
    var marks = students.map(function(student) {

        return student.mark;

    });
 
    return Math.max.apply(null, marks);

}
 
function updateSummary() {

    document.getElementById("total").textContent = students.length;

    document.getElementById("average").textContent = calculateAverage();

    document.getElementById("highest").textContent = findHighestMark();

}
 
function displayStudents(data) {

    studentList.innerHTML = "";
 
    if (data.length == 0) {

        document.getElementById("emptyMessage").hidden = false;

    } else {

        document.getElementById("emptyMessage").hidden = true;

    }
 
    data.forEach(function(student) {

        var row = document.createElement("tr");
 
        var idCell = document.createElement("td");

        idCell.textContent = student.id;
 
        var nameCell = document.createElement("td");

        nameCell.textContent = student.name;
 
        var subjectCell = document.createElement("td");

        subjectCell.textContent = student.subject;
 
        var markCell = document.createElement("td");

        markCell.textContent = student.mark;
 
        var gradeCell = document.createElement("td");

        gradeCell.textContent = getGrade(student.mark);
 
        var actionCell = document.createElement("td");

        var deleteButton = document.createElement("button");
 
        deleteButton.textContent = "Delete";

        deleteButton.className = "delete-btn";
 
        deleteButton.addEventListener("click", function() {

            deleteStudent(student.id);

        });
 
        actionCell.appendChild(deleteButton);
 
        row.appendChild(idCell);

        row.appendChild(nameCell);

        row.appendChild(subjectCell);

        row.appendChild(markCell);

        row.appendChild(gradeCell);

        row.appendChild(actionCell);
 
        studentList.appendChild(row);

    });
 
    updateSummary();

}
 
function addStudent(name, subject, mark) {

    var newStudent = {

        id: nextId,

        name: name,

        subject: subject,

        mark: mark

    };
 
    students.push(newStudent);

    nextId++;
 
    displayStudents(students);
 
    message.textContent = "Student added successfully.";

}
 
function deleteStudent(id) {

    var answer = confirm("Do you want to delete this student?");
 
    if (answer == true) {

        students = students.filter(function(student) {

            return student.id != id;

        });
 
        displayStudents(students);
 
        message.textContent = "Student deleted successfully.";

    }

}
 
function searchStudent() {

    var searchText = searchInput.value.trim().toLowerCase();
 
    var result = students.filter(function(student) {

        return student.name.toLowerCase().includes(searchText) ||

               student.subject.toLowerCase().includes(searchText);

    });
 
    displayStudents(result);

}
 
function validateStudents(data) {

    if (!Array.isArray(data)) {

        return false;

    }
 
    for (var i = 0; i < data.length; i++) {

        var student = data[i];
 
        if (

            student == null ||

            typeof student != "object" ||

            !Number.isSafeInteger(student.id) ||

            student.id < 1 ||

            typeof student.name != "string" ||

            typeof student.subject != "string" ||

            typeof student.mark != "number" ||

            !Number.isInteger(student.mark) ||

            student.mark < 0 ||

            student.mark > 100 ||

            student.name.trim() == "" ||

            student.name.trim().length > 60 ||

            student.subject.trim() == "" ||

            student.subject.trim().length > 60

        ) {

            return false;

        }
 
        for (var j = 0; j < i; j++) {

            if (data[j].id == student.id) {

                return false;

            }

        }

    }
 
    return true;

}
 
function exportJSON() {

    var jsonData = JSON.stringify(students, null, 2);
 
    var blob = new Blob(

        [jsonData],

        { type: "application/json" }

    );
 
    var url = URL.createObjectURL(blob);
 
    var link = document.createElement("a");

    link.href = url;

    link.download = "student-records.json";
 
    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);
 
    setTimeout(function() {

        URL.revokeObjectURL(url);

    }, 1000);
 
    message.textContent = "Records exported successfully.";

}
 
function importJSON(file) {

    if (!file) {

        return;

    }
 
    if (

        file.name.toLowerCase().indexOf(".json") == -1 ||

        file.size > 2097152

    ) {

        message.textContent = "Please select a JSON file under 2 MB.";

        return;

    }
 
    file.text().then(function(text) {

        try {

            var data = JSON.parse(text);
 
            if (validateStudents(data) == false) {

                message.textContent = "Invalid student records.";

                return;

            }
 
            students = data;
 
            nextId = 1;
 
            for (var i = 0; i < students.length; i++) {

                if (students[i].id >= nextId) {

                    nextId = students[i].id + 1;

                }

            }
 
            searchInput.value = "";
 
            displayStudents(students);
 
            message.textContent = "Records imported successfully.";
 
        } catch (error) {

            message.textContent = "Invalid JSON file.";

        }

    }).catch(function() {

        message.textContent = "Unable to read the selected file.";

    });

}
 
function resetStudents() {

    var answer = confirm("Do you want to reset all records?");
 
    if (answer == true) {

        students = [];
 
        for (var i = 0; i < sampleStudents.length; i++) {

            students.push({

                id: sampleStudents[i].id,

                name: sampleStudents[i].name,

                subject: sampleStudents[i].subject,

                mark: sampleStudents[i].mark

            });

        }
 
        nextId = 6;
 
        searchInput.value = "";
 
        displayStudents(students);
 
        message.textContent = "Sample data restored successfully.";

    }

}
 
studentForm.addEventListener("submit", function(event) {

    event.preventDefault();
 
    var name = document.getElementById("name").value.trim();

    var subject = document.getElementById("subject").value.trim();

    var mark = Number(document.getElementById("mark").value);
 
    if (name == "" || subject == "") {

        message.textContent = "Please enter all details.";

        return;

    }
 
    if (!Number.isInteger(mark) || mark < 0 || mark > 100) {

        message.textContent = "Enter a whole number between 0 and 100.";

        return;

    }
 
    addStudent(name, subject, mark);
 
    studentForm.reset();

    searchInput.value = "";

});
 
searchInput.addEventListener("input", searchStudent);
 
document.getElementById("exportBtn").addEventListener("click", exportJSON);
 
document.getElementById("importBtn").addEventListener("click", function() {

    fileInput.click();

});
 
fileInput.addEventListener("change", function() {

    importJSON(fileInput.files[0]);

    fileInput.value = "";

});
 
document.getElementById("resetBtn").addEventListener("click", resetStudents);
 
displayStudents(students);

 
