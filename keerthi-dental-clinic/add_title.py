import glob
import re

html_files = glob.glob('c:/NANDAN/py/project/keerthi-dental-clinic/*.html')

navbar_new = '''<a href="index.html" class="logo">
                <img src="img.jpeg" alt="Keerthi Dental Clinic" class="logo-img">
                <div class="logo-text">
                    <span class="logo-title" style="color: #fff;">KEERTHI</span>
                    <span class="logo-subtitle" style="color: var(--accent-color);">DENTAL CLINIC</span>
                </div>
            </a>'''

footer_new = '''<a href="index.html" class="footer-logo">
                        <img src="img.jpeg" alt="Keerthi Dental Clinic" class="logo-img-footer">
                        <div class="logo-text">
                            <span class="logo-title" style="color: #fff;">KEERTHI</span>
                            <span class="logo-subtitle" style="color: rgba(255,255,255,0.7);">DENTAL CLINIC</span>
                        </div>
                    </a>'''

for file in html_files:
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Replace navbar logo
    content = re.sub(r'<a href="index\.html" class="logo">\s*<img src="img\.jpeg" alt="Keerthi Dental Clinic" class="logo-img">\s*</a>', navbar_new, content)
    
    # Replace footer logo
    content = re.sub(r'<a href="index\.html" class="footer-logo">\s*<img src="img\.jpeg" alt="Keerthi Dental Clinic" class="logo-img-footer">\s*</a>', footer_new, content)
    
    with open(file, 'w', encoding='utf-8') as f:
        f.write(content)

print("HTML files updated with text title.")
