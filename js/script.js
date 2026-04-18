/* Haven Hill Academy — Main Script (Strict External Logic) */
(function ($) {
	'use strict';

	// 1. Preloader
	$(window).on('load', function () {
		$('.preloader').fadeOut(700);
	});

	// 2. Sticky Menu (Glass Header)
	$(window).scroll(function () {
		var height = $('.top-header').innerHeight();
		if ($('header').offset().top > 10) {
			$('.top-header').addClass('hide');
			$('.navigation').addClass('nav-bg');
			$('.navigation').css('margin-top', '-' + height + 'px');
		} else {
			$('.top-header').removeClass('hide');
			$('.navigation').removeClass('nav-bg');
			$('.navigation').css('margin-top', '-' + 0 + 'px');
		}
	});

	// 3. Navbar dropdown (mobile)
	if ($(window).width() < 992) {
		$('.navigation .dropdown-toggle').on('click', function () {
			$(this).siblings('.dropdown-menu').animate({
				height: 'toggle'
			}, 300);
		});
	}

	// 4. Background-images data attribute mapping
	$('[data-background]').each(function () {
		$(this).css({
			'background-image': 'url(' + $(this).data('background') + ')'
		});
	});

	// 5. Hero Slider (Slick)
	if ($('.hero-slider').length) {
		$('.hero-slider').slick({
			autoplay: true,
			autoplaySpeed: 7500,
			pauseOnFocus: false,
			pauseOnHover: false,
			infinite: true,
			arrows: true,
			fade: true,
			prevArrow: '<button type=\'button\' class=\'prevArrow\'><i class=\'ti-angle-left\'></i></button>',
			nextArrow: '<button type=\'button\' class=\'nextArrow\'><i class=\'ti-angle-right\'></i></button>',
			dots: true
		});
	}

	// 6. Externalized FAQ Accordion Logic
	// Removing requirement for inline `onclick="..."` on HTML
	function initFAQ() {
		const faqHeaders = document.querySelectorAll('.faq-header');
		faqHeaders.forEach(header => {
			header.addEventListener('click', function() {
				const currentItem = this.parentElement;
				const isActive = currentItem.classList.contains('active');

				// Close all other items
				document.querySelectorAll('.faq-item').forEach(item => {
					item.classList.remove('active');
				});

				// Toggle clicked item
				if (!isActive) {
					currentItem.classList.add('active');
				}
			});
		});
	}

	// 7. Intersection Observer for Scroll Animations
	function initScrollAnimations() {
		const observerOptions = {
			root: null,
			rootMargin: '0px',
			threshold: 0.15
		};

		const observer = new IntersectionObserver((entries, observer) => {
			entries.forEach(entry => {
				if (entry.isIntersecting) {
					entry.target.classList.add('is-visible');
					// Optional: Stop observing once animated
					observer.unobserve(entry.target);
				}
			});
		}, observerOptions);

		const animatedElements = document.querySelectorAll('.animate-on-scroll');
		animatedElements.forEach(el => observer.observe(el));
	}

	// Initialize vanilla JS modules when DOM is ready
	document.addEventListener('DOMContentLoaded', function() {
		initFAQ();
		initScrollAnimations();
		
		// Show WhatsApp float after 3 seconds
		setTimeout(function() {
			document.querySelector('.whatsapp-float').classList.add('show-float');
		}, 3000);
	});

})(jQuery);