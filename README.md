# KRDELO – spletna trgovina z oblačili

KRDELO je študijski projekt pri predmetu Razvoj programske opreme.
V trgovini si lahko ogledate katalog oblačil in obutve, preverite cene in
zalogo, ustvarite uporabniški račun ter preizkusite predogled košarice.

## Namestitev in prvi zagon v sistemu Windows

Potrebujete spletni brskalnik in [XAMPP](https://www.apachefriends.org/) s PHP 8.2.
Navodila predvidevajo namestitev v `C:\xampp`. Če ste XAMPP namestili drugam,
v spodnjih poteh uporabite svojo namestitveno mapo. Za nalaganje zunanjih
knjižnic in ikon potrebujete internetno povezavo.

### 1. Prenos projekta

1. Odprite [repozitorij KRDELO na GitHubu](https://github.com/DasaZnidaric/Vaja_RPO)
   in izberite **Code → Download ZIP**.
2. Razširite arhiv ZIP. Mapo `Vaja_RPO-main`, ki vsebuje datoteko `index.html`,
   preimenujte v `Vaja_RPO` in jo kopirajte v `C:\xampp\htdocs`.
3. Preverite, ali sta datoteki na naslednjih mestih.
   - `C:\xampp\htdocs\Vaja_RPO\index.html`
   - `C:\xampp\htdocs\Vaja_RPO\SQL\krdelo.sql`

Če imate nameščen Git, lahko namesto prenosa arhiva v PowerShellu izvedete
spodnja ukaza in nadaljujete z drugim korakom.

```powershell
Set-Location C:\xampp\htdocs
git clone https://github.com/DasaZnidaric/Vaja_RPO.git
```

### 2. Zagon strežnika

Odprite **XAMPP Control Panel**. Pri modulih **Apache** in **MySQL** kliknite
**Start**. Ko oba modula tečeta, lahko uvozite podatkovno bazo.

### 3. Uvoz podatkovne baze

Bazo uvozite samo ob prvi namestitvi. Če baza `krdelo` že obstaja, pred
uvozom preverite njeno vsebino. Pri že nameščenem projektu ta korak preskočite.

1. V brskalniku odprite [phpMyAdmin](http://localhost/phpmyadmin/).
2. Na začetni strani izberite zavihek **Uvoz (Import)**. Bazo ustvari skripta,
   zato vam je ni treba ustvariti vnaprej.
3. Izberite datoteko `C:\xampp\htdocs\Vaja_RPO\SQL\krdelo.sql` in na dnu
   strani potrdite uvoz.
4. V levem meniju odprite bazo `krdelo`. Po uspešnem uvozu tabela
   `kategorija` vsebuje 6 kategorij, tabela `izdelek` pa 30 izdelkov.
   Tabela `uporabnik` je sprva prazna.

### 4. Odpiranje trgovine

V brskalniku odprite **[http://localhost/Vaja_RPO/](http://localhost/Vaja_RPO/)**.
Na domači strani je prikazanih 8 izpostavljenih izdelkov.

Stran odpirajte prek navedenega naslova. Neposredno odpiranje datoteke
`index.html` in razširitev Live Server (Go Live) v VS Code ne omogočata
izvajanja kode PHP, ki pridobi izdelke iz baze.

## Preizkus delovanja

| Kaj želite preveriti | Postopek | Pričakovani rezultat |
| --- | --- | --- |
| Katalog | Kliknite **Vsi izdelki** in izberite izdelek. | Katalog vsebuje 30 izdelkov. Ob izbiri se prikažejo slika, opis, cena in podatek o zalogi. |
| Registracija | Izberite **Prijava → Registriraj se**. Vnesite ime in priimek, testni e-poštni naslov in dvakrat isto geslo z vsaj 8 znaki. Potrdite registracijo. | Po registraciji se odpre domača stran. V meniju se prikaže **Odjava**. |
| Prijava | Kliknite **Odjava**, nato **Prijava** in vnesite podatke ustvarjenega računa. | Po uspešni prijavi se znova odpre domača stran. |
| Košarica | Kliknite ikono košarice in nato **Prikaži primer košarice**. | Pri začetnih podatkih se prikažeta dva izdelka v skupni vrednosti 64,98 €. |

Košarica je namenjena predogledu. Dodajanje izdelkov in plačilo še nista omogočena.

## Ponovni zagon

V **XAMPP Control Panel** zaženite **Apache** in **MySQL** ter odprite
[trgovino](http://localhost/Vaja_RPO/). Podatki in uporabniški računi ostanejo
v lokalni bazi na računalniku. Ponovni uvoz datoteke SQL ni potreben.

## Odpravljanje težav

- **Stran se ne odpre ali se pojavi napaka 404.** Preverite, ali Apache deluje
  in ali je `index.html` neposredno v mapi `C:\xampp\htdocs\Vaja_RPO`.
  Po razširitvi arhiva je lahko v njej dodatna mapa `Vaja_RPO-main`.
- **Izdelki se ne prikažejo.** Preverite, ali MySQL deluje, nato odprite
  [seznam izdelkov v obliki JSON](http://localhost/Vaja_RPO/PHP/izdelki.php).
  Če se prikaže sporočilo o napaki, v phpMyAdmin preverite uvoz baze `krdelo`.
- **Povezava z bazo ne uspe.** Datoteka `PHP/povezava.php` uporablja naslov
  `127.0.0.1`, uporabnika `root` in privzeto prazno geslo za lokalni XAMPP.
  Če ima ta uporabnik nastavljeno geslo, ga v sistemu Windows shranite
  v okoljsko spremenljivko `KRDELO_DB_PASSWORD`. Znova odprite nadzorno ploščo
  XAMPP in znova zaženite Apache.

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
