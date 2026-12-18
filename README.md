# Bi’that Boys Higher Secondary School

An English-only, mobile-first information website for Bi’that Boys Higher Secondary School, Rajoa Sadat, Chiniot.

## Project principles

- This is a new, independent website. The previous school website and repository are not modified.
- Main focus: Bi’that Boys Higher Secondary School.
- Other Al-Bi’that Trust institutions are shown in a separate section.
- Static hosting on GitHub Pages; no paid APIs, subscriptions, backend or database hosting.
- Publish only information that can be verified and approved by the school.
- Do not publish private student data. Public results must be explicitly approved for publication.

## Structure

- `index.html` — single-page school website
- `assets/css/style.css` — responsive visual system
- `assets/js/main.js` — accessible mobile navigation and small utilities
- `assets/images/` — school identity assets
- `data/notices.json` — verified public notices (currently empty)
- `data/results.json` — results data source (disabled and empty)
- `.github/workflows/pages.yml` — GitHub Pages deployment

## Deployment

1. In the repository, open **Settings → Pages**.
2. Under **Build and deployment**, select **GitHub Actions** as the source.
3. Pushes to `main` will trigger the Pages workflow.
4. The first deployment may require enabling Pages in repository settings.

Expected URL after Pages is enabled:
`https://alishah1029384756.github.io/bithat-boys-school-website/`

## Content verification

The website currently avoids publishing unverified admissions dates, fees, class availability, school timings, hostel eligibility, staff names, enrolment figures and result records.

The contact information shown is the Trust's published contact channel and should be confirmed for school-specific enquiries.

## Official references

- [Al-Bi’that Trust](https://albithattrust.org/)
- [Trust history](https://albithattrust.org/about-us/)
- [Official Boys School profile](https://albithattrust.org/bithat-boys-high-school/)
- [School Facebook page](https://www.facebook.com/Bithat.school/)
- [BISE Faisalabad affiliated institutes](https://bisefsd.edu.pk/AffiliatedInstitutes.aspx)

## Next content items

See [MISSING_INFO.md](MISSING_INFO.md) for items requiring school confirmation and identity assets.
