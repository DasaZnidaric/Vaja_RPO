// Predogled postavitve, brez dejanskega dodajanja izdelkov v košarico.
const items = document.querySelector('#cart-items');
const total = document.querySelector('#cart-total');
const preview = document.querySelector('#preview-cart');
let showing = false;
const euro = cents => (cents / 100).toLocaleString('sl-SI', {style:'currency',currency:'EUR'});
function emptyCart() { items.textContent = 'Tvoja košarica je prazna.'; total.textContent = euro(0); }
emptyCart();
preview.addEventListener('click', async () => {
    if (showing) { emptyCart(); return; }
    preview.disabled = true;
    try {
        const response = await fetch('izdelki.json'); if (!response.ok) throw new Error('Napaka');
        const products = (await response.json()).filter(p => p.zaloga).slice(0,2);
        items.replaceChildren(); let sum = 0;
        for (const product of products) {
            const cents = Math.round(Number(product.cena.replace('€','').replace(',','.').trim()) * 100);
            sum += cents;
            const row = document.createElement('article'); row.className = 'cart-row';
            row.innerHTML = '<img alt=""><div><h2></h2><p></p><span>Količina: 1</span></div><strong></strong>';
            row.querySelector('img').src = product.slika; row.querySelector('img').alt = product.naslov;
            row.querySelector('h2').textContent = product.naslov; row.querySelector('p').textContent = euro(cents); row.querySelector('strong').textContent = euro(cents); items.append(row);
        }
        total.textContent = euro(sum); showing = true; 
    } catch (error) { items.textContent = 'Ni mogoče naložiti.'; }
    finally { preview.disabled = false; }
});
