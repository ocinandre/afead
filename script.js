const menuToggle = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');
const overlay = document.getElementById('overlay');
const links = document.querySelectorAll('.nav-links li');

function toggleMenu(){
    navLinks.classList.toggle('active');
    overlay.classList.toggle('active');
    menuToggle.classList.toggle('is-active');

    links.forEach((link,index)=>{
        if(link.style.animation){
            link.style.animation='';
        }else{
            link.style.animation= `navLinkFade 0.4s ease forwards ${index / 7 + 0.2}s`;
        }
    });
}

menuToggle.addEventListener('click',toggleMenu);
overlay.addEventListener('click',toggleMenu);

document.querySelectorAll('.nav-links a').forEach(link=>{
    link.addEventListener('click',()=>{
        if(navLinks.classList.contains('active')){
            toggleMenu();
        }
    });
});

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{
    anchor.addEventListener('click',function(e){
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if(target) {
            target.scrollIntoView({
                behavior:'smooth'
            });
        }
    });
});