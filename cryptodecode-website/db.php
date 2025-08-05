<?php
$host = "localhost";
$user = "root";
$pass = ""; // XAMPP default is empty
$db = "cryptodecode"; // Your database name

$conn = new mysqli($host, $user, $pass, $db);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
?>