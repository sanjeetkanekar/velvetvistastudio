(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner();
    
    
    // Initiate the wowjs
    new WOW().init();

    // Ensure logo image exists; we will swap image `src` on scroll to avoid AJAX/XHR restrictions
    var $logoImg = $('#site-logo-img');


    // Sticky Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 45) {
            $('.navbar').addClass('sticky-top shadow-sm');
        } else {
            $('.navbar').removeClass('sticky-top shadow-sm');
        }
        // Logo color change: add/remove `scrolled` on #site-header when past 80px
        if ($(this).scrollTop() > 80) {
            $('#site-header').addClass('scrolled');
            if ($logoImg.length) $logoImg.attr('src', 'img/logo_blue.svg');
        } else {
            $('#site-header').removeClass('scrolled');
            if ($logoImg.length) $logoImg.attr('src', 'img/logo_white.svg');
        }
    });
    
    
    // Smooth scrolling for anchor links
    $('a[href^="#"]').on('click', function (e) {
        var target = $(this.getAttribute('href'));
        if (target.length) {
            e.preventDefault();
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 70
            }, 1000, 'easeInOutExpo');
        }
    });

    // Update active nav link on scroll
    $(window).scroll(function () {
        var scrollDistance = $(window).scrollTop() + 100;
        var current = '';
        
        $('[id]').each(function () {
            var sectionTop = $(this).offset().top;
            var sectionHeight = $(this).outerHeight();
            var sectionId = $(this).attr('id');
            
            if (scrollDistance >= sectionTop && scrollDistance < sectionTop + sectionHeight) {
                current = sectionId;
            }
        });
        
        $('.navbar-nav a').removeClass('active');
        if (current) {
            $('.navbar-nav a[href="#' + current + '"]').addClass('active');
        }
    }).scroll();

    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 100) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function (e) {
        e.preventDefault();
        $('html, body').animate({scrollTop: 0}, 1000, 'easeInOutExpo');
        return false;
    });


    // Skills
    $('.skill').waypoint(function () {
        $('.progress .progress-bar').each(function () {
            $(this).css("width", $(this).attr("aria-valuenow") + '%');
        });
    }, {offset: '80%'});


    // Facts counter
    $('[data-toggle="counter-up"]').counterUp({
        delay: 10,
        time: 2000
    });


    // Testimonials carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        margin: 25,
        dots: false,
        loop: true,
        nav : true,
        navText : [
            '<i class="bi bi-chevron-left"></i>',
            '<i class="bi bi-chevron-right"></i>'
        ],
        responsive: {
            0:{
                items:1
            },
            992:{
                items:2
            }
        }
    });

    // Clients logos carousel (autoscroll)
    var clientsCarousel = $(".clients-carousel").owlCarousel({
        autoplay: true,
        autoplayTimeout: 2500,
        autoplayHoverPause: true,
        smartSpeed: 800,
        margin: 30,
        dots: false,
        loop: true,
        nav: false,
        responsive: {
            0: { items: 2 },
            576: { items: 3 },
            768: { items: 4 },
            992: { items: 6 }
        }
    });

    // Ensure carousel resumes on mouse leave
    $(".clients-carousel").on('mouseenter', function() {
        clientsCarousel.trigger('stop.owl.autoplay');
    }).on('mouseleave', function() {
        clientsCarousel.trigger('play.owl.autoplay', [2500]);
    });


    // Portfolio isotope and filter
    var portfolioIsotope = $('.portfolio-container').isotope({
        itemSelector: '.portfolio-item',
        layoutMode: 'fitRows'
    });
    $('#portfolio-flters li').on('click', function () {
        $("#portfolio-flters li").removeClass('active');
        $(this).addClass('active');

        portfolioIsotope.isotope({filter: $(this).data('filter')});
    });

    // Contact Form WhatsApp Integration
    $('#contactForm').on('submit', function(e) {
        e.preventDefault();
        
        var name = $('#name').val();
        var email = $('#email').val();
        var subject = $('#subject').val();
        var message = $('#message').val();
        
        // Format message for WhatsApp
        var whatsappMessage = encodeURIComponent(
            'New Contact Form Inquiry\n\n' +
            'Name: ' + name + '\n' +
            'Email: ' + email + '\n' +
            'Subject: ' + subject + '\n\n' +
            'Message:\n' + message
        );
        
        // Replace with your WhatsApp number (format: country code + number without + or 0)
        // Example: For US number +1 (234) 567-8900, use: 12345678900
        // Example: For UK number +44 20 1234 5678, use: 442012345678
        var whatsappNumber = '1234567890'; // TODO: Change this to your actual WhatsApp number
        
        // Open WhatsApp with pre-filled message
        var whatsappUrl = 'https://wa.me/' + whatsappNumber + '?text=' + whatsappMessage;
        window.open(whatsappUrl, '_blank');
        
        // Show success message
        alert('Thank you for your message! We will contact you soon via WhatsApp.');
        
        // Reset form
        $('#contactForm')[0].reset();
    });
    
})(jQuery);

