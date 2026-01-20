(function ($) {
	$.fn.countTo = function (options) {
		options = options || {};
		
		return $(this).each(function () {
			// set options for current element
			var settings = $.extend({}, $.fn.countTo.defaults, {
				from:            $(this).data('from'),
				to:              $(this).data('to'),
				speed:           $(this).data('speed'),
				refreshInterval: $(this).data('refresh-interval'),
				decimals:        $(this).data('decimals')
			}, options);
			
			// how many times to update the value, and how much to increment the value on each update
			var loops = Math.ceil(settings.speed / settings.refreshInterval),
				increment = (settings.to - settings.from) / loops;
			
			// references & variables that will change with each update
			var self = this,
				$self = $(this),
				loopCount = 0,
				value = settings.from,
				data = $self.data('countTo') || {};
			
			$self.data('countTo', data);
			
			// if an existing interval can be found, clear it first
			if (data.interval) {
				clearInterval(data.interval);
			}
			data.interval = setInterval(updateTimer, settings.refreshInterval);
			
			// initialize the element with the starting value
			render(value);
			
			function updateTimer() {
				value += increment;
				loopCount++;
				
				render(value);
				
				if (typeof(settings.onUpdate) == 'function') {
					settings.onUpdate.call(self, value);
				}
				
				if (loopCount >= loops) {
					// remove the interval
					$self.removeData('countTo');
					clearInterval(data.interval);
					value = settings.to;
					
					if (typeof(settings.onComplete) == 'function') {
						settings.onComplete.call(self, value);
					}
				}
			}
			
			function render(value) {
				var formattedValue = settings.formatter.call(self, value, settings);
				$self.html(formattedValue);
			}
		});
	};
	
	$.fn.countTo.defaults = {
		from: 0,               // the number the element should start at
		to: 0,                 // the number the element should end at
		speed: 1000,           // how long it should take to count between the target numbers
		refreshInterval: 100,  // how often the element should be updated
		decimals: 0,           // the number of decimal places to show
		formatter: formatter,  // handler for formatting the value before rendering
		onUpdate: null,        // callback method for every time the element is updated
		onComplete: null       // callback method for when the element finishes updating
	};
	
	function formatter(value, settings) {
		return value.toFixed(settings.decimals);
	}
}(jQuery));

jQuery(function ($) {
  // custom formatting example
  $('.count-number').data('countToOptions', {
	formatter: function (value, options) {
	  return value.toFixed(options.decimals).replace(/\B(?=(?:\d{3})+(?!\d))/g, ',');
	}
  });
  
  // start all the timers
  $('.timer').each(count);  
  
  function count(options) {
	var $this = $(this);
	options = $.extend({}, options || {}, $this.data('countToOptions') || {});
	$this.countTo(options);
  }
});

//owl carousel
var owl = $('.owl-logo');
owl.owlCarousel({
    stagePadding: 10,
    loop:true,
    margin:10,
    autoplay:true,
    autoplayTimeout:3000,
    autoplayHoverPause:true,
    responsive:{
        0:{
            items:3,
        },
        600:{
            items:3,
        },
        1000:{
            items:6,
        }
    }
});

var owl2 = $('.owl-reviews');
owl2.owlCarousel({
    stagePadding: 10,
    loop:true,
    margin:10,
    autoplay:true,
    autoplayTimeout:5000,
    autoplayHoverPause:true,
    responsive:{
        0:{
            items:1,
        },
        600:{
            items:1,
        },
        1000:{
            items:2,
        }
    }
});

let dropdownItems = document.querySelectorAll('.dropdown-item');
let dropdownInput = document.querySelector('[data-bs-toggle="dropdown"]');

dropdownItems.forEach(item => {
  item.onclick = () => {
    dropdownInput.value = item.textContent.trim();
  }
});

const form = document.querySelector('#contactForm'); // single form
const alertSec = document.querySelector('#alert-sec'); // alert section
const inputs = form.querySelectorAll('input, textarea'); // all form inputs

form.onsubmit = function(e) {
    e.preventDefault();

    let fname = document.querySelector('#fname').value.trim();
    let lname = document.querySelector('#lname').value.trim();
    let cname = document.querySelector('#cname').value.trim();
    let services = document.querySelector('[data-bs-toggle="dropdown"]').value.trim();
    let message = document.querySelector('#message').value.trim();

    if (!fname || !lname || !cname || !services || !message) {
        alertSec.classList.remove('d-none');
        // highlight empty fields
        inputs.forEach(el => {
            if (el.value.trim() === "") {
                el.style.borderColor = 'red';
                alertSec.style.color ='red';
            } else {
                el.style.borderColor = '#e6e8ec';
            }
        });
    } else {
        alertSec.classList.add('d-none');
        inputs.forEach(el => el.style.borderColor = '#e6e8ec');
        form.submit(); // normal submit
    }
}

inputs.forEach(el => {
    el.addEventListener('keyup', () => {
        if (el.value.trim() === "") {
            alertSec.classList.remove('d-none');
            el.style.borderColor = 'red';
            alertSec.style.color ='red';
            
        } else {
            alertSec.classList.add('d-none');
            el.style.borderColor = '#e6e8ec';
        }
    });
});
