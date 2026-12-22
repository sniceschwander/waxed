/* EDIT BEFORE PUBLISHING:
   Confirm hours, address, service names, pricing, policies and social URL with Sandra's emailed information.
   Replace the two URL settings below once her new booking widget and direct special link arrive.
   The site currently uses the supplied Sky X Esthetics service page and SMS for offer inquiries.
   Original image crops are embedded so this file works independently.
   Public reference: https://sandranice.glossgenius.com/about (older business hours/policies)
   and https://hellorevelle.com/professionals/sandra-niceschwander-victorville-ca (location).
*/
const SITE_SETTINGS = {
  bookingUrl: 'https://www.skyxesthetics.com/services',
  specialUrl: 'sms:+19097828340',
  specialLabel: 'Ask about the offer →'
};
document.querySelectorAll('[data-book]').forEach(link => { link.href = SITE_SETTINGS.bookingUrl; });
document.querySelectorAll('[data-special]').forEach(link => { link.href = SITE_SETTINGS.specialUrl; link.textContent = SITE_SETTINGS.specialLabel; });
const menu = document.querySelector('.menu-toggle'), nav = document.querySelector('#primary-nav');
function closeMenu(){menu.setAttribute('aria-expanded','false');nav.classList.remove('open');}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open);});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
document.querySelector('#year').textContent=new Date().getFullYear();
// Show back-to-top button after scrolling

const backToTop = document.getElementById('back-to-top');

function updateBackToTop() {
    backToTop.classList.toggle(
        'visible',
        window.scrollY > 300
    );
}

window.addEventListener('scroll', updateBackToTop);
updateBackToTop();