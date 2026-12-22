"""Put the full static reader, supplemental guides and evidence in the Relay console."""
from pathlib import Path
from html import escape, unescape
import re,json
from .experiments import GROUPS
here=Path(__file__).parent

def clean(t):
    t=re.sub(r'<(script|style|annotation|svg)\b[^>]*>.*?</\1>','',t,flags=re.S)
    return ' '.join(unescape(re.sub('<[^>]+>', ' ', t)).split())

def gallery(pages,reader):
    figures=[]
    labs=[]
    for file in reader[:-1]:
        for ident,src,title in re.findall(r'<figure id="(fig-\d+)"[^>]*>\s*<img src="([^"]+)"[^>]*>\s*<figcaption>\s*<span[^>]+><span[^>]+>[^<]+</span>([^<]+)</span>',pages[file]):
            figures.append(dict(url=file+'#'+ident,src=src,name=unescape(title),label='Fig. '+ident[4:],section='atlas'))
        for name,url in re.findall(r'<iframe title="([^"]+)" src="([^"]+)"',pages[file]):
            labs.append((file,unescape(name),unescape(url)))
    figures.sort(key=lambda item:item['label'])
    assert len(figures)==51 and len(labs)==28, (len(figures),len(labs))
    def tile(url,src,label,name,save=False):
        control=(f'<button type="button" class="round" data-save="{escape(url)}" aria-pressed="false" aria-label="Bookmark {escape(name)}"><svg class="icon" aria-hidden="true"><use href="#save"/></svg></button>' if save else '')
        return f'<div class="atlas-tile"><a href="{escape(url)}"><img src="{src}" alt="" width="480" height="270" loading="lazy" decoding="async"><small>{escape(label)}</small><strong>{escape(name)}</strong></a>{control}</div>'
    by_url={url:(file,prompt) for file,prompt,url in labs}
    assert {f'assets/v9/{route}' for _,_,rows in GROUPS for _,route,_,_ in rows}==set(by_url)
    assert len({slug for _,_,rows in GROUPS for slug,*_ in rows})==len(labs)
    cards={}
    html=''
    for group,(key,title,rows) in enumerate(GROUPS):
        tag='h3' if group else 'h2'
        html+=f'<{tag} id="{key}">{escape(title)}</{tag}>\n'
        html+='<div class="lab-grid'+(' highlights' if not group else '')+'">\n'
        for slug,route,name,alt in rows:
            url='assets/v9/'+route
            file,prompt=by_url[url]
            src='assets/relay/labs/'+slug+'.webp'
            assert (here.parents[1]/src).is_file(),src
            loading='lazy' if group else 'eager'
            card=f'''<div class="lab-link"><a class="lab-launch" href="{escape(url)}" title="{escape(prompt)}" data-title="{escape(name)}" aria-label="Open experiment · {escape(name)}">
              <img src="{src}" width="768" height="432" loading="{loading}" decoding="async" alt="{escape(alt)}">
              <strong>{escape(name)}</strong></a>
              <a class="lab-read" href="{file}" aria-label="Read the chapter for {escape(name)}" title="Read chapter"><svg class="icon" aria-hidden="true"><use href="#book"/></svg></a>
            </div>\n'''
            html+=card
            # The opening card is the primary illustration for a multi-lab chapter.
            cards.setdefault(file,(card,name))
        html+='</div>\n'
    html+='<h2 id="figures">Manuscript figures</h2><p>Open a figure to read its caption in the manuscript. Select the bookmark icon to save it.</p>'
    html+='<div class="atlas-grid">'+''.join(tile(**{k:item[k] for k in ['url','src','label','name']},save=True) for item in figures)+'</div>'
    guides=[
        ('read-reactor-mixing-insert.html#fig-002','assets/figures/v7/fig-002.jpg','Fig. 002','Seam'),
        ('julia-images.html#slice-images','assets/julia-images/slice-010108-bottom-gradient.webp','Geometry','Julia sets'),
        ('decay.html#cutaway','assets/tau-inset.png','Decay','Tau branches')]
    html+='<h2 id="guides">Visual guides</h2><div class="atlas-grid guide-links">'+''.join(tile(*row) for row in guides)+'</div>'
    def tour_row(match):
        row=match[1]
        related=[]
        def preview(link):
            file=link[1]
            if file not in cards:
                return link[0]
            card,name=cards[file]
            related.append(card.replace('loading="eager"','loading="lazy"').replace(f'<strong>{escape(name)}</strong>',f'<strong>{link[2]}</strong>'))
            return ''
        rest=re.sub(r'<a (?:class="tour-action" )?href="([^"]+)">([^<]+)</a>',preview,row)
        if not related:return match[0]
        tail=f'<div class="tour-links">{rest}</div>' if rest.strip() else ''
        return f'<div class="lab-grid tour-previews">{"".join(related)}</div>{tail}'
    pages['tour.html']=re.sub(r'<div class="tour-links">(.*?)</div>',tour_row,pages['tour.html'],flags=re.S)
    return html,figures

def decorate(story,root):
    out=root/'assets/relay'
    shell=(here/'shell.html').read_text()
    extra=here/'extra'
    reader=[i['file'] for i in story]+['whats-new.html']
    pages={f:(root/f).read_text() for f in reader}
    pages.update({str(p.relative_to(extra).with_suffix('')):p.read_text() for p in sorted(extra.rglob('*.html.src'))})
    grid,figures=gallery(pages,reader)
    pages['atlas.html']=pages['atlas.html'].replace('@GALLERY@',grid)
    (out/'figures.js').write_text('window.relayFigures='+json.dumps(figures,ensure_ascii=False)+';')
    catalog=[];search=[]
    basecss=(root/'assets/css/style.css').read_text()
    (root/'assets/css/paper.css').write_text(basecss[:basecss.index('* { box-sizing')]+
        '\n@scope (.page) {\n'+basecss[basecss.index('.pill {'):]+ '\n}\n')
    for i,(f,doc) in enumerate(pages.items()):
        up='../' if '/' in f else ''
        home=f=='index.html'
        evidence=f.startswith('evidence/')
        main=re.search(r'<main\b[^>]*>(.*)</main>',doc,re.S)[1].strip()
        title=clean(re.search('<title>(.*?)</title>',doc,re.S)[1])
        h=re.search('<h1[^>]*>(.*?)</h1>',main,re.S)
        name=clean(h[1]) if h else title
        if home:name='Preface'
        if f=='whats-new.html':name='What’s new in Version 9'
        text=main.split('<footer')[0].split('<nav class="turn"')[0]
        text=re.sub(r'<nav\b.*?</nav>','',text,flags=re.S)
        if i<len(story):
            name=story[i]['name'] if i else name
            group=story[i]['group']
        else:group=-1
        catalog.append(dict(url=f+('#preface' if home else ''),name=name,group=group,
            section='read' if f in reader else 'tour' if f=='tour.html' else 'atlas' if f.startswith(('atlas','julia','mandel','charged','decay','double','fourth')) else 'read',
            label='Evidence' if evidence else 'Manuscript' if group>=0 else 'Guide'))
        search.append(clean(text))
        if home:
            cover=next(fig for fig in figures if fig['name']=='One Shape')
            subtitle=re.search(r'<h3 id="one-shape-folded-at-every-depth">.*?</h3>',main)
            assert h and h[1]=='Fractus-II' and subtitle and not main[h.end():subtitle.start()].strip()
            main=(main[:h.start()]+
                f'<div class="title-row">{h[0]}'
                f'<img class="title-art" src="{escape(cover["src"])}" width="1200" height="675" '
                'alt="One Shape, a continuous folded surface curling into two spirals" />'
                f'{subtitle[0]}</div>'+main[subtitle.end():])
        main=re.sub('<footer class="foot">.*?</footer>','',main,flags=re.S)
        main=main.replace('href="index.html"', 'href="index.html#preface"').replace('href="../index.html"', 'href="../index.html#preface"')
        # Keep cross-references in the same reading pane.
        main=re.sub(r'<a\s[^>]+>',lambda m:m[0] if re.search(r'href="(?:[a-z]+:|//)',m[0]) else m[0].replace(' target="_blank"',''),main)
        links=[('index.html#preface','Preface'),('whats-new.html','What’s new'),('open-questions.html','Open questions'),('tour.html','Guided tour'),('atlas.html','Atlas'),('julia.html','Julia sets'),('evidence/README.html','Evidence'),('fractus-ii-v9.pdf','Version 9 PDF'),('fractus-ii.pdf','Version 8 PDF'),('fractus-ii.md','Markdown'),('fractus-ii-text-only.md','Text only'),('changes.html','Version 8 changes'),('NOTICE.html','Notice'),('availability.html','Availability')]
        footer='<footer class="foot"><nav aria-label="Reader resources">'+' · '.join(f'<a href="{up}{url}">{desc}</a>' for url,desc in links)+'''</nav>
        <p>Fractus-II · Ridley DiSiena · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a> · <a href="https://github.com/RidleyDiSiena/fractus-ii">GitHub</a> · <a href="https://doi.org/10.5281/zenodo.24129274">Published DOI</a> · <a href="https://ridleydisiena.github.io/fractus/">Fractus</a></p></footer>'''
        body='<div id="paper" class="page'+(' evidence' if evidence or f=='availability.html' else '')+'">'+main+footer+'</div>'
        body+=f'''<section id="saved-list" class="paper" hidden>
            <div class="micro label">Reading list</div><h2>Bookmarks</h2>
            <div id="saved-items"></div>
            <div id="saved-empty"><p class="empty">No bookmarks yet. Use the bookmark button in the toolbar to save a page, or save an illustration in the Visual Atlas.</p>
            <a class="link" href="{up}atlas.html">Explore the Visual Atlas →</a></div>
            <p id="save-note" hidden></p></section>'''
        local=shell.replace('@BASE@',up).replace('@BODY@',body)
        rows=''.join('<a class="tocrow'+('' if z['main'] else ' sub')+'" '+('aria-current="page" ' if z['file']==f else '')+'href="'+up+z['file']+('#preface' if not n else '')+'"><small>'+str(n+1).zfill(2)+'</small>'+escape('Preface' if not n else z['name'])+'</a>' for n,z in enumerate(story))
        local+='<noscript><div class="plain-contents"><details><summary>Contents</summary>'+rows+'</details></div></noscript>'
        local+='<nav hidden id="toc" aria-label="Contents"><div id="toc-list">'+rows+'</div></nav>'
        styles=[up+'assets/css/paper.css']+[href for href in re.findall(r'<link rel="stylesheet" href="([^"]+)"',doc) if not href.startswith('http') and not href.endswith('css/style.css')]
        styles += [up+'assets/relay/'+f for f in ['relay.css','book.css']]
        assets='\n'.join(f'<link rel="stylesheet" href="{p}">' for p in styles)
        scripts=re.findall(r'<script\b[^>]*\bsrc="[^"]+"[^>]*></script>',doc)
        # A cached pre-Relay reader draws a second cover after the subtitle.
        if home:
            scripts=[tag for tag in scripts if 'src="assets/v9/reader.js"' not in tag]
        scripts+=['<script defer src="'+up+'assets/relay/'+key+'.js"></script>' for key in ['catalog','figures','reader']]
        if not home and 'routes.js' in ''.join(scripts):raise ValueError(f)
        html=f'''<!doctype html>
<html lang="en" data-skin="relay" data-entry="{i}" data-base="{up}" data-section="read">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#050811">
<title>{escape(title)}</title>
{assets}
{''.join(scripts)}
</head>
<body>{local}</body>
</html>'''
        (root/f).write_text(html)
    (out/'catalog.js').write_text('window.relayPages='+json.dumps(catalog,ensure_ascii=False)+';')
    (out/'search.js').write_text('window.relayText='+json.dumps(search,ensure_ascii=False)+';')
    bundle=(here/'app.js').read_text()
    for key in ('navigation','pane','interactions'):
        source=out if key=='interactions' else here
        bundle=bundle.replace('/* '+key+' */',(source/(key+'.js')).read_text())
    (out/'reader.js').write_text(bundle)
    print(len(pages),'Relay pages')
