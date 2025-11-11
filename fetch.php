<?php
include 'db_config.php';
$role = $_GET['role'];
$result = mysqli_query($conn, "SELECT * FROM readings WHERE role='$role' ORDER BY id ASC");
$data = array();
while($row=mysqli_fetch_assoc($result)){
    $data[] = $row;
}
echo json_encode($data);
?>