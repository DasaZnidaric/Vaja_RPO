async function showDetail() {
    const target = document.querySelector('#product-detail');
    try {
        const response = await fetch('izdelki.json');
        if (!response.ok) throw new Error('Napaka pri nalaganju');
        const products = await response.json();
        const id = new URLSearchParams(location.search).get('id');
        const product = products.find(p => String(p.izdelekID) === id);
        if (!product) { target.textContent = 'Izdelek ne obstaja.'; return; }
        const categories = {1:'Long sleeve shirt',2:'T-shirt',3:'Hoodie',4:'Sweatpants',5:'Shorts',6:'Shoes'};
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
        set('.detail-category', categories[product.kategorijaID] || ''); set('h1', product.naslov);
        set('.detail-stock', product.zaloga ? '● Na zalogi' : '● Ni na zalogi');
        target.querySelector('.detail-stock').classList.add(product.zaloga ? 'in-stock' : 'out-of-stock');
        set('.detail-price', product.cena); set('del', product.znizanoIz || ''); set('.detail-description', product.opis || 'Opis ni na voljo.');
        document.title = product.naslov + ' | KRDELO';
    } catch (error) { target.textContent = 'Podrobnosti izdelka trenutno niso na voljo.'; console.error(error); }
}
showDetail();
