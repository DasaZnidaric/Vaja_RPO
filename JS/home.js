// Bootstrap upravlja odpiranje in zapiranje mobilnega menija.
document.querySelectorAll('a[aria-disabled="true"]').forEach(link => {
    link.addEventListener('click', event => event.preventDefault());
});

// Cene iz baze prikažemo v evrih.
function cenaVEvrih(cena) {
    return Number(cena).toLocaleString('sl-SI', { style: 'currency', currency: 'EUR' });
}
