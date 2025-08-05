<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);
// ...rest of your code...
// filepath: cryptodecode-website/login.php
include 'db.php';

$data = json_decode(file_get_contents("php://input"));
$email = $conn->real_escape_string($data->email);
$password = $data->password;

$sql = "SELECT * FROM users WHERE email='$email'";
$result = $conn->query($sql);

if ($result->num_rows > 0) {
    $user = $result->fetch_assoc();
    if (password_verify($password, $user['password'])) {
        echo json_encode(["success" => true, "name" => $user['name']]);
    } else {
        echo json_encode(["success" => false, "error" => "Invalid password"]);
    }
} else {
    echo json_encode(["success" => false, "error" => "User not found"]);
}
$conn->close();
?>