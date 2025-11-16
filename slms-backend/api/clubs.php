<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

$clubs = [
    ["id" => 1, "name" => "FC Barcelona", "league" => "La Liga", "points" => 74],
    ["id" => 2, "name" => "Manchester City", "league" => "Premier League", "points" => 82],
    ["id" => 3, "name" => "Bayern Munich", "league" => "Bundesliga", "points" => 71],
];

echo json_encode($clubs);
