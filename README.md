# Digital Card

A zero-backend, privacy-first digital contact/resume card designed for GitHub Pages.

## Edit your details
Open `config.js`. Blank values automatically hide their buttons.

## Edit the contact card
Open `contact.vcf` and add only the information you want people to save.

Useful optional VCF fields:
```
EMAIL:you@example.com
URL:https://yourusername.github.io/digital-card/
TEL:+1...
ORG:Company Name
```

## Preview locally
Use the VS Code "Live Server" extension, or if Python is installed:
```
py -m http.server 8000
```
Then open http://localhost:8000

## Publish
Create a public GitHub repository, push/upload these files, and enable GitHub Pages. After it is live, put the final HTTPS URL into `siteUrl` in `config.js`.

## Privacy
- no analytics
- no tracking scripts
- no backend
- no cookies
- no external fonts
- no third-party JavaScript dependencies
