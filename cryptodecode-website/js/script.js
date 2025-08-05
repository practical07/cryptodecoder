// Global variables
let currentMethod = 'base64';
let currentUser = null;

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    checkAuthStatus();
});
fetch("http://localhost/cryptodecode-website/signup.php", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    name: "Vijay",
    email: "vijay@example.com",
    password: "pass123"
  })
})
.then(res => res.json())
.then(data => console.log(data));
// Signup
function handleSignup(event) {
    event.preventDefault();
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;

    fetch('signup.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            alert('Signup successful!');
            showPage('loginPage');
        } else {
            alert('Signup failed: ' + data.error);
        }
    });
}

// Login
function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    fetch('login.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            alert('Login successful! Welcome ' + data.name);
            // Show main page, hide login
            showPage('mainPage');
            document.getElementById('userName').textContent = 'Welcome, ' + data.name + '!';
        } else {
            alert('Login failed: ' + data.error);
        }
    });
}
// Authentication functions
function checkAuthStatus() {
    const user = JSON.parse(sessionStorage.getItem('cryptodecode_user') || 'null');
    if (user) {
        currentUser = user;
        showMainApp();
    } else {
        showPage('loginPage');
    }
}

function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
}

function showMainApp() {
    showPage('mainPage');
    document.getElementById('userInfo').style.display = 'flex';
    document.getElementById('userName').textContent = `Welcome, ${currentUser.name}!`;
    updateMethodDescription();
}

function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const button = input.nextElementSibling;
    
    if (input.type === 'password') {
        input.type = 'text';
        button.textContent = '🙈';
    } else {
        input.type = 'password';
        button.textContent = '👁️';
    }
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePassword(password) {
    return password.length >= 6;
}

function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorDiv = document.getElementById(fieldId + 'Error');
    
    field.parentElement.classList.add('error');
    field.parentElement.classList.remove('success');
    errorDiv.textContent = message;
}

function showFieldSuccess(fieldId) {
    const field = document.getElementById(fieldId);
    const errorDiv = document.getElementById(fieldId + 'Error');
    
    field.parentElement.classList.add('success');
    field.parentElement.classList.remove('error');
    errorDiv.textContent = '';
}

function clearFieldErrors() {
    document.querySelectorAll('.form-group').forEach(group => {
        group.classList.remove('error', 'success');
    });
    document.querySelectorAll('.error-message').forEach(error => {
        error.textContent = '';
    });
}

function handleLogin(event) {
    event.preventDefault();
    clearFieldErrors();
    
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    const loginBtn = document.getElementById('loginBtn');
    
    let isValid = true;

    // Validate email
    if (!email) {
        showFieldError('loginEmail', 'Email is required');
        isValid = false;
    } else if (!validateEmail(email)) {
        showFieldError('loginEmail', 'Please enter a valid email');
        isValid = false;
    } else {
        showFieldSuccess('loginEmail');
    }

    // Validate password
    if (!password) {
        showFieldError('loginPassword', 'Password is required');
        isValid = false;
    } else {
        showFieldSuccess('loginPassword');
    }

    if (!isValid) return;

    // Simulate login process
    loginBtn.disabled = true;
    loginBtn.innerHTML = '<span class="loading"></span> Signing In...';

    setTimeout(() => {
        // Check if user exists
        const users = JSON.parse(localStorage.getItem('cryptodecode_users') || '[]');
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            currentUser = user;
            sessionStorage.setItem('cryptodecode_user', JSON.stringify(user));
            showMainApp();
        } else {
            showFieldError('loginPassword', 'Invalid email or password');
        }

        loginBtn.disabled = false;
        loginBtn.innerHTML = 'Sign In';
    }, 1500);
}

function handleSignup(event) {
    event.preventDefault();
    clearFieldErrors();
    
    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const signupBtn = document.getElementById('signupBtn');
    
    let isValid = true;

    // Validate name
    if (!name) {
        showFieldError('signupName', 'Full name is required');
        isValid = false;
    } else if (name.length < 2) {
        showFieldError('signupName', 'Name must be at least 2 characters');
        isValid = false;
    } else {
        showFieldSuccess('signupName');
    }

    // Validate email
    if (!email) {
        showFieldError('signupEmail', 'Email is required');
        isValid = false;
    } else if (!validateEmail(email)) {
        showFieldError('signupEmail', 'Please enter a valid email');
        isValid = false;
    } else {
        // Check if email already exists
        const users = JSON.parse(localStorage.getItem('cryptodecode_users') || '[]');
        if (users.find(u => u.email === email)) {
            showFieldError('signupEmail', 'Email already registered');
            isValid = false;
        } else {
            showFieldSuccess('signupEmail');
        }
    }

    // Validate password
    if (!password) {
        showFieldError('signupPassword', 'Password is required');
        isValid = false;
    } else if (!validatePassword(password)) {
        showFieldError('signupPassword', 'Password must be at least 6 characters');
        isValid = false;
    } else {
        showFieldSuccess('signupPassword');
    }

    // Validate confirm password
    if (!confirmPassword) {
        showFieldError('confirmPassword', 'Please confirm your password');
        isValid = false;
    } else if (password !== confirmPassword) {
        showFieldError('confirmPassword', 'Passwords do not match');
        isValid = false;
    } else {
        showFieldSuccess('confirmPassword');
    }

    if (!isValid) return;

    // Simulate signup process
    signupBtn.disabled = true;
    signupBtn.innerHTML = '<span class="loading"></span> Creating Account...';

    setTimeout(() => {
        // Save user to localStorage
        const users = JSON.parse(localStorage.getItem('cryptodecode_users') || '[]');
        const newUser = {
            id: Date.now(),
            name: name,
            email: email,
            password: password,
            createdAt: new Date().toISOString()
        };
        
        users.push(newUser);
        localStorage.setItem('cryptodecode_users', JSON.stringify(users));
        
        // Auto login the new user
        currentUser = newUser;
        sessionStorage.setItem('cryptodecode_user', JSON.stringify(newUser));
        showMainApp();

        signupBtn.disabled = false;
        signupBtn.innerHTML = 'Create Account';
    }, 2000);
}

function handleLogout() {
    currentUser = null;
    sessionStorage.removeItem('cryptodecode_user');
    document.getElementById('userInfo').style.display = 'none';
    showPage('loginPage');
    
    // Clear forms
    document.getElementById('loginEmail').value = '';
    document.getElementById('loginPassword').value = '';
    clearFieldErrors();
}

// Decryption functionality
function selectMethod(method) {
    currentMethod = method;
    document.getElementById('decryptionMethod').value = method;
    updateMethodDescription();
    
    // Update active card
    document.querySelectorAll('.method-card').forEach(card => {
        card.classList.remove('active');
    });
    event.target.closest('.method-card').classList.add('active');
}

function updateMethodDescription() {
    const method = document.getElementById('decryptionMethod').value;
    const keyInput = document.getElementById('keyInput');
    
    if (method === 'caesar') {
        keyInput.style.display = 'block';
    } else {
        keyInput.style.display = 'none';
    }
    
    currentMethod = method;
}

function decryptData() {
    const encryptedData = document.getElementById('encryptedData').value.trim();
    const method = document.getElementById('decryptionMethod').value;
    const resultDiv = document.getElementById('decryptedData');
    const statusDiv = document.getElementById('statusMessage');

    if (!encryptedData) {
        showStatus('Please enter some encrypted data to decrypt.', 'error');
        return;
    }

    try {
        let decryptedResult = '';
        
        switch (method) {
            case 'base64':
                decryptedResult = atob(encryptedData);
                break;
            
            case 'url':
                decryptedResult = decodeURIComponent(encryptedData);
                break;
            
            case 'html':
                decryptedResult = decodeHtmlEntities(encryptedData);
                break;
            
            case 'hex':
                decryptedResult = hexToText(encryptedData);
                break;
            
            case 'caesar':
                const shift = parseInt(document.getElementById('decryptionKey').value) || 3;
                decryptedResult = caesarDecrypt(encryptedData, shift);
                break;
            
            case 'binary':
                decryptedResult = binaryToText(encryptedData);
                break;
            
            case 'rot13':
                decryptedResult = rot13(encryptedData);
                break;
            
            case 'reverse':
                decryptedResult = encryptedData.split('').reverse().join('');
                break;
            
            case 'morse':
                decryptedResult = morseToText(encryptedData);
                break;
            
            default:
                throw new Error('Unknown decryption method');
        }

        resultDiv.textContent = decryptedResult;
        resultDiv.className = 'result-display success';
        showStatus(`Successfully decrypted using ${method.toUpperCase()}!`, 'success');
        
    } catch (error) {
        resultDiv.textContent = `Error: ${error.message}`;
        resultDiv.className = 'result-display error';
        showStatus(`Decryption failed: ${error.message}`, 'error');
    }
}

// Helper functions for different decryption methods
function decodeHtmlEntities(text) {
    const textarea = document.createElement('textarea');
    textarea.innerHTML = text;
    return textarea.value;
}

function hexToText(hex) {
    hex = hex.replace(/\s/g, '').replace(/0x/gi, '');
    if (hex.length % 2 !== 0) {
        throw new Error('Invalid hex string length');
    }
    
    let result = '';
    for (let i = 0; i < hex.length; i += 2) {
        const hexByte = hex.substr(i, 2);
        const decimal = parseInt(hexByte, 16);
        if (isNaN(decimal)) {
            throw new Error('Invalid hex character found');
        }
        result += String.fromCharCode(decimal);
    }
    return result;
}

function caesarDecrypt(text, shift) {
    return text.replace(/[a-zA-Z]/g, function(char) {
        const start = char <= 'Z' ? 65 : 97;
        const code = char.charCodeAt(0);
        let shifted = ((code - start - shift + 26) % 26) + start;
        return String.fromCharCode(shifted);
    });
}

function binaryToText(binary) {
    binary = binary.replace(/\s/g, '');
    if (binary.length % 8 !== 0) {
        throw new Error('Binary string length must be multiple of 8');
    }
    
    let result = '';
    for (let i = 0; i < binary.length; i += 8) {
        const byte = binary.substr(i, 8);
        if (!/^[01]+$/.test(byte)) {
            throw new Error('Invalid binary character found');
        }
        const decimal = parseInt(byte, 2);
        result += String.fromCharCode(decimal);
    }
    return result;
}

function rot13(text) {
    return text.replace(/[a-zA-Z]/g, function(char) {
        const start = char <= 'Z' ? 65 : 97;
        return String.fromCharCode(((char.charCodeAt(0) - start + 13) % 26) + start);
    });
}

function morseToText(morse) {
    const morseCode = {
        '.-': 'A', '-...': 'B', '-.-.': 'C', '-..': 'D', '.': 'E',
        '..-.': 'F', '--.': 'G', '....': 'H', '..': 'I', '.---': 'J',
        '-.-': 'K', '.-..': 'L', '--': 'M', '-.': 'N', '---': 'O',
        '.--.': 'P', '--.-': 'Q', '.-.': 'R', '...': 'S', '-': 'T',
        '..-': 'U', '...-': 'V', '.--': 'W', '-..-': 'X', '-.--': 'Y',
        '--..': 'Z', '-----': '0', '.----': '1', '..---': '2',
        '...--': '3', '....-': '4', '.....': '5', '-....': '6',
        '--...': '7', '---..': '8', '----.': '9', '/': ' '
    };
    
    return morse.split(' ')
        .map(code => morseCode[code] || code)
        .join('');
}

// Utility functions
function showStatus(message, type) {
    const statusDiv = document.getElementById('statusMessage');
    statusDiv.innerHTML = `<div class="status-message status-${type}">${message}</div>`;
    setTimeout(() => {
        statusDiv.innerHTML = '';
    }, 5000);
}

function clearAll() {
    document.getElementById('encryptedData').value = '';
    document.getElementById('decryptedData').textContent = 'Your decrypted data will appear here...';
    document.getElementById('decryptedData').className = 'result-display';
    document.getElementById('statusMessage').innerHTML = '';
    document.querySelectorAll('.method-card').forEach(card => {
        card.classList.remove('active');
    });
}

function copyResult() {
    const resultText = document.getElementById('decryptedData').textContent;
    if (resultText && resultText !== 'Your decrypted data will appear here...') {
        navigator.clipboard.writeText(resultText).then(() => {
            showStatus('Result copied to clipboard!', 'success');
        }).catch(() => {
            showStatus('Failed to copy to clipboard', 'error');
        });
    } else {
        showStatus('No result to copy', 'info');
    }
}

function downloadResult() {
    const resultText = document.getElementById('decryptedData').textContent;
    if (resultText && resultText !== 'Your decrypted data will appear here...') {
        const blob = new Blob([resultText], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `decrypted_${currentMethod}_${new Date().getTime()}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showStatus('Result downloaded successfully!', 'success');
    } else {
        showStatus('No result to download', 'info');
    }
}