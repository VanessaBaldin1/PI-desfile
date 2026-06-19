/*
========================================
MURAL GALLERY CAROUSEL
========================================
*/

document.addEventListener('DOMContentLoaded', () => {

    initGallery();

});


function initGallery() {

    const modal = document.querySelector('.gallery-modal');
    const modalImg = document.querySelector('.gallery-modal-img');

    const closeBtn = document.querySelector('.gallery-close');

    const prevBtn = document.querySelector('.gallery-prev');
    const nextBtn = document.querySelector('.gallery-next');

    const counter = document.querySelector('.gallery-counter');

    if (
        !modal ||
        !modalImg ||
        !closeBtn ||
        !prevBtn ||
        !nextBtn
    ) return;


    /*
    ========================================
    ESTADO
    ========================================
    */

    let currentGallery = [];
    let currentIndex = 0;


    /*
    ========================================
    CLICK GLOBAL
    ========================================
    */

    document.addEventListener('click', (event) => {

        // MINIATURA
        const clickedImage = event.target.closest('.mural-gallery img');

        if (clickedImage) {

            const card = clickedImage.closest('.mural-card');

            if (!card) return;

            loadGallery(card, clickedImage);

            return;

        }

        // BOTÃO
        const galleryButton = event.target.closest('.gallery-btn');

        if (galleryButton) {

            const card = galleryButton.closest('.mural-card');

            if (!card) return;

            loadGallery(card);

        }

    });


    /*
    ========================================
    LOAD GALLERY
    ========================================
    */

    function loadGallery(card, clickedImage = null) {

        currentGallery = [
            ...card.querySelectorAll('.mural-gallery img')
        ];

        if (!currentGallery.length) return;

        currentIndex = clickedImage
            ? currentGallery.indexOf(clickedImage)
            : 0;

        updateGallery();

        modal.classList.add('active');

        document.body.style.overflow = 'hidden';

    }


    /*
    ========================================
    UPDATE
    ========================================
    */

    function updateGallery() {

        modalImg.src = currentGallery[currentIndex].src;

        counter.innerHTML =
            `${currentIndex + 1} / ${currentGallery.length}`;

    }


    /*
    ========================================
    NEXT
    ========================================
    */

    function nextImage() {

        currentIndex++;

        if (currentIndex >= currentGallery.length) {

            currentIndex = 0;

        }

        updateGallery();

    }


    /*
    ========================================
    PREV
    ========================================
    */

    function prevImage() {

        currentIndex--;

        if (currentIndex < 0) {

            currentIndex = currentGallery.length - 1;

        }

        updateGallery();

    }


    /*
    ========================================
    CLOSE
    ========================================
    */

    function closeModal() {

        modal.classList.remove('active');

        document.body.style.overflow = '';

    }


    /*
    ========================================
    EVENTS
    ========================================
    */

    nextBtn.addEventListener('click', nextImage);

    prevBtn.addEventListener('click', prevImage);

    closeBtn.addEventListener('click', closeModal);


    modal.addEventListener('click', (event) => {

        if (event.target === modal) {

            closeModal();

        }

    });


    /*
    ========================================
    KEYBOARD
    ========================================
    */

    document.addEventListener('keydown', (event) => {

        if (!modal.classList.contains('active')) return;

        if (event.key === 'Escape') {

            closeModal();

        }

        if (event.key === 'ArrowRight') {

            nextImage();

        }

        if (event.key === 'ArrowLeft') {

            prevImage();

        }

    });

}