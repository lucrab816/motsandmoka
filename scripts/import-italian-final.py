"""Build the separate KELLY supplement from Final v1.0, using manifest only as a checksum and transfer ledger."""
import json,re,zipfile,hashlib,sys,collections
from pathlib import Path
z=zipfile.ZipFile(sys.argv[1])
m=json.loads(z.read('manifest.json'))
files=sorted(i for i in z.namelist() if re.fullmatch(r'batches/[^/]+\.json',i))
assert len(files)==17 and set(files)=={b['file'] for b in m['batches']}
cards=[]
for b in m['batches']:
 data=z.read(b['file'])
 assert hashlib.sha256(data).hexdigest()==b['sha256']
 batch=json.loads(data)
 assert len(batch)==b['count'] and all(x['level']==b['level'] for x in batch)
 cards.extend(batch)
by_id={x['id']:x for x in cards}
assert len(cards)==len(by_id)==len({x['sourceRow'] for x in cards})==1462
assert collections.Counter(x['level'] for x in cards)==dict(A1=96,A2=502,B1=460,B2=335,C1=69)
for c in cards:
 assert all(str(c[k]).strip() for k in 'id sourceRow lemma pos level term ipa meaningZh meaningEn example exampleZh exampleEn cloze clozeAnswer'.split()) and 'note' in c
 assert c['id']=='it-kelly-'+str(c['sourceRow'])
 assert (c['gender'] in ['m','f','m/f'] if c['pos']=='n' else not c['gender'])
 assert c['cloze'].count('___')==1 and c['cloze'].replace('___',c['clozeAnswer'])==c['example']
t=m['transfer_records']
assert len({r['id'] for r in t})==232 and all(by_id[r['id']]['level']==r['targetLevel'] for r in t)
print(collections.Counter(r['targetLevel'] for r in t))
header="""// KELLY project, Kilgarriff et al. (2014) https://ssharoff.github.io/kelly/
// CC BY-NC-SA 2.0 https://creativecommons.org/licenses/by-nc-sa/2.0/
// Mots & Moka Final v1.0: adapted selection, CEFR levels, glosses, cloze exercises and examples.
const italianSupplement = [
"""
Path('italian-supplement.js').write_text(header+',\n'.join(json.dumps(x,ensure_ascii=False,separators=(',',':')) for x in cards)+'\n];\n')
