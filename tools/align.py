"""Выравнивание предложений по паузам (без ASR).
usage: python3 tools/align.py voice.txt audio.mp3 out_sentences.ts [--thr -38] [--minpause 0.18]
"""
import sys, re, json, subprocess, numpy as np, argparse
ap=argparse.ArgumentParser(); ap.add_argument('txt'); ap.add_argument('audio'); ap.add_argument('out')
ap.add_argument('--thr',type=float,default=-38); ap.add_argument('--minpause',type=float,default=0.18)
a=ap.parse_args()

# --- предложения ---
raw=open(a.txt,encoding='utf-8').read().strip()
sents=[]  # (text, para_start)
for pi,para in enumerate(re.split(r'\n\s*\n',raw)):
    first=True
    for line in para.split('\n'):
        for s in re.split(r'(?<=[.!?…»])\s+(?=[«А-ЯЁA-Z—])',line.strip()):
            if s.strip(): sents.append((s.strip(), first and pi>0)); first=False
N=len(sents)
clean=lambda s: re.sub(r'[^\wё]','',s.replace('́',''))
chars=np.array([len(clean(s))+3 for s,_ in sents],float)

# --- RMS 10 мс ---
pcm=subprocess.run(['ffmpeg','-v','error','-i',a.audio,'-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout
x=np.frombuffer(pcm,np.int16).astype(float)/32768; h=160; n=len(x)//h
db=20*np.log10(np.sqrt((x[:n*h].reshape(n,h)**2).mean(1))+1e-9)
T=n*0.01; quiet=db<a.thr
pauses=[]; i=0
while i<n:
    if quiet[i]:
        j=i
        while j<n and quiet[j]: j+=1
        if (j-i)*0.01>=a.minpause and i>0 and j<n: pauses.append((i*0.01,j*0.01))
        i=j
    else: i+=1
s0=np.argmax(~quiet)*0.01; e0=(n-np.argmax(~quiet[::-1]))*0.01
# слабые кандидаты: короткие провалы < -32 дБ от 0.08 с (ИИ-голос иногда почти не делает паузу)
strong=list(pauses); q2=db<-32; i=0; weak=[]
while i<n:
    if q2[i]:
        j=i
        while j<n and q2[j]: j+=1
        if 0.08<=(j-i)*0.01 and i>0 and j<n and not any(a0<=i*0.01<b0 or a0<j*0.01<=b0 for a0,b0 in strong):
            weak.append((i*0.01,j*0.01))
        i=j
    else: i+=1
pauses=sorted(strong+weak); isweak=np.array([p in weak for p in pauses])
P=len(pauses); ps=np.array([p[0] for p in pauses]); pe=np.array([p[1] for p in pauses]); pl=pe-ps

# --- DP: предложение k заканчивается на паузе j ---
def solve(rate):
    INF=1e18; cost=np.full((N,P+1),INF); back=np.zeros((N,P+1),int)
    # индекс P = конец файла (только для последнего)
    starts=np.concatenate([[s0],pe]); ends=np.concatenate([ps,[e0]])
    def seg(k,jprev,j):
        st=s0 if jprev<0 else pe[jprev]; en=e0 if j==P else ps[j]
        d=en-st
        if d<=0.15: return INF
        c=6*np.log(d/(BASE+chars[k]*rate))**2
        if j<P and isweak[j]: c+=1.2
        if j<P:
            bonus=min(pl[j],1.5)
            nxt_para = k+1<N and sents[k+1][1]
            c-= (3.0 if nxt_para else 1.5)*bonus
            if nxt_para and pl[j]<0.45: c+=2
        return c
    for j in range(P):
        cost[0,j]=seg(0,-1,j)
    for k in range(1,N):
        last = k==N-1
        js = [P] if last else range(P)
        for j in js:
            lo=0; best=INF; bi=-1
            for jp in range(max(0,(j if j<P else P)-90), j if j<P else P):
                if cost[k-1,jp]>=INF: continue
                v=cost[k-1,jp]+seg(k,jp,j)
                if v<best: best=v; bi=jp
            cost[k,j]=best; back[k,j]=bi
    path=[P]
    for k in range(N-1,0,-1): path.append(back[k,path[-1]])
    path=path[::-1]
    out=[]
    for k in range(N):
        jp=path[k-1] if k>0 else -1; j=path[k]
        st=s0 if jp<0 else pe[jp]; en=e0 if j==P else ps[j]
        out.append((st,en))
    return out,cost[N-1,P]
BASE=0.30
rate=(e0-s0-BASE*N)/chars.sum()
for it in range(3):
    out,c=solve(rate)
    rate=(sum(e-s for s,e in out)-BASE*N)/chars.sum()
# --- проверки ---
ratios=[(e-s)/(BASE+chars[k]*rate) for k,(s,e) in enumerate(out)]
print(f'audio {T:.2f}s speech {s0:.2f}-{e0:.2f}  pauses {len(strong)}+{len(weak)} weak  sentences {N}  rate {1/rate:.1f} симв/с  cost {c:.1f}')
for k,r in enumerate(ratios):
    if r<0.55 or r>1.8: print(f'  ⚠ #{k} ratio {r:.2f} {out[k][0]:.2f}-{out[k][1]:.2f}: {sents[k][0][:60]}')
with open(a.out,'w',encoding='utf-8') as f:
    f.write('// автогенерация tools/align.py — паузный метод. start/end в секундах.\n')
    f.write('export type Sentence = {i:number; start:number; end:number; text:string; para:boolean};\n')
    f.write(f'export const AUDIO_DURATION = {T:.3f};\n')
    f.write('export const sentences: Sentence[] = [\n')
    for k,((s,e),(t,p)) in enumerate(zip(out,sents)):
        f.write(f'  {{i:{k}, start:{s:.2f}, end:{e:.2f}, para:{str(p).lower()}, text:{json.dumps(t.replace(chr(0x301),""),ensure_ascii=False)}}},\n')
    f.write('];\n')
json.dump({'pauses':pauses,'out':out,'ratios':ratios},open(a.out+'.debug.json','w'))
