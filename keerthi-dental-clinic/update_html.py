import os
import glob

html_files = glob.glob('c:/NANDAN/py/project/keerthi-dental-clinic/*.html')

navbar_old = '''            <a href="index.html" class="logo">
                <i class="fas fa-tooth"></i> Keerthi Dental Clinic
            </a>'''

navbar_new = '''            <a href="index.html" class="logo">
                <img src="images/logo.png" alt="Keerthi Logo" class="logo-img" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
                <i class="fas fa-tooth fallback-icon" style="display:none; color: var(--accent-color); font-size: 1.8rem;"></i>
                <div class="logo-text">
                    <span class="logo-title">KEERTHI</span>
                    <span class="logo-subtitle">DENTAL CLINIC</span>
                </div>
            </a>'''

footer_old = '''                    <a href="index.html" class="footer-logo">
                        <i class="fas fa-tooth"></i> Keerthi Dental
                    </a>'''

footer_new = '''                    <a href="index.html" class="footer-logo">
                        <img src="images/logo.png" alt="Keerthi Logo" class="logo-img-footer" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
                        <i class="fas fa-tooth fallback-icon-footer" style="display:none; color: var(--accent-color);"></i>
                        <div class="logo-text">
                            <span class="logo-title" style="color: #fff;">KEERTHI</span>
                            <span class="logo-subtitle" style="color: rgba(255,255,255,0.7);">DENTAL CLINIC</span>
                        </div>
                    </a>'''

for file in html_files:
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    content = content.replace(navbar_old, navbar_new)
    content = content.replace(footer_old, footer_new)
    
    with open(file, 'w', encoding='utf-8') as f:
        f.write(content)

print("Updated HTML files.")
