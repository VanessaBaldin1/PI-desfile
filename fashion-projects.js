/*
========================================
FASHION PROJECTS
========================================
*/

document.addEventListener('DOMContentLoaded', () => {

    initFashionProjects();

});


function initFashionProjects(){

    const modal = document.querySelector('.fashion-modal');

    const modalImage = document.querySelector('.fashion-modal-main-image');

    const modalInfo = document.querySelector('.fashion-modal-info');

    const modalNote = document.querySelector('.fashion-modal-note');

    const modalGallery = document.querySelector('.fashion-modal-gallery');

    const closeBtn = document.querySelector('.fashion-close');


    /*
    ========================================
    OPEN PROJECT
    ========================================
    */

    document.addEventListener('click', (event) => {

        const openBtn = event.target.closest('.fashion-open-btn');

        if(!openBtn) return;

        const card = openBtn.closest('.fashion-card');

        if(!card) return;

        openProject(card);

    });


    /*
    ========================================
    OPEN
    ========================================
    */

    function openProject(card){

        const heroImage =
            card.querySelector('.fashion-image img');

        const info =
            card.querySelector('.project-info');

        const note =
            card.querySelector('.project-note');

        const galleryImages =
            card.querySelectorAll('.fashion-gallery img');


        // HERO

        modalImage.src = heroImage.src;


        // INFO

        modalInfo.innerHTML = info.innerHTML;

        modalNote.innerHTML = note.innerHTML;


        // GALLERY

        modalGallery.innerHTML = '';

        galleryImages.forEach((img) => {

            const image = document.createElement('img');

            image.src = img.src;

            modalGallery.appendChild(image);

        });


        // OPEN

        modal.classList.add('active');

        document.body.style.overflow = 'hidden';

    }


    /*
    ========================================
    CLOSE
    ========================================
    */

    function closeModal(){

        modal.classList.remove('active');

        document.body.style.overflow = '';

    }


    /*
    ========================================
    EVENTS
    ========================================
    */

    closeBtn.addEventListener('click', closeModal);


    modal.addEventListener('click', (event) => {

        if(event.target === modal){

            closeModal();

        }

    });


    document.addEventListener('keydown', (event) => {

        if(event.key === 'Escape'){

            closeModal();

        }

    });

}