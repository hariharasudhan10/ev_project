<?php
include 'db_config.php';

$role = $_POST['role']; // donor or receiver
$voltage = $_POST['voltage'];
$current = $_POST['current'];
$soc = $_POST['soc'];
$temperature = $_POST['temperature'];

$sql = "INSERT INTO readings(role, voltage, current, soc, temperature) 
        VALUES('$role', '$voltage', '$current', '$soc', '$temperature')";

if(mysqli_query($conn, $sql)){
    echo 'success';
} else {
    echo 'error: ' . mysqli_error($conn);
}
?>
