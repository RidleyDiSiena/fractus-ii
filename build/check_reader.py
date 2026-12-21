"""Offline checks for the Version 9 reader. Requires Python 3, Pandoc, Node."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit,unquote
import re,sys,subprocess,collections,json
from reader import root, plates, paginate, convert
from functools import lru_cache

class Inspect(HTMLParser):
    def __init__(self,p):
        super().__init__()
        self.anchors=set()
        self.duplicates=set()
        self.refs=[]
        self.stack=[]
        self.path=p
        self.errors=[]
        self.script=False
        self.code=[]
        self.aria=[]
        self.feed(p.read_text())
        self.close()
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=='script':
            self.script=a.get('type','') in ('','text/javascript','module')
        if 'id' in a:
            if a['id'] in self.anchors:self.duplicates.add(a['id'])
            self.anchors.add(a['id'])
        for k in ['href','src','poster']:
            if a.get(k):self.refs.append(a[k])
        for k in ['aria-labelledby','aria-describedby','for','aria-controls']:
            if k in a:self.aria+=a[k].split()
        if tag=='iframe':assert a.get('title') and a.get('loading')=='lazy'
        if tag not in 'br hr source track meta link img input wbr col base area embed param'.split():self.stack.append(tag)
    def handle_data(self,t):
        if self.script and t.strip(): self.code.append(t)
    def handle_endtag(self,tag):
        if tag in {'br','img','col','hr','input','wbr','source','meta','link'}:return
        if tag=='script':self.script=False
        if self.stack and self.stack[-1]==tag:self.stack.pop()
        else:self.errors.append((self.getpos()[0],tag,self.stack[-2:]))
@lru_cache(None)
def parse(p):
    return Inspect(p)
story=paginate(convert())
pages=[root/p['file'] for p in story]
labs=list((root/'assets/v9').rglob('*.html'))
routes=json.loads((root/'assets/v9/routes.js').read_text().split('=',1)[1].split(';\n',1)[0])
issues=set()
external=set()
tot=0
scripts=set()
dynamic=set()
# Hash names switched by the embedded studies, not document IDs.
states={'electron-map':['chiral','chirality','spin','fields','moment','force'],'index.html':['blank'],'waves':['pair','chances','rotating-pair','superposition'],
'storyboard':[str(i) for i in range(1,9)],'turns':['interference','julia','flux','charges','curl','light'],
'one-loop':['join','front','flux','circle','history'],'loop-dynamics':['crossings','background','energy'],
'birth':['meet','carry','pinch','spin'],'droplet':['escape','bridge','turn','ring'],
'curled':['curls','pair'],'orientation':['orbit','radial','cloud','survival','exchange','flip','loss','transfer','signs','momentum'],
'current':['flow'],'compactness':['balance']}
for i,p in enumerate(pages+labs+[root/'whats-new.html',root/'tour.html']):
    v=parse(p)
    name=p.relative_to(root)
    if p in (root/'tour.html',root/'whats-new.html') or p.parent==root/'assets/v9/light/orientation':
        assert not v.duplicates,(name,v.duplicates)
        assert not v.errors and not v.stack,(name,v.errors,v.stack)
        assert set(v.aria)<=v.anchors, (name, set(v.aria)-v.anchors)
    if p in pages or p==root/'whats-new.html':
        data=p.read_text()
        assert 'content="#0d0716"' in data
        assert all(font in data for font in ('Antonio:wght','Figtree:ital','JetBrains+Mono:wght'))
        assert data.index('assets/css/style.css') < data.index('assets/v9/reader.css')
        assert 'assets/figures/v7/frames.css' in v.refs
        assert all(data.count(tag)==1 for tag in (
            '<div class="frame">','<aside class="rail">','<div class="elbow">',
            '<nav class="pills"','<details class="toc" id="toc">','<ol id="toc-list">',
            '<div class="rail-foot">','<main id="content" class="page">','<footer class="foot">'))
        assert 'class="bar"' not in data
        contents=data.split('<ol id="toc-list">')[1].split('</ol>')[0]
        assert contents.count('aria-current="page"')==1
        assert 'here" aria-current="page" href="'+p.name+'"' in contents
        assert re.findall(r'href="([^"#]+)"',contents)==['whats-new.html']+[q.name for q in pages]
        if p==pages[0]:
            assert '<main id="content" class="page">\n<h1 id="fractus-ii">Fractus-II</h1>\n<h3' in data
            assert '<h2 id="preface">Preface</h2>' in data
    if p in pages:
        assert not v.duplicates,(name,v.duplicates)
        if v.errors or v.stack:issues.add((str(name),'structure',str((v.errors[:3],v.stack[-6:]))))
        data=p.read_text()
        assert '<meta name="viewport"' in data and 'aria-current="page" href="'+p.name+'"' in data
        turn=data.split('<nav class="turn"')[1].split('</nav>')[0]
        if i:assert pages[i-1].name in turn
        if i<len(pages)-1:assert pages[i+1].name in turn
        for target in set(v.aria)-v.anchors:issues.add((str(name),'label',target))
        assert data.count('<h1')==1 and data.count('<iframe')<=2
        assert 'class="math display"' not in data
    for ref in v.refs:
        url=urlsplit(ref)
        if url.scheme in ('https','http','mailto','blob','data'):
            if url.scheme in ('https','http'):external.add(ref)
            continue
        dest=(p.parent/unquote(url.path)).resolve() if url.path else p
        if dest.is_dir():dest=dest/'index.html'
        if not dest.is_file() or not dest.is_relative_to(root):
            issues.add((str(name),'missing',ref))
            continue
        tot+=1
        if dest.suffix=='.js':scripts.add(dest)
        key=unquote(url.fragment)
        if key and dest.suffix=='.html' and key not in parse(dest).anchors:
            if dest==root/'index.html' and key in routes:continue
            if key in states.get(dest.parent.name,[]) or (dest==root/'assets/v9/light/index.html' and key=='blank'):
                dynamic.add(ref)
            else:issues.add((str(name),'fragment',ref))
    if re.search(r'/Users/|fractus-private|codex://|file://|01a2[0-9a-f]{4}-',p.read_text()):issues.add((str(name),'private',''))
for key in plates['old']:
    assert key in parse(root/'index.html').anchors or key in parse(root/routes[key]).anchors
for id,page in routes.items():assert id in parse(root/page).anchors
scripts.update((root/'assets/v9').rglob('*.js'))
check='const fs=require("fs"),vm=require("vm"); for(const file of process.argv.slice(1))new vm.Script(fs.readFileSync(file,"utf8"),{filename:file}); for(const [n,s] of JSON.parse(fs.readFileSync(0,"utf8")))new vm.Script(s,{filename:n});'
inline=[(p.name,s) for p in pages+labs for s in parse(p).code]
subprocess.run(['node','-e',check,*sorted(map(str,scripts))],input=json.dumps(inline),check=True,text=True)
print(f'{len(pages)} pages · {len(labs)} standalone labs · {tot} local references · {len(routes)} routed anchors · {len(plates["old"])} previous IDs retained')
print(f'{len(dynamic)} unique script-controlled links · {len(scripts)} script files and {len(inline)} inline scripts parsed · {len(external)} external URLs inventoried, outside offline checks')
for x in sorted(issues)[:30]:print(*x)
if issues:sys.exit(f'{len(issues)} problems')
print('Reader checks passed')
