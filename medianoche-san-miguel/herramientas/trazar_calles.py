import cv2,numpy as np,json
D='/tmp/claude-tool-results/763178ae-6583-5fe0-bc10-ded06fd2de68/'
A=cv2.imread(D+'mcp-remote-browser-blob-1798419591970-0q7xie-ddee9b6d.jpg');B=cv2.imread(D+'mcp-remote-browser-blob-1798419594953-ome41d-cbe2d0f8.jpg')
print(A.shape)
# stitch: origin offset (200,140)
W=np.full((1100,1560,3),128,np.uint8);W[130:130+893-52+0,200-168:200-168+1310]=0
oy,ox=130,200
by,bx=oy-121,ox-168
W[by+97:by+876,bx:bx+1312]=B[97:876,0:1312]; W[by+52:by+97,bx+318:bx+1312]=B[52:97,318:1312]
W[oy+97:oy+860,ox:ox+1312]=A[97:860,0:1312]
cv2.imwrite('w.png',W)
G={0:[None,(807,-31),(917,67),(1003,143),(1095,228),(1190,310),(1285,395),None],
1:[(597,-56),(722,45),(841,152),(922,232),(1018,312),(1112,393),(1207,475),(1302,558)],
2:[(514,37),(635,144),(755,250),(838,322),(935,405),(1030,490),(1125,570),(1220,655)],
3:[(452,109),(572,204),(695,319),(778,392),(868,470),(965,557),(1065,640),(1160,727)],
4:[(389,181),(508,285),(630,394),(713,468),(800,545),(905,636),(1001,718),(1091,803)],
5:[(319,259),(438,363),(561,474),(643,547),(735,628),(832,716),(928,800),(1020,880)],
6:[(262,325),(370,430),(497,545),(590,610),(690,690),None,None,None],
7:[(205,393),(315,497),(440,600),(540,680),(618,768),None,None,None],
8:[(112,496),(231,603),(351,710),(447,766),(540,850),None,None,None],
9:[(28,600),(148,700),(267,803),(350,870),None,None,None,None]}
h=W.astype(int);b,g,r=h[...,0],h[...,1],h[...,2]
m=((b>248)&(g>248)&(r>248))|((abs(r-252)<6)&(abs(g-214)<8)&(abs(b-164)<12))|((abs(r-247)<6)&(abs(g-250)<6)&(abs(b-191)<12))
m=cv2.blur(m.astype(np.float32),(3,3))
cv2.imwrite('m.png',(m*255).astype(np.uint8))
def seg(p,q):
    n=40;t=np.linspace(.12,.88,n);x=p[0]+(q[0]-p[0])*t+ox;y=p[1]+(q[1]-p[1])*t+oy
    x=np.clip(x,0,1559).astype(int);y=np.clip(y,0,1099).astype(int);return m[y,x].mean()
P={(a,b):list(p) for b,row in G.items() for a,p in enumerate(row) if p}
def nb(k):
    a,b=k
    for q in((a-1,b),(a+1,b),(a,b-1),(a,b+1)):
        if q in P and not ({b,q[1]}=={6,7}): yield q
for it in range(6):
  for k in P:
    p0=P[k];best=(-1,p0)
    for dx in range(-9,10,1):
      for dy in range(-9,10,1):
        p=(p0[0]+dx,p0[1]+dy);s=sum(seg(p,P[q]) for q in nb(k))-.002*(abs(dx)+abs(dy))
        if s>best[0]: best=(s,p)
    P[k]=list(best[1])
o=W.copy()
for k in P:
  p=P[k]
  for q in nb(k): cv2.line(o,(p[0]+ox,p[1]+oy),(P[q][0]+ox,P[q][1]+oy),(255,0,0),1)
  cv2.circle(o,(p[0]+ox,p[1]+oy),4,(0,0,255),-1);cv2.putText(o,'%d,%d'%k,(p[0]+ox+5,p[1]+oy),0,.45,(0,0,255),1)
cv2.imwrite('o.png',o)
json.dump({'%d,%d'%k:v for k,v in P.items()},open('p.json','w'))
print(json.dumps({'%d,%d'%k:v for k,v in P.items()}))
print({k:round(sum(seg(P[k],P[q]) for q in nb(k))/len(list(nb(k))),2) for k in P})
