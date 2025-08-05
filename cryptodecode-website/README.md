CryptoDecode - Data Decryption Tool
A modern web application for decrypting and decoding various types of encrypted data with user authentication system.

🚀 Features
Authentication System
User Registration - Create new accounts with email and password
User Login - Secure login with validation
Session Management - Persistent login sessions
Input Validation - Real-time form validation with error messages
Decryption Methods
Base64 Decode - Decode Base64 encoded text
URL Decode - Decode URL encoded strings
HTML Entity Decode - Convert HTML entities back to text
Hexadecimal Decode - Convert hex values to readable text
Caesar Cipher - Classic shift cipher with customizable key
Binary Decode - Convert binary strings to text
ROT13 - Simple letter substitution cipher
Reverse Text - Reverse encrypted text
Morse Code - Convert Morse code to text
User Interface
Modern Design - Glassmorphism effects and gradient backgrounds
Responsive Layout - Works on desktop, tablet, and mobile
Interactive Elements - Hover effects and smooth animations
Real-time Processing - Instant decryption results
Copy & Download - Easy result sharing and saving
📁 Project Structure
cryptodecode-website/
├── index.html          # Main HTML structure
├── css/
│   └── styles.css      # All CSS styles
├── js/
│   └── script.js       # JavaScript functionality
├── assets/             # Images and other assets (optional)
└── README.md           # Project documentation
🛠️ Setup Instructions
Prerequisites
VS Code (or any text editor)
Modern web browser
Live Server extension for VS Code
Installation Steps
Clone or download the project files
Open the project folder in VS Code
Install the "Live Server" extension
Right-click on index.html and select "Open with Live Server"
The application will open in your browser
💻 Usage
Getting Started
Sign Up - Create a new account with your email and password
Login - Sign in with your credentials
Select Method - Choose a decryption method from the grid or dropdown
Enter Data - Paste your encrypted/encoded data
Decrypt - Click the decrypt button to see results
Copy/Download - Save your decrypted results
Test Examples
Try these sample encrypted texts:

Base64: SGVsbG8gV29ybGQ= → "Hello World"
URL: Hello%20World → "Hello World"
Caesar (shift 3): Khoor Zruog → "Hello World"
Binary: 01001000 01100101 01101100 01101100 01101111 → "Hello"
Hex: 48656c6c6f20576f726c64 → "Hello World"
🔒 Security Features
Client-Side Processing - All decryption happens in your browser
No Data Transmission - Your encrypted data never leaves your device
Local Storage - User accounts stored locally in browser
Session Management - Secure session handling
Input Validation - Prevents malicious input
🎨 Customization
Styling
Modify css/styles.css to change:

Color schemes
Layout dimensions
Animations and effects
Responsive breakpoints
Functionality
Edit js/script.js to:

Add new decryption methods
Modify validation rules
Add new features
Change authentication logic
Content
Update index.html to:

Change text content
Add new sections
Modify form fields
Update page structure
🌐 Browser Compatibility
✅ Chrome 60+
✅ Firefox 55+
✅ Safari 12+
✅ Edge 79+
✅ Mobile browsers
📱 Mobile Support
The application is fully responsive and optimized for:

Phone screens (320px+)
Tablet screens (768px+)
Desktop screens (1024px+)
🔧 Development
Adding New Decryption Methods
Add option to the select dropdown in index.html
Add method case in decryptData() function in script.js
Create helper function for the new method
Add method card to the grid (optional)
Example:

javascript
case 'newmethod':
    decryptedResult = newMethodDecrypt(encryptedData);
    break;

function newMethodDecrypt(text) {
    // Your decryption logic here
    return decryptedText;
}
Adding New Features
Update HTML structure in index.html
Add corresponding styles in css/styles.css
Implement functionality in js/script.js
Test across different browsers and devices
🐛 Troubleshooting
Common Issues
Live Server not working?

Make sure Live Server extension is installed
Try refreshing VS Code
Check if port 5500 is available
Styles not loading?

Verify CSS file path is correct
Check for syntax errors in CSS file
Clear browser cache
JavaScript errors?

Open browser developer tools (F12)
Check console for error messages
Verify JS file path is correct
Authentication not working?

Check if localStorage is enabled in browser
Try incognito/private mode
Clear browser storage and try again
📄 License
This project is open source and available under the MIT License.

🤝 Contributing
Contributions are welcome! Please feel free to submit a Pull Request.

📞 Support
If you encounter any issues or have questions, please:

Check the troubleshooting section
Open browser developer tools to check for errors
Create an issue on GitHub (if applicable)
🎯 Future Enhancements
 Add more encryption methods
 Implement file upload/download
 Add encryption functionality
 Create user profiles
 Add encryption history
 Implement batch processing
 Add API integration options
⚠️ Disclaimer: This tool is for educational and legitimate purposes only. Always ensure you have permission to decrypt any data you process.

