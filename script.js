document.addEventListener('DOMContentLoaded', () => {
    const discoverButton = document.getElementById('discover-value-btn');
    const appraisalValueElement = document.querySelector('.appraisal-value p');
    const progressCircle = document.querySelector('.progress-circle');

    discoverButton.addEventListener('click', () => {
        // 1. Show a loading state
        appraisalValueElement.textContent = '...';
        progressCircle.classList.add('loading');
        discoverButton.disabled = true;

        // 2. Simulate a delay for the appraisal
        setTimeout(() => {
            // 3. Generate a random placeholder value
            const randomValue = (Math.random() * 5000 + 500).toFixed(2);
            appraisalValueElement.textContent = `$${randomValue}`;

            // 4. Reset the loading state
            progressCircle.classList.remove('loading');
            discoverButton.disabled = false;
        }, 2000); // 2-second delay
    });
});
