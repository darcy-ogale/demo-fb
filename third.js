function handleLogin() {
    
    const errorBox = document.getElementById('error-box');
    errorBox.style.display = 'block';

    
    const emailInput = document.getElementById('email');
    const passInput = document.getElementById('pass');
    
    emailInput.classList.add('error-border');
    passInput.classList.add('error-border');

    passInput.value = '';
    passInput.focus();
}
