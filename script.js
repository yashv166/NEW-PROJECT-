// Get elements
const codeInput = document.getElementById("code");
const outputFrame = document.getElementById("output");

// Function to update output
function updateOutput() {
    const content = codeInput.value;
    outputFrame.srcdoc = content;
}

// Live typing event
codeInput.addEventListener("input", updateOutput);

// Optional: Run with Ctrl + Enter
codeInput.addEventListener("keydown", function (e) {
    if (e.ctrlKey && e.key === "Enter") {
        updateOutput();
    }
});

// Default starter code
codeInput.value = `<!DOCTYPE html>
<html>
<head>
    <title>My Page</title>
</head>
<body>
    <h2 style="color:blue;">Hello Ram 👋</h2>
    <p>Start building your page here...</p>
</body>
</html>`;

// Load default output
updateOutput();