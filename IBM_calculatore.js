var name = prompt("Enter your Name");
var age = +prompt("Enter your Age");
var weight = +prompt("Enter your Weight");

if (age >= 10 && age <= 15) {

    if (weight >= 24 && weight <= 40) {
        alert(name + " your weight is normal");
    } 
    else if (weight > 40) {
        alert(name + " you are overweight");
    } 
    else {
        alert(name + " you are underweight ");
    }

}

else if (age >= 19 && age <= 25) {

    if (weight >= 46 && weight <= 60) {
        alert(name + " your weight is normal");
    } 
    else {
        alert(name + " weight not normal");
    }

}

else if (age >= 26 && age <= 40) {

    if (weight >= 55 && weight <= 80) {
        alert(name + " your weight is normal");
    } 
    else {
        alert(name + " weight not normal");
    }

}

else {
    alert("not found");
}
