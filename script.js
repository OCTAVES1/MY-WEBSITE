document.addEventListener('DOMContentLoaded', () => {
    // Select Elements
    const navBoxes = document.querySelectorAll('.nav-box');
    const modalOverlay = document.getElementById('modal-overlay');
    const closeBtn = document.getElementById('close-modal');
    const modalBodies = document.querySelectorAll('.modal-body');

    // Function to open modal
    const openModal = (targetId) => {
        // Hide all modal bodies first
        modalBodies.forEach(body => body.classList.add('hidden'));
        
        // Show specific modal body
        const targetBody = document.getElementById(targetId);
        if (targetBody) {
            targetBody.classList.remove('hidden');
        }

        // Show overlay
        modalOverlay.classList.remove('hidden');
    };

    // Function to close modal
    const closeModal = () => {
        modalOverlay.classList.add('hidden');
    };

    // Add click listeners to boxes
    navBoxes.forEach(box => {
        box.addEventListener('click', () => {
            const target = box.getAttribute('data-target');
            if (target) {
                openModal(target);
            }
        });
    });

    // Close button listener
    closeBtn.addEventListener('click', closeModal);

    // Close on click outside (overlay)
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modalOverlay.classList.contains('hidden')) {
            closeModal();
        }
    });
});
