<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

include_once "../config/database.php";

$db = (new Database())->connect();

$query = $db->prepare("SELECT players.*, clubs.name AS club FROM players
LEFT JOIN clubs ON players.club_id = clubs.id");
$query->execute();

$players = $query->fetchAll(PDO::FETCH_ASSOC);

echo json_encode($players);
