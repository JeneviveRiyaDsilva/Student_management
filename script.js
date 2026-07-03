let students = JSON.parse(localStorage.getItem("students")) || [];

let editIndex = -1;

let currentPage = 1;
const studentsPerPage = 5;

const form = document.getElementById("studentForm");
const tableBody = document.getElementById("studentTableBody");

function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

function updateDashboard() {

    document.getElementById("totalStudents").innerText = students.length;

    let male = students.filter(student => student.gender === "Male").length;

    let female = students.filter(student => student.gender === "Female").length;

    let departments = [...new Set(students.map(student => student.department))];

    document.getElementById("maleCount").innerText = male;

    document.getElementById("femaleCount").innerText = female;

    document.getElementById("departmentCount").innerText = departments.length;
}

function displayStudents(list = students) {

    tableBody.innerHTML = "";

    let start = (currentPage - 1) * studentsPerPage;
    let end = start + studentsPerPage;

    let paginatedStudents = list.slice(start, end);

    paginatedStudents.forEach((student, index) => {

        tableBody.innerHTML += `
        <tr>
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.phone}</td>
            <td>${student.department}</td>
            <td>${student.age}</td>
            <td>${student.gender}</td>

            <td>
                <button class="edit-btn"
                onclick="editStudent(${start + index})">
                <i class="fa-solid fa-pen"></i>
                </button>

                <button class="delete-btn"
                onclick="deleteStudent(${start + index})">
                <i class="fa-solid fa-trash"></i>
                </button>
            </td>
        </tr>
        `;
    });

    let totalPages = Math.ceil(list.length / studentsPerPage);

    if (totalPages === 0) totalPages = 1;

    document.getElementById("pageNumber").innerText =
        `Page ${currentPage} of ${totalPages}`;

    updateDashboard();
}

function deleteStudent(index){

    if(confirm("Delete this student?")){

        students.splice(index,1);

        saveStudents();

        displayStudents();

    }

}

function editStudent(index){

    let student = students[index];

    document.getElementById("name").value = student.name;

    document.getElementById("email").value = student.email;

    document.getElementById("phone").value = student.phone;

    document.getElementById("age").value = student.age;

    document.getElementById("gender").value = student.gender;

    document.getElementById("department").value = student.department;

    document.getElementById("address").value = student.address;

    editIndex = index;
    document.querySelector(".add-btn").innerText = "Update Student";

}

function validateForm() {

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let age = document.getElementById("age").value.trim();
    let gender = document.getElementById("gender").value;
    let department = document.getElementById("department").value;
    let address = document.getElementById("address").value.trim();

    document.querySelectorAll("small").forEach(error => error.innerText = "");

    let valid = true;

    if (!/^[A-Za-z ]+$/.test(name)) {
        document.getElementById("nameError").innerText = "Enter valid name";
        valid = false;
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
        document.getElementById("emailError").innerText = "Invalid email";
        valid = false;
    }

    if (!/^\d{10}$/.test(phone)) {
        document.getElementById("phoneError").innerText = "Enter 10 digit phone";
        valid = false;
    }

    if (age < 18 || age > 60) {
        document.getElementById("ageError").innerText = "Age must be 18-60";
        valid = false;
    }

    if (gender === "") {
        document.getElementById("genderError").innerText = "Select gender";
        valid = false;
    }

    if (department === "") {
        document.getElementById("departmentError").innerText = "Select department";
        valid = false;
    }

    if (address === "") {
        document.getElementById("addressError").innerText = "Enter address";
        valid = false;
    }

    return valid;
}

form.addEventListener("submit", function (e) {

    e.preventDefault();

    if (!validateForm()) return;

    let student = {

        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        age: document.getElementById("age").value,
        gender: document.getElementById("gender").value,
        department: document.getElementById("department").value,
        address: document.getElementById("address").value

    };

    if (editIndex === -1) {

        students.push(student);

    } else {

        students[editIndex] = student;
        editIndex = -1;

    }

    saveStudents();

    displayStudents();

    form.reset();
    document.querySelector(".add-btn").innerText = "Add Student";

});

document.getElementById("tableSearch").addEventListener("keyup", function () {

    let value = this.value.toLowerCase();

    let filtered = students.filter(student =>
        student.name.toLowerCase().includes(value) ||
        student.email.toLowerCase().includes(value)
    );

    displayStudents(filtered);

});

document.getElementById("filterDepartment").addEventListener("change", function () {

    let department = this.value;

    if (department === "") {

        displayStudents();

    } else {

        let filtered = students.filter(student =>
            student.department === department
        );

        displayStudents(filtered);

    }

});

document.getElementById("nextBtn").addEventListener("click", function () {

    let totalPages = Math.ceil(students.length / studentsPerPage);

    if (currentPage < totalPages) {

        currentPage++;

        displayStudents();

    }

});

document.getElementById("prevBtn").addEventListener("click", function () {

    if (currentPage > 1) {

        currentPage--;

        displayStudents();

    }

});
currentPage = Math.ceil(students.length / studentsPerPage);
displayStudents();