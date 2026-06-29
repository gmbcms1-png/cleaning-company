import re

with open('index.html', 'r') as f:
    content = f.read()

# Extract booking form
form_match = re.search(r'(<form id="bookingForm" class="booking-form" novalidate>.*?</form>)', content, re.DOTALL)
booking_form = form_match.group(1) if form_match else ''

# Build new contact section
contact_new = f"""  <!-- 3.7 Contact & Booking Section -->
  <section id="contact">
    <div class="section-container">
      <div class="contact-card">
        <!-- Left Side: Contact Info -->
        <div class="contact-card-info">
          <h2>Get in Touch</h2>
          <p class="contact-subtitle">We'd love to hear from you. Our friendly team is always here to chat and help you book the perfect clean.</p>
          
          <div class="contact-methods">
            <div class="contact-method">
              <div class="cm-icon">📍</div>
              <div class="cm-text">
                <strong>Office</strong>
                <span>123 Clean Street, Toronto, ON M5V 2K4</span>
              </div>
            </div>
            <div class="contact-method">
              <div class="cm-icon">📞</div>
              <div class="cm-text">
                <strong>Phone</strong>
                <span><a href="tel:4165550199">(416) 555-0199</a></span>
              </div>
            </div>
            <div class="contact-method">
              <div class="cm-icon">📧</div>
              <div class="cm-text">
                <strong>Email</strong>
                <span><a href="mailto:hello@sparkleclean.ca">hello@sparkleclean.ca</a></span>
              </div>
            </div>
            <div class="contact-method">
              <div class="cm-icon">🕐</div>
              <div class="cm-text">
                <strong>Hours</strong>
                <span>Mon–Sat: 7am – 7pm | Sun: Closed</span>
              </div>
            </div>
          </div>
          
          <div class="contact-socials">
            <a href="#">Instagram</a>
            <a href="#">Facebook</a>
            <a href="#">Google Maps</a>
          </div>
          
          <div class="contact-decor-circle"></div>
        </div>

        <!-- Right Side: Booking Form -->
        <div class="contact-card-form">
          <h2>Book a Clean</h2>
          <p class="booking-subtitle">Fill out the form below and we'll confirm your booking within 2 hours.</p>
          
          <div id="bookingStatus" aria-live="polite" class="booking-status"></div>

          {booking_form}
        </div>
      </div>
      
      <div class="contact-map-full">
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2887.268579979708!2d-79.3903332!3d43.642566!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882b34d7bb47875b%3A0x89e219ba04f79883!2sCN%20Tower!5e0!3m2!1sen!2sca!4v1612198031548!5m2!1sen!2sca" width="100%" height="100%" style="border:0;" allowfullscreen="" loading="lazy" title="Location map"></iframe>
      </div>
    </div>
  </section>"""

# Replace the old contact section
start_idx = content.find('<!-- 3.7 Contact & Booking Section -->')
end_idx = content.find('<!-- 3.9 Footer -->')

if start_idx != -1 and end_idx != -1:
    content = content[:start_idx] + contact_new + '\n\n  ' + content[end_idx:]

with open('index.html', 'w') as f:
    f.write(content)
