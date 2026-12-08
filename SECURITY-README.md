# Security notes - Akshay Enterprises website

No website can honestly be guaranteed "zero vulnerability". This site is built to keep the attack surface as small as possible:

## Built into the code
- 100% static (HTML/CSS/JS): no database, no PHP, no login, no server-side code to exploit.
- No third-party scripts, fonts, trackers, iframes or hotlinked images - everything loads from your own domain.
- Strict Content-Security-Policy (meta tag on every page + server headers): only your own files may run.
- No inline scripts and no inline styles; no innerHTML / eval anywhere in the JavaScript.
- Enquiry form sanitises and length-limits every field, URL-encodes it, and opens WhatsApp with rel/noopener; nothing is stored on your server.
- All external links use rel="noopener noreferrer".

## You must do on the server (files provided)
1. Use HTTPS (free Let's Encrypt / host SSL) - turn on "Force HTTPS".
2. Upload `.htaccess` (Apache/cPanel/Hostinger), or add `nginx-security.conf` (nginx), or keep `_headers` (Netlify/Cloudflare Pages). These add HSTS, CSP, X-Frame-Options, nosniff, Referrer/Permissions policies and block hidden/backup files.
3. Do NOT upload this README, `nginx-security.conf` or build files to the public folder if you prefer (harmless but unnecessary).
4. Turn on 2-factor authentication for hosting, domain registrar and email; use strong unique passwords.
5. Keep hosting software (PHP/Apache/nginx) updated; disable FTP, use SFTP/SSH.
6. Keep regular backups; never leave .zip/.bak/old copies in the public folder.
7. Test after going live: securityheaders.com and ssllabs.com/ssltest - aim for A/A+.

## If you later add a backend form / admin panel
Use server-side validation, CSRF protection, rate limiting and reCAPTCHA/Turnstile, and update the CSP accordingly.
