# WellSpring Family Clinic — ICT502 Assessment 2

This starter project includes:
- 6 pages: Home, Services, BMI Calculator, Appointment, About, Contact
- Responsive layout (mobile-first), semantic HTML, accessible labels
- Scroll-triggered animations (IntersectionObserver)
- BMI calculator (JS) with categories
- Appointment & Contact forms that can send emails using EmailJS (or fallback to `mailto:`)
- Simple map embed (OpenStreetMap)

## How to run locally
1. Open `index.html` in your browser.

## Configure email sending (EmailJS — optional)
1. Create a free account at https://www.emailjs.com
2. Add an Email Service and an Email Template with fields: name, email, phone, date, message.
3. In `script.js`, replace `YOUR_SERVICE_ID` and `YOUR_TEMPLATE_ID` with your IDs.
4. Add this SDK before `</body>` on pages with forms if you want EmailJS:
   ```html
   <script src="https://cdn.jsdelivr.net/npm/emailjs-com@3/dist/email.min.js"></script>
   <script>(function(){ emailjs.init("YOUR_PUBLIC_KEY"); })();</script>
