"""Shared layout, helpers and SVG illustrations for the portfolio build."""
import datetime
import html, pathlib

SRC = pathlib.Path(__file__).parent
CSS = (SRC / "site.css").read_text()
CSS += (SRC / "bento.css").read_text()
CSS += """
header.site{top:env(safe-area-inset-top,0px)}
body::before{content:"";position:fixed;inset:0 0 auto;height:env(safe-area-inset-top,0px);z-index:70;background:var(--bg)}
"""
JS = (SRC / "site.js").read_text()
FONTS = ('<link rel="preconnect" href="https://fonts.googleapis.com">'
         '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
         '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700&family=IBM+Plex+Mono:wght@400;500&display=swap">')

NAME = 'Bonaventure Ugwuja Ogbonna'
DOMAIN = "https://aeyjjjk.github.io/Bonaventure-portfolio/dist"

CVS = {"electrical": ("assets/downloads/CV-electrical-engineering.pdf", "electrical"),
       "forensics": ("assets/downloads/CV-digital-forensics.pdf", "forensics"),
       "soc": ("assets/downloads/CV-soc-analyst.pdf", "soc")}
def cvlinks(cls, label="Download CV", icon=True):
    ic = DL if icon else ""
    return "".join(f'<a class="{cls}" data-for="{r}" href="{h}" target="_blank" rel="noopener">{ic}{label}</a>' for r, (h, _) in CVS.items())

ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6"/></svg>'
DL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"/></svg>'

MONO = ('<svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">'
        '<path d="M2 12V2h10M28 2h10v10M38 28v10H28M12 38H2V28" stroke="#F0A45D" stroke-width="2"/>'
        '<text x="20" y="25.5" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-weight="500" font-size="14" fill="#27C6B0">DF</text></svg>')

STATUS = {
    "conf": ("s-conf", "Confirmed"), "rec": ("s-rec", "Recovered"), "pot": ("s-pot", "Potential"),
    "int": ("s-int", "Interpretation"), "hyp": ("s-hyp", "Hypothesis"), "lim": ("s-lim", "Limitation"),
}

def st(k):
    c, t = STATUS[k]
    return f'<span class="status {c}">{t}</span>'

LEGEND = ('<div class="legend" role="note" aria-label="Evidence status key">'
          + st("conf") + 'verified directly in the investigation output'
          + st("rec") + 'artefact recovered from the evidence'
          + st("pot") + 'present but not shown to be user-initiated'
          + st("int") + 'analytical reading'
          + st("hyp") + 'working idea, untested'
          + st("lim") + 'constraint on what can be claimed</div>')

def esc(s):
    return html.escape(s, quote=True)

SWITCH = [("soc", "SOC Analyst", "SOC"), ("forensics", "Digital Forensics", "Forensics"), ("electrical", "Electrician", "Electrician")]
def switcher(cls):
    b = "".join(f'<button type="button" data-role-btn="{r}" aria-pressed="{"true" if r == "soc" else "false"}"><span class="l">{full}</span><span class="s">{short}</span></button>' for r, full, short in SWITCH)
    return f'<div class="{cls}" role="group" aria-label="Choose a profile view">{b}</div>'

THEME_BTN = ('<button class="theme-btn" type="button" aria-label="Switch between dark and light mode" aria-pressed="false">'
 '<svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20 14.5A8 8 0 019.500 4 8 8 0 1020 14.500z"/></svg>'
 '<svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></svg></button>')

def nav(prefix, current=None):
    p = prefix
    home = p + "#top" if p else "#top"
    return f'''<a class="skip" href="#main">Skip to content</a><div class="progress" aria-hidden="true"></div>
<header class="site"><div class="nav">
<button class="menu-btn" type="button" aria-expanded="false" aria-controls="drawer" aria-label="Show or hide the section drawer"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 6h16M4 12h10M4 18h16"/></svg></button>
<a class="brand" href="{home}" aria-label="{NAME}, home"><b>{NAME}</b><i>Portfolio</i></a>
{switcher("rs rs-head")}
{THEME_BTN}
</div></header>'''

DRAWER = ('<aside class="drawer" id="drawer" aria-label="Page sections" tabindex="-1">'
          '<div class="dr-top"><b>On this page</b><button type="button" class="dr-close" aria-label="Hide the drawer"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button></div>'
          '<div class="dr-role"><span class="dr-k">Viewing as</span>' + switcher("rs rs-drawer") + '</div>'
          '<nav class="dr-nav" aria-label="Sections of this page"></nav>'
          '<div class="dr-foot"><a href="mailto:ogbonna1.ugwuja@gmail.com">ogbonna1.ugwuja@gmail.com</a></div></aside>'
          '<div class="dr-back" aria-hidden="true"></div>'
          '<button type="button" class="dr-tab" aria-controls="drawer" aria-expanded="false" aria-label="Open the section drawer"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>')

PROJECTS_F = [
    ("alexa-iot-forensics.html", "Amazon Alexa IoT Forensics"),
    ("raid-windows-forensics.html", "RAID Reconstruction & Windows Forensics"),
    ("snapchat-mobile-forensics.html", "Snapchat Mobile Forensics"),
    ("uc-browser-forensics.html", "UC Browser Forensics"),
]
PROJECTS_S = [
    ("darkside-threat-profile.html", "DarkSide Ransomware Threat Profile"),
    ("nginx-ansible-remediation.html", "nginx Remediation with Ansible"),
    ("invoice-fraud-phishing-analysis.html", "Invoice Fraud Phishing Analysis"),
]
GROUPS = {"forensics": PROJECTS_F, "soc": PROJECTS_S}
PROJECTS = PROJECTS_F

def footer(prefix):
    p = prefix
    pl = "".join(f'<ul data-for="{r}">' + "".join(f'<li><a href="{h}">{t}</a></li>' for h, t in g) + '</ul>' for r, g in GROUPS.items())
    pl += '<ul data-for="electrical"><li><a href="' + p + '#investigations">Transmission Company of Nigeria</a></li><li><a href="' + p + '#investigations">Vitek Engineering Company</a></li></ul>'
    year = datetime.date.today().year
    return f'''<footer class="site" id="contact" data-nav="Contact"><div class="wrap">
<div class="foot-cta">
<h2 id="c-h">Have an investigation, research opportunity or technical collaboration in mind?</h2>
<dl><div><dt>Email</dt><dd><a href="mailto:ogbonna1.ugwuja@gmail.com">ogbonna1.ugwuja@gmail.com</a></dd></div><div><dt>LinkedIn</dt><dd><a href="https://www.linkedin.com/in/ogbonna-ugwuja-bonaventure/" target="_blank" rel="noopener">linkedin.com/in/ogbonna-ugwuja-bonaventure</a></dd></div><div><dt>Location</dt><dd>UK</dd></div><div><dt>CV</dt><dd>{cvlinks("cvl", "Download CV (PDF)", False)}</dd></div></dl>
</div>
<div class="foot">
<div class="about-f"><p class="big">{NAME}</p><p style="color:var(--fg2);margin:8px 0 0">SOC analysis · Digital forensics · Electrical engineering</p>
<p style="color:var(--fg2);font-size:14px;margin-top:18px" data-for="forensics soc">Academic and training case studies. Scenarios are simulations built for research and assessment, not live engagements.</p></div>
<div class="col"><h4><span data-for="forensics soc">Investigations</span><span data-for="electrical">Experience</span></h4>{pl}</div>
</div>
<div class="foot-bot"><span>&copy; <span class="yr">{year}</span> {NAME}</span></div>
</div></footer><div class="toast" role="status" aria-live="polite"></div>'''

YEAR_JS = "document.querySelectorAll('.yr').forEach(function(e){e.textContent=new Date().getFullYear()});"

def head_meta(title, desc, page, og="assets/img/og.png"):
    return (f'<title>{esc(title)}</title>\n<meta name="description" content="{esc(desc)}">\n'
            f'<meta property="og:title" content="{esc(title)}"><meta property="og:description" content="{esc(desc)}">'
            f'<meta property="og:type" content="website"><meta property="og:image" content="{DOMAIN}/{og}">'
            f'<meta property="og:url" content="{DOMAIN}/{page}"><meta name="twitter:card" content="summary_large_image">'
            f'<link rel="canonical" href="{DOMAIN}/{page}"><meta name="theme-color" content="#F1F2FF">')


def early(role=None):
    """Runs before the page paints: applies the saved theme, role and drawer state so nothing swaps or slides after load."""
    fixed = f'"{role}"' if role else 'null'
    return ("<script>(function(){try{var d=document.documentElement,g=function(k){var v=null;try{v=localStorage.getItem('pf-'+k)}catch(e){}"
            "if(v)return v;try{var m=(window.name||'').match(new RegExp('pf-'+k+'=([a-z]+)'));return m?m[1]:null}catch(e){return null}};"
            f"var r={fixed}||g('role')||'soc';if(['soc','forensics','electrical'].indexOf(r)<0)r='soc';"
            "var t=g('theme')==='dark'?'dark':'light';d.setAttribute('data-theme',t);d.setAttribute('data-role',r);"
            "var rr=document.querySelector('.rr');if(rr){rr.setAttribute('data-role',r);if(innerWidth>=1100&&g('drawer')!=='closed')rr.className+=' dr-open';}"
            "}catch(e){}})();</script>")

def full_page(title, desc, page, body, prefix="index.html", with_footer=True, role=None):
    """A complete HTML document (used for case studies and the hosted index)."""
    return (f'<!doctype html>\n<html lang="en"><head><meta charset="utf-8">'
            f'<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'
            f'{head_meta(title, desc, page)}\n{FONTS}\n<style>{CSS}</style></head><body>\n'
            f'<div class="rr" data-role="soc">{early(role)}{DRAWER}<div class="pg">{nav(prefix)}<main id="main">{body}</main>{footer(prefix) if with_footer else ""}</div></div>\n<script>{JS}\n{YEAR_JS}</script></body></html>')

def fragment_page(title, desc, page, body):
    """The artifact host wraps this in its own skeleton, so no html/head/body tags."""
    return (f'{head_meta(title, desc, page)}\n<meta name="claude:viewport-fit-sides" content="cover">\n{FONTS}\n'
            f'<style>{CSS}</style>\n<div class="rr" data-role="soc">{early()}{DRAWER}<div class="pg">{nav("")}<main id="main">{body}</main>{footer("")}</div></div>\n<script>{JS}\n{YEAR_JS}</script>')

# ---------- case-study helpers ----------
def shot(img, label, cap, alt, w=None):
    src = f"assets/img/{img}.webp"
    return (f'<figure class="shot"><button type="button" data-lb="{src}" data-alt="{esc(alt)}" data-cap="{esc(label + ". " + cap)}">'
            f'<img src="{src}" alt="{esc(alt)}" loading="lazy" decoding="async"></button>'
            f'<figcaption><b>{esc(label)}</b>{esc(cap)}</figcaption></figure>')

def gallery(items, wide=False):
    return f'<div class="gallery{" wide" if wide else ""}">' + "".join(shot(*i) for i in items) + "</div>"

def panel(label, ref, inner, cap="", recon=False):
    c = f'<div class="cap{" reconstruction" if recon else ""}">{cap}</div>' if cap else ""
    return f'<figure class="panel" style="margin-inline:0"><div class="ph-bar"><span>{label}</span><b>{ref}</b></div><div class="pb">{inner}</div>{c}</figure>'

def kv(pairs):
    return '<dl class="kv">' + "".join(f"<div><dt>{k}</dt><dd>{v}</dd></div>" for k, v in pairs) + "</dl>"

def flow(steps):
    return '<ol class="flow">' + "".join(f"<li><b>{t}</b>{d}</li>" for t, d in steps) + "</ol>"

def stats(items):
    return '<div class="stats">' + "".join(f'<div class="{c}"><b>{n}</b><span>{l}</span></div>' for n, l, c in items) + "</div>"

def findings(rows):
    return '<ul class="findlist">' + "".join(f"<li>{st(k)}<span>{t}</span></li>" for k, t in rows) + "</ul>"

def details(summary, body):
    return f'<details class="x"><summary>{summary}</summary><div class="xb">{body}</div></details>'

def table(head, rows, cls=None):
    th = "".join(f"<th scope=\"col\">{h}</th>" for h in head)
    out = ""
    for r in rows:
        tds = ""
        for i, c in enumerate(r):
            k = ""
            if isinstance(c, tuple):
                c, k = c
            tds += f'<td class="{k}">{c}</td>'
        out += f"<tr>{tds}</tr>"
    return f'<div class="tbl"><table><thead><tr>{th}</tr></thead><tbody>{out}</tbody></table></div>'

def case_page(slug, title, short, desc, eyebrow, sub, badges, hero_html, sections, idx, role="forensics"):
    toc = "".join(f'<li><a href="#{s[0]}"><span>{i + 1:02d}</span>{s[1]}</a></li>' for i, s in enumerate(sections))
    secs = ""
    for i, (sid, stitle, shtml) in enumerate(sections):
        secs += (f'<section class="cs-sec" id="{sid}" aria-labelledby="{sid}-h"><header><span class="label t">{i + 1:02d}</span>'
                 f'<h2 id="{sid}-h">{stitle}</h2></header>{shtml}</section>')
    G = GROUPS[role]; prev = G[idx - 1] if idx > 0 else None; nxt = G[idx + 1] if idx + 1 < len(G) else None
    what = "projects" if role == "soc" else "investigations"
    end_link = f'<a class="end" href="index.html#investigations"><span class="label">{{lab}}</span><b>Go back to all {what}</b></a>'
    prev_html = (f'<a href="{prev[0]}"><span class="label">&larr; Previous {"project" if role == "soc" else "investigation"}</span><b>{prev[1]}</b></a>' if prev
                 else end_link.replace("{lab}", f"&larr; This is the first {'project' if role == 'soc' else 'investigation'}"))
    next_html = (f'<a href="{nxt[0]}"><span class="label">Next {"project" if role == "soc" else "investigation"} &rarr;</span><b>{nxt[1]}</b></a>' if nxt
                 else end_link.replace("{lab}", f"You have reached the end &rarr;"))
    back = lambda c: f'<div class="wrap backbar {c}"><a class="backbtn" href="index.html#investigations"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>Back to all {"projects" if role == "soc" else "investigations"}</a></div>'
    body = f'''<div data-pagerole="{role}"></div>{back("top")}<div class="cs-hero"><div class="wrap">
<div class="crumbs label"><a href="index.html#investigations">{"Projects" if role == "soc" else "Investigations"}</a><span>/</span><span class="a">{eyebrow}</span></div>
<div class="cs-hero-grid"><div><h1>{title}</h1><p class="sub">{sub}</p><div class="badge-row">{badges}</div></div><div>{hero_html}</div></div>
</div></div>
<div class="wrap cs"><div>{secs}
<nav class="next" aria-label="Case study navigation">{prev_html}{next_html}</nav>
</div></div>{back("bottom")}'''
    return slug, short, desc, body
