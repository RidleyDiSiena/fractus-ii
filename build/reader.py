"""Build the local Version 9 draft with Python 3 and Pandoc 3. No remote APIs."""
from pathlib import Path
import html, json, re, subprocess
from collections import Counter
root = Path(__file__).resolve().parents[1]
assets = root / 'assets/v9'
plates = json.loads((root/'build/plates.json').read_text())
esc = html.escape
def plain(s):
    return html.unescape(re.sub('<[^>]*>', '', s)).strip()

def convert():
    s = subprocess.run(['pandoc','-f','markdown','-t','html5','--mathml','--wrap=none',str(root/'fractus-ii.md')],
        stdout=subprocess.PIPE,check=True,text=True).stdout
    assert 'class="math display"' not in s
    # Web controls which the print source represents with stills or captions.
    for key, snippet in plates.items():
        if key != 'old':
            pattern = r'<figure [^>]*"'+key+r'"[^>]*>.*?</figure>'
            s,n = re.subn(pattern,lambda m:snippet,s,flags=re.S)
            assert n==1, key
    # Keep historic links to paragraphs and the evidence disclosures.
    for target, phrase in {
        'mirror-fold':'The mirror fold.', 'julia-turnings-insert':'A slice through the turnings.',
        'julia-spin-insert':'Two kinds of rotation.', 'julia-generations-insert':'What recurs across the families?',
        'atlas-nucleon':'Compare valence quarks', 'atlas-glueballs':'Compare pure-gauge glueball',
        'atlas-hadron-spectrum':'Compare hadron masses', 'atlas-spectral-crossover':'Vary the box size',
        'fourth-charged-state':'A fourth charged state.', 'fourth-neutral-mode':'A fourth neutral mode.',
        'appendix-k-scope':'Scope and confidence.', 'decay-catalog-reference':'Decay inputs.',
        'appendix-c-15-depth':'Keeping both leanings open changes',
    }.items():
        point=s.find(phrase)
        if point<0: raise ValueError(phrase)
        start=s.rindex('<p>',0,point)
        s=s[:start]+'<p id="'+target+'">'+s[start+3:]
    for title,end,identity in [
        ('Draft evidence for D.30–D.32','<p><a href="#generations-insert">Three families','generation-selection-evidence'),
        ('Topic map and research evidence','</dl>','reactor-mixing-evidence'),
        ('How the curves were matched and what depth could mean','</section>',''),
        ('Which observables set the temperatures?','</section>',''),
        ('The two-term relation and its assumptions','</section>','')]:
        token='<p>'+title
        if token not in s: raise ValueError(token)
        p=s.index(token)
        q=s.index(end,p)+(5 if end=='</dl>' else 0)
        content=s[p+len(token):q]
        content=content[4:] if content.startswith('</p>') else '<p>'+content
        ident=(' id="'+identity+'"') if identity else ''
        s=s[:p]+'<details class="evidence"'+ident+'><summary>'+title+'</summary>'+content+'</details>\n'+s[q:]
    # Give the numbered research program short leaves without renumbering it.
    for count,marker,name in [
        (10,'<li><p><strong>Relate the leptons','Leptons and carriers'),
        (22,'<ol start="22"','Geometry and observation'),
        (30,'<li><div id="appendix-d-30"','What selects a family?'),
        (38,'<li><p><strong>The fourth color in the channel','Color and the seam'),
        (44,'<li><p><strong>The threes as symmetry','Symmetry and return')]:
        index=s.index(marker)
        s=s[:index]+('' if count==22 else '</ol>\n')+f'<h3 id="questions-{count}">D.{count} · {name}</h3>\n'+('' if count==22 else f'<ol start="{count}">\n')+s[index:]
    a,b=s.index('<h2 id="appendix-a-'),s.index('<h2 id="appendix-b-')
    def topic(m):
        label=m[1].rstrip('.')
        slug=re.sub('[^a-z0-9]+','-',label.lower()).strip('-')
        return f'<h3 id="terms-{slug}">{label}</h3>'
    s=s[:a]+re.sub(r'<p><strong>(On [^<]+)</strong></p>',topic,s[a:b])+s[b:]
    # Additional section titles in the long evidence entries.
    s=s.replace('<p><strong>How much of this am I making up?</strong>', '<p id="how-written"><strong>How much of this am I making up?</strong>')
    s=s.replace('<h1 id="part-i-the-essay">Part I: The essay</h1>\n','').replace(
        '<h2 id="a-shape-instead-of-a-stage">','<h2 id="a-shape-instead-of-a-stage"><span id="part-i-the-essay"></span>')
    s=s.replace('<h1 id="part-ii-technical-appendices">Part II: Technical appendices</h1>', '<h2 id="part-ii-technical-appendices">Technical appendices</h2>')
    s=s.replace('<p><strong>Thin and rich.</strong>', '<h3 id="thin-and-rich">Thin and rich</h3>\n<p>')
    s=s.replace('<p><strong>Heavy quarkonium, the strong-force atom.</strong>', '<h3 id="quarkonium">Heavy quarkonium, the strong-force atom</h3>\n<p>')
    s=s.replace('<figure id="julia-orbit-still"', '<h3 id="orbit-31">Follow a 31-step orbit</h3>\n<figure id="julia-orbit-still"')
    orbit=(root/'julia-orbit.html').read_text()
    lab=re.search(r'<section class="fractal-lab".*?</section>',orbit,re.S)[0]
    lab=lab[:lab.index('<p><a href="index.html#')]+'<p><a href="julia-orbit.html">Open the 3D view separately</a></p></section>'
    s=s.replace('<h3 id="one-charge-three-depths">',lab+'\n<h3 id="one-charge-three-depths">')
    s=s.replace('<p> The', '<p>The')
    return s

def plate(m):
    url,title=m.groups()
    label=esc(plain(title))
    return (f'<figure class="experiment"><figcaption><span>{title}</span><a href="{url}" target="_blank" rel="noopener">Open separately ↗</a></figcaption>'
            f'<iframe title="{label}" src="{url}" loading="lazy" allowfullscreen></iframe></figure>')

def paginate(s):
    s=re.sub(r'<p><a href="(assets/v9/[^"]+)">(Try [^<]+)</a></p>',plate,s)
    s=s[s.index('<h2 id="preface">'):]
    # Separate the substantive inserts from surrounding text. K is one section.
    marks=list(re.finditer(r'^<section [^>]*draft-insert[^>]*>|^<h[23] [^>]*id="[^"]+"[^>]*>.*?</h[23]>',s,re.M))
    starts=[]
    for m in marks:
        if s.rfind('<section',0,m.start())>s.rfind('</section>',0,m.start()) and not m[0].startswith('<section'): continue
        starts.append(m.start())
    story=[]
    for i,start in enumerate(starts):
        body=s[start:starts[i+1] if i+1<len(starts) else len(s)].strip()
        heading=re.search(r'<h([234])([^>]*)>(.*?)</h\1>',body,re.S)
        if not heading: raise ValueError(body[:110])
        name=plain(heading[3])
        slug=re.search(r'\bid="([^"]+)"',heading[2]) or re.search(r'\bid="([^"]+)"',body)
        slug=slug[1]
        page='index' if slug=='preface' else (slug if slug=='light' or slug.startswith('light-') or slug=='open-questions' else 'read-'+slug)
        if slug=='preface':
            body=body.replace('<h2 id="preface">Preface</h2>', '''<div id="preface" class="cover"><span class="micro" id="fractus-ii">Ridley DiSiena · Fractus-II</span>
            <h1 id="one-shape-folded-at-every-depth">One Shape, Folded<br>at Every Depth</h1>
            <p>A thought experiment on how a single folded geometry might give rise to forces, matter, spin, light, gravity, and the dark universe</p>
            <div class="read-next"><a class="start" href="read-a-shape-instead-of-a-stage.html">Begin the essay <b>→</b></a><a href="whats-new.html">What’s new in Version 9</a><a href="tour.html">Guided tour</a><a href="changes.html">Changes in Version 8</a></div></div>''')
            body=body.replace('<p id="how-written">','<details class="evidence" id="how-written"><summary>How much of this am I making up?</summary><p>').replace('<p><strong>How much of this am I making up?</strong> ','<p>')
            body=body.replace('<p>One habit of this document','</details><p>One habit of this document')
            name='One Shape, Folded at Every Depth'
        else:
            body=body[:heading.start()]+f'<h1{heading[2]}>{heading[3]}</h1>'+body[heading.end():]
        for cue,anchor in [('The getting there','getting-there'),('The recurring two','recurring-two'),
                            ('What holds, and for how long','what-holds'),('What might the shadow share?','sharing-motion')]:
            phrase='<p><strong>'+cue+'</strong>'
            if phrase in body:
                fragment=phrase+('</p>' if phrase+'</p>' in body else ' ')
                body=body.replace(fragment,'<h3 id="'+anchor+'">'+cue+'</h3>'+('' if fragment.endswith('</p>') else '<p>'))
        body=re.sub(r'<hr\s*/?>\s*$','',body)
        body=re.sub(r'<table([^>]*)>(.*?)</table>',r'<div class="tablewrap" tabindex="0" role="region" aria-label="Table"><table\1>\2</table></div>',body,flags=re.S)
        story.append(dict(slug=slug,file=page+'.html',name=name,body=body,main=heading[1]=='2'))
    return story

def menu(story,cur):
    parts=[]
    for j,item in enumerate(story):
        if item['main']:
            if j:parts.append('</div></details>')
            selected=item['group']==cur['group']
            parts.append('<details'+(' open' if selected else '')+'><summary>'+esc(item['name'])+'</summary><div>')
        aria=' aria-current="page"' if item==cur else ''
        label='Opening' if item['main'] else item['name']
        parts.append(f'<a{aria} href="{item["file"]}">{esc(label)}</a>')
        for anchor,label in re.findall(r'<h[34][^>]* id="([^"]+)"[^>]*>([^<]+)</h[34]>',item['body']):
            if anchor not in ('node-title','top-fold','direct-mirror'):
                parts.append(f'<a class="sub" href="{item["file"]}#{anchor}">{label}</a>')
    return ''.join(parts)+'</div></details>'

def render(story):
    owners={}
    for i,item in enumerate(story):
        if item['main']: group=i
        item['group']=group
        for key in re.findall(r'\bid="([^"]+)"',item['body']):
            if key in owners:raise ValueError('duplicate '+key)
            owners[key]=item['file']
    missing=set(plates['old'])-owners.keys()-{'content','toc','toc-list'}
    assert not missing,missing
    assert len(story)==len(set(p['file'] for p in story))
    (assets/'routes.js').write_text('const routes='+json.dumps(owners,ensure_ascii=False,indent=1)+';\n'+
        '''function followLegacyLink(){
  const id=decodeURIComponent(location.hash.slice(1));
  if(Object.hasOwn(routes,id)&&routes[id]!=="index.html") location.replace(routes[id]+location.hash);
}
followLegacyLink();
addEventListener('hashchange',followLegacyLink);
''')
    for i,item in enumerate(story):
        file=item['file']
        def rel(m):
            key=m[1]
            target=owners[key]
            return 'href="'+('' if target==file else target)+'#'+key+'"'
        body=re.sub(r'href="(?:index.html)?#([^"]+)"',rel,item['body'])
        parent=story[item['group']]
        def step(k,word):
            if not 0<=k<len(story):return '<span></span>'
            return f'<a href="{story[k]["file"]}"><small>{word}</small>{esc(story[k]["name"])}</a>'
        linkstyle='<link rel="stylesheet" href="assets/css/fractal-3d.css">' if 'fractal-lab' in body else ''
        scripts=[]
        for marker,js in [('id="node-plot"','reactor-node'),('data-cone=','visual-round'),('data-pole-plot','charged-threshold'),
                          ('id="neutral-still"','fourth-neutral'),('fractal-lab','fractal-3d/julia-orbit-data'),('fractal-lab','fractal-3d')]:
            if marker in body:scripts.append(js)
        if not i:scripts.append('v9/routes')
        scripts.append('v9/reader')
        js=''.join(f'<script defer src="assets/{name}.js"></script>' for name in scripts)
        name=esc(item['name'])
        side=menu(story,item)
        groupname=esc(parent['name']) if parent!=item else ('Preface' if not i else 'The essay' if i<next(j for j,p in enumerate(story) if p['slug']=='part-ii-technical-appendices') else 'Technical appendices')
        parts=[x for x in story if x['group']==item['group']]
        if len(parts)>1:
            groupname+=f' · {i-item["group"]+1} of {len(parts)}'
        if item['slug']=='light':
            body=body.replace('</h1>','</h1><canvas class="wave" width="1600" height="332" aria-label="Two illustrated wave trains approach the same open center"></canvas>',1)
        if item==parent and len(parts)>1:
            entries=''.join('<li><a href="'+x['file']+'">'+esc(x['name'])+'</a></li>' for x in parts[1:])
            body+='<nav class="subtopics" aria-label="In this section"><h2>In this section</h2><ol>'+entries+'</ol></nav>'
        nav=f'<nav class="turn" aria-label="Turn the page">{step(i-1,"← Previous")}{step(i+1,"Next →")}</nav>'
        quick=(f'<a href="{story[i-1]["file"]}" aria-label="Previous page">←</a>' if i else '')+ (f'<a href="{story[i+1]["file"]}" aria-label="Next page">→</a>' if i+1<len(story) else '')
        page=f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#0b0f19">
<title>{name} · Fractus-II · Version 9 draft</title>
<link rel="stylesheet" href="assets/css/manuscript-insert.css"><link rel="stylesheet" href="assets/css/visual-round.css">{linkstyle}
<link rel="stylesheet" href="assets/v9/reader.css">{js}</head>
<body><a href="#content" class="skip">Skip to the text</a>
<header class="bar"><a class="logo" href="index.html">Fractus<span> II</span></a><span class="edition">V9 · Draft</span>
<details id="toc"><summary>Contents</summary><nav id="toc-list" aria-label="Book sections">
<p><a href="whats-new.html">What’s new in Version 9</a><a href="tour.html">Guided tour</a><a href="open-questions.html">Open questions</a><a href="atlas.html">Atlas ↗</a></p>{side}</nav></details>
<nav class="arrows" aria-label="Reading progress">{quick}</nav></header>
<main id="content"><div class="folio"><a href="{parent['file']}">{groupname}</a><span>{i+1:02d} / {len(story)}</span></div>
<article>{body}</article>{nav}
<footer><p>Ridley DiSiena · Fractus-II · Version 9 public draft · 21 December 2026</p>
<p><a href="index.html#how-written">How we made this</a> · <a href="open-questions.html">Open questions</a> · <a href="fractus-ii.md">Source Markdown</a> · <a href="fractus-ii-text-only.md" download>Text-only Markdown</a> · <a href="NOTICE.html">Notice</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">Text CC BY-NC 4.0</a></p>
<p><a href="whats-new.html">What’s new in Version 9</a> · <a href="tour.html">Guided tour</a> · <a href="changes.html">Changes in Version 8</a> · <a href="fractus-ii.pdf">Version 8 PDF</a> · <a href="julia.html">Julia sets</a> · <a href="atlas.html">Atlas</a></p></footer></main>
</body></html>
'''
        (root/file).write_text(page)
    print(f'{len(story)} reading pages, {len(owners)} anchors, {sum(p["body"].count("<iframe") for p in story)} embedded experiments')
    return story

if __name__=='__main__':
    render(paginate(convert()))
