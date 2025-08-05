<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);
// ...rest of your code...
// filepath: cryptodecode-website/signup.php
include 'db.php';

$data = json_decode(file_get_contents("php://input"));
$name = $conn->real_escape_string($data->name);
$email = $conn->real_escape_string($data->email);
$password = password_hash($data->password, PASSWORD_DEFAULT);

$sql = "INSERT INTO users (name, email, password) VALUES ('$name', '$email', '$password')";
if ($conn->query($sql) === TRUE) {
    echo json_encode(["success" => true]);
} else {
    echo json_encode(["success" => false, "error" => $conn->error]);
}
$conn->close();
?>