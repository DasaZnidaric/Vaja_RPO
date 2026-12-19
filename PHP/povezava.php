<?php
// Privzete nastavitve za lokalni XAMPP.
header('Content-Type: application/json; charset=utf-8');
ini_set('display_errors', '0');
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

set_exception_handler(function ($napaka) {
    error_log($napaka->getMessage());
    http_response_code(500);
    echo json_encode(['napaka' => 'Preveri, ali je MySQL zagnan in baza krdelo uvožena.']);
});

$gesloBaze = getenv('KRDELO_DB_PASSWORD');
$baza = new mysqli('127.0.0.1', 'root', $gesloBaze === false ? '' : $gesloBaze, 'krdelo');
$baza->set_charset('utf8mb4');
