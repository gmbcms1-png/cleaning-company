import re

with open('index.html', 'r') as f:
    content = f.read()

# 1. Update Navigation links
nav_old = """      <ul class="nav-links">
        <li><a href="#hero">Home</a></li>
        <li><a href="#services">Services</a></li>
        <li><a href="#gallery">Gallery</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#reviews">Reviews</a></li>
        <li><a href="#contact">Contact</a></li>
        <li><a href="#booking" class="btn btn-primary nav-book-btn">Book Now</a></li>
      </ul>"""
nav_new = """      <ul class="nav-links">
        <li><a href="#hero">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#services">Services</a></li>
        <li><a href="#gallery">Gallery</a></li>
        <li><a href="#reviews">Reviews</a></li>
        <li><a href="#contact">Contact</a></li>
        <li><a href="#contact" class="btn btn-primary nav-book-btn">Book Now</a></li>
      </ul>"""
content = content.replace(nav_old, nav_new)

# 2. Update Hero link
content = content.replace('<a href="#booking" class="btn btn-primary">Book a Clean &rarr;</a>', '<a href="#contact" class="btn btn-primary">Book a Clean &rarr;</a>')

# 3. Extract sections
def extract_section(id_name):
    pattern = re.compile(r'(<section id="' + id_name + r'".*?</section>)', re.DOTALL)
    match = pattern.search(content)
    return match.group(1) if match else ''

# Extract hero manually since it has nested sections? No, it's <section id="hero"
hero = extract_section('hero')
services = extract_section('services')
gallery = extract_section('gallery')
about = extract_section('about')
reviews = extract_section('reviews')

# Gallery also has lightbox overlay right after it
lightbox = re.search(r'(<!-- Lightbox Overlay -->.*?</div>\s*</div>)', content, re.DOTALL).group(1)

# Extract booking wrapper (just the form part)
booking_wrapper_match = re.search(r'(<div class="booking-wrapper">.*?</div>\s*</div>)', content, re.DOTALL)
booking_wrapper = booking_wrapper_match.group(1) if booking_wrapper_match else ''
# We need to extract the inner booking-wrapper, the regex above might grab too much.
booking_wrapper = re.search(r'(<div class="booking-wrapper">.*?</form>\s*</div>)', content, re.DOTALL).group(1)
# Modify booking_wrapper to add style
booking_wrapper = booking_wrapper.replace('<div class="booking-wrapper">', '<div class="booking-wrapper" style="margin: 0; max-width: 100%;">')

# Contact section has contact-layout
contact_info = re.search(r'(<div class="contact-info">.*?</div>\s*</div>)', content, re.DOTALL).group(1)
contact_map = re.search(r'(<div class="contact-map">.*?</div>\s*</div>)', content, re.DOTALL).group(1)
contact_map = contact_map.replace('<div class="contact-map">', '<div class="contact-map" style="margin-top: 32px; min-height: 250px;">')

# Build new contact section
contact_new = f"""  <!-- 3.7 Contact & Booking Section -->
  <section id="contact">
    <div class="section-container contact-layout" style="align-items: flex-start;">
      <div class="contact-left">
{contact_info}
{contact_map}
      </div>
{booking_wrapper}
    </div>
  </section>"""
contact_new = contact_new.replace('<div class="contact-left">', '<div class="contact-info">') # clean up
contact_new = contact_new.replace('<div class="contact-info">\n<div class="contact-info">', '<div class="contact-info">')

# Modify services links
services_new = services.replace('#booking', '#contact')

# Now we need to cut out all sections from services to contact in the original HTML
# and replace with our new ordered string.
start_idx = content.find('<!-- 3.3 Services Section -->')
end_idx = content.find('<!-- 3.9 Footer -->')

if start_idx != -1 and end_idx != -1:
    ordered = f"""{about}

  {services_new}

  {gallery}

  {lightbox}

  {reviews}

{contact_new}

  """
    # Replace the chunk
    content = content[:start_idx] + ordered + content[end_idx:]

with open('index.html', 'w') as f:
    f.write(content)
