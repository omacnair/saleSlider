document.addEventListener('DOMContentLoaded', () => {
    const slider = document.querySelector('.slider');
    if (!slider) return;
    
    const sliderWrapper = document.querySelector('.slider__wrapper');
    const slidesItem = document.querySelectorAll('.slider__item');
    
    const prevButton = document.querySelector('.slider__nav-button--prev');
    const nextButton = document.querySelector('.slider__nav-button--next');
    
    const indicatorsContainer = document.querySelector('.slider__indicators');
    
    let currentSlideIndex = 0;
    let autoPlayInterval;
    const slideIntervalTime = 5000;
    
    function isMobile() {
        return window.matchMedia('(max-width: 767px)').matches;
    }

    function initSlider() {
        if (isMobile()) {

            slidesItem.forEach(slide => slide.classList.add('slider__item--active'));
            if (indicatorsContainer) indicatorsContainer.innerHTML = '';
            if (prevButton) prevButton.style.display = 'none';
            if (nextButton) nextButton.style.display = 'none';
            return;
        }
        if (slidesItem.length === 0) return;
    
        createIndicators();
        showSlide(currentSlideIndex);
        startAutoPlay();
        bindEvents();
    }

    // Переключение режима при ресайзе
    window.addEventListener('resize', () => {
        const mobile = isMobile();
        if (mobile) {
            stopAutoPlay();
            slidesItem.forEach(slide => slide.classList.add('slider__item--active'));
            if (indicatorsContainer) indicatorsContainer.innerHTML = '';
            if (prevButton) prevButton.style.display = 'none';
            if (nextButton) nextButton.style.display = 'none';
        } else {
            // восстановить кнопки
            if (prevButton) prevButton.style.display = '';
            if (nextButton) nextButton.style.display = '';
            createIndicators();
            showSlide(0);
            resetAutoPlay();
        }
    });
    
    //Точки в зависимости от слайдов
    function createIndicators() {
        indicatorsContainer.innerHTML = '';
        slidesItem.forEach((slide, index) => {
            const bullet = document.createElement('button');
            bullet.classList.add('slider__indicator');
            bullet.setAttribute('aria-label', `Перейти к слайду ${index + 1}`);
            bullet.setAttribute('data-index', index);
    
            if (index === 0) {
                bullet.classList.add('slider__indicator--active');
            }
    
            bullet.addEventListener('click', () => {
                goToSlide(index);
            });
    
            indicatorsContainer.appendChild(bullet);
        });
    }
    
    //Конкретный слайд
    function showSlide(index) {
        slidesItem.forEach(slide => {
            slide.classList.remove('slider__item--active');
        });
    
        slidesItem[index].classList.add('slider__item--active');
        const allBullets = indicatorsContainer.querySelectorAll('.slider__indicator');
        allBullets.forEach(bullet => {
            bullet.classList.remove('slider__indicator--active');  
        });
        allBullets[index].classList.add('slider__indicator--active');
    
        currentSlideIndex = index;
    }

    function goToSlide(index) {
        showSlide(index);
        resetAutoPlay();
    }

    function goToNextSlide() {
        let newIndex = currentSlideIndex + 1;
        if (newIndex >= slidesItem.length) newIndex = 0;
        goToSlide(newIndex);
    }

    function goToPrevSlide() {
        let newIndex = currentSlideIndex - 1;
        if (newIndex < 0) newIndex = slidesItem.length - 1;
        goToSlide(newIndex);
    }

    function startAutoPlay() {
        autoPlayInterval = setInterval(goToNextSlide, slideIntervalTime);
    }

    function stopAutoPlay() {
        clearInterval(autoPlayInterval);
    }

    function resetAutoPlay() {
        stopAutoPlay();
        startAutoPlay();
    }

    function bindEvents() {
        if (nextButton) {
            nextButton.addEventListener('click', goToNextSlide);
        }
        if (prevButton) {
            prevButton.addEventListener('click', goToPrevSlide);
        }
        slider.addEventListener('mouseenter', stopAutoPlay);
        slider.addEventListener('mouseleave', startAutoPlay);
    }

    initSlider();
});