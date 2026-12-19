// Pridobivanje izdelkov iz baze.
async function loadProducts() {
    const featured = document.getElementById('featured-products');
    const all = document.getElementById('all-products');
    const container = featured || all;
    if (!container) return;
    container.textContent = 'Nalaganje izdelkov …';
    try {
        const response = await fetch('PHP/izdelki.php');
        if (!response.ok) throw new Error('Napaka pri nalaganju');
        const products = await response.json();
        const selected = featured ? products.filter(product => product.featured) : products;
        container.replaceChildren();
        if (!selected.length) {
            container.textContent = 'Trenutno ni izdelkov v ponudbi.';
            return;
        }
        selected.forEach(product => {
            const card = document.createElement('article');
            card.className = 'product-card';
            card.innerHTML = `
                <a><img class="product-image" loading="lazy" alt=""></a>
                <div class="product-details">
                    <div class="product-top">
                        <span></span>
                        <button class="product-heart" type="button" disabled aria-label="Priljubljeni – v pripravi"><i class="fa-regular fa-heart"></i></button>
                    </div>
                    <h2><a></a></h2>
                    <div class="product-stock"><i class="fa-solid fa-circle ${product.naZalogi ? 'in-stock' : 'out-of-stock'}"></i> ${product.naZalogi ? 'Na zalogi' : 'Ni na zalogi'}</div>
                    <p class="product-price">${cenaVEvrih(product.cena)}</p>
                    <div class="product-bottom">
                        <del>${product.staraCena === null ? '' : cenaVEvrih(product.staraCena)}</del>
                        <button class="product-cart" type="button" disabled title="Košarica – v pripravi"><i class="fa-solid fa-cart-shopping"></i> V košarico</button>
                    </div>
                </div>`;
            card.querySelectorAll('a').forEach(link => {
                link.href = 'izdelek.html?id=' + product.izdelekID;
            });
            const image = card.querySelector('img');
            image.src = product.slika;
            image.alt = product.naslov;
            card.querySelector('h2 a').textContent = product.naslov;
            card.querySelector('.product-top span').textContent = product.kategorija;
            container.append(card);
        });
    } catch (error) {
        container.textContent = 'Izdelkov trenutno ni mogoče naložiti.';
        console.error(error);
    }
}
loadProducts();
