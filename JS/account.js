async function poslji(dejanje, obrazec) {
    const podatki = { dejanje };

    if (obrazec) {
        obrazec.querySelectorAll('input').forEach(input => {
            podatki[input.id] = input.value;
        });
    }

    const odgovor = await fetch('PHP/uporabnik.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(podatki)
    });

    const rezultat = await odgovor.json();
    if (!odgovor.ok) throw new Error(rezultat.napaka);
    location.replace('index.html');
}

function nastaviObrazec(id, dejanje) {
    const obrazec = document.getElementById(id);
    if (!obrazec) return;

    obrazec.addEventListener('submit', async event => {
        event.preventDefault();
        const gumb = obrazec.querySelector('button');
        const sporocilo = document.getElementById('account-message');
        sporocilo.textContent = '';
        gumb.disabled = true;

        try {
            await poslji(dejanje, obrazec);
        } catch (error) {
            sporocilo.textContent = error instanceof SyntaxError
                ? 'Odpri stran prek XAMPP in preveri povezavo z bazo.'
                : error.message;
        } finally {
            gumb.disabled = false;
        }
    });
}

async function preveriPrijavo() {
    const odgovor = await fetch('PHP/uporabnik.php');
    const uporabnik = await odgovor.json();
    if (!odgovor.ok) throw new Error(uporabnik.napaka);
    if (!uporabnik.prijavljen) return;

    if (document.getElementById('login-form') || document.getElementById('register-form')) {
        location.replace('index.html');
        return;
    }

    const povezava = document.getElementById('account-link');
    povezava.textContent = 'Odjava';
    povezava.href = '#';
    povezava.onclick = async event => {
        event.preventDefault();
        try {
            await poslji('odjava');
        } catch (error) {
            alert('Odjava ni uspela. Poskusi znova.');
        }
    };
}

nastaviObrazec('register-form', 'registracija');
nastaviObrazec('login-form', 'prijava');
preveriPrijavo().catch(error => console.error(error));
