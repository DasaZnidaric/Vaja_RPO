// Bootstrap upravlja odpiranje in zapiranje mobilnega menija.
document.querySelectorAll('a[aria-disabled="true"]').forEach(link => {
    link.addEventListener('click', event => event.preventDefault());
});
