document.getElementById('prediction-form').addEventListener('submit', async function(e) {
    e.preventDefault();

    const classifyBtn = document.getElementById('classify-btn');
    const originalBtnText = classifyBtn.innerText;
    classifyBtn.innerText = 'Classifying...';
    classifyBtn.disabled = true;

    const data = {
        sepal_length: document.getElementById('sepal_length').value,
        sepal_width: document.getElementById('sepal_width').value,
        petal_length: document.getElementById('petal_length').value,
        petal_width: document.getElementById('petal_width').value
    };

    try {
        const response = await fetch('/predict', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (response.ok) {
            const resultArea = document.getElementById('result-area');
            const predictionText = document.getElementById('prediction-text');
            
            resultArea.classList.remove('hidden');
            predictionText.innerText = result.species;
        } else {
            alert('Error: ' + (result.error || 'Something went wrong'));
        }
    } catch (error) {
        alert('Network error: ' + error.message);
    } finally {
        classifyBtn.innerText = originalBtnText;
        classifyBtn.disabled = false;
    }
});
