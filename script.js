$(document).ready(function() {
   
    $('#contactForm').on('submit', function(e) {
        e.preventDefault(); 
        let name = $('#name').val();
        let email = $('#email').val();
        let message = $('#message').val();

        if (name === '' || email === '' || message === '') {
            alert('Semua kolom harus diisi!');
        } else {
            alert('Pesan Anda telah terkirim! Terima kasih.');
          
            this.reset(); 
        }
    });

 
    $('.project-card').on('click', function() {
      
        const projectType = $(this).data('project');

       
        let modalTitle = '';
        let modalContent = '';

        if (projectType === 'project1') {
            modalTitle = 'Project 1';
            modalContent = '<p>Deskripsi proyek ini sedang dalam pengerjaan. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>';
        } else if (projectType === 'project2') {
            modalTitle = 'Project 2';
            modalContent = '<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>';
        } else if (projectType === 'project3') {
            modalTitle = 'Project 3';
            modalContent = '<p>Deskripsi proyek ini sedang dalam pengerjaan. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>';
        }

       
        $('#projectModal .modal-title').text(modalTitle);
        $('#projectModal .modal-body').html(modalContent);

       
        $('#projectModal').modal('show');
    });

    $('a.nav-link[href^="#"]').on('click', function(event) {
        let target = $(this.hash);
        if (target.length) {
            $('html, body').animate({
                scrollTop: target.offset().top - $('nav').outerHeight()
            }, 1000, 'swing');
        }
    });
});