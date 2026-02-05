const scriptURL = 'https://script.google.com/macros/s/AKfycbwD3cLt1qS10AaxM0AH6fxpH-aKKzPhuSiU5v3IQJuenk-z5rVDBm_QMGES5uwCgDih/exec'; // Replace with your deployment URL
const form = document.getElementById('studentForm');

// 1. Remove numbers from name input
function cleanName(input) {
    input.value = input.value.replace(/[^a-zA-Z\s]/g, '');
}

// 2. Force uppercase for Roll Number
function formatPin(input) {
    input.value = input.value.toUpperCase();
}

// 3. Handle Form Submission
form.addEventListener('submit', e => {
    e.preventDefault();
    
    const pinValue = document.getElementById('rollno').value.trim();
    const pinRegex = /^\d+-(CME|EEE|ECE|ME|CE|CM|M|C|EE|EC)-\d{3}$/;
    const err = document.getElementById('pinError');
    const btn = document.getElementById('submitBtn');

    if (pinRegex.test(pinValue)) {
        err.style.display = 'none';
        btn.disabled = true;
        btn.innerText = "Processing...";

        // Send data to Google Sheets
        fetch(scriptURL, { method: 'POST', body: new FormData(form)})
            .then(response => {
                alert("Data saved successfully!");
                window.location.href = 'conter.html';
            })
            .catch(error => {
                console.error('Error!', error.message);
                btn.disabled = false;
                btn.innerText = "Submit";
            });
    } else {
        err.style.display = 'block';
    }
});