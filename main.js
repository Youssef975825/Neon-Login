const Login = document.querySelector('L-link');
const Register = document.querySelector('R-link');
const Wrapper = document.querySelector('wrapper');

R-Link.addEventListener('click', ()=> {
    Wrapper.classList.add('active');
});

L-link.addEventListener('click', ()=> {
    Wrapper.classList.remove('active');
});