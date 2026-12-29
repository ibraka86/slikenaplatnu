/**
 * Dugme "Dizajn" u editoru (/kreiraj-sliku/*): kupac bez svoje fotografije
 * bira jedan od nasih radova iz galerije (nasi-radovi/galerija/radovi.js)
 * ili jedan od starih dizajna (nas-dizajn/manifest.js).
 *
 * Izabrani rad se ucita u editor kao da ga je kupac sam uploadovao
 * (isti #imageUpload i njegov 'change'), pa radi na svakom formatu bez
 * diranja koda pojedinacne stranice. U narudzbi (cart-logic.js) ide link na
 * nas original i oznaka rada, umjesto uploada na ImgBB.
 */
(function () {
    const isCatalog = !!document.querySelector('.catalog-grid') && !document.getElementById('imageUpload');
    const ROOT = isCatalog ? '../' : '../../';
    const STARI = 'Naši dizajni';
    let podaci = null, aktivna = 'sve';

    function ucitajSkriptu(src) {
        return new Promise(res => {
            const s = document.createElement('script');
            s.src = src; s.onload = res; s.onerror = res;
            document.head.appendChild(s);
        });
    }

    async function ucitajPodatke() {
        if (podaci) return podaci;
        await Promise.all([
            window.GALERIJA ? null : ucitajSkriptu(ROOT + 'nasi-radovi/galerija/radovi.js'),
            window.nasDizajnManifest ? null : ucitajSkriptu(ROOT + 'nas-dizajn/manifest.js'),
        ]);
        const radovi = [];
        (window.GALERIJA || []).forEach(k => (window.MOCKUPI[k.slug] || []).forEach(i => {
            const nn = String(i).padStart(2, '0'), g = 'nasi-radovi/galerija/' + k.slug;
            radovi.push({ key: k.slug + '/' + nn, kat: k.label, id: k.label + ' ' + nn,
                          thumb: ROOT + g + '/thumb/' + nn + '.jpg', full: g + '/full/' + nn + '.jpg',
                          ime: 'slikenaplatnu-' + k.slug + '-' + nn + '.jpg' });
        }));
        (window.nasDizajnManifest || []).forEach(f => {
            radovi.push({ kat: STARI, id: STARI + ' ' + f, thumb: ROOT + 'nas-dizajn/' + f,
                          full: 'nas-dizajn/' + f, ime: f.replace(/\.jfif$/i, '.jpg') });
        });
        const kategorije = [];
        radovi.forEach(r => { if (!kategorije.includes(r.kat)) kategorije.push(r.kat); });
        return (podaci = { radovi, kategorije });
    }

    function stil() {
        if (document.getElementById('dzStil')) return;
        const st = document.createElement('style'); st.id = 'dzStil';
        st.textContent = `
        .design-grid.dz{display:block!important}
        .dz-uvod{color:var(--mute,#7A7875);margin:-24px 0 18px;font-size:15px}
        .dz-tabovi{display:flex;gap:8px;overflow-x:auto;padding:4px 0 14px;scrollbar-width:none;position:sticky;top:-60px;background:inherit;z-index:2}
        .dz-tabovi button{flex:none;font:inherit;font-size:14px;min-height:40px;padding:0 14px;border-radius:20px;border:1px solid var(--line,#e5e2dc);background:#fff;color:#1a1a1a;cursor:pointer}
        .dz-tabovi button.on{background:#1a1a1a;color:#fff;border-color:#1a1a1a}
        .dz-tabovi small{opacity:.55;margin-left:5px}
        .dz-mreza{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:14px}
        .dz-rad{position:relative;aspect-ratio:3/4;padding:0;border:1px solid var(--line,#e5e2dc);background:#f4f2ee;cursor:pointer;overflow:hidden;border-radius:4px}
        .dz-rad img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .5s}
        .dz-rad:hover img{transform:scale(1.06)}
        .dz-rad:hover,.dz-rad:focus-visible{border-color:var(--magenta,#E91E8C);outline:none}
        .dz-rad.ucitava::after{content:'Učitavam…';position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.8);font-size:14px;color:#1a1a1a}
        .dz-greska{color:#c0392b;font-size:14px;margin-top:12px}
        .dz-traka{display:flex;align-items:center;gap:20px;padding:16px 20px;margin:0 auto 36px;max-width:820px;background:#FAF8F3;border:1px solid #E3E1DB;border-radius:8px}
        .dz-traka img{width:84px;height:84px;object-fit:cover;border-radius:6px;flex:none;background:#eee}
        .dz-traka p{margin:0;font:400 15px/1.55 'Schibsted Grotesk',sans-serif;color:#3D3D3D}
        .dz-traka strong{display:block;font-size:17px;color:#1A1A1A;margin-bottom:2px}
        .dz-traka a{color:#E91E8C;font-weight:500;text-decoration:none;margin-left:8px;white-space:nowrap}
        .dz-traka a:hover{text-decoration:underline}
        @media(max-width:768px){.design-modal{padding:12px!important}.design-modal-content{padding:56px 16px 20px!important;max-height:90vh!important}
          .design-modal-content h2{font-size:28px!important;margin:0}.dz-uvod{margin:6px 0 12px}
          .dz-mreza{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.dz-tabovi{top:-56px}
          .dz-traka{gap:14px;padding:14px}.dz-traka img{width:64px;height:64px}}`;
        document.head.appendChild(st);
    }

    function nacrtaj(grid) {
        const { radovi, kategorije } = podaci;
        const lista = aktivna === 'sve' ? radovi : radovi.filter(r => r.kat === aktivna);
        const tab = (k, l, n) => `<button type="button" data-k="${k}" class="${aktivna === k ? 'on' : ''}">${l}<small>${n}</small></button>`;
        const imaUvod = grid.previousElementSibling && grid.previousElementSibling.tagName === 'P';
        grid.innerHTML = (imaUvod ? '' :
            `<p class="dz-uvod">Nemate svoju fotografiju? Izaberite jedan od naših radova i podesite ga na platnu.</p>`) +
            `<div class="dz-tabovi">${tab('sve', 'Sve', radovi.length)}${kategorije.map(k => tab(k, k, radovi.filter(r => r.kat === k).length)).join('')}</div>` +
            `<div class="dz-mreza">${lista.map(r => `<button type="button" class="dz-rad" data-i="${radovi.indexOf(r)}" aria-label="${r.id}"><img loading="lazy" src="${r.thumb}" alt="${r.id}"></button>`).join('')}</div>` +
            `<p class="dz-greska" hidden></p>`;
    }

    function zatvori() {
        const m = document.getElementById('designModal');
        if (m) m.classList.remove('open');
        document.body.style.overflow = '';
    }

    async function izaberi(r, btn, grid) {
        const greska = grid && grid.querySelector('.dz-greska');
        if (btn) btn.classList.add('ucitava');
        try {
            const res = await fetch(ROOT + r.full);
            if (!res.ok) throw new Error(res.status);
            const file = new File([await res.blob()], r.ime, { type: 'image/jpeg' });
            const input = document.getElementById('imageUpload');
            if (!input) return;
            const dt = new DataTransfer(); dt.items.add(file);
            input.files = dt.files;
            input.dispatchEvent(new Event('change', { bubbles: true }));
            // cart-logic.js: umjesto uploada na ImgBB salje link na nas original
            window._dizajnRad = { file, id: r.id, url: new URL('/' + r.full, location.origin).href };
            zatvori();
        } catch (e) {
            if (greska) {
                greska.hidden = false;
                greska.textContent = 'Ovaj rad se nije učitao. Pokušajte ponovo ili izaberite drugi.';
            }
        } finally {
            if (btn) btn.classList.remove('ucitava');
        }
    }

    async function otvori() {
        const modal = document.getElementById('designModal');
        const grid = modal && modal.querySelector('.design-grid');
        if (!grid) return;
        stil();
        grid.classList.add('dz');
        grid.innerHTML = '<p style="color:var(--mute);padding:40px;text-align:center">Učitavanje...</p>';
        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
        await ucitajPodatke();
        nacrtaj(grid);
        if (grid.dataset.dz) return;
        grid.dataset.dz = '1';
        grid.addEventListener('click', e => {
            const t = e.target.closest('.dz-tabovi button');
            if (t) { aktivna = t.dataset.k; nacrtaj(grid); return; }
            const b = e.target.closest('.dz-rad');
            if (b) izaberi(podaci.radovi[+b.dataset.i], b, grid);
        });
    }

    // Preuzmi klik na "Dizajn" prije starog koda stranice (capture na document).
    document.addEventListener('click', e => {
        if (!e.target.closest || !e.target.closest('#btnAddDesign')) return;
        e.preventDefault(); e.stopImmediatePropagation();
        otvori();
    }, true);

    // Sopstvena fotografija kupca ponistava izabrani rad.
    document.addEventListener('change', e => {
        if (e.target.id !== 'imageUpload') return;
        const f = e.target.files && e.target.files[0];
        if (window._dizajnRad && f !== window._dizajnRad.file) window._dizajnRad = null;
    }, true);

    // Prenos odabranog motiva iz galerije (/nasi-radovi/ -> /kreiraj-sliku/?rad=... -> /kreiraj-sliku/<format>/?rad=...)
    async function primijeniRadIzUrl() {
        const param = new URLSearchParams(location.search).get('rad');
        if (!param) return;
        await ucitajPodatke();
        const r = podaci.radovi.find(x => x.key === param);
        if (!r) return;

        if (isCatalog) {
            stil();
            const kat = document.querySelector('.catalog-grid');
            if (!kat) return;
            kat.querySelectorAll('a.product-card').forEach(a => {
                const href = a.getAttribute('href');
                if (href && !href.includes('?rad=')) a.setAttribute('href', href + '?rad=' + encodeURIComponent(r.key));
            });
            const traka = document.createElement('div');
            traka.className = 'dz-traka';
            traka.innerHTML = `<img src="${r.thumb}" alt="${r.id}" width="84" height="84">` +
                `<p><strong>Odabrani motiv: ${r.id}</strong>Izaberite format ispod — slika će vas odmah čekati postavljena na platnu.` +
                `<a href="../nasi-radovi/">Promijeni motiv</a></p>`;
            kat.before(traka);
            return;
        }

        if (document.getElementById('imageUpload')) {
            await izaberi(r, null, null);
        }
    }

    window.addEventListener('load', primijeniRadIzUrl);
})();
