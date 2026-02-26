const http = require('http');
const fs = require('fs');
const path = require('path');

// BMI calculation function
function calculateBMI(weight, height) {
    if (height <= 0) throw new Error("Height must be greater than 0");
    return weight / (height * height);
}

// BMI category function
function getBMICategory(bmi) {
    if (bmi < 18.5) return "Underweight";
    if (bmi < 24.9) return "Normal weight";
    if (bmi < 29.9) return "Overweight";
    return "Obese";
}

// Create simple HTTP server
if (require.main === module) {
    const server = http.createServer((req, res) => {
        if (req.url === '/') {
            const filePath = path.join(__dirname, 'index.html');
            fs.readFile(filePath, (err, data) => {
                if (err) {
                    res.writeHead(500);
                    res.end("Error loading page");
                } else {
                    res.writeHead(200, { 'Content-Type': 'text/html' });
                    res.end(data);
                }
            });
        }
    });

    server.listen(3000, () => {
        console.log("Server running at http://localhost:3000");
    });
}

module.exports = { calculateBMI, getBMICategory };