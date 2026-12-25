const viewer = document.querySelector('.viewer');

// Keep ordinary image links usable without JavaScript or native dialog support.
if (viewer && typeof viewer.showModal === 'function') {
    const photo = viewer.querySelector('img');
    const caption = viewer.querySelector('p');
    let slides;
    let index;

    function show(i) {
        index = (i + slides.length) % slides.length;
        const link = slides[index];
        const note = link.closest('.showcase').querySelector('.demo-note');
        photo.src = link.href;
        photo.alt = link.querySelector('img').alt;
        caption.textContent = [
            photo.alt, note?.textContent, (index + 1) + ' / ' + slides.length
        ].filter(Boolean).join(' · ');
    }

    for (const gallery of document.querySelectorAll('.showcase')) {
        const links = [...gallery.querySelectorAll('a[href^="assets/screenshots/"]')];
        links.forEach((link, i) => {
            link.setAttribute('aria-haspopup', 'dialog');
            link.addEventListener('click', event => {
                if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                slides = links;
                show(i);
                viewer.showModal();
            });
        });
    }

    viewer.querySelector('.prev').addEventListener('click', () => show(index - 1));
    viewer.querySelector('.next').addEventListener('click', () => show(index + 1));
    viewer.addEventListener('keydown', event => {
        if (event.key === 'ArrowLeft') show(index - 1);
        if (event.key === 'ArrowRight') show(index + 1);
    });
    viewer.addEventListener('click', event => {
        if (event.target === viewer) viewer.close();
    });
}
