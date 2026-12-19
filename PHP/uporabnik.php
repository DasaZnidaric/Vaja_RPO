<?php
require __DIR__ . '/povezava.php';

session_name('KRDELO');
session_start(['cookie_httponly' => true, 'cookie_samesite' => 'Lax', 'use_strict_mode' => true]);

function napaka($sporocilo) {
    http_response_code(400);
    echo json_encode(['napaka' => $sporocilo]);
    exit;
}

// Ob odpiranju strani preverimo, ali je uporabnik prijavljen.
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    echo json_encode(['prijavljen' => isset($_SESSION['uporabnikID'])]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST' || ($_SERVER['CONTENT_TYPE'] ?? '') !== 'application/json') {
    napaka('Neveljavna zahteva.');
}

$podatki = json_decode(file_get_contents('php://input'), true);
if (!is_array($podatki) || array_filter($podatki, 'is_string') !== $podatki) {
    napaka('Neveljavni podatki obrazca.');
}
$dejanje = $podatki['dejanje'] ?? '';

if ($dejanje === 'odjava') {
    session_destroy();
    echo json_encode(['prijavljen' => false]);
    exit;
}

$mail = strtolower(trim($podatki['email'] ?? ''));
$geslo = $podatki['password'] ?? '';

if (!filter_var($mail, FILTER_VALIDATE_EMAIL) || strlen($mail) > 254) {
    napaka('Vnesi veljaven e-poštni naslov.');
}

if (!is_string($geslo) || $geslo === '' || strlen($geslo) > 72 || str_contains($geslo, "\0")) {
    napaka('Vnesi veljavno geslo (največ 72 bajtov).');
}

if ($dejanje === 'registracija') {
    $ime = trim($podatki['name'] ?? '');
    if ($ime === '' || mb_strlen($ime) > 100) {
        napaka('Vnesi ime in priimek (največ 100 znakov).');
    }

    if (mb_strlen($geslo) < 8) {
        napaka('Geslo mora imeti vsaj 8 znakov.');
    }

    if ($geslo !== ($podatki['confirm'] ?? '')) {
        napaka('Gesli se ne ujemata.');
    }

    $gesloHash = password_hash($geslo, PASSWORD_DEFAULT);
    $vnos = $baza->prepare('INSERT INTO uporabnik (imePriimek, mail, gesloHash) VALUES (?, ?, ?)');
    $vnos->bind_param('sss', $ime, $mail, $gesloHash);

    try {
        $vnos->execute();
    } catch (mysqli_sql_exception $e) {
        // Stolpec mail je UNIQUE.
        if ($e->getCode() === 1062) {
            napaka('Račun s tem e-poštnim naslovom že obstaja.');
        }
        throw $e;
    }
    $id = $baza->insert_id;

} elseif ($dejanje === 'prijava') {
    $poizvedba = $baza->prepare('SELECT uporabnikID, gesloHash FROM uporabnik WHERE mail = ?');
    $poizvedba->bind_param('s', $mail);
    $poizvedba->execute();
    $uporabnik = $poizvedba->get_result()->fetch_assoc();

    if (!$uporabnik || !password_verify($geslo, $uporabnik['gesloHash'])) {
        napaka('Napačen e-poštni naslov ali geslo.');
    }
    $id = $uporabnik['uporabnikID'];

} else {
    napaka('Neznano dejanje.');
}

// Tudi po uspešni registraciji uporabnika samodejno prijavimo.
session_regenerate_id(true);
$_SESSION['uporabnikID'] = $id;
echo json_encode(['prijavljen' => true]);
