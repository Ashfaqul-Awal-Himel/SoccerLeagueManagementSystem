<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

$transfers = [
    [
        "id" => 1,
        "player" => "Jude Bellingham",
        "from" => "Borussia Dortmund",
        "to" => "Real Madrid",
        "fee" => 110000000
    ],
    [
        "id" => 2,
        "player" => "Declan Rice",
        "from" => "West Ham",
        "to" => "Arsenal",
        "fee" => 105000000
    ],
    [
        "id" => 3,
        "player" => "Harry Kane",
        "from" => "Tottenham",
        "to" => "Bayern Munich",
        "fee" => 100000000
    ]
];

echo json_encode($transfers);
