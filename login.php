<?php
include 'db_config.php';
$username = $_POST['username'];
$password = $_POST['password'];

$sql = "SELECT role FROM users WHERE username='$username' AND password='$password'";
$result = mysqli_query($conn, $sql);

if(mysqli_num_rows($result) > 0){
    $row = mysqli_fetch_assoc($result);
    $role = $row['role'];
    if($role == 'donor'){
        echo 'success_donor';
    } else {
        echo 'success_receiver';
    }
} else {
    echo 'fail';
}
?>
