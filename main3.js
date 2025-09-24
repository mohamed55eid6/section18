 function convertInchesToMeters(inches) {
            if (inches < 0) {
                throw new Error("Input must be non-negative.");
            }
            return inches * 0.0254;
        }

        // Handle form submission
        document.getElementById('converterForm').addEventListener('submit', function(event) {
            event.preventDefault(); // Prevent page reload

            const inchesInput = document.getElementById('inches');
            const resultDiv = document.getElementById('result');
            const inchesValue = parseFloat(inchesInput.value);

            if (isNaN(inchesValue)) {
                resultDiv.textContent = "Please enter a valid number.";
                resultDiv.className = "error";
                resultDiv.style.display = "block";
                return;
            }

            try {
                const meters = convertInchesToMeters(inchesValue);
                resultDiv.innerHTML = `${inchesValue} inches = ${meters.toFixed(4)} meters`;
                resultDiv.className = ""; // Reset to default styling
                resultDiv.style.display = "block";
            } catch (error) {
                resultDiv.textContent = error.message;
                resultDiv.className = "error";
                resultDiv.style.display = "block";
            }
        });