import json, sys, os
sys.path.insert(0, os.path.dirname(__file__))
from ring1 import R1
from ring2 import R2
from ring3 import R3
from ring4 import R4
REQ=["id","name","ring","category","threat","summary","pricing","funding","how_locke_wins","sources"]
allc=R1+R2+R3+R4
ids=set()
for c in allc:
    for k in REQ: assert k in c, (c.get("id"),k)
    assert c["id"] not in ids, c["id"]; ids.add(c["id"])
    c.setdefault("verified","2026-12-11"); c.setdefault("partner_potential","Low"); c.setdefault("short",c["name"])
out=os.path.join(os.path.dirname(__file__),"..","data","competitors.json")
json.dump({"competitors":allc},open(out,"w"),indent=1,ensure_ascii=False)
from collections import Counter
print(len(allc), Counter(c["ring"] for c in allc), Counter(c["threat"] for c in allc))
