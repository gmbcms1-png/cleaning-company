import re

with open('styles.css', 'r') as f:
    content = f.read()

# Replace Contact Section CSS
old_contact_css = re.search(r'(/\* 3\.8 Contact Section \*/.*?)/\* 3\.9 Footer \*/', content, re.DOTALL).group(1)

new_contact_css = """/* 3.8 Contact Section Redesign */
.contact-card {
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  background: #fff;
  border-radius: 32px;
  overflow: hidden;
  box-shadow: 0 24px 64px rgba(26, 107, 90, 0.1), 0 0 0 1px rgba(0,0,0,0.02);
}

.contact-card-info {
  background: linear-gradient(135deg, var(--color-primary) 0%, #0d382f 100%);
  color: #fff;
  padding: 56px 48px;
  position: relative;
  overflow: hidden;
}

.contact-card-info h2 {
  color: #fff;
  margin-bottom: 16px;
}

.contact-subtitle {
  color: rgba(255, 255, 255, 0.8);
  font-size: 16px;
  margin-bottom: 48px;
  line-height: 1.6;
}

.contact-methods {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.contact-method {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.cm-icon {
  font-size: 24px;
  background: rgba(255, 255, 255, 0.1);
  padding: 12px;
  border-radius: 12px;
  line-height: 1;
}

.cm-text {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.cm-text strong {
  font-size: 18px;
  font-family: var(--font-display);
}

.cm-text span, .cm-text a {
  color: rgba(255, 255, 255, 0.8);
  font-size: 15px;
  transition: color 0.2s;
}

.cm-text a:hover {
  color: #fff;
}

.contact-socials {
  margin-top: 64px;
  display: flex;
  gap: 24px;
  position: relative;
  z-index: 2;
}

.contact-socials a {
  color: #fff;
  font-weight: 500;
  font-size: 15px;
}

.contact-socials a:hover {
  text-decoration: underline;
  text-decoration-color: var(--color-accent);
}

.contact-decor-circle {
  position: absolute;
  bottom: -100px;
  right: -100px;
  width: 350px;
  height: 350px;
  background: radial-gradient(circle, rgba(94, 196, 161, 0.15) 0%, rgba(94, 196, 161, 0) 70%);
  border-radius: 50%;
  pointer-events: none;
}

.contact-card-form {
  padding: 56px 48px;
}

.contact-card-form h2 {
  margin-bottom: 8px;
}

.contact-card-form .booking-subtitle {
  color: var(--color-muted);
  margin-bottom: 32px;
}

.contact-map-full {
  margin-top: 48px;
  height: 350px;
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 8px 32px rgba(0,0,0,0.08);
}

"""

content = content.replace(old_contact_css, new_contact_css)

# Update mobile view
content = content.replace(""".contact-layout {
    grid-template-columns: 1fr;
  }""", """.contact-card {
    grid-template-columns: 1fr;
  }
  .contact-card-info, .contact-card-form {
    padding: 40px 32px;
  }""")

with open('styles.css', 'w') as f:
    f.write(content)

