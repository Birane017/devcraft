//=========== Responsive ============//

const icon = document.querySelector('.icon');
const menu = document.querySelector('.menu');


icon.addEventListener('click',
    function(){
        menu.classList.toggle('active');

        if(menu.classList.contains('active')){
            icon.innerHTML = "✖";
        }

        else{
            icon.innerHTML = "☰";
        }
    }
)




// ================= ANIMATION GÉNÉRALE =================

const elements = document.querySelectorAll('.animes');

const observer = new IntersectionObserver(function(entries){

    entries.forEach(function(entry){

        if(entry.isIntersecting){

            entry.target.classList.add('show');

        }

    });

});

elements.forEach(function(element){

    observer.observe(element);

});


// ================= ANIMATION IMAGE =================

const animeImage = document.querySelector('.image-anime');

const regarde = new IntersectionObserver(function(entries){

    entries.forEach(function(entry){

        if(entry.isIntersecting){

            entry.target.classList.add('showimage');

        }

    });

});

regarde.observe(animeImage);


// ================= ANIMATION TEXTE =================

const animeText = document.querySelector('.text-anime');

const regardes = new IntersectionObserver(function(entries){

    entries.forEach(function(entry){

        if(entry.isIntersecting){

            entry.target.classList.add('showtext');

        }

    });

});

regardes.observe(animeText);



