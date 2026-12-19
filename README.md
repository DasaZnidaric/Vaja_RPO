# KRDELO – Spletna trgovina z oblačili

KRDELO je spletna trgovina za prodajo oblačil, ki uporabnikom
omogoča enostavno in pregledno spletno nakupovanje.
Projekt razvijamo v okviru predmeta Razvoj programske opreme
po načelih agilnega razvoja.

## Prvi zagon z XAMPP (Windows)

Vsak član ekipe ima svojo lokalno bazo `krdelo`. GitHub hrani kodo in začetne
podatke v `SQL/krdelo.sql`. Računi in spremembe podatkov ostanejo na tvojem računalniku.

1. Namesti [XAMPP](https://www.apachefriends.org/) s PHP 8.2 in Git.
2. V PowerShellu kloniraj projekt v mapo `htdocs`:

   ```powershell
   Set-Location C:\xampp\htdocs
   git clone https://github.com/DasaZnidaric/Vaja_RPO.git
   ```

   Če projekt že imaš drugje, lahko v PowerShellu v mapi projekta enkrat ustvariš
   povezavo do nje. Pot `C:\xampp\htdocs\Vaja_RPO` mora biti prosta.

   ```powershell
   New-Item -ItemType Junction -Path 'C:\xampp\htdocs\Vaja_RPO' -Target $PWD.Path
   ```

3. V XAMPP Control Panel zaženi **Apache** in **MySQL** (MariaDB).
4. Odpri [phpMyAdmin](http://localhost/phpmyadmin/) in na začetni strani izberi
   **Uvoz / Import**. Izberi datoteko `SQL/krdelo.sql` iz projekta in potrdi uvoz.
   Skripta sama ustvari bazo, 3 tabele, 6 kategorij in 30 izdelkov.
   Če baza `krdelo` že obstaja, preskoči uvoz in preveri njene tabele.
5. Odpri [KRDELO](http://localhost/Vaja_RPO/) in preveri prikaz izdelkov.
   Za preizkus prijave registriraj testni račun. Stari računi iz brskalnika
   se ne prenesejo v bazo.

## Naslednji zagoni

Zaženi Apache in MySQL ter odpri **http://localhost/Vaja_RPO/**.
Live Server ne izvaja datotek PHP. Po `git pull` začetne SQL-datoteke ne uvažaj znova.
Morebitne poznejše spremembe tabel delimo v ločenih SQL-datotekah.

Če izdelkov ni, preveri [odgovor PHP](http://localhost/Vaja_RPO/PHP/izdelki.php).
Videti moraš seznam izdelkov v obliki JSON. V phpMyAdmin preveri, ali baza
`krdelo` vsebuje tabele `kategorija`, `izdelek` in `uporabnik`.

Za lokalni razvoj `PHP/povezava.php` uporablja privzeti račun XAMPP
(`127.0.0.1`, uporabnik `root`, prazno geslo). Če uporabljaš geslo, ga nastavi
v okoljski spremenljivki `KRDELO_DB_PASSWORD` pred zagonom XAMPP.
Gesel in izvozov s podatki uporabnikov ne dodajaj v Git.

## Glavne funkcionalnosti

### Implementirane funkcionalnosti

- Domača stran spletne trgovine.
- Logotip s povezavo na domačo stran.
- Mobilni navigacijski meni.
- Odziven dizajn za različne velikosti zaslonov.
- Prikaz priljubljenih izdelkov.
- Dinamični prikaz izdelkov in kategorij iz baze ter ogled podrobnosti izdelka.
- Registracija, prijava in odjava z uporabo sej PHP.
- Predogled košarice z dvema izdelkoma na zalogi.
- Načrt podatkovne baze (ER-diagram).

### Načrtovane funkcionalnosti

- Iskanje in filtriranje izdelkov.
- Dodajanje in odstranjevanje izdelkov iz košarice.
- Spreminjanje količine izdelkov v košarici.
- Izvedba spletnega plačila.
- Administracija izdelkov in naročil.

## Uporabljene tehnologije

- HTML – struktura spletne strani.
- CSS – oblikovanje in odzivnost spletne strani.
- JavaScript – dinamični prikaz podatkov.
- PHP – poizvedbe, prijava in posredovanje podatkov v obliki JSON.
- MySQL oziroma MariaDB v XAMPP – lokalno shranjevanje izdelkov, kategorij in uporabnikov.
- drawDB – načrtovanje podatkovne baze.
- Git in GitHub – verzioniranje kode.
- Trello – organizacija in spremljanje nalog.

## Avtorji

- Daša Žnidarič
- Dora Seršen
- Žan Soroscy

## Licenca

Projekt je izdelan za izobraževalne namene.
Licenca projekta še ni določena.
