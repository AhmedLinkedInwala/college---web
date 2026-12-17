document.addEventListener('DOMContentLoaded', function() {
    const queryForm = document.querySelector('.query-form');
    
    if (queryForm) {
        queryForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const phone = this.querySelector('input[type="tel"]').value;
            const query = this.querySelector('textarea').value;
            
            // Create thank you message element
            const thankYouMessage = document.createElement('div');
            thankYouMessage.className = 'thank-you-message';
            thankYouMessage.innerHTML = `
                <h3>Thank You!</h3>
                <h4>We'll Contact You as soon as possible</h4>
            `;
            
            
            this.parentNode.replaceChild(thankYouMessage, this);
            
            
            const style = document.createElement('style');
            style.textContent = `
                .thank-you-message {
                    background-color: #f8f9fa;
                    padding: 20px;
                    border-radius: 5px;
                    text-align: center;
                    margin-top: 15px;
                    border: 1px solid #ddd;
                }
                .thank-you-message h3 {
                    color: #28a745;
                    margin-bottom: 10px;
                }
                .thank-you-message h4 {
                    color: red;
                    margin-bottom: 10px;
                }
            `;
            document.head.appendChild(style);
            

        });
    }
});