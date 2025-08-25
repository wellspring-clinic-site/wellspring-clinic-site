// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

// Scroll reveal via IntersectionObserver
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){ e.target.classList.add('revealed'); observer.unobserve(e.target); }
  });
},{threshold:0.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

// Page-specific logic
const page = document.body.dataset.page;

// BMI calculator
if (page === 'bmi') {
  const form = document.getElementById('bmi-form');
  const out = document.getElementById('bmi-result');
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const hVal = parseFloat(form.height.value);
    const unit = form.heightUnit.value;
    const wVal = parseFloat(form.weight.value);
    if (!hVal || !wVal) { out.textContent = 'Please enter height and weight.'; return; }
    const meters = unit === 'cm' ? hVal/100 : hVal;
    const bmi = wVal / (meters*meters);
    let category = '';
    if (bmi < 18.5) category = 'Underweight';
    else if (bmi < 25) category = 'Normal';
    else if (bmi < 30) category = 'Overweight';
    else category = 'Obese';
    out.innerHTML = `Your BMI is <strong>${bmi.toFixed(1)}</strong> — ${category}.`;
  });
}

// Simple email sender using EmailJS if present, else mailto fallback
function sendWithEmailJS(templateParams, statusEl){
  if (window.emailjs) {
    statusEl.textContent = 'Sending...';
    emailjs.send('YOUR_SERVICE_ID','YOUR_TEMPLATE_ID', templateParams)
      .then(()=>{ statusEl.textContent = 'Message sent successfully!'; })
      .catch(err=>{ console.error(err); statusEl.textContent = 'Failed to send via EmailJS. Falling back to email app...'; fallbackMail(templateParams); });
  } else {
    fallbackMail(templateParams);
  }
}

function fallbackMail(params){
  const to = 'hellypatel2122@gmail.com';   // <-- your email
  const subject = encodeURIComponent('Website enquiry from ' + (params.name || 'visitor'));
  const body = encodeURIComponent(
    `Name: ${params.name || ''}\nEmail: ${params.email || ''}\nPhone: ${params.phone || ''}\nDate: ${params.date || ''}\n\n${params.message || ''}`
  );
  window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
}

// Appointment form
if (page === 'appointment') {
  const f = document.getElementById('appointment-form');
  const status = document.getElementById('appointment-status');
  f.addEventListener('submit', (e)=>{
    e.preventDefault();
    const data = {
      name: f.name.value.trim(),
      email: f.email.value.trim(),
      phone: f.phone.value.trim(),
      date: f.date.value,
      message: f.message.value.trim()
    };
    if (!data.name || !data.email || !data.phone || !data.date){
      status.textContent = 'Please fill in all required fields.';
      return;
    }
    sendWithEmailJS(data, status);
  });
}

// Contact form
if (page === 'contact') {
  const f = document.getElementById('contact-form');
  const status = document.getElementById('contact-status');
  f.addEventListener('submit',(e)=>{
    e.preventDefault();
    const data = { name: f.name.value || f.cname?.value, email: f.email.value || f.cemail?.value, message: f.message?.value || f.cmsg?.value };
    if (!data.name || !data.email || !data.message){ status.textContent = 'Please fill in all fields.'; return; }
    sendWithEmailJS(data, status);
  });
}
