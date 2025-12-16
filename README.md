<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Matrimonial Biodata Form</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<h1>Matrimonial Biodata Form</h1>

<form id="biodataForm">
    <label>Full Name:</label>
    <input type="text" id="name" required>

    <label>Gender:</label>
    <select id="gender" required>
        <option value="">Select</option>
        <option>Male</option>
        <option>Female</option>
    </select>

    <label>Date of Birth:</label>
    <input type="date" id="dob" required>

    <label>Age:</label>
    <input type="number" id="age" readonly>

    <label>Height (cm):</label>
    <input type="number" id="height" required>

    <label>Weight (kg):</label>
    <input type="number" id="weight" required>

    <label>BMI:</label>
    <input type="text" id="bmi" readonly>

    <button type="button" onclick="calculate()">Calculate</button>
    <button type="submit">Submit</button>
</form>

<div id="output"></div>

<script src="script.js"></script>
</body>
</html>
body {
    font-family: Arial, sans-serif;
    background-color: #f2f2f2;
}

h1 {
    text-align: center;
}

form {
    width: 400px;
    margin: auto;
    background-color: white;
    padding: 20px;
    border-radius: 5px;
}

label {
    display: block;
    margin-top: 10px;
}

input, select {
    width: 100%;
    padding: 6px;
    margin-top: 5px;
}

button {
    margin-top: 15px;
    padding: 8px;
    width: 48%;
}

#output {
    width: 400px;
    margin: 20px auto;
    background-color: #e8e8e8;
    padding: 10px;
}
function calculate() {
    let dob = document.getElementById("dob").value;
    let birthDate = new Date(dob);
    let today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();
    document.getElementById("age").value = age;

    let height = document.getElementById("height").value / 100;
    let weight = document.getElementById("weight").value;

    let bmi = (weight / (height * height)).toFixed(2);
    document.getElementById("bmi").value = bmi;
}

document.getElementById("biodataForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let bmi = document.getElementById("bmi").value;

    document.getElementById("output").innerHTML =
        "<h3>Form Submitted Successfully</h3>" +
        "<p>Name: " + name + "</p>" +
        "<p>BMI: " + bmi + "</p>";
});
