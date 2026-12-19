// Predogled postavitve, brez dejanskega dodajanja izdelkov v košarico.
const items = document.querySelector('#cart-items');
const total = document.querySelector('#cart-total');
const preview = document.querySelector('#preview-cart');
let showing = false;

function emptyCart() {
    items.textContent = 'Tvoja košarica je prazna.';
    total.textContent = cenaVEvrih(0);
    preview.textContent = 'Prikaži primer košarice';
    showing = false;
}

emptyCart();

preview.addEventListener('click', async () => {
    if (showing) {
        emptyCart();
        return;
    }

    preview.disabled = true;
    try {
        const response = await fetch('PHP/izdelki.php');
        if (!response.ok) throw new Error('Napaka pri nalaganju');

        const products = (await response.json()).filter(p => p.naZalogi).slice(0, 2);
        if (!products.length) {
            items.textContent = 'Trenutno ni izdelkov na zalogi.';
            return;
        }

        items.replaceChildren();
        let sum = 0;
        for (const product of products) {
            // Seštevamo v centih.
            sum += Math.round(Number(product.cena) * 100);
            const row = document.createElement('article');
            row.className = 'cart-row';
            row.innerHTML = '<img alt=""><div><h2></h2><p></p><span>Količina: 1</span></div><strong></strong>';
            row.querySelector('img').src = product.slika;
            row.querySelector('img').alt = product.naslov;
            row.querySelector('h2').textContent = product.naslov;
            row.querySelector('p').textContent = cenaVEvrih(product.cena);
            row.querySelector('strong').textContent = cenaVEvrih(product.cena);
            items.append(row);
        }
        total.textContent = cenaVEvrih(sum / 100);
        preview.textContent = 'Skrij primer košarice';
        showing = true;
    } catch (error) {
        items.textContent = 'Izdelkov ni mogoče naložiti.';
    } finally {
        preview.disabled = false;
    }
});
