async function showDetail() {
    const target = document.querySelector('#product-detail');
    try {
        const response = await fetch('PHP/izdelki.php');
        if (!response.ok) throw new Error('Napaka pri nalaganju');
        const products = await response.json();
        const id = new URLSearchParams(location.search).get('id');
        const product = products.find(p => String(p.izdelekID) === id);
        if (!product) { target.textContent = 'Izdelek ne obstaja.'; return; }
        target.innerHTML = 
        `<article class="detail-layout">
            <img class="detail-image" alt="">
            <div class="cycle-panel">
                <p class="detail-category"></p>
                <h1></h1>
                <p class="detail-stock"></p>
                <p class="detail-price"></p>
                <del></del>
                <h2>Opis izdelka</h2>
                <p class="detail-description"></p>
                <button class="red-button" disabled>V košarico</button>
            </div>
        </article>`;
        const set = (selector, value) => target.querySelector(selector).textContent = value;
        const img = target.querySelector('img'); img.src = product.slika; img.alt = product.naslov;
        set('.detail-category', product.kategorija); set('h1', product.naslov);
        set('.detail-stock', product.naZalogi ? '● Na zalogi' : '● Ni na zalogi');
        target.querySelector('.detail-stock').classList.add(product.naZalogi ? 'in-stock' : 'out-of-stock');
        set('.detail-price', cenaVEvrih(product.cena)); set('del', product.staraCena === null ? '' : cenaVEvrih(product.staraCena)); set('.detail-description', product.opis || 'Opis ni na voljo.');
        document.title = product.naslov + ' | KRDELO';
    } catch (error) { target.textContent = 'Podrobnosti izdelka trenutno niso na voljo.'; console.error(error); }
}
showDetail();
