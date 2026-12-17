const usersKey = 'krdelo-demo-users-v1';
const sessionKey = 'krdelo-demo-session-v1';

const users = () => JSON.parse(localStorage.getItem(usersKey) || '[]');

const hex = bytes => Array.from(
    new Uint8Array(bytes),
    b => b.toString(16).padStart(2, '0')
).join('');

async function passwordHash(password, salt) {
    const key = await crypto.subtle.importKey(
        'raw',
        new TextEncoder().encode(password),
        'PBKDF2',
        false,
        ['deriveBits']
    );

    return hex(await crypto.subtle.deriveBits({
        name: 'PBKDF2',
        salt: new TextEncoder().encode(salt),
        iterations: 600000,
        hash: 'SHA-256'
    }, key, 256));
}

const message = text => {
    const el = document.querySelector('#account-message');
    if (el) el.textContent = text;
};

function updateAccount() {
    const email = sessionStorage.getItem(sessionKey);
    const user = email ? users().find(u => u.email === email) : null;

    // Prijavljenega uporabnika preusmeri na domačo stran.
    if (user && (
        location.pathname.endsWith('/prijava.html') ||
        location.pathname.endsWith('/registracija.html')
    )) {
        location.replace('index.html');
        return;
    }

    const link = document.querySelector('#account-link');

    if (link) {
        link.textContent = user ? 'Odjava' : 'Prijava';
        link.style.display = '';
        link.href = user ? '#' : 'prijava.html';

        link.onclick = user ? event => {
            event.preventDefault();
            sessionStorage.removeItem(sessionKey);
            location.href = 'index.html';
        } : null;
    }

    const signedIn = document.querySelector('#signed-in');
    const signedOut = document.querySelector('#signed-out');

    if (signedIn) {
        signedIn.hidden = !user;
    }

    if (signedOut) {
        signedOut.hidden = !!user;
    }
}

function bindForm(id, handler) {
    const form = document.querySelector(id);
    if (!form) return;

    form.addEventListener('submit', async event => {
        event.preventDefault();

        const button = form.querySelector('button');
        button.disabled = true;

        try {
            await handler();
        } catch (error) {
            message('Postopka ni mogoče dokončati. Preveri, ali uporabljaš lokalni strežnik in omogočeno shranjevanje.');
            console.error(error);
        } finally {
            button.disabled = false;
        }
    });
}

const value = id => document.getElementById(id).value;

// REGISTRACIJA
bindForm('#register-form', async () => {
    const name = value('name').trim();
    const email = value('email').trim().toLowerCase();
    const password = value('password');

    if (!name || password.length < 8) {
        return message('Vnesi ime in geslo z vsaj 8 znaki.');
    }

    if (password !== value('confirm')) {
        return message('Gesli se ne ujemata.');
    }

    if (users().some(u => u.email === email)) {
        return message('Račun s tem e-poštnim naslovom že obstaja.');
    }

    const salt = hex(crypto.getRandomValues(new Uint8Array(16)));
    const hash = await passwordHash(password, salt);

    const records = users();

    if (records.some(u => u.email === email)) {
        return message('Račun že obstaja.');
    }

    records.push({ name, email, salt, hash });
    localStorage.setItem(usersKey, JSON.stringify(records));

    // Samodejna prijava in preusmeritev na domačo stran.
    sessionStorage.setItem(sessionKey, email);
    location.replace('index.html');
});

// PRIJAVA
bindForm('#login-form', async () => {
    const email = value('email').trim().toLowerCase();
    const password = value('password');

    const user = users().find(u => u.email === email);

    if (!user || await passwordHash(password, user.salt) !== user.hash) {
        return message('Napačen e-poštni naslov ali geslo.');
    }

    // Uspešna prijava in preusmeritev na domačo stran.
    sessionStorage.setItem(sessionKey, email);
    location.replace('index.html');
});

// ODJAVA
document.querySelector('#logout')?.addEventListener('click', () => {
    sessionStorage.removeItem(sessionKey);
    location.href = 'index.html';
});

// Preverjanje stanja uporabnika ob nalaganju strani.
try {
    updateAccount();
} catch (error) {
    console.error(error);
}
