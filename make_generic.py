import re

with open('index.html', 'r') as f:
    content = f.read()

replacements = {
    "Sparkle Clean Co.": "Cleaning Company",
    "Sparkle Clean": "Cleaning Company",
    "Toronto's": "Your City's",
    "123 Clean Street, Toronto, ON M5V 2K4": "123 Demo Street, Sample City, ST 12345",
    "(416) 555-0199": "(123) 456-7890",
    "4165550199": "1234567890",
    "hello@sparkleclean.ca": "contact@cleaningcompany.demo"
}

for old, new in replacements.items():
    content = content.replace(old, new)

with open('index.html', 'w') as f:
    f.write(content)

