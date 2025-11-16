<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

$matches = [
    [
        "id" => 1,
        "home" => "FC Barcelona",
        "away" => "Real Madrid",
        "venue" => "Camp Nou",
        "result" => "2-1"
    ],
    [
        "id" => 2,
        "home" => "Manchester City",
        "away" => "Liverpool",
        "venue" => "Etihad Stadium",
        "result" => "1-1"
    ],
    [
        "id" => 3,
        "home" => "PSG",
        "away" => "Bayern Munich",
        "venue" => "Parc des Princes",
        "result" => "0-2"
    ],
];

echo json_encode($matches);
