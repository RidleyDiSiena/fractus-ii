from pathlib import Path
import json,re,subprocess,collections,html
src=Path(__file__).resolve().parents[1]/'fractus-ii.md'
dst=src.with_name(src.stem+'-text-only.md')
s=src.read_text().split('## List of figures')[0]
lines=s.splitlines()
def edit(i,old,new=''):
 assert old in lines[i-1], (i,old)
 lines[i-1]=lines[i-1].replace(old,new)
edit(124,'Watch just one dashed link on each side. They brighten together, all the way from the coarsest view to the finest.', 'The relative response of a single link agrees on both circles at every resolution.')
edit(242,' In the drawing, a dashed mark above the hinge shows where a charged particle below would land in a perfect reflection. It marks a position on the mass ladder.')
edit(408,'Keep the opening setting of','Start with')
edit(412,'At the bottom of the picture the three','The three charged leptons')
edit(597,'left edge of the picture','left edge of the box')
edit(601,'This is a drawing to distinguish two questions. ')
edit(651,'[quaternion lab](julia.html#quaternion)','quaternion model')
edit(798,'Drag the [quaternion volume](julia.html#rotation) and the camera moves around a fixed computed field.', 'A change of viewpoint leaves a computed quaternion field fixed.')
edit(798,'The lab gives us a volume we can inspect from any angle. ')
edit(892,"*Illustration.* Stop where the drawing runs out. We'd have to earn that frame. ")
edit(908,'Reveal the middle if it is hidden. The two drawings at the top are contributions to one quantum calculation. The line joining the vertices represents a virtual electron.', 'At leading order two contributions enter the same quantum calculation. In each, a virtual electron connects the interaction vertices.')
edit(920,'Follow the whole drawing','Sample the wave along its length at one instant')
edit(920,'Nothing in the drawing','Neither description')
edit(922,'Try scene 7. ')
edit(924,'In scenes 4 to 6, stop halfway. ')
edit(924,'[the calculation](assets/v9/light/waves/index.html#chances)','the calculation')
edit(938,'Farther up the graph','At higher energy')
edit(940,'The plots use','These results use')
edit(968,'Instead of counting colors along a rim','Instead of counting turns of phase along a rim')
edit(968,'[Follow the flux through the bubbles](assets/v9/light/turns/index.html#charges). In that drawing','In this comparison')
edit(990,'[first droplet experiment](assets/v9/light/droplet/index.html#escape)','first droplet experiment')
edit(1060,' [Try the two axes separately](assets/v9/light/spin-lab.html).')
edit(1072,'In the 175-degree example the two large arrows','When two photons leave 175 degrees apart, the two large arrows')
edit(1072,'Each drawing','Each arrangement')
edit(1092,'Even the little gold arrow in the last picture','Even the lowest-energy photon in the 175-degree example')
edit(1098,'turn both white hands, one each way. They mark directions in the model.', 'rotate the two local frames in opposite directions. These frames specify orientations in the model.')
edit(1246,' Try that on the last plate.')
edit(1256,'Go back to the muon plate and follow the gold line. ')
edit(1282,'The sliders show a calculation, with no fit to the apparatus.', 'We calculated these predictions without fitting them to the apparatus.')
edit(1437,'[Julia atlas](julia.html#atlas)','Julia model')
edit(1437,'The top-quark picture is reproduced exactly when its parameter is assigned using mass alone.', 'Using mass alone reproduces the top-quark pattern exactly. Its orbit approaches a fixed point.')
edit(1437,' [See the slice and basin controls](julia-basin-volume.html#basin-robustness).')
edit(1437,' [Compare the 31-step window on two imaginary slices](julia-slice.html).')
edit(1464,'The top trace comes back toward its starting pattern. Now read the work done on the twist below it.', 'The field comes back toward its starting pattern. What happened to the energy of the twist?')
edit(2327,'Keeping both leanings','[]{#appendix-c-15-depth}Keeping both leanings')
edit(324,'Topic map','[]{#reactor-mixing-evidence}Topic map')
edit(2458,'Draft evidence','[]{#generation-selection-evidence}Draft evidence')
for i,line in enumerate(lines):
 if line.startswith('[Try '):lines[i]=''
for i,v in {
900:'Keep both photon energies fixed and compare collision angles of 90° and 120°.',
948:"**Illustration and calculation in a different field.** We've exchanged the electric and magnetic fields for a single complex number at each place. On a little circle round one zero, the phase makes a full turn. Go the same way round the other zero and the phase turns the opposite way. At either zero the phase itself is undefined.",
978:'Compare two preparations with the same central loops and different surrounding fields.',
1050:"In the simplest quantum calculation, each fresh sample gives two possible positions on opposite sides of the common center. There is no preferred direction. Connect successive samples and we'd invent a journey between different trials.",
1058:'Now turn the common measurement axis through 90 degrees.',
1100:'Set the relative angle to 90 degrees and exchange the two orientations.',
1278:'Take electrons at 80% of the maximum energy.',
}.items():lines[i-1]=v
edit(954,'The fractal in this picture', 'The fractal we computed')
edit(956,'The color study','The phase-winding study')
edit(982,'two marks came back','two windings came back')
edit(982,'the marks returned','the windings returned')
edit(998,'the bright outlines meet','the boundaries we chose for the two pulses meet')
edit(1000,'Change the brightness level that defines the outline','Change the threshold that defines each boundary')
edit(1000,'That line on the screen','That choice of boundary')
edit(1072,'Lay the arrows tip to tail.', 'Represent each photon’s momentum by an arrow and lay the arrows tip to tail.')
s='\n'.join(lines)
figs={
444:'For example, if the orientation makes one full positive turn on a trip around a loop, the winding number is +1. Smoothly deforming the loop preserves that count as long as the orientation stays well defined throughout the deformation.',
708:'Take the same incident light rays and change to a frame moving at 0.7 times the speed of light. Aberration concentrates their apparent directions toward the direction of motion.',
1828:'See [Chandra’s account of the Bullet Cluster](https://www.chandra.harvard.edu/graphics/resources/handouts/lithos/bullet_lithos.pdf) for an example.',
1845:'[NASA LAMBDA](https://lambda.gsfc.nasa.gov/education/lambda_graphics/more/tt_spectrum_source.html) provides the Planck 2018 temperature power measurements, grouped into bins with uncertainties.',
250:'The two benchmark branches are the top fold (−++) and the direct mirror (+++). The heavy partners in this comparison are hypothetical.',
303:'##### Moving the weak contact across the node {#node-diagram}\n\nA centered contact gives zero overlap. Moving it 30° to the right gives +0.253, and moving it 30° left gives −0.253 in the chosen sign convention. These are model amplitudes for a normalized cosine contact with mode 3. Converting them to a reactor angle would require the physical weak currents and their normalization.',
1417:'At about 494 km/GeV in the two-pin loop, the fourth mode’s distinct phase changes electron survival by less than one percentage point and lowers third-family survival by about 9–13 points. The model gives the mode no decay lifetime.',
1706:'The archived inclusive tau decay shares are about 64.8% hadronic, 17.4% muonic and 17.8% electronic. Every branch carries a tau-flavor neutrino or antineutrino. Each leptonic branch also carries the light lepton’s neutral partner. The channel shares are inputs.'}
s,n=re.subn(r'<figure\b.*?</figure>',lambda m:figs.get(m.string[:m.start()].count('\n')+1,''),s,flags=re.S)
assert n==57
s=s.replace('Displaced-node diagram','Displaced-node example')
s=re.sub(r'\[[^]\n]+\]\((?:atlas\.html|qcd(?:-boundry)?/|double-cone\.html|mirror-fold/|fourth-neutral\.html|julia\.html|assets/)[^)]*\)(?:\{[^}]*\})?', '',s)
s=re.sub(r'(?m)^([ \t]*) · | · *$| +$ ',r'\1',s)
s=re.sub(r'(?m)[ \t]+$','',s)
def pandoc(x,a,b):
 return subprocess.run(['pandoc','-f',a,'-t',b,'--wrap=none','--markdown-headings=atx'],input=x,text=True,capture_output=True,check=True).stdout
def walk(x):
 if isinstance(x,dict):
  if 't' in x:yield x
  for v in x.values():yield from walk(v)
 if isinstance(x,list):
  for y in x:yield from walk(y)
doc=json.loads(pandoc(s,'markdown','json'))
orig=json.loads(pandoc(src.read_text().split('## List of figures')[0],'markdown','json'))
def stat(d):return collections.Counter(i['t'] for i in walk(d))
heads=[]
def anchor(k,mode='Block'):
 return [{'t':'Raw'+mode,'c':['html','<a id="f-'+k+'"></a>']}] if k else []
def clean(seq):
 out=[]
 for item in seq:
  if isinstance(item,list):out.append(clean(item));continue
  if not isinstance(item,dict) or not isinstance(item.get('c'),list):out.append(item);continue
  t=item['t'];c=item['c']
  if t=='Header':
   k=c[1][0]
   title=pandoc(json.dumps(dict(doc,blocks=[{'t':'Plain','c':c[2]}])),'json','plain').strip() if c[0]<=2 or k=='open-questions' else ''
   heads.append((c[0],title,k))
   out.extend(anchor(k));c[1]=['',[],[]]
  if t in ('Div','Span'):
   out.extend(anchor(c[0][0],'Block' if t=='Div' else 'Inline'))
   out.extend(clean(c[1]));continue
  if t=='Link':
   c[0]=['',[],[]];u=c[2][0]
   if u.startswith('#'):c[2][0]='#f-'+u[1:]
   elif u.startswith(('availability.html','evidence/')):c[2][0]='https://ridleydisiena.github.io/fractus-ii/'+u
   elif not u.startswith(('http:','https:')):print('LOCAL',u)
  item['c']=clean(c)
  out.append(item)
 return out
doc['blocks']=clean(doc['blocks'])
fmt='gfm-tex_math_gfm+tex_math_dollars'
md=pandoc(json.dumps(doc),'json',fmt)
toc=['## Contents','']
for level,title,k in heads:
 if title and title!='Fractus-II':
  link='['+title+'](#f-'+k+')'
  if level==1:toc+=['','**'+link+'**','']
  else:toc+=['- '+link]
md=md.replace('<a id="f-preface">','\n'.join(toc)+'\n\n---\n\n<a id="f-preface">',1)
md=md.replace('Version 9 · Public draft · December 21, 2026*','Version 9 · Public draft · December 21, 2026*\n\n*Text-only edition. The essay and appendices include the equations, tables and references. Selected demonstrations are described in words.*',1)
md=re.sub('\n\n\n+','\n\n',md)

parsed=json.loads(pandoc(md,fmt,'json'))
ids=re.findall(r'<a id="([^"]+)"',md)
links=[x['c'][2][0] for x in walk(parsed) if x['t']=='Link']
print('missing',set(u[1:] for u in links if u.startswith('#'))-set(ids),'dupes',len(ids)-len(set(ids)))
for d in (orig,doc,parsed):
 print({k:v for k,v in stat(d).items() if k in ['Table','Math','Header','OrderedList','Link','Image','RawBlock','RawInline','DefinitionList','CodeBlock','Code']})
print(len(md.split()),dst)


def math(d):return [x['c'] for x in walk(d) if x['t']=='Math']
def nums(d):return [(x['c'][0][0],len(x['c'][1])) for x in walk(d) if x['t']=='OrderedList']
urls={x['c'][2][0] for x in walk(orig) if x['t']=='Link' and x['c'][2][0].startswith('http')}
missing=urls-set(links)
print('external omitted',missing,'numbering',nums(orig),nums(parsed),'math changes',sum(a!=b for a,b in zip(math(orig),math(parsed))))
print('missing local source files',[u for u in links if u.startswith('https://ridleydisiena.github.io/fractus-ii/') and not (src.parent/u.split('/fractus-ii/')[1].split('#')[0]).is_file()])
for a,b in [(a,b) for a,b in zip(math(orig),math(parsed)) if a!=b][:2]:print(str(a)[:220],str(b)[:220])
print('graphics',re.findall(r'!\[|<img|<figure|<iframe|<video|<svg|<canvas|\bassets/|\.png\b|\.jpg\b|\.mp4\b',md))

assert not missing and nums(orig)==nums(parsed) and math(orig)==math(parsed)
assert stat(orig)['Table']==stat(parsed)['Table']==16
assert not (set(u[1:] for u in links if u.startswith('#'))-set(ids)) and len(ids)==len(set(ids))
assert not re.search(r'!\[|<img|<figure|<iframe|<video|<svg|<canvas|\bassets/|\.png\b|\.jpg\b|\.mp4\b',md)
dst.write_text(md)
