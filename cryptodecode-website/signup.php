<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);
include 'db.php';

// Read and decode JSON input safely
$rawInput = file_get_contents("php://input");
$data = json_decode($rawInput);

// Validate input
if (!$data || !isset($data->name) || !isset($data->email) || !isset($data->password)) {
    echo json_encode(["success" => false, "error" => "Invalid or missing input data"]);
    exit;
}

// Sanitize input
$name = $conn->real_escape_string(trim($data->name));
$email = $conn->real_escape_string(trim($data->email));
$password = password_hash(trim($data->password), PASSWORD_DEFAULT);

// Check if email already exists
$checkEmail = "SELECT * FROM users WHERE email = '$email'";
$result = $conn->query($checkEmail);
if ($result->num_rows > 0) {
    echo json_encode(["success" => false, "error" => "Email already exists"]);
    exit;
}

// Insert user
$sql = "INSERT INTO users (name, email, password) VALUES ('$name', '$email', '$password')";
if ($conn->query($sql) === TRUE) {
    echo json_encode(["success" => true]);
} else {
    echo json_encode(["success" => false, "error" => $conn->error]);
}

$conn->close();
?>
