// رسوم القصص: كل مشهد دالة تعيد SVG بمقاس 400×300
const C={ink:'#1d2f5c',skin:'#e9b48a',skin2:'#d99a6c',hair:'#2a1c1a',teal:'#12807a',sun:'#ffc53d',berry:'#d13b5c',sky:'#9fd3dc',mud:'#d9a066',mudD:'#b87a43',palm:'#3f8f4f',white:'#fff',lilac:'#b9a5dc'};
const g=(x,y,s,c,cls='')=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="${cls}">${c}</g></g>`;
const R=(x,y,w,h,f,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const O=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const P=(d,f,s='none',w=0)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const L=(d,s=C.ink,w=2.5)=>P(d,'none',s,w);

function face(m){
  const eye=m==='sleep'||m==='calm'?L('M-11-1q4 4 8 0M3-1q4 4 8 0'):O(-7,-1,2.6,C.ink)+O(7,-1,2.6,C.ink);
  const mouth={smile:L('M-7 7q7 8 14 0'),calm:L('M-5 8q5 4 10 0'),sleep:L('M-3 9h6'),sad:L('M-6 11q6-6 12 0'),angry:L('M-6 11q6-5 12 0'),oh:O(0,10,3.5,C.ink),
    laugh:P('M-8 6h16q-1 9-8 9t-8-9z',C.berry)}[m]||'';
  const brow=m==='angry'?L('M-12-9l9 4M12-9l-9 4',C.ink,3):m==='sad'?L('M-12-6l8-3M12-6l-8-3'):'';
  const cheek=`<g opacity=".45">${O(-13,6,4,C.berry)}${O(13,6,4,C.berry)}</g>`;
  return cheek+eye+mouth+brow;
}
// a1,a2: زاوية الذراعين (0 للأسفل، موجبة للخارج)
function person(x,y,s,{who='mohsin',m='smile',a1=20,a2=20,h1='',h2='',sit=0}={}){
  const D={mohsin:C.teal,saleh:C.sun,mohammed:C.berry,mom:'#6a4c93',dad:C.white}[who];
  const baby=who==='mohammed',adult=who==='mom'||who==='dad';
  const arm=(sx,a,h)=>`<g transform="translate(${sx} -52) rotate(${sx<0?a:-a})">${L('M0 0V24',D,10)}${O(0,29,5.5,C.skin)}${h?`<g transform="translate(0 30) rotate(${sx<0?-a:a})">${h}</g>`:''}</g>`;
  const long=adult?-3:-16;
  const legs=sit?P('M-20-10q20-14 40 0q4 10-6 10h-28q-10 0-6-10z',C.ink):adult?P('M-12 0h9M3 0h9',C.ink,C.ink,6):L('M-7-18V-3M7-18V-3',C.ink,9)+L('M-9-1h5M6-1h5',C.berry,6);
  const body=P(`M-14-58q14-7 28 0L${adult?21:18} ${sit?-6:long}H${adult?-21:-18}z`,D,who==='dad'?'#c9d6e2':'none',1.5);
  let head;
  if(who==='mom') head=P('M0-104q27 0 26 30 0 18 6 26-32 12-64 0 6-8 6-26-1-30 26-30z','#8d6cc0')+`<ellipse cx="0" cy="-77" rx="17" ry="19" fill="${C.skin}"/>`;
  else if(who==='dad') head=P('M-24-76q-2-28 24-28t24 28l4 26-12 2-2-26h-28l-2 26-12-2z',C.white)+`<g stroke="${C.berry}" stroke-width="1.6">${'M-20-88h40M-16-96h32M-10-103V-86M0-104V-86M10-103V-86M-23-70l1 20M-19-74l-1 24M23-70l-1 20M19-74l1 24'.split('M').slice(1).map(d=>`<path d="M${d}" fill="none"/>`).join('')}</g>`+O(0,-75,18,C.skin)+L('M-19-88q19-8 38 0',C.hair,5)+P('M-17-70q2 15 17 15t17-15q-6 5-9 4-8-4-16 0-3 1-9-4z',C.hair);
  else head=O(-20,-75,5,C.skin2)+O(20,-75,5,C.skin2)+O(0,-77,21,C.skin)+
    (who==='mohsin'?P('M-22-79q0-23 23-22 21 1 21 22-6-10-16-11-12 6-28 11z',C.hair)
    :who==='saleh'?[-17,-9,0,9,17].map((a,i)=>O(a,[-88,-95,-98,-95,-88][i],8,C.hair)).join('')
    :P('M-20-84q4-15 20-15t20 15q-20-9-40 0z',C.hair)+L('M0-98q0-9 7-8',C.hair,4));
  const flush=m==='angry'?`<g opacity=".35">${P('M-19-78h38q0 22-19 22t-19-22z',C.berry)}</g>`:'';
  const k=baby?.72:adult?1.3:1;
  return g(x,y,s*k,legs+arm(-13,a1,h1)+arm(13,a2,h2)+body+head+flush+`<g transform="translate(0 -76)">${face(m)}</g>`);
}
function kite(x,y,s,{torn=0,patched=0,cls='',rot=0}={}){
  let k=P('M0-40L30-6 0 44-30-6z',C.berry)+L('M0-40V44M-30-6H30',C.white,2.5);
  if(patched)k+=P('M4-26l14 13-10 10z',C.sun)+P('M-22-4h17v15z',C.teal)+P('M3 6l14-2-12 24z',C.lilac)+L('M6-22l3 3M-17 0l4 2M7 10l3 3',C.white,2);
  if(torn)k+=P('M4-34l-7 22 9 6-9 16 7 8 3-24-8-7z',torn);
  k+=L('M0 44q-12 14 0 26t0 26',C.ink,2)+[56,72,90].map((q,i)=>P(`M${i%2?3:-5} ${q}l-9-5v10zM${i%2?3:-5} ${q}l9-5v10z`,[C.sun,C.teal,C.sun][i])).join('');
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><g class="${cls}">${k}</g></g>`;
}
const cloud=(x,y,s)=>g(x,y,s,O(0,0,16,'#fff')+O(18,-7,20,'#fff')+O(40,0,15,'#fff')+R(0,0,42,16,'#fff',8));
const palm=(x,y,s)=>g(x,y,s,P('M-6 0q8-50 0-100h11q8 50 3 100z',C.mudD)+[-160,-125,-60,-20,20,200].map(a=>`<g transform="translate(0 -100) rotate(${a})">${P('M0 0q28-20 58 6-30-6-58 4z',C.palm)}</g>`).join('')+O(-5,-90,5,C.berry)+O(5,-88,5,C.berry));
const teeth=(x,y,w,n,f)=>Array.from({length:n},(_,i)=>P(`M${x+i*w/n} ${y}l${w/n/2}-${w/n*.8} ${w/n/2} ${w/n*.8}z`,f)).join('');
const house=(x,y,s)=>g(x,y,s,teeth(0,-90,130,8,C.mud)+R(0,-91,130,91,C.mud)+R(50,-52,30,52,C.teal)+L('M50-35h30M50-18h30M65-52V0',C.sun,2.5)+[18,98].map(q=>P(`M${q}-50l8-12 8 12v14h-16z`,C.ink)).join(''));
const outdoors=(top=C.sky)=>R(0,0,400,300,top)+cloud(40,60,1)+cloud(300,45,.8)+P('M0 220q100-30 210-8t190-12v100H0z','#e8c37e')+P('M0 250q140-24 400 4v46H0z','#dcae62');
function room(wall='#cfe6d4',{night=0,win=1}={}){
  return R(0,0,400,215,wall)+R(0,190,400,25,C.white)+teeth(0,214,400,20,C.berry)+R(0,214,400,86,'#c98d5a')+
   (win?R(286,38,78,84,C.white)+R(293,45,64,70,night?C.ink:C.sky)+(night?O(336,68,11,C.sun):O(309,96,12,C.sun))+R(323,45,4,70,C.white):'')+
   P('M60 262h280l26 30H34z',C.berry)+P('M76 268h248l12 14H64z',C.sun)+[100,150,200,250,300].map(q=>P(`M${q} 269l10 6-10 6-10-6z`,C.teal)).join('');
}
const glass=(x,y,s)=>g(x,y,s,P('M-7-20H7L5 0H-5z','#e6f6fb',C.ink,1.5)+R(-5.4,-13,10.8,12,C.white));
const tray=(x,y,s,full=1)=>g(x,y,s,(full?glass(-20,-4,1):'')+(full?glass(20,-4,1):'')+P('M-14-4q14-16 28 0z',C.hair)+O(-5,-9,3.5,'#6b3a22')+O(4,-10,3.5,'#6b3a22')+R(-36,-5,72,7,C.teal,3));
const flower=(x,y,s)=>g(x,y,s,L('M0 0V-22',C.palm,3)+[0,72,144,216,288].map(a=>`<g transform="translate(0 -26) rotate(${a})">${O(0,-6,5,C.berry)}</g>`).join('')+O(0,-26,4,C.sun));
const cushion=(x,y,f)=>R(x,y,56,30,f,8)+L(`M${x+10} ${y+15}h36`,C.white,3);
function bed(head,cover=C.lilac){return R(70,150,16,92,C.mudD)+R(70,196,250,34,C.white,8)+R(308,184,14,58,C.mudD)+R(84,176,62,28,C.white,12)+head+P('M146 192q70-26 166 2v40H146z',cover)+[170,205,240,275].map(q=>P(`M${q} 204l9 8-9 8-9-8z`,C.white)).join('')}
const lying=(who,m)=>`<g transform="translate(192 190) rotate(-90)">${person(0,0,who==='mom'?.72:.95,{who,m})}</g>`;
const door=(x,y,w,h)=>R(x,y,w,h,C.teal)+R(x+w*.14,y+h*.08,w*.72,h*.36,C.sun)+R(x+w*.14,y+h*.52,w*.72,h*.38,C.sun)+P(`M${x+w/2} ${y+h*.12}l${w*.28} ${h*.14}-${w*.28} ${h*.14}-${w*.28}-${h*.14}z`,C.berry)+O(x+w*.92,y+h*.5,3,C.white);

const ART={
mohsin:[
 ()=>room()+cushion(40,205,C.lilac)+person(170,272,1.35,{m:'laugh',a1:30,a2:125})+kite(238,138,.85,{rot:12}),
 ()=>room()+kite(230,226,.72,{rot:80})+person(100,262,1.35,{who:'mohammed',m:'laugh',a1:80,a2:80})+cushion(330,205,C.teal),
 ()=>room('#cfe6d4')+kite(280,212,.75,{rot:60,torn:C.sun})+person(160,275,1.7,{who:'mohammed',m:'oh',a1:115,a2:115,h1:P('M-6-4l10-6 4 12-9 5z',C.berry),h2:P('M-6-4l11-3 1 11-10 2z',C.berry)}),
 ()=>room('#f3b6a8')+person(140,280,1.75,{m:'angry',a1:35,a2:35})+person(300,274,1.25,{who:'mohammed',m:'sad',a1:5,a2:5})+kite(345,250,.42,{rot:70,torn:C.sun}),
 ()=>room('#bfe0e6')+g(165,170,1,`<g opacity=".55">${O(0,0,72,C.white)}</g>`,'breathe')+person(165,276,1.6,{m:'calm',a1:25,a2:25,sit:1})+person(290,274,1.25,{who:'mohammed',m:'smile',a1:70,a2:10}),
 ()=>room()+person(85,262,1.15,{who:'saleh',a2:60,h2:L('M0 0l10-10M0-8l12 6',C.ink,3)})+person(315,262,1.15,{a1:55})+person(205,238,1.15,{who:'mohammed',m:'laugh',a1:30,a2:30})+kite(200,254,.62,{patched:1,rot:85})+P('M112 278l14-4 4 12-14 3z',C.teal)+P('M262 276l15 2-6 12z',C.lilac)+R(330,268,14,20,C.white,3)+R(333,261,8,8,C.berry),
 ()=>outdoors()+palm(362,232,.9)+house(18,226,.7)+L('M206 196Q250 150 262 92',C.white,2)+kite(265,66,.75,{patched:1,rot:16,cls:'sway'})+person(170,272,1.05,{m:'laugh',a1:50,a2:140})+person(100,276,1.05,{who:'saleh',m:'laugh',a1:110,a2:110})+person(250,280,1.1,{who:'mohammed',m:'laugh',a1:130,a2:130}),
 ()=>outdoors('#ffd98a')+house(250,224,.9)+palm(40,230,.95)+kite(92,64,.5,{patched:1,rot:-18,cls:'sway'})+person(205,280,1.2,{who:'dad',a1:62,a2:62})+person(140,284,1.08,{m:'laugh',a1:20,a2:70})+person(272,284,1.08,{who:'saleh',a1:70,a2:20})+person(205,292,1,{who:'mohammed',m:'laugh',a1:60,a2:60})
],
saleh:[
 ()=>room('#f7c9a9')+bed('')+person(200,212,1.35,{who:'saleh',m:'laugh',a1:135,a2:135})+P('M146 192q70-26 166 2v40H146z',C.sky),
 ()=>room('#a9b6dd',{night:0})+bed(lying('mom','sleep'))+P('M196 184l24-8 24 8v-20l-24-7-24 7z',C.white,C.ink,2)+L('M220 157v19',C.ink,2)+door(0,60,34,180)+person(52,282,1.1,{who:'saleh',m:'calm',a1:20,a2:15}),
 ()=>room('#a9b6dd',{win:0})+door(300,48,70,167)+person(200,280,1.4,{who:'saleh',m:'calm',a1:20,a2:150})+person(100,280,1.35,{m:'oh',a2:40})+person(290,282,1.35,{who:'mohammed',m:'laugh',a1:40,a2:20}),
 ()=>room()+cushion(22,206,C.lilac)+person(95,264,1.15,{a2:75,h2:cushion(-14,-14,C.berry)})+person(322,280,1.25,{who:'mohammed',a1:60,a2:20,h1:O(0,2,9,C.sun)})+P('M262 262h40l-6 28h-28z',C.mudD)+O(274,260,7,C.teal)+O(290,259,7,C.berry)+person(212,280,1.3,{who:'saleh',a1:50,a2:50})+tray(212,230,.95),
 ()=>room('#f3d3a0')+person(135,268,1.4,{who:'saleh',m:'oh',a1:120,a2:120})+person(320,268,1.2,{who:'mohammed',m:'oh',a1:20,a2:60})+P('M196 284q34-14 74 0t-30 10-44-10z',C.white)+[[206,272],[232,262],[252,276],[222,286]].map(([a,b],i)=>P(`M${a} ${b}l${8+i}-10 4 13z`,'#e6f6fb',C.ink,1.5)).join(''),
 ()=>room()+person(250,278,1.4,{who:'dad',a1:25,a2:40,h2:L('M0-34V22',C.mudD,4)+P('M-9 20H9l5 14h-28z',C.sun)})+person(130,280,1.35,{who:'saleh',m:'calm',a1:15,a2:55}),
 ()=>room('#ffe3a3')+bed(''  )+person(170,216,.98,{who:'mom',m:'laugh',a1:40,a2:75})+P('M100 196q90-22 212 0v38H100z',C.lilac)+person(330,284,1.25,{who:'saleh',m:'laugh',a1:60,a2:55})+tray(285,214,.8)+flower(285,210,.9)+person(60,286,1.15,{m:'smile',a2:110})+person(118,290,1.05,{who:'mohammed',m:'laugh',a1:110,a2:110}),
 ()=>room('#ffe3a3')+person(205,280,1.4,{who:'mom',m:'calm',a1:62,a2:62})+person(132,284,1.2,{who:'saleh',m:'laugh',a1:20,a2:80})+person(280,284,1.2,{m:'laugh',a1:80,a2:20})+person(205,292,1.1,{who:'mohammed',m:'laugh',a1:120,a2:120})+flower(60,250,1.5)+flower(345,250,1.5)
]};
const svg=(c,label,box='0 0 400 300',fit='xMidYMid slice')=>`<svg viewBox="${box}" preserveAspectRatio="${fit}" role="img" aria-label="${label}">${c}</svg>`;
// باب نجدي منقوش
function doorLeaf(base,a,b){
  const band=y=>R(0,y,300,16,b)+Array.from({length:10},(_,i)=>P(`M${i*30} ${y+16}l15-16 15 16z`,a)).join('');
  const star=(x,y)=>[0,45,90,135].map(r=>`<g transform="translate(${x} ${y}) rotate(${r})">${P('M0-46L11 0 0 46-11 0z',a)}</g>`).join('')+O(x,y,11,b);
  return `<svg viewBox="0 0 300 500" preserveAspectRatio="none" aria-hidden="true">${R(0,0,300,500,base)}${[60,120,180,240].map(x=>R(x-1,0,2,500,'#0003')).join('')}${band(24)}${band(238)}${band(458)}${star(80,140)}${star(220,140)}${star(80,356)}${star(220,356)}${O(28,254,0,a)}<circle cx="32" cy="300" r="13" fill="none" stroke="#fff" stroke-width="6"/></svg>`;
}
