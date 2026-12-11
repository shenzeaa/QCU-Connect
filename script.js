const menuToggle=document.getElementById('menuToggle');
const mainNav=document.getElementById('mainNav');
menuToggle.addEventListener('click',()=>{const open=mainNav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));});
document.querySelectorAll('.nav-link').forEach(link=>link.addEventListener('click',()=>{mainNav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');document.querySelectorAll('.nav-link').forEach(a=>a.classList.remove('active'));link.classList.add('active');}));
const search=document.getElementById('announcementSearch');
const filter=document.getElementById('announcementFilter');
const cards=[...document.querySelectorAll('.announcement-card')];
const noResults=document.getElementById('noResults');
function filterAnnouncements(){const q=search.value.trim().toLowerCase();let shown=0;cards.forEach(card=>{const matchText=card.innerText.toLowerCase().includes(q);const matchCategory=filter.value==='all'||card.dataset.category===filter.value;card.hidden=!(matchText&&matchCategory);if(!card.hidden)shown++;});noResults.hidden=shown!==0;}
search.addEventListener('input',filterAnnouncements);filter.addEventListener('change',filterAnnouncements);
const modal=document.getElementById('authModal'),modalTitle=document.getElementById('modalTitle'),submit=document.getElementById('authSubmit'),switchMode=document.getElementById('switchMode'),form=document.getElementById('authForm'),message=document.getElementById('authMessage');
let registerMode=false;
function openAuth(register){registerMode=register;modalTitle.textContent=register?'Create a demo account':'Welcome back';submit.textContent=register?'Register (demo)':'Log in (demo)';switchMode.innerHTML=register?'Already have an account? <button type="button">Log in</button>':'New here? <button type="button">Create a demo account</button>';message.textContent='';modal.hidden=false;document.body.style.overflow='hidden';}
function closeAuth(){modal.hidden=true;document.body.style.overflow='';}
document.getElementById('openLogin').addEventListener('click',()=>openAuth(false));
document.getElementById('openRegister').addEventListener('click',()=>openAuth(true));
document.getElementById('closeModal').addEventListener('click',closeAuth);
modal.addEventListener('click',e=>{if(e.target===modal)closeAuth();});
switchMode.addEventListener('click',e=>{if(e.target.tagName==='BUTTON')openAuth(!registerMode);});
form.addEventListener('submit',e=>{e.preventDefault();message.textContent=registerMode?'Demo registration complete. No account was created or saved.':'Demo login submitted. No authentication server is connected.';});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.hidden)closeAuth();});
