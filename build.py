import json,re,subprocess
d='/home/claude/cami/'
def mincss(c):
    c=re.sub(r'/\*.*?\*/','',c,flags=re.S)
    c=re.sub(r'\s*\n\s*',' ',c)
    c=re.sub(r'\s*([{};,>])\s*',r'\1',c)
    return c.replace(';}','}')
def proc(s):
    a=s.find('var css = `')
    if a<0: return s
    a+=len('var css = `'); b=s.index('`',a)
    parts=re.split(r'(\$\{[A-Za-z_]+\})',s[a:b])
    return s[:a]+''.join(p if p.startswith('${') else mincss(p) for p in parts).strip()+s[b:]
wm=re.sub(r'>\s+<','><',open(d+'lari-wm.svg').read()).strip()
out='window.__lariWM='+json.dumps(wm)+';\n'
for p in ['header.js','header-addon.js','footer.js','home.js','sections.js','pages.js','catalog.js','product.js','misc.js']:
    out+='try{\n'+proc(open(d+p).read())+'\n}catch(e){console.warn("cbc:'+p+'",e)}\n'
out+='document.documentElement.classList.add("cbc-ok");\n'
open('/tmp/bundle.js','w').write(out)
subprocess.run(['terser','/tmp/bundle.js','-c','-m','--comments','false','-o',d+'dist/cami.min.js'],check=True)
