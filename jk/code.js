// Dummy Student Data
const students = [
    {
        roll: "621722105006",
        password: "pass@123",
        name: "JAYANTH Kumar",
        dob: "2002-05-14",
        college: "JK Engineering College",
        results: [
            { code: "MA101", name: "Maths", grade: "A+", status: "Pass" },
            { code: "CS102", name: "Computer", grade: "B", status: "Pass" },
            { code: "EE103", name: "Electrical", grade: "O", status: "Pass" }
        ]
    }
 ];

let generatedCaptcha = "";

// Generate Captcha
function generateCaptcha() {
    let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    generatedCaptcha = "";
    for (let i = 0; i < 6; i++) {
        generatedCaptcha += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    document.getElementById("captchaBox").innerText = generatedCaptcha;
}

// Login Function
function login() {
    const roll = document.getElementById("rollNo").value.trim();
    const pass = document.getElementById("password").value.trim();
    const cap = document.getElementById("captchaInput").value.trim();

    const student = students.find(s => s.roll === roll && s.password === pass);

    if (!student) {
        document.getElementById("errorMsg").innerText = "Invalid Roll No or Password";
        return;
    }
    if (cap !== generatedCaptcha) {
        document.getElementById("errorMsg").innerText = "Invalid Captcha";
        return;
    }

    sessionStorage.setItem("student", JSON.stringify(student));
    window.location.href = "studentdata.html";
}

// Load Dashboard Data
if (window.location.pathname.includes("marks.html")) {
    const student = JSON.parse(sessionStorage.getItem("student"));
    if (!student) {
        window.location.href = "pro.html";
    } else {
        document.getElementById("sName").innerText = student.name;
        document.getElementById("sDob").innerText = student.dob;
        document.getElementById("sCollege").innerText = student.college;

        const table = document.getElementById("resultTable");
        student.results.forEach(r => {
            let row = `<tr>
                <td>${r.code}</td>
                <td>${r.name}</td>
                <td>${r.grade}</td>
                <td>${r.status}</td>
            </tr>`;
            table.innerHTML += row;
        });
    }
}

// Logout
function logout() {
    sessionStorage.removeItem("student");
    window.location.href = "pro.html";
}

// Auto-generate captcha if on login page
if (window.location.pathname.includes("pro.html")) {
    generateCaptcha();
}
