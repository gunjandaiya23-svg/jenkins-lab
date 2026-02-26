const { calculateBMI, getBMICategory } = require('./app');

const bmi = calculateBMI(70, 1.75);

if (Math.round(bmi) !== 23) {
    throw new Error("BMI calculation test failed!");
}

if (getBMICategory(bmi) !== "Normal weight") {
    throw new Error("BMI category test failed!");
}

console.log("All tests passed!");