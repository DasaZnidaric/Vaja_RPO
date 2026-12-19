<?php
require __DIR__ . '/povezava.php';

// Vsakemu izdelku dodamo naziv njegove kategorije.
$sql = 'SELECT izdelek.*, kategorija.naziv AS kategorija
        FROM izdelek
        JOIN kategorija ON izdelek.kategorijaID = kategorija.kategorijaID
        ORDER BY izdelek.izdelekID';

$rezultat = $baza->query($sql);
$izdelki = [];

while ($izdelek = $rezultat->fetch_assoc()) {
    $izdelek['naZalogi'] = (bool) $izdelek['naZalogi'];
    $izdelek['featured'] = (bool) $izdelek['featured'];
    $izdelki[] = $izdelek;
}

echo json_encode($izdelki, JSON_UNESCAPED_UNICODE);
