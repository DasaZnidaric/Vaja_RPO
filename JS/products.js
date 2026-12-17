// Pridobivanje izdelkov iz obstoječega JSON vira.
async function loadProducts() {
    const featured = document.getElementById('featured-products');
    const all = document.getElementById('all-products');
    const container = featured || all;
    if (!container) return;
    container.textContent = 'Nalaganje izdelkov …';
    try {
        const response = await fetch('izdelki.json');
        if (!response.ok) throw new Error('Napaka pri nalaganju');
        const products = await response.json();
        const selected = featured ? products.filter(product => product.featured) : products;
        container.replaceChildren();
        if (!selected.length) {
            container.textContent = 'Trenutno ni izdelkov v ponudbi.';
            return;
        }
        selected.forEach(product => {
            const categories = {1: 'Long sleeve shirt', 2: 'T-shirt', 3: 'Hoodie', 4: 'Sweatpants', 5: 'Shorts', 6: 'Shoes'};
            const card = document.createElement('article');
            card.className = 'product-card';
            card.innerHTML = `
                <a href="izdelek.html?id=${product.izdelekID}"><img class="product-image" loading="lazy" src="${product.slika}" alt="${product.naslov}"></a>
                <div class="product-details">
                    <div class="product-top">
                        <span>${categories[product.kategorijaID] || ''}</span>
                        <button class="product-heart" type="button" disabled aria-label="Priljubljeni – v pripravi"><i class="fa-regular fa-heart"></i></button>
                    </div>
                    <h2><a href="izdelek.html?id=${product.izdelekID}">${product.naslov}</a></h2>
                    <div class="product-stock"><i class="fa-solid fa-circle ${product.zaloga ? 'in-stock' : 'out-of-stock'}"></i> ${product.zaloga ? 'Na zalogi' : 'Ni na zalogi'}</div>
                    <p class="product-price">${product.cena}</p>
                    <div class="product-bottom">
                        <del>${product.znizanoIz || ''}</del>
                        <button class="product-cart" type="button" disabled title="Košarica – v pripravi"><i class="fa-solid fa-cart-shopping"></i> V košarico</button>
                    </div>
                </div>`;
            container.append(card);
        });
    } catch (error) {
        container.textContent = 'Izdelkov trenutno ni mogoče naložiti.';
        console.error(error);
    }
}
loadProducts();
