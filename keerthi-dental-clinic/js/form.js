// Replace this URL with your deployed Google Apps Script Web App URL
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyQH-uM6E1SLlmw3a_wcQ9oQq_o2X-98tVFTXza5cj8X8tZeZrJhqWvaN8hxdDFSLrm/exec';

document.addEventListener('DOMContentLoaded', () => {
    const appointmentForm = document.getElementById('appointmentForm');
    
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const submitBtn = appointmentForm.querySelector('.submit-btn');
            const spinner = submitBtn.querySelector('.spinner');
            const btnText = submitBtn.querySelector('.btn-text');
            const formMessage = document.getElementById('formMessage');
            
            // Show loading state
            submitBtn.disabled = true;
            spinner.style.display = 'block';
            btnText.textContent = 'Booking...';
            formMessage.style.display = 'none';
            formMessage.className = 'form-message';
            
            try {
                const formData = new FormData(appointmentForm);
                const data = Object.fromEntries(formData.entries());
                
                // Set status default to Pending
                data.Status = 'Pending';
                
                const response = await fetch(GOOGLE_SCRIPT_URL, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'text/plain',
                    },
                    body: JSON.stringify(data)
                });
                
                // Assuming success since no-cors doesn't return full response details
                formMessage.textContent = 'Appointment booked! We will confirm shortly on your phone number.';
                formMessage.classList.add('success');
                formMessage.style.display = 'block';
                appointmentForm.reset();
                
            } catch (error) {
                console.error('Error submitting form:', error);
                formMessage.textContent = 'There was an error booking your appointment. Please try again or call us directly.';
                formMessage.classList.add('error');
                formMessage.style.display = 'block';
            } finally {
                // Reset button state
                submitBtn.disabled = false;
                spinner.style.display = 'none';
                btnText.textContent = 'Book My Appointment';
                
                // Hide message after 5 seconds
                setTimeout(() => {
                    formMessage.style.display = 'none';
                }, 5000);
            }
        });
    }
});
