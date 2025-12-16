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
