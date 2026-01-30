$(document).ready(function () {
    // Планый скролл
    $('a[href^="#"]').click(function (e) {
        e.preventDefault();
        var target = $($(this).attr('href'));
        $('html, body').animate({ scrollTop: target.offset().top }, 1000);
    });

    // Кнопка списка красок
    $('.materials__dropdown-btn').click(function (e) {
        e.stopPropagation();
        $(this).closest('.materials__dropdown').toggleClass('active');
    });

    // Изменение цен
    $(document).ready(function () {
        const exchangeRate = 70;

        function convertToDollars(priceRub) {
            const priceNum = parseInt(
                priceRub.replace(/\s/g, '').replace('₽', ''),
            );
            return Math.round(priceNum / exchangeRate) + ' $';
        }

        $('.tariff').each(function () {
            const $tariff = $(this);

            $tariff.find('.tariff__price').each(function () {
                $(this).data('rub', $(this).text().trim());
            });

            $tariff.find('.tariff__currency-btn').first().addClass('active');
        });

        $(document).on('click', '.tariff__currency-btn', function (e) {
            e.preventDefault();

            const $btn = $(this);
            const $tariff = $btn.closest('.tariff');
            const targetCurrency = $btn.text();
            const $prices = $tariff.find('.tariff__price');

            if ($btn.hasClass('active')) {
                return;
            }

            $tariff.find('.tariff__currency-btn').removeClass('active');
            $btn.addClass('active');

            $prices.each(function () {
                const $priceEl = $(this);
                const rubPrice = $priceEl.data('rub');

                if (targetCurrency === '$') {
                    $priceEl.text(convertToDollars(rubPrice));
                } else {
                    $priceEl.text(rubPrice);
                }
            });
        });
    });

    // Работа аккордеона
    $(document).ready(function () {
        $('.faq__header').click(function () {
            const $currentItem = $(this).closest('.faq__item');
            const $currentContent = $currentItem.find('.faq__content');
            const $currentIcon = $currentItem.find('.faq__icon');

            $('.faq__content').not($currentContent).removeClass('active');
            $('.faq__icon').not($currentIcon).removeClass('rotated');

            $currentContent.toggleClass('active');
            $currentIcon.toggleClass('rotated');
        });
    });

    // Мобильное меню
    $(document).ready(function () {
        $('#burgerBtn').on('click', function () {
            $('#mobileMenu').toggleClass('active');

            var $lines = $(this).find('.header__burger-line');
            if ($('#mobileMenu').hasClass('active')) {
                $lines
                    .eq(0)
                    .css('transform', 'rotate(-45deg) translate(-2px, 6px)');
                $lines.eq(1).css('opacity', '0');
                $lines
                    .eq(2)
                    .css('transform', 'rotate(45deg) translate(-3px, -6px)');
            } else {
                $lines.css({ transform: 'rotate(0)', opacity: '1' });
            }
        });

        // Закрытие при клике вне меню
        $(document).on('click', function (e) {
            if (!$(e.target).closest('#burgerBtn, #mobileMenu').length) {
                $('#mobileMenu').removeClass('active');
                $('#burgerBtn .header__burger-line').css({
                    transform: 'rotate(0)',
                    opacity: '1',
                });
            }
        });
    });
});
