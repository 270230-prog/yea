const form = document.getElementById('intake-form');
const submitButton = document.getElementById('submit-button');
const buttonText = document.getElementById('button-text');
const spinner = document.getElementById('spinner');

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Show loading state
    submitButton.disabled = true;
    buttonText.classList.add('hidden');
    spinner.classList.remove('hidden');

    const formData = new FormData(form);
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        age: formData.get('age'),
        sex: formData.get('sex'),
        goal: formData.get('goal'),
        restrictions: formData.getAll('restrictions'),
        habits: formData.get('habits'),
        history: formData.get('history'),
    };

    try {
        const response = await fetch('/create-checkout-session', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        const session = await response.json();

        if (session.url) {
            window.location.href = session.url;
        } else {
            throw new Error(session.error || 'Failed to create checkout session');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Something went wrong. Please try again.');
        
        // Reset button state
        submitButton.disabled = false;
        buttonText.classList.remove('hidden');
        spinner.classList.add('hidden');
    }
});
