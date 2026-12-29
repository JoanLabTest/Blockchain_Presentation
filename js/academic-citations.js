/**
 * DCM Core Academic Citation Utility
 * Handles generation of BibTeX, RIS, and APA formats
 */

document.addEventListener('DOMContentLoaded', () => {
    // The modal ships its own stylesheet so it never renders unstyled on pages that do not load it.
    if (!document.querySelector('link[href$="academic-citations.css"]')) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = '/css/academic-citations.css';
        document.head.appendChild(link);
    }
    const isFr = (document.documentElement.lang || '').toLowerCase().startsWith('fr');
    const L = isFr
        ? { title: 'Citation académique', copy: 'Copier', note: 'Les programmes de recherche DCM Core sont référencés pour une transparence académique internationale.', close: 'Fermer' }
        : { title: 'Academic Citation', copy: 'Copy to Clipboard', note: 'DCM Core Research Programs are indexed for global scholarly transparency.', close: 'Close' };

    // Create Modal Element if it doesn't exist
    if (!document.getElementById('citationModal')) {
        const modalHtml = `
            <div id="citationModal" class="citation-modal" style="display:none" role="dialog" aria-modal="true" aria-label="${L.title}">
                <div class="citation-modal-content">
                    <span class="citation-close" role="button" tabindex="0" aria-label="${L.close}">&times;</span>
                    <h3>${L.title}</h3>
                    <div class="citation-tabs">
                        <div class="citation-tab active" data-format="bibtex">BibTeX</div>
                        <div class="citation-tab" data-format="ris">RIS</div>
                        <div class="citation-tab" data-format="apa">APA</div>
                    </div>
                    <div class="citation-box" id="citationText"></div>
                    <button class="citation-copy-btn" id="copyCitation">${L.copy}</button>
                    <div class="citation-footer-text">
                        ${L.note}
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHtml);
    }

    const modal = document.getElementById('citationModal');
    const closeBtn = document.querySelector('.citation-close');
    const citationText = document.getElementById('citationText');
    const tabs = document.querySelectorAll('.citation-tab');
    const copyBtn = document.getElementById('copyCitation');

    // Get metadata from Highwire Press tags
    const getMetadata = () => {
        return {
            title: document.querySelector('meta[name="citation_title"]')?.content || document.title,
            author: document.querySelector('meta[name="citation_author"]')?.content || "DCM Core Institute",
            date: document.querySelector('meta[name="citation_publication_date"]')?.content || new Date().toISOString().split('T')[0],
            publisher: document.querySelector('meta[name="citation_publisher"]')?.content || "DCM Core Institute",
            reportNum: document.querySelector('meta[name="citation_technical_report_number"]')?.content || "DCM-RES-2026",
            url: window.location.href
        };
    };

    const generateCitation = (format, meta) => {
        const year = meta.date.split('/')[0] || meta.date.split('-')[0];

        switch (format) {
            case 'bibtex':
                return `@techreport{dcm${year}${meta.reportNum.split('-').pop()},
  author      = {${meta.author}},
  title       = {${meta.title}},
  institution = {${meta.publisher}},
  year        = {${year}},
  number      = {${meta.reportNum}},
  type        = {Research Program Paper},
  url         = {${meta.url}}
}`;
            case 'ris':
                return `TY  - RPRT
TI  - ${meta.title}
AU  - ${meta.author}
PY  - ${year}
PB  - ${meta.publisher}
SN  - ${meta.reportNum}
UR  - ${meta.url}
ER  - `;
            case 'apa':
                const authorParts = meta.author.split(',');
                const formattedAuthor = authorParts.length > 1 ? `${authorParts[0]}, ${authorParts[1].trim()}` : meta.author;
                return `${formattedAuthor} (${year}). *${meta.title}* (${meta.reportNum}). ${meta.publisher}. ${meta.url}`;
            default:
                return "";
        }
    };

    let currentFormat = 'bibtex';

    const updateModal = () => {
        const meta = getMetadata();
        citationText.textContent = generateCitation(currentFormat, meta);
    };

    // Global toggle function
    window.openCitationModal = () => {
        modal.style.display = 'block';
        updateModal();
    };

    closeBtn.onclick = () => modal.style.display = 'none';
    closeBtn.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); modal.style.display = 'none'; } };
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') modal.style.display = 'none'; });
    window.onclick = (event) => { if (event.target == modal) modal.style.display = 'none'; };

    tabs.forEach(tab => {
        tab.onclick = () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentFormat = tab.dataset.format;
            updateModal();
        };
    });

    copyBtn.onclick = () => {
        navigator.clipboard.writeText(citationText.textContent).then(() => {
            const originalText = copyBtn.textContent;
            copyBtn.textContent = isFr ? "Copié !" : "Copied!";
            copyBtn.style.background = "#10b981";
            setTimeout(() => {
                copyBtn.textContent = originalText;
                copyBtn.style.background = "#c9a84c";
            }, 2000);
        });
    };
});
