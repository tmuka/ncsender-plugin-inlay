(()=>{var Gm=Object.create;var kc=Object.defineProperty;var Xm=Object.getOwnPropertyDescriptor;var Wm=Object.getOwnPropertyNames;var Ym=Object.getPrototypeOf,$m=Object.prototype.hasOwnProperty;var Qt=(n,t,e)=>()=>{if(e)throw e[0];try{return n&&(t=n(n=0)),t}catch(i){throw e=[i],i}};var Hu=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},Gu=(n,t)=>{for(var e in t)kc(n,e,{get:t[e],enumerable:!0})},qm=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Wm(t))!$m.call(n,s)&&s!==e&&kc(n,s,{get:()=>t[s],enumerable:!(i=Xm(t,s))||i.enumerable});return n};var Xu=(n,t,e)=>(e=n!=null?Gm(Ym(n)):{},qm(t||!n||!n.__esModule?kc(e,"default",{value:n,enumerable:!0}):e,n));function na(n,t,e=.01){if(!(n>e))return 1;let i=2*Math.acos(Math.max(-1,Math.min(1,1-e/n)));return Math.max(2,Math.min(2e3,Math.ceil(Math.abs(t)/i)))}function Bs(n,t,e,i,s,o=!0){let c=s-i;o&&c<=0&&(c+=Math.PI*2),!o&&c>=0&&(c-=Math.PI*2);let l=na(e,c);return Array.from({length:l+1},(a,f)=>{let d=i+c*f/l;return[n+e*Math.cos(d),t+e*Math.sin(d)]})}function sa(n,t,e,i,s,o=0,c=Math.PI*2){let l=Math.hypot(e,i),a=Math.atan2(i,e),f=l*s,d=c-o;d<=0&&(d+=Math.PI*2);let g=na(l,d),p=Math.cos(a),x=Math.sin(a);return Array.from({length:g+1},(y,b)=>{let v=o+d*b/g,_=l*Math.cos(v),A=f*Math.sin(v);return[n+_*p-A*x,t+_*x+A*p]})}function Ii(n,t,e,i,s=[n],o=.01,c=0){let l=Wu(t,n,i),a=Wu(e,n,i);if(c>16||Math.max(l,a)<=o)return s.push(i),s;let f=(v,_)=>[(v[0]+_[0])/2,(v[1]+_[1])/2],d=f(n,t),g=f(t,e),p=f(e,i),x=f(d,g),y=f(g,p),b=f(x,y);return Ii(n,d,x,b,s,o,c+1),Ii(b,y,p,i,s,o,c+1),s}function Wu(n,t,e){let i=e[0]-t[0],s=e[1]-t[1],o=Math.hypot(i,s);return o<1e-12?mi(n,t):Math.abs((n[0]-t[0])*s-(n[1]-t[1])*i)/o}function Yu(n,t,e,i,s,o,c){if(!t||!e||n[0]===c[0]&&n[1]===c[1])return[n,c];t=Math.abs(t),e=Math.abs(e);let l=i*Math.PI/180,a=Math.cos(l),f=Math.sin(l),d=(n[0]-c[0])/2,g=(n[1]-c[1])/2,p=a*d+f*g,x=-f*d+a*g,y=p*p/(t*t)+x*x/(e*e);y>1&&(t*=Math.sqrt(y),e*=Math.sqrt(y));let b=t*t*e*e-t*t*x*x-e*e*p*p,v=Math.sqrt(Math.max(0,b/(t*t*x*x+e*e*p*p)));!!s==!!o&&(v=-v);let _=v*t*x/e,A=-v*e*p/t,C=a*_-f*A+(n[0]+c[0])/2,S=f*_+a*A+(n[1]+c[1])/2,L=(B,D,V,H)=>Math.atan2(B*H-D*V,B*V+D*H),T=L(1,0,(p-_)/t,(x-A)/e),P=L((p-_)/t,(x-A)/e,(-p-_)/t,(-x-A)/e);!o&&P>0&&(P-=Math.PI*2),o&&P<0&&(P+=Math.PI*2);let E=na(Math.max(t,e),P),O=[];for(let B=0;B<=E;B++){let D=T+P*B/E,V=t*Math.cos(D),H=e*Math.sin(D);O.push([a*V-f*H+C,f*V+a*H+S])}return O[0]=n,O[E]=c,O}function zc(n){let t=1/0,e=1/0,i=-1/0,s=-1/0;for(let o of n)for(let[c,l]of o.pts)c<t&&(t=c),l<e&&(e=l),c>i&&(i=c),l>s&&(s=l);return Number.isFinite(t)?{x0:t,y0:e,x1:i,y1:s,w:i-t,h:s-e}:{x0:0,y0:0,x1:0,y1:0,w:0,h:0}}function os(n,t,e=1e-6){let i=[];for(let s of n)(!i.length||mi(i[i.length-1],s)>e)&&i.push(s);return t&&i.length>2&&mi(i[0],i[i.length-1])>e&&i.push(i[0].slice()),i}function Zu(n,t=.05){let e=[],i=[];for(let l of n){if(l.closed||l.pts.length<2){e.push(l);continue}if(mi(l.pts[0],l.pts[l.pts.length-1])<=t&&l.pts.length>2){e.push({...l,closed:!0,pts:os(l.pts.slice(0,-1).concat([l.pts[0]]),!0)});continue}i.push({...l,pts:l.pts.slice()})}let s=0,o=new Map;for(let l of i){let a=l.color+"|"+(l.layer||"");o.has(a)||o.set(a,[]),o.get(a).push(l)}let c=[];for(let l of o.values()){let a=new Array(l.length).fill(!1);for(let f=0;f<l.length;f++){if(a[f])continue;a[f]=!0;let d=l[f],g=!0;for(;g;){g=!1;let p=d.pts[0],x=d.pts[d.pts.length-1];for(let y=0;y<l.length;y++){if(a[y])continue;let b=l[y].pts,v=b[0],_=b[b.length-1];if(mi(x,v)<=t)d.pts.push(...b.slice(1));else if(mi(x,_)<=t)d.pts.push(...b.slice(0,-1).reverse());else if(mi(p,_)<=t)d.pts.unshift(...b.slice(0,-1));else if(mi(p,v)<=t)d.pts.unshift(...b.slice(1).reverse());else continue;a[y]=!0,s++,g=!0;break}}d.pts.length>2&&mi(d.pts[0],d.pts[d.pts.length-1])<=t&&(d.pts[d.pts.length-1]=d.pts[0].slice(),d.closed=!0),c.push(d)}}return{shapes:e.concat(c),joined:s}}var mi,ia,Bc,$u,Ri,Nr,qu,Dr=Qt(()=>{mi=(n,t)=>Math.hypot(t[0]-n[0],t[1]-n[1]);ia=(n,t,e)=>{let i=Bs(n,t,e,0,Math.PI*2,!0);return i[i.length-1]=i[0].slice(),i};Bc=(n,t,e,i)=>Ii(n,[n[0]+2/3*(t[0]-n[0]),n[1]+2/3*(t[1]-n[1])],[e[0]+2/3*(t[0]-e[0]),e[1]+2/3*(t[1]-e[1])],e,i);$u=[1,0,0,1,0,0],Ri=(n,t)=>[n[0]*t[0]+n[2]*t[1],n[1]*t[0]+n[3]*t[1],n[0]*t[2]+n[2]*t[3],n[1]*t[2]+n[3]*t[3],n[0]*t[4]+n[2]*t[5]+n[4],n[1]*t[4]+n[3]*t[5]+n[5]],Nr=(n,t)=>[n[0]*t[0]+n[2]*t[1]+n[4],n[1]*t[0]+n[3]*t[1]+n[5]];qu=(n,t)=>n.map(e=>({...e,pts:e.pts.map(i=>Nr(t,i))}))});function Vc(n){let t=[];for(let x of String(n||"").matchAll(Zm))t.push(x[1]||+x[2]);let e=[],i=0,s="",o=[0,0],c=[0,0],l=null,a=null,f="",d=()=>{let x=t[i++];if(typeof x!="number")throw new Error("bad path data");return x},g=()=>{let x=t[i];if(typeof x=="number"&&(x===0||x===1))return i++,x;if(typeof x=="number"){let y=String(x);return t.splice(i,1,+y[0],+y.slice(1)),i++,+y[0]}throw new Error("bad arc flag")},p=x=>{l&&l.length>1&&e.push({pts:l,closed:!1}),l=[x],c=x};for(;i<t.length;){if(typeof t[i]=="string")s=t[i++];else if(!s)throw new Error("path must start with M");let x=s===s.toLowerCase(),y=s.toUpperCase(),b=(v,_)=>x?[o[0]+v,o[1]+_]:[v,_];switch(y){case"M":{let v=b(d(),d());p(v),o=v,s=x?"l":"L",a=null;break}case"L":{let v=b(d(),d());l.push(v),o=v,a=null;break}case"H":{let v=d(),_=[x?o[0]+v:v,o[1]];l.push(_),o=_,a=null;break}case"V":{let v=d(),_=[o[0],x?o[1]+v:v];l.push(_),o=_,a=null;break}case"C":{let v=b(d(),d()),_=b(d(),d()),A=b(d(),d());Ii(o,v,_,A,l),a=_,o=A;break}case"S":{let v=a&&"CS".includes(f)?[2*o[0]-a[0],2*o[1]-a[1]]:o,_=b(d(),d()),A=b(d(),d());Ii(o,v,_,A,l),a=_,o=A;break}case"Q":{let v=b(d(),d()),_=b(d(),d());Bc(o,v,_,l),a=v,o=_;break}case"T":{let v=a&&"QT".includes(f)?[2*o[0]-a[0],2*o[1]-a[1]]:o,_=b(d(),d());Bc(o,v,_,l),a=v,o=_;break}case"A":{let v=d(),_=d(),A=d(),C=g(),S=g(),L=b(d(),d());l.push(...Yu(o,v,_,A,C,S,L).slice(1)),o=L,a=null;break}case"Z":{l&&l.length>1&&(l.push(c.slice()),e.push({pts:l,closed:!0})),l=[c],o=c,a=null;break}default:throw new Error(`unknown path command ${s}`)}f=y,y==="Z"&&(s="")}return l&&l.length>1&&e.push({pts:l,closed:!1}),e}var Zm,Ju=Qt(()=>{Dr();Zm=/([MmLlHhVvCcSsQqTtAaZz])|(-?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?)/g});function ju(n,t){return n<=9?t:n>=10&&n<=59?parseFloat(t):n>=60&&n<=99?parseInt(t):n>=100&&n<=109?t:n>=110&&n<=149?parseFloat(t):n>=160&&n<=179?parseInt(t):n>=210&&n<=239?parseFloat(t):n>=270&&n<=289?parseInt(t):n>=290&&n<=299?Jm(t):n>=300&&n<=369?t:n>=370&&n<=389?parseInt(t):n>=390&&n<=399?t:n>=400&&n<=409?parseInt(t):n>=410&&n<=419?t:n>=420&&n<=429?parseInt(t):n>=430&&n<=439?t:n>=440&&n<=459?parseInt(t):n>=460&&n<=469?parseFloat(t):n>=470&&n<=481||n===999||n>=1e3&&n<=1009?t:n>=1010&&n<=1059?parseFloat(t):n>=1060&&n<=1071?parseInt(t):(console.log("WARNING: Group code does not have a defined type: %j",{code:n,value:t}),t)}function Jm(n){if(n==="0")return!1;if(n==="1")return!0;throw TypeError("String '"+n+"' cannot be cast to Boolean type")}var Or,Ku=Qt(()=>{Or=class{constructor(t){this._pointer=0,this._eof=!1,this._data=t}next(){if(!this.hasNext())throw this._eof?new Error("Cannot call 'next' after EOF group has been read"):new Error("Unexpected end of input: EOF group not read before end of file. Ended on code "+this._data[this._pointer]);let t={code:parseInt(this._data[this._pointer])};return this._pointer++,t.value=ju(t.code,this._data[this._pointer].trim()),this._pointer++,t.code===0&&t.value==="EOF"&&(this._eof=!0),this.lastReadGroup=t,t}peek(){if(!this.hasNext())throw this._eof?new Error("Cannot call 'next' after EOF group has been read"):new Error("Unexpected end of input: EOF group not read before end of file. Ended on code "+this._data[this._pointer]);let t={code:parseInt(this._data[this._pointer])};return t.value=ju(t.code,this._data[this._pointer+1].trim()),t}rewind(t=1){this._pointer=this._pointer-t*2}hasNext(){return!(this._eof||this._pointer>this._data.length-2)}isEOF(){return this._eof}}});var ra,Hc=Qt(()=>{ra=[0,16711680,16776960,65280,65535,255,16711935,16777215,8421504,12632256,16711680,16744319,13369344,13395558,10027008,10046540,8323072,8339263,4980736,4990502,16727808,16752511,13382400,13401958,10036736,10051404,8331008,8343359,4985600,4992806,16744192,16760703,13395456,13408614,10046464,10056268,8339200,8347455,4990464,4995366,16760576,16768895,13408512,13415014,10056192,10061132,8347392,8351551,4995328,4997670,16776960,16777087,13421568,13421670,10000384,10000460,8355584,8355647,5000192,5000230,12582656,14679935,10079232,11717734,7510016,8755276,6258432,7307071,3755008,4344870,8388352,12582783,6736896,10079334,5019648,7510092,4161280,6258495,2509824,3755046,4194048,10485631,3394560,8375398,2529280,6264908,2064128,5209919,1264640,3099686,65280,8388479,52224,6736998,38912,5019724,32512,4161343,19456,2509862,65343,8388511,52275,6737023,38950,5019743,32543,4161359,19475,2509871,65407,8388543,52326,6737049,38988,5019762,32575,4161375,19494,2509881,65471,8388575,52377,6737074,39026,5019781,32607,4161391,19513,2509890,65535,8388607,52428,6737100,39064,5019800,32639,4161407,19532,2509900,49151,8380415,39372,6730444,29336,5014936,24447,4157311,14668,2507340,32767,8372223,26316,6724044,19608,5010072,16255,4153215,9804,2505036,16383,8364031,13260,6717388,9880,5005208,8063,4149119,4940,2502476,255,8355839,204,6710988,152,5000344,127,4145023,76,2500172,4129023,10452991,3342540,8349388,2490520,6245528,2031743,5193599,1245260,3089996,8323327,12550143,6684876,10053324,4980888,7490712,4128895,6242175,2490444,3745356,12517631,14647295,10027212,11691724,7471256,8735896,6226047,7290751,3735628,4335180,16711935,16744447,13369548,13395660,9961624,9981080,8323199,8339327,4980812,4990540,16711871,16744415,13369497,13395634,9961586,9981061,8323167,8339311,4980793,4990530,16711807,16744383,13369446,13395609,9961548,9981042,8323135,8339295,4980774,4990521,16711743,16744351,13369395,13395583,9961510,9981023,8323103,8339279,4980755,4990511,3355443,5987163,8684676,11382189,14079702,16777215]});function jm(n){return ra[n]}function Kt(n){let t={};n.rewind();let e=n.next(),i=e.code;if(t.x=e.value,i+=10,e=n.next(),e.code!=i)throw new Error("Expected code for point value to be "+i+" but got "+e.code+".");return t.y=e.value,i+=10,e=n.next(),e.code!=i?(n.rewind(),t):(t.z=e.value,t)}function be(n,t,e){switch(t.code){case 0:n.type=t.value;break;case 5:n.handle=t.value;break;case 6:n.lineType=t.value;break;case 8:n.layer=t.value;break;case 48:n.lineTypeScale=t.value;break;case 60:n.visible=t.value===0;break;case 62:n.colorIndex=t.value,n.color=jm(Math.abs(t.value));break;case 67:n.inPaperSpace=t.value!==0;break;case 100:break;case 101:for(;t.code!=0;)t=e.next();e.rewind();break;case 330:n.ownerHandle=t.value;break;case 347:n.materialObjectHandle=t.value;break;case 370:n.lineweight=t.value;break;case 420:n.color=t.value;break;case 1e3:n.extendedData=n.extendedData||{},n.extendedData.customStrings=n.extendedData.customStrings||[],n.extendedData.customStrings.push(t.value);break;case 1001:n.extendedData=n.extendedData||{},n.extendedData.applicationName=t.value;break;default:return!1}return!0}var rn=Qt(()=>{Hc()});function Km(n,t){var e=[],i=!1,s=!1,o=4;for(let l=0;l<=o;l++){for(var c={};!n.isEOF()&&!(t.code===0||s);){switch(t.code){case 10:case 11:case 12:case 13:if(i){s=!0;continue}c.x=t.value,i=!0;break;case 20:case 21:case 22:case 23:c.y=t.value;break;case 30:case 31:case 32:case 33:c.z=t.value;break;default:return e}t=n.next()}e.push(c),i=!1,s=!1}return n.rewind(),e}var Fr,Qu=Qt(()=>{rn();Fr=class{constructor(){this.ForEntityName="3DFACE"}parseEntity(t,e){let i={type:e.value,vertices:[]};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 70:i.shape=(e.value&1)===1,i.hasContinuousLinetypePattern=(e.value&128)===128;break;case 10:i.vertices=Km(t,e),e=t.lastReadGroup;break;default:be(i,e,t);break}e=t.next()}return i}}});var Ur,tf=Qt(()=>{rn();Ur=class{constructor(){this.ForEntityName="ARC"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.center=Kt(t);break;case 40:i.radius=e.value;break;case 50:i.startAngle=Math.PI/180*e.value;break;case 51:i.endAngle=Math.PI/180*e.value,i.angleLength=i.endAngle-i.startAngle;break;case 210:i.extrusionDirectionX=e.value;break;case 220:i.extrusionDirectionY=e.value;break;case 230:i.extrusionDirectionZ=e.value;break;default:be(i,e,t);break}e=t.next()}return i}}});var kr,ef=Qt(()=>{rn();kr=class{constructor(){this.ForEntityName="ATTDEF"}parseEntity(t,e){var i={type:e.value,scale:1,textStyle:"STANDARD"};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 1:i.text=e.value;break;case 2:i.tag=e.value;break;case 3:i.prompt=e.value;break;case 7:i.textStyle=e.value;break;case 10:i.startPoint=Kt(t);break;case 11:i.endPoint=Kt(t);break;case 39:i.thickness=e.value;break;case 40:i.textHeight=e.value;break;case 41:i.scale=e.value;break;case 50:i.rotation=e.value;break;case 51:i.obliqueAngle=e.value;break;case 70:i.invisible=!!(e.value&1),i.constant=!!(e.value&2),i.verificationRequired=!!(e.value&4),i.preset=!!(e.value&8);break;case 71:i.backwards=!!(e.value&2),i.mirrored=!!(e.value&4);break;case 72:i.horizontalJustification=e.value;break;case 73:i.fieldLength=e.value;break;case 74:i.verticalJustification=e.value;break;case 100:break;case 210:i.extrusionDirectionX=e.value;break;case 220:i.extrusionDirectionY=e.value;break;case 230:i.extrusionDirectionZ=e.value;break;default:be(i,e,t);break}e=t.next()}return i}}});var Br,nf=Qt(()=>{rn();Br=class{constructor(){this.ForEntityName="CIRCLE"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.center=Kt(t);break;case 40:i.radius=e.value;break;case 50:i.startAngle=Math.PI/180*e.value;break;case 51:let s=Math.PI/180*e.value;s<i.startAngle?i.angleLength=s+2*Math.PI-i.startAngle:i.angleLength=s-i.startAngle,i.endAngle=s;break;default:be(i,e,t);break}e=t.next()}return i}}});var zr,sf=Qt(()=>{rn();zr=class{constructor(){this.ForEntityName="DIMENSION"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 2:i.block=e.value;break;case 10:i.anchorPoint=Kt(t);break;case 11:i.middleOfText=Kt(t);break;case 12:i.insertionPoint=Kt(t);break;case 13:i.linearOrAngularPoint1=Kt(t);break;case 14:i.linearOrAngularPoint2=Kt(t);break;case 15:i.diameterOrRadiusPoint=Kt(t);break;case 16:i.arcPoint=Kt(t);break;case 70:i.dimensionType=e.value;break;case 71:i.attachmentPoint=e.value;break;case 42:i.actualMeasurement=e.value;break;case 1:i.text=e.value;break;case 50:i.angle=e.value;break;default:be(i,e,t);break}e=t.next()}return i}}});var Vr,rf=Qt(()=>{rn();Vr=class{constructor(){this.ForEntityName="ELLIPSE"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.center=Kt(t);break;case 11:i.majorAxisEndPoint=Kt(t);break;case 40:i.axisRatio=e.value;break;case 41:i.startAngle=e.value;break;case 42:i.endAngle=e.value;break;case 2:i.name=e.value;break;default:be(i,e,t);break}e=t.next()}return i}}});var Hr,of=Qt(()=>{rn();Hr=class{constructor(){this.ForEntityName="INSERT"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 2:i.name=e.value;break;case 41:i.xScale=e.value;break;case 42:i.yScale=e.value;break;case 43:i.zScale=e.value;break;case 10:i.position=Kt(t);break;case 50:i.rotation=e.value;break;case 70:i.columnCount=e.value;break;case 71:i.rowCount=e.value;break;case 44:i.columnSpacing=e.value;break;case 45:i.rowSpacing=e.value;break;case 210:i.extrusionDirection=Kt(t);break;default:be(i,e,t);break}e=t.next()}return i}}});var Gr,af=Qt(()=>{rn();Gr=class{constructor(){this.ForEntityName="LINE"}parseEntity(t,e){let i={type:e.value,vertices:[]};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.vertices.unshift(Kt(t));break;case 11:i.vertices.push(Kt(t));break;case 210:i.extrusionDirection=Kt(t);break;case 100:break;default:be(i,e,t);break}e=t.next()}return i}}});function Qm(n,t){if(!n||n<=0)throw Error("n must be greater than 0 verticies");let e=[],i=!1,s=!1,o=t.lastReadGroup;for(let c=0;c<n;c++){let l={};for(;!t.isEOF()&&!(o.code===0||s);){switch(o.code){case 10:if(i){s=!0;continue}l.x=o.value,i=!0;break;case 20:l.y=o.value;break;case 30:l.z=o.value;break;case 40:l.startWidth=o.value;break;case 41:l.endWidth=o.value;break;case 42:o.value!=0&&(l.bulge=o.value);break;default:return t.rewind(),i&&e.push(l),t.rewind(),e}o=t.next()}e.push(l),i=!1,s=!1}return t.rewind(),e}var Xr,lf=Qt(()=>{rn();Xr=class{constructor(){this.ForEntityName="LWPOLYLINE"}parseEntity(t,e){let i={type:e.value,vertices:[]},s=0;for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 38:i.elevation=e.value;break;case 39:i.depth=e.value;break;case 70:i.shape=(e.value&1)===1,i.hasContinuousLinetypePattern=(e.value&128)===128;break;case 90:s=e.value;break;case 10:i.vertices=Qm(s,t);break;case 43:e.value!==0&&(i.width=e.value);break;case 210:i.extrusionDirectionX=e.value;break;case 220:i.extrusionDirectionY=e.value;break;case 230:i.extrusionDirectionZ=e.value;break;default:be(i,e,t);break}e=t.next()}return i}}});var Wr,cf=Qt(()=>{rn();Wr=class{constructor(){this.ForEntityName="MTEXT"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 3:i.text?i.text+=e.value:i.text=e.value;break;case 1:i.text?i.text+=e.value:i.text=e.value;break;case 10:i.position=Kt(t);break;case 11:i.directionVector=Kt(t);break;case 40:i.height=e.value;break;case 41:i.width=e.value;break;case 50:i.rotation=e.value;break;case 71:i.attachmentPoint=e.value;break;case 72:i.drawingDirection=e.value;break;default:be(i,e,t);break}e=t.next()}return i}}});var Yr,hf=Qt(()=>{rn();Yr=class{constructor(){this.ForEntityName="POINT"}parseEntity(t,e){let s={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:s.position=Kt(t);break;case 39:s.thickness=e.value;break;case 210:s.extrusionDirection=Kt(t);break;case 100:break;default:be(s,e,t);break}e=t.next()}return s}}});var $r,uf=Qt(()=>{rn();$r=class{constructor(){this.ForEntityName="VERTEX"}parseEntity(t,e){var i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.x=e.value;break;case 20:i.y=e.value;break;case 30:i.z=e.value;break;case 40:break;case 41:break;case 42:e.value!=0&&(i.bulge=e.value);break;case 70:i.curveFittingVertex=(e.value&1)!==0,i.curveFitTangent=(e.value&2)!==0,i.splineVertex=(e.value&8)!==0,i.splineControlPoint=(e.value&16)!==0,i.threeDPolylineVertex=(e.value&32)!==0,i.threeDPolylineMesh=(e.value&64)!==0,i.polyfaceMeshVertex=(e.value&128)!==0;break;case 50:break;case 71:i.faceA=e.value;break;case 72:i.faceB=e.value;break;case 73:i.faceC=e.value;break;case 74:i.faceD=e.value;break;default:be(i,e,t);break}e=t.next()}return i}}});function t0(n,t){let e=new $r,i=[];for(;!n.isEOF();)if(t.code===0){if(t.value==="VERTEX")i.push(e.parseEntity(n,t)),t=n.lastReadGroup;else if(t.value==="SEQEND"){e0(n,t);break}}return i}function e0(n,t){let e={type:t.value};for(t=n.next();!n.isEOF()&&t.code!=0;)be(e,t,n),t=n.next();return e}var qr,ff=Qt(()=>{rn();uf();qr=class{constructor(){this.ForEntityName="POLYLINE"}parseEntity(t,e){var i={type:e.value,vertices:[]};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:break;case 20:break;case 30:break;case 39:i.thickness=e.value;break;case 40:break;case 41:break;case 70:i.shape=(e.value&1)!==0,i.includesCurveFitVertices=(e.value&2)!==0,i.includesSplineFitVertices=(e.value&4)!==0,i.is3dPolyline=(e.value&8)!==0,i.is3dPolygonMesh=(e.value&16)!==0,i.is3dPolygonMeshClosed=(e.value&32)!==0,i.isPolyfaceMesh=(e.value&64)!==0,i.hasContinuousLinetypePattern=(e.value&128)!==0;break;case 71:break;case 72:break;case 73:break;case 74:break;case 75:break;case 210:i.extrusionDirection=Kt(t);break;default:be(i,e,t);break}e=t.next()}return i.vertices=t0(t,e),i}}});var Zr,df=Qt(()=>{rn();Zr=class{constructor(){this.ForEntityName="SOLID"}parseEntity(t,e){let i={type:e.value,points:[]};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.points[0]=Kt(t);break;case 11:i.points[1]=Kt(t);break;case 12:i.points[2]=Kt(t);break;case 13:i.points[3]=Kt(t);break;case 210:i.extrusionDirection=Kt(t);break;default:be(i,e,t);break}e=t.next()}return i}}});var Jr,pf=Qt(()=>{rn();Jr=class{constructor(){this.ForEntityName="SPLINE"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.controlPoints||(i.controlPoints=[]),i.controlPoints.push(Kt(t));break;case 11:i.fitPoints||(i.fitPoints=[]),i.fitPoints.push(Kt(t));break;case 12:i.startTangent=Kt(t);break;case 13:i.endTangent=Kt(t);break;case 40:i.knotValues||(i.knotValues=[]),i.knotValues.push(e.value);break;case 70:(e.value&1)!=0&&(i.closed=!0),(e.value&2)!=0&&(i.periodic=!0),(e.value&4)!=0&&(i.rational=!0),(e.value&8)!=0&&(i.planar=!0),(e.value&16)!=0&&(i.planar=!0,i.linear=!0);break;case 71:i.degreeOfSplineCurve=e.value;break;case 72:i.numberOfKnots=e.value;break;case 73:i.numberOfControlPoints=e.value;break;case 74:i.numberOfFitPoints=e.value;break;case 210:i.normalVector=Kt(t);break;default:be(i,e,t);break}e=t.next()}return i}}});var jr,mf=Qt(()=>{rn();jr=class{constructor(){this.ForEntityName="TEXT"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.startPoint=Kt(t);break;case 11:i.endPoint=Kt(t);break;case 40:i.textHeight=e.value;break;case 41:i.xScale=e.value;break;case 50:i.rotation=e.value;break;case 1:i.text=e.value;break;case 72:i.halign=e.value;break;case 73:i.valign=e.value;break;default:be(i,e,t);break}e=t.next()}return i}}});var xf=Hu((gf,oa)=>{(function(n,t){"use strict";typeof define=="function"&&define.amd?define(t):typeof oa=="object"&&oa.exports?oa.exports=t():n.log=t()})(gf,function(){"use strict";var n=function(){},t="undefined",e=typeof window!==t&&typeof window.navigator!==t&&/Trident\/|MSIE /.test(window.navigator.userAgent),i=["trace","debug","info","warn","error"],s={},o=null;function c(y,b){var v=y[b];if(typeof v.bind=="function")return v.bind(y);try{return Function.prototype.bind.call(v,y)}catch{return function(){return Function.prototype.apply.apply(v,[y,arguments])}}}function l(){console.log&&(console.log.apply?console.log.apply(console,arguments):Function.prototype.apply.apply(console.log,[console,arguments])),console.trace&&console.trace()}function a(y){return y==="debug"&&(y="log"),typeof console===t?!1:y==="trace"&&e?l:console[y]!==void 0?c(console,y):console.log!==void 0?c(console,"log"):n}function f(){for(var y=this.getLevel(),b=0;b<i.length;b++){var v=i[b];this[v]=b<y?n:this.methodFactory(v,y,this.name)}if(this.log=this.debug,typeof console===t&&y<this.levels.SILENT)return"No console available for logging"}function d(y){return function(){typeof console!==t&&(f.call(this),this[y].apply(this,arguments))}}function g(y,b,v){return a(y)||d.apply(this,arguments)}function p(y,b){var v=this,_,A,C,S="loglevel";typeof y=="string"?S+=":"+y:typeof y=="symbol"&&(S=void 0);function L(B){var D=(i[B]||"silent").toUpperCase();if(!(typeof window===t||!S)){try{window.localStorage[S]=D;return}catch{}try{window.document.cookie=encodeURIComponent(S)+"="+D+";"}catch{}}}function T(){var B;if(!(typeof window===t||!S)){try{B=window.localStorage[S]}catch{}if(typeof B===t)try{var D=window.document.cookie,V=encodeURIComponent(S),H=D.indexOf(V+"=");H!==-1&&(B=/^([^;]+)/.exec(D.slice(H+V.length+1))[1])}catch{}return v.levels[B]===void 0&&(B=void 0),B}}function P(){if(!(typeof window===t||!S)){try{window.localStorage.removeItem(S)}catch{}try{window.document.cookie=encodeURIComponent(S)+"=; expires=Thu, 01 Jan 1970 00:00:00 UTC"}catch{}}}function E(B){var D=B;if(typeof D=="string"&&v.levels[D.toUpperCase()]!==void 0&&(D=v.levels[D.toUpperCase()]),typeof D=="number"&&D>=0&&D<=v.levels.SILENT)return D;throw new TypeError("log.setLevel() called with invalid level: "+B)}v.name=y,v.levels={TRACE:0,DEBUG:1,INFO:2,WARN:3,ERROR:4,SILENT:5},v.methodFactory=b||g,v.getLevel=function(){return C??A??_},v.setLevel=function(B,D){return C=E(B),D!==!1&&L(C),f.call(v)},v.setDefaultLevel=function(B){A=E(B),T()||v.setLevel(B,!1)},v.resetLevel=function(){C=null,P(),f.call(v)},v.enableAll=function(B){v.setLevel(v.levels.TRACE,B)},v.disableAll=function(B){v.setLevel(v.levels.SILENT,B)},v.rebuild=function(){if(o!==v&&(_=E(o.getLevel())),f.call(v),o===v)for(var B in s)s[B].rebuild()},_=E(o?o.getLevel():"WARN");var O=T();O!=null&&(C=E(O)),f.call(v)}o=new p,o.getLogger=function(b){if(typeof b!="symbol"&&typeof b!="string"||b==="")throw new TypeError("You must supply a name when creating a logger.");var v=s[b];return v||(v=s[b]=new p(b,o.methodFactory)),v};var x=typeof window!==t?window.log:void 0;return o.noConflict=function(){return typeof window!==t&&window.log===o&&(window.log=x),o},o.getLoggers=function(){return s},o.default=o,o})});function n0(n){n.registerEntityHandler(Fr),n.registerEntityHandler(Ur),n.registerEntityHandler(kr),n.registerEntityHandler(Br),n.registerEntityHandler(zr),n.registerEntityHandler(Vr),n.registerEntityHandler(Hr),n.registerEntityHandler(Gr),n.registerEntityHandler(Xr),n.registerEntityHandler(Wr),n.registerEntityHandler(Yr),n.registerEntityHandler(qr),n.registerEntityHandler(Zr),n.registerEntityHandler(Jr),n.registerEntityHandler(jr)}function ii(n,t,e){return n.code===t&&n.value===e}function as(n){ge.default.debug("unhandled group "+yf(n))}function yf(n){return n.code+":"+n.value}function i0(n){return ra[n]}var ge,zs,Gc=Qt(()=>{Ku();Hc();Qu();tf();ef();nf();sf();rf();of();af();lf();cf();hf();ff();df();pf();mf();ge=Xu(xf());ge.default.setLevel("error");zs=class{constructor(){this._entityHandlers={},n0(this)}parse(t){return typeof t=="string"?this._parse(t):(console.error("Cannot read dxf source of type `"+typeof t),null)}registerEntityHandler(t){let e=new t;this._entityHandlers[e.ForEntityName]=e}parseSync(t){return this.parse(t)}parseStream(t){let e="",i=this;return new Promise((s,o)=>{t.on("data",c=>{e+=c}),t.on("end",()=>{try{s(i._parse(e))}catch(c){o(c)}}),t.on("error",c=>{o(c)})})}_parse(t){let e={},i=0,s=t.split(/\r\n|\r|\n/g),o=new Or(s);if(!o.hasNext())throw Error("Empty file");let c=this,l;function a(){for(l=o.next();!o.isEOF();)if(l.code===0&&l.value==="SECTION"){if(l=o.next(),l.code!==2){console.error("Unexpected code %s after 0:SECTION",yf(l)),l=o.next();continue}l.value==="HEADER"?(ge.default.debug("> HEADER"),e.header=f(),ge.default.debug("<")):l.value==="BLOCKS"?(ge.default.debug("> BLOCKS"),e.blocks=d(),ge.default.debug("<")):l.value==="ENTITIES"?(ge.default.debug("> ENTITIES"),e.entities=C(!1),ge.default.debug("<")):l.value==="TABLES"?(ge.default.debug("> TABLES"),e.tables=p(),ge.default.debug("<")):l.value==="EOF"?ge.default.debug("EOF"):ge.default.warn("Skipping section '%s'",l.value)}else l=o.next()}function f(){let T=null,P=null,E={};for(l=o.next();;){if(ii(l,0,"ENDSEC")){T&&(E[T]=P);break}else l.code===9?(T&&(E[T]=P),T=l.value):l.code===10?P={x:l.value}:l.code===20?P.y=l.value:l.code===30?P.z=l.value:P=l.value;l=o.next()}return l=o.next(),E}function d(){let T={};for(l=o.next();l.value!=="EOF"&&!ii(l,0,"ENDSEC");)if(ii(l,0,"BLOCK")){ge.default.debug("block {");let P=g();ge.default.debug("}"),L(P),P.name?T[P.name]=P:ge.default.error('block with handle "'+P.handle+'" is missing a name.')}else as(l),l=o.next();return T}function g(){let T={};for(l=o.next();l.value!=="EOF";){switch(l.code){case 1:T.xrefPath=l.value,l=o.next();break;case 2:T.name=l.value,l=o.next();break;case 3:T.name2=l.value,l=o.next();break;case 5:T.handle=l.value,l=o.next();break;case 8:T.layer=l.value,l=o.next();break;case 10:T.position=S(l),l=o.next();break;case 67:T.paperSpace=!!(l.value&&l.value==1),l=o.next();break;case 70:l.value!=0&&(T.type=l.value),l=o.next();break;case 100:l=o.next();break;case 330:T.ownerHandle=l.value,l=o.next();break;case 0:if(l.value=="ENDBLK")break;T.entities=C(!0);break;default:as(l),l=o.next()}if(ii(l,0,"ENDBLK")){l=o.next();break}}return T}function p(){let T={};for(l=o.next();l.value!=="EOF"&&!ii(l,0,"ENDSEC");)ii(l,0,"TABLE")?(l=o.next(),A[l.value]?(ge.default.debug(l.value+" Table {"),T[A[l.value].tableName]=y(l),ge.default.debug("}")):ge.default.debug("Unhandled Table "+l.value)):l=o.next();return l=o.next(),T}let x="ENDTAB";function y(T){let P=A[T.value],E={},O=0;for(l=o.next();!ii(l,0,x);)switch(l.code){case 5:E.handle=l.value,l=o.next();break;case 330:E.ownerHandle=l.value,l=o.next();break;case 100:l.value==="AcDbSymbolTable"||as(l),l=o.next();break;case 70:O=l.value,l=o.next();break;case 0:l.value===P.dxfSymbolName?E[P.tableRecordsProperty]=P.parseTableRecords():(as(l),l=o.next());break;default:as(l),l=o.next()}let B=E[P.tableRecordsProperty];if(B){let D=(()=>{if(B.constructor===Array)return B.length;if(typeof B=="object")return Object.keys(B).length})();O!==D&&ge.default.warn("Parsed "+D+" "+P.dxfSymbolName+"'s but expected "+O)}return l=o.next(),E}function b(){let T=[],P={};for(ge.default.debug("ViewPort {"),l=o.next();!ii(l,0,x);)switch(l.code){case 2:P.name=l.value,l=o.next();break;case 10:P.lowerLeftCorner=S(l),l=o.next();break;case 11:P.upperRightCorner=S(l),l=o.next();break;case 12:P.center=S(l),l=o.next();break;case 13:P.snapBasePoint=S(l),l=o.next();break;case 14:P.snapSpacing=S(l),l=o.next();break;case 15:P.gridSpacing=S(l),l=o.next();break;case 16:P.viewDirectionFromTarget=S(l),l=o.next();break;case 17:P.viewTarget=S(l),l=o.next();break;case 42:P.lensLength=l.value,l=o.next();break;case 43:P.frontClippingPlane=l.value,l=o.next();break;case 44:P.backClippingPlane=l.value,l=o.next();break;case 45:P.viewHeight=l.value,l=o.next();break;case 50:P.snapRotationAngle=l.value,l=o.next();break;case 51:P.viewTwistAngle=l.value,l=o.next();break;case 79:P.orthographicType=l.value,l=o.next();break;case 110:P.ucsOrigin=S(l),l=o.next();break;case 111:P.ucsXAxis=S(l),l=o.next();break;case 112:P.ucsYAxis=S(l),l=o.next();break;case 110:P.ucsOrigin=S(l),l=o.next();break;case 281:P.renderMode=l.value,l=o.next();break;case 281:P.defaultLightingType=l.value,l=o.next();break;case 292:P.defaultLightingOn=l.value,l=o.next();break;case 330:P.ownerHandle=l.value,l=o.next();break;case 63:case 421:case 431:P.ambientColor=l.value,l=o.next();break;case 0:l.value==="VPORT"&&(ge.default.debug("}"),T.push(P),ge.default.debug("ViewPort {"),P={},l=o.next());break;default:as(l),l=o.next();break}return ge.default.debug("}"),T.push(P),T}function v(){let T={},P={},E=0,O;for(ge.default.debug("LType {"),l=o.next();!ii(l,0,"ENDTAB");)switch(l.code){case 2:P.name=l.value,O=l.value,l=o.next();break;case 3:P.description=l.value,l=o.next();break;case 73:E=l.value,E>0&&(P.pattern=[]),l=o.next();break;case 40:P.patternLength=l.value,l=o.next();break;case 49:P.pattern.push(l.value),l=o.next();break;case 0:ge.default.debug("}"),E>0&&E!==P.pattern.length&&ge.default.warn("lengths do not match on LTYPE pattern"),T[O]=P,P={},ge.default.debug("LType {"),l=o.next();break;default:l=o.next()}return ge.default.debug("}"),T[O]=P,T}function _(){let T={},P={},E;for(ge.default.debug("Layer {"),l=o.next();!ii(l,0,"ENDTAB");)switch(l.code){case 2:P.name=l.value,E=l.value,l=o.next();break;case 62:P.visible=l.value>=0,P.colorIndex=Math.abs(l.value),P.color=i0(P.colorIndex),l=o.next();break;case 70:P.frozen=(l.value&1)!=0||(l.value&2)!=0,l=o.next();break;case 0:l.value==="LAYER"&&(ge.default.debug("}"),T[E]=P,ge.default.debug("Layer {"),P={},E=void 0,l=o.next());break;default:as(l),l=o.next();break}return ge.default.debug("}"),T[E]=P,T}let A={VPORT:{tableRecordsProperty:"viewPorts",tableName:"viewPort",dxfSymbolName:"VPORT",parseTableRecords:b},LTYPE:{tableRecordsProperty:"lineTypes",tableName:"lineType",dxfSymbolName:"LTYPE",parseTableRecords:v},LAYER:{tableRecordsProperty:"layers",tableName:"layer",dxfSymbolName:"LAYER",parseTableRecords:_}};function C(T){let P=[],E=T?"ENDBLK":"ENDSEC";for(T||(l=o.next());;)if(l.code===0){if(l.value===E)break;let O=c._entityHandlers[l.value];if(O!=null){ge.default.debug(l.value+" {");let B=O.parseEntity(o,l);l=o.lastReadGroup,ge.default.debug("}"),L(B),P.push(B)}else{ge.default.warn("Unhandled entity "+l.value),l=o.next();continue}}else l=o.next();return E=="ENDSEC"&&(l=o.next()),P}function S(T){let P={},E=T.code;if(P.x=T.value,E+=10,T=o.next(),T.code!=E)throw new Error("Expected code for point value to be "+E+" but got "+T.code+".");return P.y=T.value,E+=10,T=o.next(),T.code!=E?(o.rewind(),P):(P.z=T.value,P)}function L(T){if(!T)throw new TypeError("entity cannot be undefined or null");T.handle||(T.handle=i++)}return a(),e}}});var vf,_f=Qt(()=>{Gc();Gc();vf=zs});function Xc(n){let t;try{t=new vf().parseSync(n)}catch(b){throw new Error(`This DXF could not be read (${b.message||b}). Save it again as ASCII DXF.`)}if(!t)throw new Error("This DXF could not be read. Save it again as ASCII DXF.");let e=Number(t.header?.$INSUNITS??0),i=s0[e]??1,s=t.tables?.layer?.layers||{},o=[],c={},l=b=>{c[b]=(c[b]||0)+1},a=(b,v)=>{let _=b.colorIndex;if(b.color!==void 0&&_!==0&&_!==256)return bf(b.color);if(_===0&&v)return v;let A=s[b.layer];return A&&A.color!==void 0?bf(A.color):v||"#000000"},f=(b,v,_,A,C)=>{if(b.length<2)return;let S=os(b.map(L=>Nr(A,L)),v);S.length<2||o.push({pts:S,closed:v&&S.length>2,color:C,layer:_.layer||"0"})},d=b=>(b.extrusionDirectionZ??b.extrusionDirection?.z??1)<0?[-1,0,0,1,0,0]:$u;function g(b,v,_){let A=Math.hypot(v.x-b.x,v.y-b.y);if(A<1e-12)return[];let C=Math.abs(_),S=A*(1+C*C)/(4*C),L=(b.x+v.x)/2,T=(b.y+v.y)/2,P=Math.sign(_)*(S-C*A/2),E=-(v.y-b.y)/A,O=(v.x-b.x)/A,B=L+E*P,D=T+O*P,V=Math.atan2(b.y-D,b.x-B),H=Math.atan2(v.y-D,v.x-B);return Bs(B,D,S,V,H,_>0).slice(1)}function p(b,v,_){let A=(b.vertices||[]).filter(T=>Number.isFinite(T.x)&&Number.isFinite(T.y));if(A.length<2)return;let C=!!b.shape,S=[[A[0].x,A[0].y]],L=C?A.length:A.length-1;for(let T=0;T<L;T++){let P=A[T],E=A[(T+1)%A.length];P.bulge?S.push(...g(P,E,P.bulge)):S.push([E.x,E.y])}f(S,C,b,v,_)}function x(b,v,_){let A=(b.controlPoints||[]).map(T=>[T.x,T.y]),C=b.knotValues||[],S=b.degreeOfSplineCurve||3;if(A.length>S&&C.length===A.length+S+1){let T=C[S],P=C[A.length],E=0;for(let D=1;D<A.length;D++)E+=Math.hypot(A[D][0]-A[D-1][0],A[D][1]-A[D-1][1]);let O=Math.max(A.length*8,Math.min(4e3,Math.ceil(E/.2))),B=[];for(let D=0;D<=O;D++)B.push(o0(S,A,C,T+(P-T)*D/O));return f(B,!!b.closed,b,v,_)}let L=(b.fitPoints||[]).map(T=>[T.x,T.y]);L.length>1&&f(L,!!b.closed,b,v,_)}function y(b,v,_,A){if(!(A>8))for(let C of b||[]){if(C.inPaperSpace||C.visible===!1)continue;let S=s[C.layer];if(S&&(S.visible===!1||S.frozen))continue;let L=a(C,_),T=Ri(v,d(C));switch(C.type){case"LINE":C.vertices?.length>=2&&f(C.vertices.map(P=>[P.x,P.y]),!1,C,v,L);break;case"LWPOLYLINE":case"POLYLINE":if(C.is3dPolygonMesh||C.isPolyfaceMesh){l("mesh");break}p(C,T,L);break;case"CIRCLE":f(ia(C.center.x,C.center.y,C.radius),!0,C,T,L);break;case"ARC":f(Bs(C.center.x,C.center.y,C.radius,C.startAngle,C.endAngle,!0),!1,C,T,L);break;case"ELLIPSE":{let P=C.startAngle===void 0||Math.abs((C.endAngle??0)-(C.startAngle??0)-Math.PI*2)<1e-6||C.startAngle===0&&Math.abs(C.endAngle-Math.PI*2)<1e-6,E=sa(C.center.x,C.center.y,C.majorAxisEndPoint.x,C.majorAxisEndPoint.y,C.axisRatio,C.startAngle??0,C.endAngle??Math.PI*2);f(E,P,C,T,L);break}case"SPLINE":x(C,v,L);break;case"SOLID":{let P=(C.points||[]).filter(Boolean);if(P.length>=3){let E=P.length===4?[P[0],P[1],P[3],P[2]]:P;f(E.map(O=>[O.x,O.y]).concat([[E[0].x,E[0].y]]),!0,C,T,L)}break}case"INSERT":{let P=t.blocks?.[C.name];if(!P){l("missing block");break}let E=(C.rotation||0)*Math.PI/180,O=Math.cos(E),B=Math.sin(E),D=C.xScale??1,V=C.yScale??1,H=P.position||{x:0,y:0},z=Math.max(1,C.columnCount||1),Y=Math.max(1,C.rowCount||1);for(let q=0;q<Y;q++)for(let Q=0;Q<z;Q++){let ht=(C.position?.x||0)+Q*(C.columnSpacing||0)*O-q*(C.rowSpacing||0)*B,j=(C.position?.y||0)+Q*(C.columnSpacing||0)*B+q*(C.rowSpacing||0)*O,rt=Ri(Ri(v,[O*D,B*D,-B*V,O*V,ht,j]),[1,0,0,1,-H.x,-H.y]);y(P.entities,rt,L,A+1)}break}case"TEXT":case"MTEXT":case"ATTDEF":l("text");break;case"DIMENSION":l("dimension");break;case"POINT":break;default:l(C.type.toLowerCase())}}}return y(t.entities,[i,0,0,i,0,0],null,0),{shapes:o,units:r0[e]??"mm",skipped:c}}function o0(n,t,e,i){let s=n;for(;s<t.length-1&&i>=e[s+1];)s++;let o=[];for(let c=0;c<=n;c++)o.push(t[c+s-n].slice());for(let c=1;c<=n;c++)for(let l=n;l>=c;l--){let a=l+s-n,f=e[a+n-c+1]-e[a],d=f===0?0:(i-e[a])/f;o[l]=[(1-d)*o[l-1][0]+d*o[l][0],(1-d)*o[l-1][1]+d*o[l][1]]}return o[n]}var s0,r0,bf,Mf=Qt(()=>{_f();Dr();s0={0:1,1:25.4,2:304.8,4:1,5:10,6:1e3,8:254e-7,9:.0254,10:914.4,13:.001,14:100},r0={0:"mm (no units set)",1:"in",2:"ft",4:"mm",5:"cm",6:"m",8:"\xB5in",9:"mil",10:"yd",13:"\xB5m",14:"dm"},bf=n=>"#"+(n>>>0&16777215).toString(16).padStart(6,"0")});async function Wc(n,t){let e=n instanceof Uint8Array?n:new Uint8Array(n),i=-1;for(let o=0;o<Math.min(e.length-4,1024)&&i<0;o++)h0(e.subarray(o))&&(i=o);if(i<0)throw new Error(a0);e=e.slice();let s=await t.getDocument({data:e,isEvalSupported:!1,disableFontFace:!0,useSystemFonts:!1,verbosity:0}).promise;try{let o=await s.getPage(1),c=await o.getOperatorList({annotationMode:t.AnnotationMode.DISABLE}),l=await s.getOptionalContentConfig().catch(()=>null);return{...u0(o,c,t.OPS,l),units:"pt",pages:s.numPages}}finally{await s.destroy()}}function u0(n,{fnArray:t,argsArray:e},i,s){let o=[];for(let z in i)o[i[z]]=z;let c=n.getViewport({scale:1}),l=Ri([Kr,0,0,-Kr,0,c.height*Kr],c.transform),a=c.width*Kr,f=c.height*Kr,d=[],g={},p=z=>{g[z]=(g[z]||0)+1},x={ctm:l,stroke:"#000000",fill:"#000000"},y=[],b=[],v=[],_=null,A=[0,0],C=[0,0],S=!1,L=()=>{for(let z=b.length-1;z>=0;z--)if(b[z]?.layer!==void 0)return b[z].layer;return""},T=()=>b.some(z=>z?.hidden),P=(z,Y)=>Nr(x.ctm,[z,Y]),E=(z,Y)=>{_={pts:[P(z,Y)],closed:!1},v.push(_),A=C=[z,Y]},O=()=>{_||E(A[0],A[1])},B=()=>{_&&(_.closed=!0,_=null,A=C)};function D(z,Y){let q=0;for(let Q of z)switch(o[Q]){case"moveTo":E(Y[q],Y[q+1]),q+=2;break;case"lineTo":O(),A=[Y[q],Y[q+1]],_.pts.push(P(...A)),q+=2;break;case"curveTo":case"curveTo2":case"curveTo3":{O();let ht,j,rt;o[Q]==="curveTo"?(ht=[Y[q],Y[q+1]],j=[Y[q+2],Y[q+3]],rt=[Y[q+4],Y[q+5]],q+=6):o[Q]==="curveTo2"?(ht=A,j=[Y[q],Y[q+1]],rt=[Y[q+2],Y[q+3]],q+=4):(ht=[Y[q],Y[q+1]],rt=[Y[q+2],Y[q+3]],j=rt,q+=4),Ii(_.pts[_.pts.length-1],P(...ht),P(...j),P(...rt),_.pts),A=rt;break}case"closePath":B();break;case"rectangle":{let[ht,j,rt,lt]=Y.slice(q,q+4);q+=4,E(ht,j),_.pts.push(P(ht+rt,j),P(ht+rt,j+lt),P(ht,j+lt)),B();break}}}let V=z=>{if(!z.filled||z.stroked||z.color!=="#ffffff"||z.pts.length!==5)return!1;let Y=z.pts.map(Et=>Et[0]),q=z.pts.map(Et=>Et[1]),Q=Math.min(...Y),ht=Math.max(...Y),j=Math.min(...q),rt=Math.max(...q),lt=.1;return Q>lt||j>lt||ht<a-lt||rt<f-lt?!1:z.pts.every(Et=>(Math.abs(Et[0]-Q)<lt||Math.abs(Et[0]-ht)<lt)&&(Math.abs(Et[1]-j)<lt||Math.abs(Et[1]-rt)<lt))};function H([z,Y,q]){q&&B();let Q=T();for(let ht of v){let j=ht.closed||Y,rt=os(ht.pts,j);if(rt.length<2)continue;let lt={pts:rt,closed:j&&rt.length>2,color:z?x.stroke:x.fill,layer:L(),filled:Y};if(Q){p("hidden");continue}if(V({...lt,stroked:z})){p("background");continue}d.push(lt)}v=[],_=null}for(let z=0;z<t.length;z++){let Y=o[t[z]],q=e[z];if(wf[Y]){H(wf[Y]);continue}if(l0.includes(Y)){S=!0;continue}if(c0.includes(Y)){p("image");continue}switch(Y){case"constructPath":D(q[0],q[1]);break;case"endPath":v=[],_=null;break;case"save":y.push({...x});break;case"restore":y.length&&(x=y.pop());break;case"transform":x.ctm=Ri(x.ctm,q);break;case"paintFormXObjectBegin":y.push({...x}),q[0]&&(x.ctm=Ri(x.ctm,q[0]));break;case"paintFormXObjectEnd":y.length&&(x=y.pop());break;case"setStrokeRGBColor":x.stroke=Sf(q);break;case"setFillRGBColor":x.fill=Sf(q);break;case"setStrokeColorN":case"setFillColorN":break;case"beginText":S=!1;break;case"endText":S&&p("text"),S=!1;break;case"shadingFill":p("gradient");break;case"beginMarkedContentProps":{let Q=q[0]==="OC"?q[1]:null;if(!Q){b.push(null);break}let ht=Q.type==="OCG"?s?.getGroup(Q.id):null;b.push({layer:ht?.name??"",hidden:s?!s.isVisible(Q):!1});break}case"beginMarkedContent":b.push(null);break;case"endMarkedContent":b.pop();break}}return{shapes:d,skipped:g}}var Kr,Sf,a0,wf,l0,c0,h0,Ef=Qt(()=>{Dr();Kr=25.4/72,Sf=n=>"#"+(n[0]<<16|n[1]<<8|n[2]).toString(16).padStart(6,"0"),a0='This .ai file was saved without PDF content. In Illustrator, save it again with "Create PDF Compatible File" on, or export a PDF or SVG.',wf={stroke:[!0,!1,!1],closeStroke:[!0,!1,!0],fill:[!1,!0,!1],eoFill:[!1,!0,!1],fillStroke:[!0,!0,!1],eoFillStroke:[!0,!0,!1],closeFillStroke:[!0,!0,!0],closeEOFillStroke:[!0,!0,!0]},l0=["showText","showSpacedText","nextLineShowText","nextLineSetSpacingShowText"],c0=["paintImageXObject","paintInlineImageXObject","paintInlineImageXObjectGroup","paintImageXObjectRepeat","paintImageMaskXObject","paintImageMaskXObjectGroup","paintImageMaskXObjectRepeat","paintSolidColorImageMask"],h0=n=>n.length>=4&&n[0]===37&&n[1]===80&&n[2]===68&&n[3]===70});var Tf=Qt(()=>{});var Af=Hu(($S,aa)=>{(function(){"use strict";var n={};n.version="6.4.2.2",n.use_lines=!0,n.use_xyz=!1;var t=!1;typeof aa<"u"&&aa.exports?(aa.exports=n,t=!0):(typeof define=="function"&&define.amd&&define(n),typeof document<"u"?window.ClipperLib=n:self.ClipperLib=n);var e;if(t){var i="chrome";e="Netscape"}else{var i=navigator.userAgent.toString().toLowerCase();e=navigator.appName}var s={};i.indexOf("chrome")!=-1&&i.indexOf("chromium")==-1?s.chrome=1:s.chrome=0,i.indexOf("chromium")!=-1?s.chromium=1:s.chromium=0,i.indexOf("safari")!=-1&&i.indexOf("chrome")==-1&&i.indexOf("chromium")==-1?s.safari=1:s.safari=0,i.indexOf("firefox")!=-1?s.firefox=1:s.firefox=0,i.indexOf("firefox/17")!=-1?s.firefox17=1:s.firefox17=0,i.indexOf("firefox/15")!=-1?s.firefox15=1:s.firefox15=0,i.indexOf("firefox/3")!=-1?s.firefox3=1:s.firefox3=0,i.indexOf("opera")!=-1?s.opera=1:s.opera=0,i.indexOf("msie 10")!=-1?s.msie10=1:s.msie10=0,i.indexOf("msie 9")!=-1?s.msie9=1:s.msie9=0,i.indexOf("msie 8")!=-1?s.msie8=1:s.msie8=0,i.indexOf("msie 7")!=-1?s.msie7=1:s.msie7=0,i.indexOf("msie ")!=-1?s.msie=1:s.msie=0,n.biginteger_used=null;var o,c=0xdeadbeefcafe,l=(c&16777215)==15715070;function a(r,h,u){n.biginteger_used=1,r!=null&&(typeof r=="number"&&typeof h>"u"?this.fromInt(r):typeof r=="number"?this.fromNumber(r,h,u):h==null&&typeof r!="string"?this.fromString(r,256):this.fromString(r,h))}function f(){return new a(null,void 0,void 0)}function d(r,h,u,m,M,I){for(;--I>=0;){var k=h*this[r++]+u[m]+M;M=Math.floor(k/67108864),u[m++]=k&67108863}return M}function g(r,h,u,m,M,I){for(var k=h&32767,$=h>>15;--I>=0;){var Z=this[r]&32767,nt=this[r++]>>15,yt=$*Z+nt*k;Z=k*Z+((yt&32767)<<15)+u[m]+(M&1073741823),M=(Z>>>30)+(yt>>>15)+$*nt+(M>>>30),u[m++]=Z&1073741823}return M}function p(r,h,u,m,M,I){for(var k=h&16383,$=h>>14;--I>=0;){var Z=this[r]&16383,nt=this[r++]>>14,yt=$*Z+nt*k;Z=k*Z+((yt&16383)<<14)+u[m]+M,M=(Z>>28)+(yt>>14)+$*nt,u[m++]=Z&268435455}return M}l&&e=="Microsoft Internet Explorer"?(a.prototype.am=g,o=30):l&&e!="Netscape"?(a.prototype.am=d,o=26):(a.prototype.am=p,o=28),a.prototype.DB=o,a.prototype.DM=(1<<o)-1,a.prototype.DV=1<<o;var x=52;a.prototype.FV=Math.pow(2,x),a.prototype.F1=x-o,a.prototype.F2=2*o-x;var y="0123456789abcdefghijklmnopqrstuvwxyz",b=new Array,v,_;for(v=48,_=0;_<=9;++_)b[v++]=_;for(v=97,_=10;_<36;++_)b[v++]=_;for(v=65,_=10;_<36;++_)b[v++]=_;function A(r){return y.charAt(r)}function C(r,h){var u=b[r.charCodeAt(h)];return u??-1}function S(r){for(var h=this.t-1;h>=0;--h)r[h]=this[h];r.t=this.t,r.s=this.s}function L(r){this.t=1,this.s=r<0?-1:0,r>0?this[0]=r:r<-1?this[0]=r+this.DV:this.t=0}function T(r){var h=f();return h.fromInt(r),h}function P(r,h){var u;if(h==16)u=4;else if(h==8)u=3;else if(h==256)u=8;else if(h==2)u=1;else if(h==32)u=5;else if(h==4)u=2;else{this.fromRadix(r,h);return}this.t=0,this.s=0;for(var m=r.length,M=!1,I=0;--m>=0;){var k=u==8?r[m]&255:C(r,m);if(k<0){r.charAt(m)=="-"&&(M=!0);continue}M=!1,I==0?this[this.t++]=k:I+u>this.DB?(this[this.t-1]|=(k&(1<<this.DB-I)-1)<<I,this[this.t++]=k>>this.DB-I):this[this.t-1]|=k<<I,I+=u,I>=this.DB&&(I-=this.DB)}u==8&&(r[0]&128)!=0&&(this.s=-1,I>0&&(this[this.t-1]|=(1<<this.DB-I)-1<<I)),this.clamp(),M&&a.ZERO.subTo(this,this)}function E(){for(var r=this.s&this.DM;this.t>0&&this[this.t-1]==r;)--this.t}function O(r){if(this.s<0)return"-"+this.negate().toString(r);var h;if(r==16)h=4;else if(r==8)h=3;else if(r==2)h=1;else if(r==32)h=5;else if(r==4)h=2;else return this.toRadix(r);var u=(1<<h)-1,m,M=!1,I="",k=this.t,$=this.DB-k*this.DB%h;if(k-- >0)for($<this.DB&&(m=this[k]>>$)>0&&(M=!0,I=A(m));k>=0;)$<h?(m=(this[k]&(1<<$)-1)<<h-$,m|=this[--k]>>($+=this.DB-h)):(m=this[k]>>($-=h)&u,$<=0&&($+=this.DB,--k)),m>0&&(M=!0),M&&(I+=A(m));return M?I:"0"}function B(){var r=f();return a.ZERO.subTo(this,r),r}function D(){return this.s<0?this.negate():this}function V(r){var h=this.s-r.s;if(h!=0)return h;var u=this.t;if(h=u-r.t,h!=0)return this.s<0?-h:h;for(;--u>=0;)if((h=this[u]-r[u])!=0)return h;return 0}function H(r){var h=1,u;return(u=r>>>16)!=0&&(r=u,h+=16),(u=r>>8)!=0&&(r=u,h+=8),(u=r>>4)!=0&&(r=u,h+=4),(u=r>>2)!=0&&(r=u,h+=2),(u=r>>1)!=0&&(r=u,h+=1),h}function z(){return this.t<=0?0:this.DB*(this.t-1)+H(this[this.t-1]^this.s&this.DM)}function Y(r,h){var u;for(u=this.t-1;u>=0;--u)h[u+r]=this[u];for(u=r-1;u>=0;--u)h[u]=0;h.t=this.t+r,h.s=this.s}function q(r,h){for(var u=r;u<this.t;++u)h[u-r]=this[u];h.t=Math.max(this.t-r,0),h.s=this.s}function Q(r,h){var u=r%this.DB,m=this.DB-u,M=(1<<m)-1,I=Math.floor(r/this.DB),k=this.s<<u&this.DM,$;for($=this.t-1;$>=0;--$)h[$+I+1]=this[$]>>m|k,k=(this[$]&M)<<u;for($=I-1;$>=0;--$)h[$]=0;h[I]=k,h.t=this.t+I+1,h.s=this.s,h.clamp()}function ht(r,h){h.s=this.s;var u=Math.floor(r/this.DB);if(u>=this.t){h.t=0;return}var m=r%this.DB,M=this.DB-m,I=(1<<m)-1;h[0]=this[u]>>m;for(var k=u+1;k<this.t;++k)h[k-u-1]|=(this[k]&I)<<M,h[k-u]=this[k]>>m;m>0&&(h[this.t-u-1]|=(this.s&I)<<M),h.t=this.t-u,h.clamp()}function j(r,h){for(var u=0,m=0,M=Math.min(r.t,this.t);u<M;)m+=this[u]-r[u],h[u++]=m&this.DM,m>>=this.DB;if(r.t<this.t){for(m-=r.s;u<this.t;)m+=this[u],h[u++]=m&this.DM,m>>=this.DB;m+=this.s}else{for(m+=this.s;u<r.t;)m-=r[u],h[u++]=m&this.DM,m>>=this.DB;m-=r.s}h.s=m<0?-1:0,m<-1?h[u++]=this.DV+m:m>0&&(h[u++]=m),h.t=u,h.clamp()}function rt(r,h){var u=this.abs(),m=r.abs(),M=u.t;for(h.t=M+m.t;--M>=0;)h[M]=0;for(M=0;M<m.t;++M)h[M+u.t]=u.am(0,m[M],h,M,0,u.t);h.s=0,h.clamp(),this.s!=r.s&&a.ZERO.subTo(h,h)}function lt(r){for(var h=this.abs(),u=r.t=2*h.t;--u>=0;)r[u]=0;for(u=0;u<h.t-1;++u){var m=h.am(u,h[u],r,2*u,0,1);(r[u+h.t]+=h.am(u+1,2*h[u],r,2*u+1,m,h.t-u-1))>=h.DV&&(r[u+h.t]-=h.DV,r[u+h.t+1]=1)}r.t>0&&(r[r.t-1]+=h.am(u,h[u],r,2*u,0,1)),r.s=0,r.clamp()}function Et(r,h,u){var m=r.abs();if(!(m.t<=0)){var M=this.abs();if(M.t<m.t){h?.fromInt(0),u!=null&&this.copyTo(u);return}u==null&&(u=f());var I=f(),k=this.s,$=r.s,Z=this.DB-H(m[m.t-1]);Z>0?(m.lShiftTo(Z,I),M.lShiftTo(Z,u)):(m.copyTo(I),M.copyTo(u));var nt=I.t,yt=I[nt-1];if(yt!=0){var mt=yt*(1<<this.F1)+(nt>1?I[nt-2]>>this.F2:0),St=this.FV/mt,$t=(1<<this.F1)/mt,se=1<<this.F2,he=u.t,Re=he-nt,_n=h??f();for(I.dlShiftTo(Re,_n),u.compareTo(_n)>=0&&(u[u.t++]=1,u.subTo(_n,u)),a.ONE.dlShiftTo(nt,_n),_n.subTo(I,I);I.t<nt;)I[I.t++]=0;for(;--Re>=0;){var ni=u[--he]==yt?this.DM:Math.floor(u[he]*St+(u[he-1]+se)*$t);if((u[he]+=I.am(0,ni,u,Re,0,nt))<ni)for(I.dlShiftTo(Re,_n),u.subTo(_n,u);u[he]<--ni;)u.subTo(_n,u)}h!=null&&(u.drShiftTo(nt,h),k!=$&&a.ZERO.subTo(h,h)),u.t=nt,u.clamp(),Z>0&&u.rShiftTo(Z,u),k<0&&a.ZERO.subTo(u,u)}}}function Ft(r){var h=f();return this.abs().divRemTo(r,null,h),this.s<0&&h.compareTo(a.ZERO)>0&&r.subTo(h,h),h}function kt(r){this.m=r}function ne(r){return r.s<0||r.compareTo(this.m)>=0?r.mod(this.m):r}function ie(r){return r}function ut(r){r.divRemTo(this.m,null,r)}function gt(r,h,u){r.multiplyTo(h,u),this.reduce(u)}function zt(r,h){r.squareTo(h),this.reduce(h)}kt.prototype.convert=ne,kt.prototype.revert=ie,kt.prototype.reduce=ut,kt.prototype.mulTo=gt,kt.prototype.sqrTo=zt;function jt(){if(this.t<1)return 0;var r=this[0];if((r&1)==0)return 0;var h=r&3;return h=h*(2-(r&15)*h)&15,h=h*(2-(r&255)*h)&255,h=h*(2-((r&65535)*h&65535))&65535,h=h*(2-r*h%this.DV)%this.DV,h>0?this.DV-h:-h}function Nt(r){this.m=r,this.mp=r.invDigit(),this.mpl=this.mp&32767,this.mph=this.mp>>15,this.um=(1<<r.DB-15)-1,this.mt2=2*r.t}function oe(r){var h=f();return r.abs().dlShiftTo(this.m.t,h),h.divRemTo(this.m,null,h),r.s<0&&h.compareTo(a.ZERO)>0&&this.m.subTo(h,h),h}function ze(r){var h=f();return r.copyTo(h),this.reduce(h),h}function le(r){for(;r.t<=this.mt2;)r[r.t++]=0;for(var h=0;h<this.m.t;++h){var u=r[h]&32767,m=u*this.mpl+((u*this.mph+(r[h]>>15)*this.mpl&this.um)<<15)&r.DM;for(u=h+this.m.t,r[u]+=this.m.am(0,m,r,h,0,this.m.t);r[u]>=r.DV;)r[u]-=r.DV,r[++u]++}r.clamp(),r.drShiftTo(this.m.t,r),r.compareTo(this.m)>=0&&r.subTo(this.m,r)}function de(r,h){r.squareTo(h),this.reduce(h)}function Me(r,h,u){r.multiplyTo(h,u),this.reduce(u)}Nt.prototype.convert=oe,Nt.prototype.revert=ze,Nt.prototype.reduce=le,Nt.prototype.mulTo=Me,Nt.prototype.sqrTo=de;function ue(){return(this.t>0?this[0]&1:this.s)==0}function Ce(r,h){if(r>4294967295||r<1)return a.ONE;var u=f(),m=f(),M=h.convert(this),I=H(r)-1;for(M.copyTo(u);--I>=0;)if(h.sqrTo(u,m),(r&1<<I)>0)h.mulTo(m,M,u);else{var k=u;u=m,m=k}return h.revert(u)}function Ge(r,h){var u;return r<256||h.isEven()?u=new kt(h):u=new Nt(h),this.exp(r,u)}a.prototype.copyTo=S,a.prototype.fromInt=L,a.prototype.fromString=P,a.prototype.clamp=E,a.prototype.dlShiftTo=Y,a.prototype.drShiftTo=q,a.prototype.lShiftTo=Q,a.prototype.rShiftTo=ht,a.prototype.subTo=j,a.prototype.multiplyTo=rt,a.prototype.squareTo=lt,a.prototype.divRemTo=Et,a.prototype.invDigit=jt,a.prototype.isEven=ue,a.prototype.exp=Ce,a.prototype.toString=O,a.prototype.negate=B,a.prototype.abs=D,a.prototype.compareTo=V,a.prototype.bitLength=z,a.prototype.mod=Ft,a.prototype.modPowInt=Ge,a.ZERO=T(0),a.ONE=T(1);function $e(){var r=f();return this.copyTo(r),r}function Pe(){if(this.s<0){if(this.t==1)return this[0]-this.DV;if(this.t==0)return-1}else{if(this.t==1)return this[0];if(this.t==0)return 0}return(this[1]&(1<<32-this.DB)-1)<<this.DB|this[0]}function Ue(){return this.t==0?this.s:this[0]<<24>>24}function et(){return this.t==0?this.s:this[0]<<16>>16}function He(r){return Math.floor(Math.LN2*this.DB/Math.log(r))}function pe(){return this.s<0?-1:this.t<=0||this.t==1&&this[0]<=0?0:1}function W(r){if(r==null&&(r=10),this.signum()==0||r<2||r>36)return"0";var h=this.chunkSize(r),u=Math.pow(r,h),m=T(u),M=f(),I=f(),k="";for(this.divRemTo(m,M,I);M.signum()>0;)k=(u+I.intValue()).toString(r).substr(1)+k,M.divRemTo(m,M,I);return I.intValue().toString(r)+k}function R(r,h){this.fromInt(0),h==null&&(h=10);for(var u=this.chunkSize(h),m=Math.pow(h,u),M=!1,I=0,k=0,$=0;$<r.length;++$){var Z=C(r,$);if(Z<0){r.charAt($)=="-"&&this.signum()==0&&(M=!0);continue}k=h*k+Z,++I>=u&&(this.dMultiply(m),this.dAddOffset(k,0),I=0,k=0)}I>0&&(this.dMultiply(Math.pow(h,I)),this.dAddOffset(k,0)),M&&a.ZERO.subTo(this,this)}function st(r,h,u){if(typeof h=="number")if(r<2)this.fromInt(1);else for(this.fromNumber(r,u),this.testBit(r-1)||this.bitwiseTo(a.ONE.shiftLeft(r-1),Vt,this),this.isEven()&&this.dAddOffset(1,0);!this.isProbablePrime(h);)this.dAddOffset(2,0),this.bitLength()>r&&this.subTo(a.ONE.shiftLeft(r-1),this);else{var m=new Array,M=r&7;m.length=(r>>3)+1,h.nextBytes(m),M>0?m[0]&=(1<<M)-1:m[0]=0,this.fromString(m,256)}}function ct(){var r=this.t,h=new Array;h[0]=this.s;var u=this.DB-r*this.DB%8,m,M=0;if(r-- >0)for(u<this.DB&&(m=this[r]>>u)!=(this.s&this.DM)>>u&&(h[M++]=m|this.s<<this.DB-u);r>=0;)u<8?(m=(this[r]&(1<<u)-1)<<8-u,m|=this[--r]>>(u+=this.DB-8)):(m=this[r]>>(u-=8)&255,u<=0&&(u+=this.DB,--r)),(m&128)!=0&&(m|=-256),M==0&&(this.s&128)!=(m&128)&&++M,(M>0||m!=this.s)&&(h[M++]=m);return h}function ft(r){return this.compareTo(r)==0}function Tt(r){return this.compareTo(r)<0?this:r}function Ct(r){return this.compareTo(r)>0?this:r}function dt(r,h,u){var m,M,I=Math.min(r.t,this.t);for(m=0;m<I;++m)u[m]=h(this[m],r[m]);if(r.t<this.t){for(M=r.s&this.DM,m=I;m<this.t;++m)u[m]=h(this[m],M);u.t=this.t}else{for(M=this.s&this.DM,m=I;m<r.t;++m)u[m]=h(M,r[m]);u.t=r.t}u.s=h(this.s,r.s),u.clamp()}function _t(r,h){return r&h}function Rt(r){var h=f();return this.bitwiseTo(r,_t,h),h}function Vt(r,h){return r|h}function Lt(r){var h=f();return this.bitwiseTo(r,Vt,h),h}function Pt(r,h){return r^h}function Ht(r){var h=f();return this.bitwiseTo(r,Pt,h),h}function Yt(r,h){return r&~h}function ee(r){var h=f();return this.bitwiseTo(r,Yt,h),h}function U(){for(var r=f(),h=0;h<this.t;++h)r[h]=this.DM&~this[h];return r.t=this.t,r.s=~this.s,r}function It(r){var h=f();return r<0?this.rShiftTo(-r,h):this.lShiftTo(r,h),h}function xt(r){var h=f();return r<0?this.lShiftTo(-r,h):this.rShiftTo(r,h),h}function At(r){if(r==0)return-1;var h=0;return(r&65535)==0&&(r>>=16,h+=16),(r&255)==0&&(r>>=8,h+=8),(r&15)==0&&(r>>=4,h+=4),(r&3)==0&&(r>>=2,h+=2),(r&1)==0&&++h,h}function Dt(){for(var r=0;r<this.t;++r)if(this[r]!=0)return r*this.DB+At(this[r]);return this.s<0?this.t*this.DB:-1}function bt(r){for(var h=0;r!=0;)r&=r-1,++h;return h}function Gt(){for(var r=0,h=this.s&this.DM,u=0;u<this.t;++u)r+=bt(this[u]^h);return r}function Bt(r){var h=Math.floor(r/this.DB);return h>=this.t?this.s!=0:(this[h]&1<<r%this.DB)!=0}function Se(r,h){var u=a.ONE.shiftLeft(r);return this.bitwiseTo(u,h,u),u}function me(r){return this.changeBit(r,Vt)}function Je(r){return this.changeBit(r,Yt)}function dn(r){return this.changeBit(r,Pt)}function Is(r,h){for(var u=0,m=0,M=Math.min(r.t,this.t);u<M;)m+=this[u]+r[u],h[u++]=m&this.DM,m>>=this.DB;if(r.t<this.t){for(m+=r.s;u<this.t;)m+=this[u],h[u++]=m&this.DM,m>>=this.DB;m+=this.s}else{for(m+=this.s;u<r.t;)m+=r[u],h[u++]=m&this.DM,m>>=this.DB;m+=r.s}h.s=m<0?-1:0,m>0?h[u++]=m:m<-1&&(h[u++]=this.DV+m),h.t=u,h.clamp()}function Dn(r){var h=f();return this.addTo(r,h),h}function is(r){var h=f();return this.subTo(r,h),h}function ss(r){var h=f();return this.multiplyTo(r,h),h}function Rs(){var r=f();return this.squareTo(r),r}function Ls(r){var h=f();return this.divRemTo(r,h,null),h}function Pi(r){var h=f();return this.divRemTo(r,null,h),h}function On(r){var h=f(),u=f();return this.divRemTo(r,h,u),new Array(h,u)}function wn(r){this[this.t]=this.am(0,r-1,this,0,0,this.t),++this.t,this.clamp()}function Ns(r,h){if(r!=0){for(;this.t<=h;)this[this.t++]=0;for(this[h]+=r;this[h]>=this.DV;)this[h]-=this.DV,++h>=this.t&&(this[this.t++]=0),++this[h]}}function ei(){}function _e(r){return r}function rs(r,h,u){r.multiplyTo(h,u)}function Hn(r,h){r.squareTo(h)}ei.prototype.convert=_e,ei.prototype.revert=_e,ei.prototype.mulTo=rs,ei.prototype.sqrTo=Hn;function Ds(r){return this.exp(r,new ei)}function Os(r,h,u){var m=Math.min(this.t+r.t,h);for(u.s=0,u.t=m;m>0;)u[--m]=0;var M;for(M=u.t-this.t;m<M;++m)u[m+this.t]=this.am(0,r[m],u,m,0,this.t);for(M=Math.min(r.t,h);m<M;++m)this.am(0,r[m],u,m,0,h-m);u.clamp()}function Fs(r,h,u){--h;var m=u.t=this.t+r.t-h;for(u.s=0;--m>=0;)u[m]=0;for(m=Math.max(h-this.t,0);m<r.t;++m)u[this.t+m-h]=this.am(h-m,r[m],u,0,0,this.t+m-h);u.clamp(),u.drShiftTo(1,u)}function Gn(r){this.r2=f(),this.q3=f(),a.ONE.dlShiftTo(2*r.t,this.r2),this.mu=this.r2.divide(r),this.m=r}function F(r){if(r.s<0||r.t>2*this.m.t)return r.mod(this.m);if(r.compareTo(this.m)<0)return r;var h=f();return r.copyTo(h),this.reduce(h),h}function G(r){return r}function ot(r){for(r.drShiftTo(this.m.t-1,this.r2),r.t>this.m.t+1&&(r.t=this.m.t+1,r.clamp()),this.mu.multiplyUpperTo(this.r2,this.m.t+1,this.q3),this.m.multiplyLowerTo(this.q3,this.m.t+1,this.r2);r.compareTo(this.r2)<0;)r.dAddOffset(1,this.m.t+1);for(r.subTo(this.r2,r);r.compareTo(this.m)>=0;)r.subTo(this.m,r)}function w(r,h){r.squareTo(h),this.reduce(h)}function N(r,h,u){r.multiplyTo(h,u),this.reduce(u)}Gn.prototype.convert=F,Gn.prototype.revert=G,Gn.prototype.reduce=ot,Gn.prototype.mulTo=N,Gn.prototype.sqrTo=w;function X(r,h){var u=r.bitLength(),m,M=T(1),I;if(u<=0)return M;u<18?m=1:u<48?m=3:u<144?m=4:u<768?m=5:m=6,u<8?I=new kt(h):h.isEven()?I=new Gn(h):I=new Nt(h);var k=new Array,$=3,Z=m-1,nt=(1<<m)-1;if(k[1]=I.convert(this),m>1){var yt=f();for(I.sqrTo(k[1],yt);$<=nt;)k[$]=f(),I.mulTo(yt,k[$-2],k[$]),$+=2}var mt=r.t-1,St,$t=!0,se=f(),he;for(u=H(r[mt])-1;mt>=0;){for(u>=Z?St=r[mt]>>u-Z&nt:(St=(r[mt]&(1<<u+1)-1)<<Z-u,mt>0&&(St|=r[mt-1]>>this.DB+u-Z)),$=m;(St&1)==0;)St>>=1,--$;if((u-=$)<0&&(u+=this.DB,--mt),$t)k[St].copyTo(M),$t=!1;else{for(;$>1;)I.sqrTo(M,se),I.sqrTo(se,M),$-=2;$>0?I.sqrTo(M,se):(he=M,M=se,se=he),I.mulTo(se,k[St],M)}for(;mt>=0&&(r[mt]&1<<u)==0;)I.sqrTo(M,se),he=M,M=se,se=he,--u<0&&(u=this.DB-1,--mt)}return I.revert(M)}function J(r){var h=this.s<0?this.negate():this.clone(),u=r.s<0?r.negate():r.clone();if(h.compareTo(u)<0){var m=h;h=u,u=m}var M=h.getLowestSetBit(),I=u.getLowestSetBit();if(I<0)return h;for(M<I&&(I=M),I>0&&(h.rShiftTo(I,h),u.rShiftTo(I,u));h.signum()>0;)(M=h.getLowestSetBit())>0&&h.rShiftTo(M,h),(M=u.getLowestSetBit())>0&&u.rShiftTo(M,u),h.compareTo(u)>=0?(h.subTo(u,h),h.rShiftTo(1,h)):(u.subTo(h,u),u.rShiftTo(1,u));return I>0&&u.lShiftTo(I,u),u}function K(r){if(r<=0)return 0;var h=this.DV%r,u=this.s<0?r-1:0;if(this.t>0)if(h==0)u=this[0]%r;else for(var m=this.t-1;m>=0;--m)u=(h*u+this[m])%r;return u}function at(r){var h=r.isEven();if(this.isEven()&&h||r.signum()==0)return a.ZERO;for(var u=r.clone(),m=this.clone(),M=T(1),I=T(0),k=T(0),$=T(1);u.signum()!=0;){for(;u.isEven();)u.rShiftTo(1,u),h?((!M.isEven()||!I.isEven())&&(M.addTo(this,M),I.subTo(r,I)),M.rShiftTo(1,M)):I.isEven()||I.subTo(r,I),I.rShiftTo(1,I);for(;m.isEven();)m.rShiftTo(1,m),h?((!k.isEven()||!$.isEven())&&(k.addTo(this,k),$.subTo(r,$)),k.rShiftTo(1,k)):$.isEven()||$.subTo(r,$),$.rShiftTo(1,$);u.compareTo(m)>=0?(u.subTo(m,u),h&&M.subTo(k,M),I.subTo($,I)):(m.subTo(u,m),h&&k.subTo(M,k),$.subTo(I,$))}if(m.compareTo(a.ONE)!=0)return a.ZERO;if($.compareTo(r)>=0)return $.subtract(r);if($.signum()<0)$.addTo(r,$);else return $;return $.signum()<0?$.add(r):$}var it=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127,131,137,139,149,151,157,163,167,173,179,181,191,193,197,199,211,223,227,229,233,239,241,251,257,263,269,271,277,281,283,293,307,311,313,317,331,337,347,349,353,359,367,373,379,383,389,397,401,409,419,421,431,433,439,443,449,457,461,463,467,479,487,491,499,503,509,521,523,541,547,557,563,569,571,577,587,593,599,601,607,613,617,619,631,641,643,647,653,659,661,673,677,683,691,701,709,719,727,733,739,743,751,757,761,769,773,787,797,809,811,821,823,827,829,839,853,857,859,863,877,881,883,887,907,911,919,929,937,941,947,953,967,971,977,983,991,997],pt=(1<<26)/it[it.length-1];function vt(r){var h,u=this.abs();if(u.t==1&&u[0]<=it[it.length-1]){for(h=0;h<it.length;++h)if(u[0]==it[h])return!0;return!1}if(u.isEven())return!1;for(h=1;h<it.length;){for(var m=it[h],M=h+1;M<it.length&&m<pt;)m*=it[M++];for(m=u.modInt(m);h<M;)if(m%it[h++]==0)return!1}return u.millerRabin(r)}function wt(r){var h=this.subtract(a.ONE),u=h.getLowestSetBit();if(u<=0)return!1;var m=h.shiftRight(u);r=r+1>>1,r>it.length&&(r=it.length);for(var M=f(),I=0;I<r;++I){M.fromInt(it[Math.floor(Math.random()*it.length)]);var k=M.modPow(m,this);if(k.compareTo(a.ONE)!=0&&k.compareTo(h)!=0){for(var $=1;$++<u&&k.compareTo(h)!=0;)if(k=k.modPowInt(2,this),k.compareTo(a.ONE)==0)return!1;if(k.compareTo(h)!=0)return!1}}return!0}a.prototype.chunkSize=He,a.prototype.toRadix=W,a.prototype.fromRadix=R,a.prototype.fromNumber=st,a.prototype.bitwiseTo=dt,a.prototype.changeBit=Se,a.prototype.addTo=Is,a.prototype.dMultiply=wn,a.prototype.dAddOffset=Ns,a.prototype.multiplyLowerTo=Os,a.prototype.multiplyUpperTo=Fs,a.prototype.modInt=K,a.prototype.millerRabin=wt,a.prototype.clone=$e,a.prototype.intValue=Pe,a.prototype.byteValue=Ue,a.prototype.shortValue=et,a.prototype.signum=pe,a.prototype.toByteArray=ct,a.prototype.equals=ft,a.prototype.min=Tt,a.prototype.max=Ct,a.prototype.and=Rt,a.prototype.or=Lt,a.prototype.xor=Ht,a.prototype.andNot=ee,a.prototype.not=U,a.prototype.shiftLeft=It,a.prototype.shiftRight=xt,a.prototype.getLowestSetBit=Dt,a.prototype.bitCount=Gt,a.prototype.testBit=Bt,a.prototype.setBit=me,a.prototype.clearBit=Je,a.prototype.flipBit=dn,a.prototype.add=Dn,a.prototype.subtract=is,a.prototype.multiply=ss,a.prototype.divide=Ls,a.prototype.remainder=Pi,a.prototype.divideAndRemainder=On,a.prototype.modPow=X,a.prototype.modInverse=at,a.prototype.pow=Ds,a.prototype.gcd=J,a.prototype.isProbablePrime=vt,a.prototype.square=Rs;var Mt=a;Mt.prototype.IsNegative=function(){return this.compareTo(Mt.ZERO)==-1},Mt.op_Equality=function(r,h){return r.compareTo(h)==0},Mt.op_Inequality=function(r,h){return r.compareTo(h)!=0},Mt.op_GreaterThan=function(r,h){return r.compareTo(h)>0},Mt.op_LessThan=function(r,h){return r.compareTo(h)<0},Mt.op_Addition=function(r,h){return new Mt(r,void 0,void 0).add(new Mt(h,void 0,void 0))},Mt.op_Subtraction=function(r,h){return new Mt(r,void 0,void 0).subtract(new Mt(h,void 0,void 0))},Mt.Int128Mul=function(r,h){return new Mt(r,void 0,void 0).multiply(new Mt(h,void 0,void 0))},Mt.op_Division=function(r,h){return r.divide(h)},Mt.prototype.ToDouble=function(){return parseFloat(this.toString())};var Xt=function(r,h){var u;if(typeof Object.getOwnPropertyNames>"u"){for(u in h.prototype)(typeof r.prototype[u]>"u"||r.prototype[u]===Object.prototype[u])&&(r.prototype[u]=h.prototype[u]);for(u in h)typeof r[u]>"u"&&(r[u]=h[u]);r.$baseCtor=h}else{for(var m=Object.getOwnPropertyNames(h.prototype),M=0;M<m.length;M++)typeof Object.getOwnPropertyDescriptor(r.prototype,m[M])>"u"&&Object.defineProperty(r.prototype,m[M],Object.getOwnPropertyDescriptor(h.prototype,m[M]));for(u in h)typeof r[u]>"u"&&(r[u]=h[u]);r.$baseCtor=h}};n.Path=function(){return[]},n.Path.prototype.push=Array.prototype.push,n.Paths=function(){return[]},n.Paths.prototype.push=Array.prototype.push,n.DoublePoint=function(){var r=arguments;this.X=0,this.Y=0,r.length===1?(this.X=r[0].X,this.Y=r[0].Y):r.length===2&&(this.X=r[0],this.Y=r[1])},n.DoublePoint0=function(){this.X=0,this.Y=0},n.DoublePoint0.prototype=n.DoublePoint.prototype,n.DoublePoint1=function(r){this.X=r.X,this.Y=r.Y},n.DoublePoint1.prototype=n.DoublePoint.prototype,n.DoublePoint2=function(r,h){this.X=r,this.Y=h},n.DoublePoint2.prototype=n.DoublePoint.prototype,n.PolyNode=function(){this.m_Parent=null,this.m_polygon=new n.Path,this.m_Index=0,this.m_jointype=0,this.m_endtype=0,this.m_Childs=[],this.IsOpen=!1},n.PolyNode.prototype.IsHoleNode=function(){for(var r=!0,h=this.m_Parent;h!==null;)r=!r,h=h.m_Parent;return r},n.PolyNode.prototype.ChildCount=function(){return this.m_Childs.length},n.PolyNode.prototype.Contour=function(){return this.m_polygon},n.PolyNode.prototype.AddChild=function(r){var h=this.m_Childs.length;this.m_Childs.push(r),r.m_Parent=this,r.m_Index=h},n.PolyNode.prototype.GetNext=function(){return this.m_Childs.length>0?this.m_Childs[0]:this.GetNextSiblingUp()},n.PolyNode.prototype.GetNextSiblingUp=function(){return this.m_Parent===null?null:this.m_Index===this.m_Parent.m_Childs.length-1?this.m_Parent.GetNextSiblingUp():this.m_Parent.m_Childs[this.m_Index+1]},n.PolyNode.prototype.Childs=function(){return this.m_Childs},n.PolyNode.prototype.Parent=function(){return this.m_Parent},n.PolyNode.prototype.IsHole=function(){return this.IsHoleNode()},n.PolyTree=function(){this.m_AllPolys=[],n.PolyNode.call(this)},n.PolyTree.prototype.Clear=function(){for(var r=0,h=this.m_AllPolys.length;r<h;r++)this.m_AllPolys[r]=null;this.m_AllPolys.length=0,this.m_Childs.length=0},n.PolyTree.prototype.GetFirst=function(){return this.m_Childs.length>0?this.m_Childs[0]:null},n.PolyTree.prototype.Total=function(){var r=this.m_AllPolys.length;return r>0&&this.m_Childs[0]!==this.m_AllPolys[0]&&r--,r},Xt(n.PolyTree,n.PolyNode),n.Math_Abs_Int64=n.Math_Abs_Int32=n.Math_Abs_Double=function(r){return Math.abs(r)},n.Math_Max_Int32_Int32=function(r,h){return Math.max(r,h)},s.msie||s.opera||s.safari?n.Cast_Int32=function(r){return r|0}:n.Cast_Int32=function(r){return~~r},typeof Number.toInteger>"u"&&(Number.toInteger=null),s.chrome?n.Cast_Int64=function(r){return r<-2147483648||r>2147483647?r<0?Math.ceil(r):Math.floor(r):~~r}:s.firefox&&typeof Number.toInteger=="function"?n.Cast_Int64=function(r){return Number.toInteger(r)}:s.msie7||s.msie8?n.Cast_Int64=function(r){return parseInt(r,10)}:s.msie?n.Cast_Int64=function(r){return r<-2147483648||r>2147483647?r<0?Math.ceil(r):Math.floor(r):r|0}:n.Cast_Int64=function(r){return r<0?Math.ceil(r):Math.floor(r)},n.Clear=function(r){r.length=0},n.PI=3.141592653589793,n.PI2=2*3.141592653589793,n.IntPoint=function(){var r=arguments,h=r.length;if(this.X=0,this.Y=0,n.use_xyz)if(this.Z=0,h===3)this.X=r[0],this.Y=r[1],this.Z=r[2];else if(h===2)this.X=r[0],this.Y=r[1],this.Z=0;else if(h===1)if(r[0]instanceof n.DoublePoint){var u=r[0];this.X=n.Clipper.Round(u.X),this.Y=n.Clipper.Round(u.Y),this.Z=0}else{var m=r[0];typeof m.Z>"u"&&(m.Z=0),this.X=m.X,this.Y=m.Y,this.Z=m.Z}else this.X=0,this.Y=0,this.Z=0;else if(h===2)this.X=r[0],this.Y=r[1];else if(h===1)if(r[0]instanceof n.DoublePoint){var u=r[0];this.X=n.Clipper.Round(u.X),this.Y=n.Clipper.Round(u.Y)}else{var m=r[0];this.X=m.X,this.Y=m.Y}else this.X=0,this.Y=0},n.IntPoint.op_Equality=function(r,h){return r.X===h.X&&r.Y===h.Y},n.IntPoint.op_Inequality=function(r,h){return r.X!==h.X||r.Y!==h.Y},n.IntPoint0=function(){this.X=0,this.Y=0,n.use_xyz&&(this.Z=0)},n.IntPoint0.prototype=n.IntPoint.prototype,n.IntPoint1=function(r){this.X=r.X,this.Y=r.Y,n.use_xyz&&(typeof r.Z>"u"?this.Z=0:this.Z=r.Z)},n.IntPoint1.prototype=n.IntPoint.prototype,n.IntPoint1dp=function(r){this.X=n.Clipper.Round(r.X),this.Y=n.Clipper.Round(r.Y),n.use_xyz&&(this.Z=0)},n.IntPoint1dp.prototype=n.IntPoint.prototype,n.IntPoint2=function(r,h,u){this.X=r,this.Y=h,n.use_xyz&&(typeof u>"u"?this.Z=0:this.Z=u)},n.IntPoint2.prototype=n.IntPoint.prototype,n.IntRect=function(){var r=arguments,h=r.length;if(h===4)this.left=r[0],this.top=r[1],this.right=r[2],this.bottom=r[3];else if(h===1){var u=r[0];this.left=u.left,this.top=u.top,this.right=u.right,this.bottom=u.bottom}else this.left=0,this.top=0,this.right=0,this.bottom=0},n.IntRect0=function(){this.left=0,this.top=0,this.right=0,this.bottom=0},n.IntRect0.prototype=n.IntRect.prototype,n.IntRect1=function(r){this.left=r.left,this.top=r.top,this.right=r.right,this.bottom=r.bottom},n.IntRect1.prototype=n.IntRect.prototype,n.IntRect4=function(r,h,u,m){this.left=r,this.top=h,this.right=u,this.bottom=m},n.IntRect4.prototype=n.IntRect.prototype,n.ClipType={ctIntersection:0,ctUnion:1,ctDifference:2,ctXor:3},n.PolyType={ptSubject:0,ptClip:1},n.PolyFillType={pftEvenOdd:0,pftNonZero:1,pftPositive:2,pftNegative:3},n.JoinType={jtSquare:0,jtRound:1,jtMiter:2},n.EndType={etOpenSquare:0,etOpenRound:1,etOpenButt:2,etClosedLine:3,etClosedPolygon:4},n.EdgeSide={esLeft:0,esRight:1},n.Direction={dRightToLeft:0,dLeftToRight:1},n.TEdge=function(){this.Bot=new n.IntPoint0,this.Curr=new n.IntPoint0,this.Top=new n.IntPoint0,this.Delta=new n.IntPoint0,this.Dx=0,this.PolyTyp=n.PolyType.ptSubject,this.Side=n.EdgeSide.esLeft,this.WindDelta=0,this.WindCnt=0,this.WindCnt2=0,this.OutIdx=0,this.Next=null,this.Prev=null,this.NextInLML=null,this.NextInAEL=null,this.PrevInAEL=null,this.NextInSEL=null,this.PrevInSEL=null},n.IntersectNode=function(){this.Edge1=null,this.Edge2=null,this.Pt=new n.IntPoint0},n.MyIntersectNodeSort=function(){},n.MyIntersectNodeSort.Compare=function(r,h){var u=h.Pt.Y-r.Pt.Y;return u>0?1:u<0?-1:0},n.LocalMinima=function(){this.Y=0,this.LeftBound=null,this.RightBound=null,this.Next=null},n.Scanbeam=function(){this.Y=0,this.Next=null},n.Maxima=function(){this.X=0,this.Next=null,this.Prev=null},n.OutRec=function(){this.Idx=0,this.IsHole=!1,this.IsOpen=!1,this.FirstLeft=null,this.Pts=null,this.BottomPt=null,this.PolyNode=null},n.OutPt=function(){this.Idx=0,this.Pt=new n.IntPoint0,this.Next=null,this.Prev=null},n.Join=function(){this.OutPt1=null,this.OutPt2=null,this.OffPt=new n.IntPoint0},n.ClipperBase=function(){this.m_MinimaList=null,this.m_CurrentLM=null,this.m_edges=new Array,this.m_UseFullRange=!1,this.m_HasOpenPaths=!1,this.PreserveCollinear=!1,this.m_Scanbeam=null,this.m_PolyOuts=null,this.m_ActiveEdges=null},n.ClipperBase.horizontal=-9007199254740992,n.ClipperBase.Skip=-2,n.ClipperBase.Unassigned=-1,n.ClipperBase.tolerance=1e-20,n.ClipperBase.loRange=47453132,n.ClipperBase.hiRange=0xfffffffffffff,n.ClipperBase.near_zero=function(r){return r>-n.ClipperBase.tolerance&&r<n.ClipperBase.tolerance},n.ClipperBase.IsHorizontal=function(r){return r.Delta.Y===0},n.ClipperBase.prototype.PointIsVertex=function(r,h){var u=h;do{if(n.IntPoint.op_Equality(u.Pt,r))return!0;u=u.Next}while(u!==h);return!1},n.ClipperBase.prototype.PointOnLineSegment=function(r,h,u,m){return m?r.X===h.X&&r.Y===h.Y||r.X===u.X&&r.Y===u.Y||r.X>h.X==r.X<u.X&&r.Y>h.Y==r.Y<u.Y&&Mt.op_Equality(Mt.Int128Mul(r.X-h.X,u.Y-h.Y),Mt.Int128Mul(u.X-h.X,r.Y-h.Y)):r.X===h.X&&r.Y===h.Y||r.X===u.X&&r.Y===u.Y||r.X>h.X==r.X<u.X&&r.Y>h.Y==r.Y<u.Y&&(r.X-h.X)*(u.Y-h.Y)===(u.X-h.X)*(r.Y-h.Y)},n.ClipperBase.prototype.PointOnPolygon=function(r,h,u){for(var m=h;;){if(this.PointOnLineSegment(r,m.Pt,m.Next.Pt,u))return!0;if(m=m.Next,m===h)break}return!1},n.ClipperBase.prototype.SlopesEqual=n.ClipperBase.SlopesEqual=function(){var r=arguments,h=r.length,u,m,M,I,k,$,Z;return h===3?(u=r[0],m=r[1],Z=r[2],Z?Mt.op_Equality(Mt.Int128Mul(u.Delta.Y,m.Delta.X),Mt.Int128Mul(u.Delta.X,m.Delta.Y)):n.Cast_Int64(u.Delta.Y*m.Delta.X)===n.Cast_Int64(u.Delta.X*m.Delta.Y)):h===4?(M=r[0],I=r[1],k=r[2],Z=r[3],Z?Mt.op_Equality(Mt.Int128Mul(M.Y-I.Y,I.X-k.X),Mt.Int128Mul(M.X-I.X,I.Y-k.Y)):n.Cast_Int64((M.Y-I.Y)*(I.X-k.X))-n.Cast_Int64((M.X-I.X)*(I.Y-k.Y))===0):(M=r[0],I=r[1],k=r[2],$=r[3],Z=r[4],Z?Mt.op_Equality(Mt.Int128Mul(M.Y-I.Y,k.X-$.X),Mt.Int128Mul(M.X-I.X,k.Y-$.Y)):n.Cast_Int64((M.Y-I.Y)*(k.X-$.X))-n.Cast_Int64((M.X-I.X)*(k.Y-$.Y))===0)},n.ClipperBase.SlopesEqual3=function(r,h,u){return u?Mt.op_Equality(Mt.Int128Mul(r.Delta.Y,h.Delta.X),Mt.Int128Mul(r.Delta.X,h.Delta.Y)):n.Cast_Int64(r.Delta.Y*h.Delta.X)===n.Cast_Int64(r.Delta.X*h.Delta.Y)},n.ClipperBase.SlopesEqual4=function(r,h,u,m){return m?Mt.op_Equality(Mt.Int128Mul(r.Y-h.Y,h.X-u.X),Mt.Int128Mul(r.X-h.X,h.Y-u.Y)):n.Cast_Int64((r.Y-h.Y)*(h.X-u.X))-n.Cast_Int64((r.X-h.X)*(h.Y-u.Y))===0},n.ClipperBase.SlopesEqual5=function(r,h,u,m,M){return M?Mt.op_Equality(Mt.Int128Mul(r.Y-h.Y,u.X-m.X),Mt.Int128Mul(r.X-h.X,u.Y-m.Y)):n.Cast_Int64((r.Y-h.Y)*(u.X-m.X))-n.Cast_Int64((r.X-h.X)*(u.Y-m.Y))===0},n.ClipperBase.prototype.Clear=function(){this.DisposeLocalMinimaList();for(var r=0,h=this.m_edges.length;r<h;++r){for(var u=0,m=this.m_edges[r].length;u<m;++u)this.m_edges[r][u]=null;n.Clear(this.m_edges[r])}n.Clear(this.m_edges),this.m_UseFullRange=!1,this.m_HasOpenPaths=!1},n.ClipperBase.prototype.DisposeLocalMinimaList=function(){for(;this.m_MinimaList!==null;){var r=this.m_MinimaList.Next;this.m_MinimaList=null,this.m_MinimaList=r}this.m_CurrentLM=null},n.ClipperBase.prototype.RangeTest=function(r,h){h.Value?(r.X>n.ClipperBase.hiRange||r.Y>n.ClipperBase.hiRange||-r.X>n.ClipperBase.hiRange||-r.Y>n.ClipperBase.hiRange)&&n.Error("Coordinate outside allowed range in RangeTest()."):(r.X>n.ClipperBase.loRange||r.Y>n.ClipperBase.loRange||-r.X>n.ClipperBase.loRange||-r.Y>n.ClipperBase.loRange)&&(h.Value=!0,this.RangeTest(r,h))},n.ClipperBase.prototype.InitEdge=function(r,h,u,m){r.Next=h,r.Prev=u,r.Curr.X=m.X,r.Curr.Y=m.Y,n.use_xyz&&(r.Curr.Z=m.Z),r.OutIdx=-1},n.ClipperBase.prototype.InitEdge2=function(r,h){r.Curr.Y>=r.Next.Curr.Y?(r.Bot.X=r.Curr.X,r.Bot.Y=r.Curr.Y,n.use_xyz&&(r.Bot.Z=r.Curr.Z),r.Top.X=r.Next.Curr.X,r.Top.Y=r.Next.Curr.Y,n.use_xyz&&(r.Top.Z=r.Next.Curr.Z)):(r.Top.X=r.Curr.X,r.Top.Y=r.Curr.Y,n.use_xyz&&(r.Top.Z=r.Curr.Z),r.Bot.X=r.Next.Curr.X,r.Bot.Y=r.Next.Curr.Y,n.use_xyz&&(r.Bot.Z=r.Next.Curr.Z)),this.SetDx(r),r.PolyTyp=h},n.ClipperBase.prototype.FindNextLocMin=function(r){for(var h;;){for(;n.IntPoint.op_Inequality(r.Bot,r.Prev.Bot)||n.IntPoint.op_Equality(r.Curr,r.Top);)r=r.Next;if(r.Dx!==n.ClipperBase.horizontal&&r.Prev.Dx!==n.ClipperBase.horizontal)break;for(;r.Prev.Dx===n.ClipperBase.horizontal;)r=r.Prev;for(h=r;r.Dx===n.ClipperBase.horizontal;)r=r.Next;if(r.Top.Y!==r.Prev.Bot.Y){h.Prev.Bot.X<r.Bot.X&&(r=h);break}}return r},n.ClipperBase.prototype.ProcessBound=function(r,h){var u,m=r,M;if(m.OutIdx===n.ClipperBase.Skip){if(r=m,h){for(;r.Top.Y===r.Next.Bot.Y;)r=r.Next;for(;r!==m&&r.Dx===n.ClipperBase.horizontal;)r=r.Prev}else{for(;r.Top.Y===r.Prev.Bot.Y;)r=r.Prev;for(;r!==m&&r.Dx===n.ClipperBase.horizontal;)r=r.Next}if(r===m)h?m=r.Next:m=r.Prev;else{h?r=m.Next:r=m.Prev;var I=new n.LocalMinima;I.Next=null,I.Y=r.Bot.Y,I.LeftBound=null,I.RightBound=r,r.WindDelta=0,m=this.ProcessBound(r,h),this.InsertLocalMinima(I)}return m}if(r.Dx===n.ClipperBase.horizontal&&(h?u=r.Prev:u=r.Next,u.Dx===n.ClipperBase.horizontal?u.Bot.X!==r.Bot.X&&u.Top.X!==r.Bot.X&&this.ReverseHorizontal(r):u.Bot.X!==r.Bot.X&&this.ReverseHorizontal(r)),u=r,h){for(;m.Top.Y===m.Next.Bot.Y&&m.Next.OutIdx!==n.ClipperBase.Skip;)m=m.Next;if(m.Dx===n.ClipperBase.horizontal&&m.Next.OutIdx!==n.ClipperBase.Skip){for(M=m;M.Prev.Dx===n.ClipperBase.horizontal;)M=M.Prev;M.Prev.Top.X>m.Next.Top.X&&(m=M.Prev)}for(;r!==m;)r.NextInLML=r.Next,r.Dx===n.ClipperBase.horizontal&&r!==u&&r.Bot.X!==r.Prev.Top.X&&this.ReverseHorizontal(r),r=r.Next;r.Dx===n.ClipperBase.horizontal&&r!==u&&r.Bot.X!==r.Prev.Top.X&&this.ReverseHorizontal(r),m=m.Next}else{for(;m.Top.Y===m.Prev.Bot.Y&&m.Prev.OutIdx!==n.ClipperBase.Skip;)m=m.Prev;if(m.Dx===n.ClipperBase.horizontal&&m.Prev.OutIdx!==n.ClipperBase.Skip){for(M=m;M.Next.Dx===n.ClipperBase.horizontal;)M=M.Next;(M.Next.Top.X===m.Prev.Top.X||M.Next.Top.X>m.Prev.Top.X)&&(m=M.Next)}for(;r!==m;)r.NextInLML=r.Prev,r.Dx===n.ClipperBase.horizontal&&r!==u&&r.Bot.X!==r.Next.Top.X&&this.ReverseHorizontal(r),r=r.Prev;r.Dx===n.ClipperBase.horizontal&&r!==u&&r.Bot.X!==r.Next.Top.X&&this.ReverseHorizontal(r),m=m.Prev}return m},n.ClipperBase.prototype.AddPath=function(r,h,u){n.use_lines?!u&&h===n.PolyType.ptClip&&n.Error("AddPath: Open paths must be subject."):u||n.Error("AddPath: Open paths have been disabled.");var m=r.length-1;if(u)for(;m>0&&n.IntPoint.op_Equality(r[m],r[0]);)--m;for(;m>0&&n.IntPoint.op_Equality(r[m],r[m-1]);)--m;if(u&&m<2||!u&&m<1)return!1;for(var M=new Array,I=0;I<=m;I++)M.push(new n.TEdge);var k=!0;M[1].Curr.X=r[1].X,M[1].Curr.Y=r[1].Y,n.use_xyz&&(M[1].Curr.Z=r[1].Z);var $={Value:this.m_UseFullRange};this.RangeTest(r[0],$),this.m_UseFullRange=$.Value,$.Value=this.m_UseFullRange,this.RangeTest(r[m],$),this.m_UseFullRange=$.Value,this.InitEdge(M[0],M[1],M[m],r[0]),this.InitEdge(M[m],M[0],M[m-1],r[m]);for(var I=m-1;I>=1;--I)$.Value=this.m_UseFullRange,this.RangeTest(r[I],$),this.m_UseFullRange=$.Value,this.InitEdge(M[I],M[I+1],M[I-1],r[I]);for(var Z=M[0],nt=Z,yt=Z;;){if(nt.Curr===nt.Next.Curr&&(u||nt.Next!==Z)){if(nt===nt.Next)break;nt===Z&&(Z=nt.Next),nt=this.RemoveEdge(nt),yt=nt;continue}if(nt.Prev===nt.Next)break;if(u&&n.ClipperBase.SlopesEqual4(nt.Prev.Curr,nt.Curr,nt.Next.Curr,this.m_UseFullRange)&&(!this.PreserveCollinear||!this.Pt2IsBetweenPt1AndPt3(nt.Prev.Curr,nt.Curr,nt.Next.Curr))){nt===Z&&(Z=nt.Next),nt=this.RemoveEdge(nt),nt=nt.Prev,yt=nt;continue}if(nt=nt.Next,nt===yt||!u&&nt.Next===Z)break}if(!u&&nt===nt.Next||u&&nt.Prev===nt.Next)return!1;u||(this.m_HasOpenPaths=!0,Z.Prev.OutIdx=n.ClipperBase.Skip),nt=Z;do this.InitEdge2(nt,h),nt=nt.Next,k&&nt.Curr.Y!==Z.Curr.Y&&(k=!1);while(nt!==Z);if(k){if(u)return!1;nt.Prev.OutIdx=n.ClipperBase.Skip;var mt=new n.LocalMinima;for(mt.Next=null,mt.Y=nt.Bot.Y,mt.LeftBound=null,mt.RightBound=nt,mt.RightBound.Side=n.EdgeSide.esRight,mt.RightBound.WindDelta=0;nt.Bot.X!==nt.Prev.Top.X&&this.ReverseHorizontal(nt),nt.Next.OutIdx!==n.ClipperBase.Skip;)nt.NextInLML=nt.Next,nt=nt.Next;return this.InsertLocalMinima(mt),this.m_edges.push(M),!0}this.m_edges.push(M);var St,$t=null;for(n.IntPoint.op_Equality(nt.Prev.Bot,nt.Prev.Top)&&(nt=nt.Next);nt=this.FindNextLocMin(nt),nt!==$t;){$t===null&&($t=nt);var mt=new n.LocalMinima;mt.Next=null,mt.Y=nt.Bot.Y,nt.Dx<nt.Prev.Dx?(mt.LeftBound=nt.Prev,mt.RightBound=nt,St=!1):(mt.LeftBound=nt,mt.RightBound=nt.Prev,St=!0),mt.LeftBound.Side=n.EdgeSide.esLeft,mt.RightBound.Side=n.EdgeSide.esRight,u?mt.LeftBound.Next===mt.RightBound?mt.LeftBound.WindDelta=-1:mt.LeftBound.WindDelta=1:mt.LeftBound.WindDelta=0,mt.RightBound.WindDelta=-mt.LeftBound.WindDelta,nt=this.ProcessBound(mt.LeftBound,St),nt.OutIdx===n.ClipperBase.Skip&&(nt=this.ProcessBound(nt,St));var se=this.ProcessBound(mt.RightBound,!St);se.OutIdx===n.ClipperBase.Skip&&(se=this.ProcessBound(se,!St)),mt.LeftBound.OutIdx===n.ClipperBase.Skip?mt.LeftBound=null:mt.RightBound.OutIdx===n.ClipperBase.Skip&&(mt.RightBound=null),this.InsertLocalMinima(mt),St||(nt=se)}return!0},n.ClipperBase.prototype.AddPaths=function(r,h,u){for(var m=!1,M=0,I=r.length;M<I;++M)this.AddPath(r[M],h,u)&&(m=!0);return m},n.ClipperBase.prototype.Pt2IsBetweenPt1AndPt3=function(r,h,u){return n.IntPoint.op_Equality(r,u)||n.IntPoint.op_Equality(r,h)||n.IntPoint.op_Equality(u,h)?!1:r.X!==u.X?h.X>r.X==h.X<u.X:h.Y>r.Y==h.Y<u.Y},n.ClipperBase.prototype.RemoveEdge=function(r){r.Prev.Next=r.Next,r.Next.Prev=r.Prev;var h=r.Next;return r.Prev=null,h},n.ClipperBase.prototype.SetDx=function(r){r.Delta.X=r.Top.X-r.Bot.X,r.Delta.Y=r.Top.Y-r.Bot.Y,r.Delta.Y===0?r.Dx=n.ClipperBase.horizontal:r.Dx=r.Delta.X/r.Delta.Y},n.ClipperBase.prototype.InsertLocalMinima=function(r){if(this.m_MinimaList===null)this.m_MinimaList=r;else if(r.Y>=this.m_MinimaList.Y)r.Next=this.m_MinimaList,this.m_MinimaList=r;else{for(var h=this.m_MinimaList;h.Next!==null&&r.Y<h.Next.Y;)h=h.Next;r.Next=h.Next,h.Next=r}},n.ClipperBase.prototype.PopLocalMinima=function(r,h){return h.v=this.m_CurrentLM,this.m_CurrentLM!==null&&this.m_CurrentLM.Y===r?(this.m_CurrentLM=this.m_CurrentLM.Next,!0):!1},n.ClipperBase.prototype.ReverseHorizontal=function(r){var h=r.Top.X;r.Top.X=r.Bot.X,r.Bot.X=h,n.use_xyz&&(h=r.Top.Z,r.Top.Z=r.Bot.Z,r.Bot.Z=h)},n.ClipperBase.prototype.Reset=function(){if(this.m_CurrentLM=this.m_MinimaList,this.m_CurrentLM!==null){this.m_Scanbeam=null;for(var r=this.m_MinimaList;r!==null;){this.InsertScanbeam(r.Y);var h=r.LeftBound;h!==null&&(h.Curr.X=h.Bot.X,h.Curr.Y=h.Bot.Y,n.use_xyz&&(h.Curr.Z=h.Bot.Z),h.OutIdx=n.ClipperBase.Unassigned),h=r.RightBound,h!==null&&(h.Curr.X=h.Bot.X,h.Curr.Y=h.Bot.Y,n.use_xyz&&(h.Curr.Z=h.Bot.Z),h.OutIdx=n.ClipperBase.Unassigned),r=r.Next}this.m_ActiveEdges=null}},n.ClipperBase.prototype.InsertScanbeam=function(r){if(this.m_Scanbeam===null)this.m_Scanbeam=new n.Scanbeam,this.m_Scanbeam.Next=null,this.m_Scanbeam.Y=r;else if(r>this.m_Scanbeam.Y){var h=new n.Scanbeam;h.Y=r,h.Next=this.m_Scanbeam,this.m_Scanbeam=h}else{for(var u=this.m_Scanbeam;u.Next!==null&&r<=u.Next.Y;)u=u.Next;if(r===u.Y)return;var m=new n.Scanbeam;m.Y=r,m.Next=u.Next,u.Next=m}},n.ClipperBase.prototype.PopScanbeam=function(r){return this.m_Scanbeam===null?(r.v=0,!1):(r.v=this.m_Scanbeam.Y,this.m_Scanbeam=this.m_Scanbeam.Next,!0)},n.ClipperBase.prototype.LocalMinimaPending=function(){return this.m_CurrentLM!==null},n.ClipperBase.prototype.CreateOutRec=function(){var r=new n.OutRec;return r.Idx=n.ClipperBase.Unassigned,r.IsHole=!1,r.IsOpen=!1,r.FirstLeft=null,r.Pts=null,r.BottomPt=null,r.PolyNode=null,this.m_PolyOuts.push(r),r.Idx=this.m_PolyOuts.length-1,r},n.ClipperBase.prototype.DisposeOutRec=function(r){var h=this.m_PolyOuts[r];h.Pts=null,h=null,this.m_PolyOuts[r]=null},n.ClipperBase.prototype.UpdateEdgeIntoAEL=function(r){r.NextInLML===null&&n.Error("UpdateEdgeIntoAEL: invalid call");var h=r.PrevInAEL,u=r.NextInAEL;return r.NextInLML.OutIdx=r.OutIdx,h!==null?h.NextInAEL=r.NextInLML:this.m_ActiveEdges=r.NextInLML,u!==null&&(u.PrevInAEL=r.NextInLML),r.NextInLML.Side=r.Side,r.NextInLML.WindDelta=r.WindDelta,r.NextInLML.WindCnt=r.WindCnt,r.NextInLML.WindCnt2=r.WindCnt2,r=r.NextInLML,r.Curr.X=r.Bot.X,r.Curr.Y=r.Bot.Y,r.PrevInAEL=h,r.NextInAEL=u,n.ClipperBase.IsHorizontal(r)||this.InsertScanbeam(r.Top.Y),r},n.ClipperBase.prototype.SwapPositionsInAEL=function(r,h){if(!(r.NextInAEL===r.PrevInAEL||h.NextInAEL===h.PrevInAEL)){if(r.NextInAEL===h){var u=h.NextInAEL;u!==null&&(u.PrevInAEL=r);var m=r.PrevInAEL;m!==null&&(m.NextInAEL=h),h.PrevInAEL=m,h.NextInAEL=r,r.PrevInAEL=h,r.NextInAEL=u}else if(h.NextInAEL===r){var M=r.NextInAEL;M!==null&&(M.PrevInAEL=h);var I=h.PrevInAEL;I!==null&&(I.NextInAEL=r),r.PrevInAEL=I,r.NextInAEL=h,h.PrevInAEL=r,h.NextInAEL=M}else{var k=r.NextInAEL,$=r.PrevInAEL;r.NextInAEL=h.NextInAEL,r.NextInAEL!==null&&(r.NextInAEL.PrevInAEL=r),r.PrevInAEL=h.PrevInAEL,r.PrevInAEL!==null&&(r.PrevInAEL.NextInAEL=r),h.NextInAEL=k,h.NextInAEL!==null&&(h.NextInAEL.PrevInAEL=h),h.PrevInAEL=$,h.PrevInAEL!==null&&(h.PrevInAEL.NextInAEL=h)}r.PrevInAEL===null?this.m_ActiveEdges=r:h.PrevInAEL===null&&(this.m_ActiveEdges=h)}},n.ClipperBase.prototype.DeleteFromAEL=function(r){var h=r.PrevInAEL,u=r.NextInAEL;h===null&&u===null&&r!==this.m_ActiveEdges||(h!==null?h.NextInAEL=u:this.m_ActiveEdges=u,u!==null&&(u.PrevInAEL=h),r.NextInAEL=null,r.PrevInAEL=null)},n.Clipper=function(r){typeof r>"u"&&(r=0),this.m_PolyOuts=null,this.m_ClipType=n.ClipType.ctIntersection,this.m_Scanbeam=null,this.m_Maxima=null,this.m_ActiveEdges=null,this.m_SortedEdges=null,this.m_IntersectList=null,this.m_IntersectNodeComparer=null,this.m_ExecuteLocked=!1,this.m_ClipFillType=n.PolyFillType.pftEvenOdd,this.m_SubjFillType=n.PolyFillType.pftEvenOdd,this.m_Joins=null,this.m_GhostJoins=null,this.m_UsingPolyTree=!1,this.ReverseSolution=!1,this.StrictlySimple=!1,n.ClipperBase.call(this),this.m_Scanbeam=null,this.m_Maxima=null,this.m_ActiveEdges=null,this.m_SortedEdges=null,this.m_IntersectList=new Array,this.m_IntersectNodeComparer=n.MyIntersectNodeSort.Compare,this.m_ExecuteLocked=!1,this.m_UsingPolyTree=!1,this.m_PolyOuts=new Array,this.m_Joins=new Array,this.m_GhostJoins=new Array,this.ReverseSolution=(1&r)!==0,this.StrictlySimple=(2&r)!==0,this.PreserveCollinear=(4&r)!==0,n.use_xyz&&(this.ZFillFunction=null)},n.Clipper.ioReverseSolution=1,n.Clipper.ioStrictlySimple=2,n.Clipper.ioPreserveCollinear=4,n.Clipper.prototype.Clear=function(){this.m_edges.length!==0&&(this.DisposeAllPolyPts(),n.ClipperBase.prototype.Clear.call(this))},n.Clipper.prototype.InsertMaxima=function(r){var h=new n.Maxima;if(h.X=r,this.m_Maxima===null)this.m_Maxima=h,this.m_Maxima.Next=null,this.m_Maxima.Prev=null;else if(r<this.m_Maxima.X)h.Next=this.m_Maxima,h.Prev=null,this.m_Maxima=h;else{for(var u=this.m_Maxima;u.Next!==null&&r>=u.Next.X;)u=u.Next;if(r===u.X)return;h.Next=u.Next,h.Prev=u,u.Next!==null&&(u.Next.Prev=h),u.Next=h}},n.Clipper.prototype.Execute=function(){var r=arguments,h=r.length,u=r[1]instanceof n.PolyTree;if(h===4&&!u){var m=r[0],M=r[1],I=r[2],k=r[3];if(this.m_ExecuteLocked)return!1;this.m_HasOpenPaths&&n.Error("Error: PolyTree struct is needed for open path clipping."),this.m_ExecuteLocked=!0,n.Clear(M),this.m_SubjFillType=I,this.m_ClipFillType=k,this.m_ClipType=m,this.m_UsingPolyTree=!1;try{var $=this.ExecuteInternal();$&&this.BuildResult(M)}finally{this.DisposeAllPolyPts(),this.m_ExecuteLocked=!1}return $}else if(h===4&&u){var m=r[0],Z=r[1],I=r[2],k=r[3];if(this.m_ExecuteLocked)return!1;this.m_ExecuteLocked=!0,this.m_SubjFillType=I,this.m_ClipFillType=k,this.m_ClipType=m,this.m_UsingPolyTree=!0;try{var $=this.ExecuteInternal();$&&this.BuildResult2(Z)}finally{this.DisposeAllPolyPts(),this.m_ExecuteLocked=!1}return $}else if(h===2&&!u){var m=r[0],M=r[1];return this.Execute(m,M,n.PolyFillType.pftEvenOdd,n.PolyFillType.pftEvenOdd)}else if(h===2&&u){var m=r[0],Z=r[1];return this.Execute(m,Z,n.PolyFillType.pftEvenOdd,n.PolyFillType.pftEvenOdd)}},n.Clipper.prototype.FixHoleLinkage=function(r){if(!(r.FirstLeft===null||r.IsHole!==r.FirstLeft.IsHole&&r.FirstLeft.Pts!==null)){for(var h=r.FirstLeft;h!==null&&(h.IsHole===r.IsHole||h.Pts===null);)h=h.FirstLeft;r.FirstLeft=h}},n.Clipper.prototype.ExecuteInternal=function(){try{this.Reset(),this.m_SortedEdges=null,this.m_Maxima=null;var r={},h={};if(!this.PopScanbeam(r))return!1;for(this.InsertLocalMinimaIntoAEL(r.v);this.PopScanbeam(h)||this.LocalMinimaPending();){if(this.ProcessHorizontals(),this.m_GhostJoins.length=0,!this.ProcessIntersections(h.v))return!1;this.ProcessEdgesAtTopOfScanbeam(h.v),r.v=h.v,this.InsertLocalMinimaIntoAEL(r.v)}var u,m,M;for(m=0,M=this.m_PolyOuts.length;m<M;m++)u=this.m_PolyOuts[m],!(u.Pts===null||u.IsOpen)&&(u.IsHole^this.ReverseSolution)==this.Area$1(u)>0&&this.ReversePolyPtLinks(u.Pts);for(this.JoinCommonEdges(),m=0,M=this.m_PolyOuts.length;m<M;m++)u=this.m_PolyOuts[m],u.Pts!==null&&(u.IsOpen?this.FixupOutPolyline(u):this.FixupOutPolygon(u));return this.StrictlySimple&&this.DoSimplePolygons(),!0}finally{this.m_Joins.length=0,this.m_GhostJoins.length=0}},n.Clipper.prototype.DisposeAllPolyPts=function(){for(var r=0,h=this.m_PolyOuts.length;r<h;++r)this.DisposeOutRec(r);n.Clear(this.m_PolyOuts)},n.Clipper.prototype.AddJoin=function(r,h,u){var m=new n.Join;m.OutPt1=r,m.OutPt2=h,m.OffPt.X=u.X,m.OffPt.Y=u.Y,n.use_xyz&&(m.OffPt.Z=u.Z),this.m_Joins.push(m)},n.Clipper.prototype.AddGhostJoin=function(r,h){var u=new n.Join;u.OutPt1=r,u.OffPt.X=h.X,u.OffPt.Y=h.Y,n.use_xyz&&(u.OffPt.Z=h.Z),this.m_GhostJoins.push(u)},n.Clipper.prototype.SetZ=function(r,h,u){if(this.ZFillFunction!==null){if(r.Z!==0||this.ZFillFunction===null)return;n.IntPoint.op_Equality(r,h.Bot)?r.Z=h.Bot.Z:n.IntPoint.op_Equality(r,h.Top)?r.Z=h.Top.Z:n.IntPoint.op_Equality(r,u.Bot)?r.Z=u.Bot.Z:n.IntPoint.op_Equality(r,u.Top)?r.Z=u.Top.Z:this.ZFillFunction(h.Bot,h.Top,u.Bot,u.Top,r)}},n.Clipper.prototype.InsertLocalMinimaIntoAEL=function(r){for(var h={},u,m;this.PopLocalMinima(r,h);){u=h.v.LeftBound,m=h.v.RightBound;var M=null;if(u===null?(this.InsertEdgeIntoAEL(m,null),this.SetWindingCount(m),this.IsContributing(m)&&(M=this.AddOutPt(m,m.Bot))):m===null?(this.InsertEdgeIntoAEL(u,null),this.SetWindingCount(u),this.IsContributing(u)&&(M=this.AddOutPt(u,u.Bot)),this.InsertScanbeam(u.Top.Y)):(this.InsertEdgeIntoAEL(u,null),this.InsertEdgeIntoAEL(m,u),this.SetWindingCount(u),m.WindCnt=u.WindCnt,m.WindCnt2=u.WindCnt2,this.IsContributing(u)&&(M=this.AddLocalMinPoly(u,m,u.Bot)),this.InsertScanbeam(u.Top.Y)),m!==null&&(n.ClipperBase.IsHorizontal(m)?(m.NextInLML!==null&&this.InsertScanbeam(m.NextInLML.Top.Y),this.AddEdgeToSEL(m)):this.InsertScanbeam(m.Top.Y)),!(u===null||m===null)){if(M!==null&&n.ClipperBase.IsHorizontal(m)&&this.m_GhostJoins.length>0&&m.WindDelta!==0)for(var I=0,k=this.m_GhostJoins.length;I<k;I++){var $=this.m_GhostJoins[I];this.HorzSegmentsOverlap($.OutPt1.Pt.X,$.OffPt.X,m.Bot.X,m.Top.X)&&this.AddJoin($.OutPt1,M,$.OffPt)}if(u.OutIdx>=0&&u.PrevInAEL!==null&&u.PrevInAEL.Curr.X===u.Bot.X&&u.PrevInAEL.OutIdx>=0&&n.ClipperBase.SlopesEqual5(u.PrevInAEL.Curr,u.PrevInAEL.Top,u.Curr,u.Top,this.m_UseFullRange)&&u.WindDelta!==0&&u.PrevInAEL.WindDelta!==0){var Z=this.AddOutPt(u.PrevInAEL,u.Bot);this.AddJoin(M,Z,u.Top)}if(u.NextInAEL!==m){if(m.OutIdx>=0&&m.PrevInAEL.OutIdx>=0&&n.ClipperBase.SlopesEqual5(m.PrevInAEL.Curr,m.PrevInAEL.Top,m.Curr,m.Top,this.m_UseFullRange)&&m.WindDelta!==0&&m.PrevInAEL.WindDelta!==0){var Z=this.AddOutPt(m.PrevInAEL,m.Bot);this.AddJoin(M,Z,m.Top)}var nt=u.NextInAEL;if(nt!==null)for(;nt!==m;)this.IntersectEdges(m,nt,u.Curr),nt=nt.NextInAEL}}}},n.Clipper.prototype.InsertEdgeIntoAEL=function(r,h){if(this.m_ActiveEdges===null)r.PrevInAEL=null,r.NextInAEL=null,this.m_ActiveEdges=r;else if(h===null&&this.E2InsertsBeforeE1(this.m_ActiveEdges,r))r.PrevInAEL=null,r.NextInAEL=this.m_ActiveEdges,this.m_ActiveEdges.PrevInAEL=r,this.m_ActiveEdges=r;else{for(h===null&&(h=this.m_ActiveEdges);h.NextInAEL!==null&&!this.E2InsertsBeforeE1(h.NextInAEL,r);)h=h.NextInAEL;r.NextInAEL=h.NextInAEL,h.NextInAEL!==null&&(h.NextInAEL.PrevInAEL=r),r.PrevInAEL=h,h.NextInAEL=r}},n.Clipper.prototype.E2InsertsBeforeE1=function(r,h){return h.Curr.X===r.Curr.X?h.Top.Y>r.Top.Y?h.Top.X<n.Clipper.TopX(r,h.Top.Y):r.Top.X>n.Clipper.TopX(h,r.Top.Y):h.Curr.X<r.Curr.X},n.Clipper.prototype.IsEvenOddFillType=function(r){return r.PolyTyp===n.PolyType.ptSubject?this.m_SubjFillType===n.PolyFillType.pftEvenOdd:this.m_ClipFillType===n.PolyFillType.pftEvenOdd},n.Clipper.prototype.IsEvenOddAltFillType=function(r){return r.PolyTyp===n.PolyType.ptSubject?this.m_ClipFillType===n.PolyFillType.pftEvenOdd:this.m_SubjFillType===n.PolyFillType.pftEvenOdd},n.Clipper.prototype.IsContributing=function(r){var h,u;switch(r.PolyTyp===n.PolyType.ptSubject?(h=this.m_SubjFillType,u=this.m_ClipFillType):(h=this.m_ClipFillType,u=this.m_SubjFillType),h){case n.PolyFillType.pftEvenOdd:if(r.WindDelta===0&&r.WindCnt!==1)return!1;break;case n.PolyFillType.pftNonZero:if(Math.abs(r.WindCnt)!==1)return!1;break;case n.PolyFillType.pftPositive:if(r.WindCnt!==1)return!1;break;default:if(r.WindCnt!==-1)return!1;break}switch(this.m_ClipType){case n.ClipType.ctIntersection:switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2!==0;case n.PolyFillType.pftPositive:return r.WindCnt2>0;default:return r.WindCnt2<0}case n.ClipType.ctUnion:switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2===0;case n.PolyFillType.pftPositive:return r.WindCnt2<=0;default:return r.WindCnt2>=0}case n.ClipType.ctDifference:if(r.PolyTyp===n.PolyType.ptSubject)switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2===0;case n.PolyFillType.pftPositive:return r.WindCnt2<=0;default:return r.WindCnt2>=0}else switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2!==0;case n.PolyFillType.pftPositive:return r.WindCnt2>0;default:return r.WindCnt2<0}case n.ClipType.ctXor:if(r.WindDelta===0)switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2===0;case n.PolyFillType.pftPositive:return r.WindCnt2<=0;default:return r.WindCnt2>=0}else return!0}return!0},n.Clipper.prototype.SetWindingCount=function(r){for(var h=r.PrevInAEL;h!==null&&(h.PolyTyp!==r.PolyTyp||h.WindDelta===0);)h=h.PrevInAEL;if(h===null){var u=r.PolyTyp===n.PolyType.ptSubject?this.m_SubjFillType:this.m_ClipFillType;r.WindDelta===0?r.WindCnt=u===n.PolyFillType.pftNegative?-1:1:r.WindCnt=r.WindDelta,r.WindCnt2=0,h=this.m_ActiveEdges}else if(r.WindDelta===0&&this.m_ClipType!==n.ClipType.ctUnion)r.WindCnt=1,r.WindCnt2=h.WindCnt2,h=h.NextInAEL;else if(this.IsEvenOddFillType(r)){if(r.WindDelta===0){for(var m=!0,M=h.PrevInAEL;M!==null;)M.PolyTyp===h.PolyTyp&&M.WindDelta!==0&&(m=!m),M=M.PrevInAEL;r.WindCnt=m?0:1}else r.WindCnt=r.WindDelta;r.WindCnt2=h.WindCnt2,h=h.NextInAEL}else h.WindCnt*h.WindDelta<0?Math.abs(h.WindCnt)>1?h.WindDelta*r.WindDelta<0?r.WindCnt=h.WindCnt:r.WindCnt=h.WindCnt+r.WindDelta:r.WindCnt=r.WindDelta===0?1:r.WindDelta:r.WindDelta===0?r.WindCnt=h.WindCnt<0?h.WindCnt-1:h.WindCnt+1:h.WindDelta*r.WindDelta<0?r.WindCnt=h.WindCnt:r.WindCnt=h.WindCnt+r.WindDelta,r.WindCnt2=h.WindCnt2,h=h.NextInAEL;if(this.IsEvenOddAltFillType(r))for(;h!==r;)h.WindDelta!==0&&(r.WindCnt2=r.WindCnt2===0?1:0),h=h.NextInAEL;else for(;h!==r;)r.WindCnt2+=h.WindDelta,h=h.NextInAEL},n.Clipper.prototype.AddEdgeToSEL=function(r){this.m_SortedEdges===null?(this.m_SortedEdges=r,r.PrevInSEL=null,r.NextInSEL=null):(r.NextInSEL=this.m_SortedEdges,r.PrevInSEL=null,this.m_SortedEdges.PrevInSEL=r,this.m_SortedEdges=r)},n.Clipper.prototype.PopEdgeFromSEL=function(r){if(r.v=this.m_SortedEdges,r.v===null)return!1;var h=r.v;return this.m_SortedEdges=r.v.NextInSEL,this.m_SortedEdges!==null&&(this.m_SortedEdges.PrevInSEL=null),h.NextInSEL=null,h.PrevInSEL=null,!0},n.Clipper.prototype.CopyAELToSEL=function(){var r=this.m_ActiveEdges;for(this.m_SortedEdges=r;r!==null;)r.PrevInSEL=r.PrevInAEL,r.NextInSEL=r.NextInAEL,r=r.NextInAEL},n.Clipper.prototype.SwapPositionsInSEL=function(r,h){if(!(r.NextInSEL===null&&r.PrevInSEL===null)&&!(h.NextInSEL===null&&h.PrevInSEL===null)){if(r.NextInSEL===h){var u=h.NextInSEL;u!==null&&(u.PrevInSEL=r);var m=r.PrevInSEL;m!==null&&(m.NextInSEL=h),h.PrevInSEL=m,h.NextInSEL=r,r.PrevInSEL=h,r.NextInSEL=u}else if(h.NextInSEL===r){var u=r.NextInSEL;u!==null&&(u.PrevInSEL=h);var m=h.PrevInSEL;m!==null&&(m.NextInSEL=r),r.PrevInSEL=m,r.NextInSEL=h,h.PrevInSEL=r,h.NextInSEL=u}else{var u=r.NextInSEL,m=r.PrevInSEL;r.NextInSEL=h.NextInSEL,r.NextInSEL!==null&&(r.NextInSEL.PrevInSEL=r),r.PrevInSEL=h.PrevInSEL,r.PrevInSEL!==null&&(r.PrevInSEL.NextInSEL=r),h.NextInSEL=u,h.NextInSEL!==null&&(h.NextInSEL.PrevInSEL=h),h.PrevInSEL=m,h.PrevInSEL!==null&&(h.PrevInSEL.NextInSEL=h)}r.PrevInSEL===null?this.m_SortedEdges=r:h.PrevInSEL===null&&(this.m_SortedEdges=h)}},n.Clipper.prototype.AddLocalMaxPoly=function(r,h,u){this.AddOutPt(r,u),h.WindDelta===0&&this.AddOutPt(h,u),r.OutIdx===h.OutIdx?(r.OutIdx=-1,h.OutIdx=-1):r.OutIdx<h.OutIdx?this.AppendPolygon(r,h):this.AppendPolygon(h,r)},n.Clipper.prototype.AddLocalMinPoly=function(r,h,u){var m,M,I;if(n.ClipperBase.IsHorizontal(h)||r.Dx>h.Dx?(m=this.AddOutPt(r,u),h.OutIdx=r.OutIdx,r.Side=n.EdgeSide.esLeft,h.Side=n.EdgeSide.esRight,M=r,M.PrevInAEL===h?I=h.PrevInAEL:I=M.PrevInAEL):(m=this.AddOutPt(h,u),r.OutIdx=h.OutIdx,r.Side=n.EdgeSide.esRight,h.Side=n.EdgeSide.esLeft,M=h,M.PrevInAEL===r?I=r.PrevInAEL:I=M.PrevInAEL),I!==null&&I.OutIdx>=0&&I.Top.Y<u.Y&&M.Top.Y<u.Y){var k=n.Clipper.TopX(I,u.Y),$=n.Clipper.TopX(M,u.Y);if(k===$&&M.WindDelta!==0&&I.WindDelta!==0&&n.ClipperBase.SlopesEqual5(new n.IntPoint2(k,u.Y),I.Top,new n.IntPoint2($,u.Y),M.Top,this.m_UseFullRange)){var Z=this.AddOutPt(I,u);this.AddJoin(m,Z,M.Top)}}return m},n.Clipper.prototype.AddOutPt=function(r,h){if(r.OutIdx<0){var u=this.CreateOutRec();u.IsOpen=r.WindDelta===0;var m=new n.OutPt;return u.Pts=m,m.Idx=u.Idx,m.Pt.X=h.X,m.Pt.Y=h.Y,n.use_xyz&&(m.Pt.Z=h.Z),m.Next=m,m.Prev=m,u.IsOpen||this.SetHoleState(r,u),r.OutIdx=u.Idx,m}else{var u=this.m_PolyOuts[r.OutIdx],M=u.Pts,I=r.Side===n.EdgeSide.esLeft;if(I&&n.IntPoint.op_Equality(h,M.Pt))return M;if(!I&&n.IntPoint.op_Equality(h,M.Prev.Pt))return M.Prev;var m=new n.OutPt;return m.Idx=u.Idx,m.Pt.X=h.X,m.Pt.Y=h.Y,n.use_xyz&&(m.Pt.Z=h.Z),m.Next=M,m.Prev=M.Prev,m.Prev.Next=m,M.Prev=m,I&&(u.Pts=m),m}},n.Clipper.prototype.GetLastOutPt=function(r){var h=this.m_PolyOuts[r.OutIdx];return r.Side===n.EdgeSide.esLeft?h.Pts:h.Pts.Prev},n.Clipper.prototype.SwapPoints=function(r,h){var u=new n.IntPoint1(r.Value);r.Value.X=h.Value.X,r.Value.Y=h.Value.Y,n.use_xyz&&(r.Value.Z=h.Value.Z),h.Value.X=u.X,h.Value.Y=u.Y,n.use_xyz&&(h.Value.Z=u.Z)},n.Clipper.prototype.HorzSegmentsOverlap=function(r,h,u,m){var M;return r>h&&(M=r,r=h,h=M),u>m&&(M=u,u=m,m=M),r<m&&u<h},n.Clipper.prototype.SetHoleState=function(r,h){for(var u=r.PrevInAEL,m=null;u!==null;)u.OutIdx>=0&&u.WindDelta!==0&&(m===null?m=u:m.OutIdx===u.OutIdx&&(m=null)),u=u.PrevInAEL;m===null?(h.FirstLeft=null,h.IsHole=!1):(h.FirstLeft=this.m_PolyOuts[m.OutIdx],h.IsHole=!h.FirstLeft.IsHole)},n.Clipper.prototype.GetDx=function(r,h){return r.Y===h.Y?n.ClipperBase.horizontal:(h.X-r.X)/(h.Y-r.Y)},n.Clipper.prototype.FirstIsBottomPt=function(r,h){for(var u=r.Prev;n.IntPoint.op_Equality(u.Pt,r.Pt)&&u!==r;)u=u.Prev;var m=Math.abs(this.GetDx(r.Pt,u.Pt));for(u=r.Next;n.IntPoint.op_Equality(u.Pt,r.Pt)&&u!==r;)u=u.Next;var M=Math.abs(this.GetDx(r.Pt,u.Pt));for(u=h.Prev;n.IntPoint.op_Equality(u.Pt,h.Pt)&&u!==h;)u=u.Prev;var I=Math.abs(this.GetDx(h.Pt,u.Pt));for(u=h.Next;n.IntPoint.op_Equality(u.Pt,h.Pt)&&u!==h;)u=u.Next;var k=Math.abs(this.GetDx(h.Pt,u.Pt));return Math.max(m,M)===Math.max(I,k)&&Math.min(m,M)===Math.min(I,k)?this.Area(r)>0:m>=I&&m>=k||M>=I&&M>=k},n.Clipper.prototype.GetBottomPt=function(r){for(var h=null,u=r.Next;u!==r;)u.Pt.Y>r.Pt.Y?(r=u,h=null):u.Pt.Y===r.Pt.Y&&u.Pt.X<=r.Pt.X&&(u.Pt.X<r.Pt.X?(h=null,r=u):u.Next!==r&&u.Prev!==r&&(h=u)),u=u.Next;if(h!==null)for(;h!==u;)for(this.FirstIsBottomPt(u,h)||(r=h),h=h.Next;n.IntPoint.op_Inequality(h.Pt,r.Pt);)h=h.Next;return r},n.Clipper.prototype.GetLowermostRec=function(r,h){r.BottomPt===null&&(r.BottomPt=this.GetBottomPt(r.Pts)),h.BottomPt===null&&(h.BottomPt=this.GetBottomPt(h.Pts));var u=r.BottomPt,m=h.BottomPt;return u.Pt.Y>m.Pt.Y?r:u.Pt.Y<m.Pt.Y?h:u.Pt.X<m.Pt.X?r:u.Pt.X>m.Pt.X||u.Next===u?h:m.Next===m||this.FirstIsBottomPt(u,m)?r:h},n.Clipper.prototype.OutRec1RightOfOutRec2=function(r,h){do if(r=r.FirstLeft,r===h)return!0;while(r!==null);return!1},n.Clipper.prototype.GetOutRec=function(r){for(var h=this.m_PolyOuts[r];h!==this.m_PolyOuts[h.Idx];)h=this.m_PolyOuts[h.Idx];return h},n.Clipper.prototype.AppendPolygon=function(r,h){var u=this.m_PolyOuts[r.OutIdx],m=this.m_PolyOuts[h.OutIdx],M;this.OutRec1RightOfOutRec2(u,m)?M=m:this.OutRec1RightOfOutRec2(m,u)?M=u:M=this.GetLowermostRec(u,m);var I=u.Pts,k=I.Prev,$=m.Pts,Z=$.Prev;r.Side===n.EdgeSide.esLeft?h.Side===n.EdgeSide.esLeft?(this.ReversePolyPtLinks($),$.Next=I,I.Prev=$,k.Next=Z,Z.Prev=k,u.Pts=Z):(Z.Next=I,I.Prev=Z,$.Prev=k,k.Next=$,u.Pts=$):h.Side===n.EdgeSide.esRight?(this.ReversePolyPtLinks($),k.Next=Z,Z.Prev=k,$.Next=I,I.Prev=$):(k.Next=$,$.Prev=k,I.Prev=Z,Z.Next=I),u.BottomPt=null,M===m&&(m.FirstLeft!==u&&(u.FirstLeft=m.FirstLeft),u.IsHole=m.IsHole),m.Pts=null,m.BottomPt=null,m.FirstLeft=u;var nt=r.OutIdx,yt=h.OutIdx;r.OutIdx=-1,h.OutIdx=-1;for(var mt=this.m_ActiveEdges;mt!==null;){if(mt.OutIdx===yt){mt.OutIdx=nt,mt.Side=r.Side;break}mt=mt.NextInAEL}m.Idx=u.Idx},n.Clipper.prototype.ReversePolyPtLinks=function(r){if(r!==null){var h,u;h=r;do u=h.Next,h.Next=h.Prev,h.Prev=u,h=u;while(h!==r)}},n.Clipper.SwapSides=function(r,h){var u=r.Side;r.Side=h.Side,h.Side=u},n.Clipper.SwapPolyIndexes=function(r,h){var u=r.OutIdx;r.OutIdx=h.OutIdx,h.OutIdx=u},n.Clipper.prototype.IntersectEdges=function(r,h,u){var m=r.OutIdx>=0,M=h.OutIdx>=0;if(n.use_xyz&&this.SetZ(u,r,h),n.use_lines&&(r.WindDelta===0||h.WindDelta===0)){if(r.WindDelta===0&&h.WindDelta===0)return;r.PolyTyp===h.PolyTyp&&r.WindDelta!==h.WindDelta&&this.m_ClipType===n.ClipType.ctUnion?r.WindDelta===0?M&&(this.AddOutPt(r,u),m&&(r.OutIdx=-1)):m&&(this.AddOutPt(h,u),M&&(h.OutIdx=-1)):r.PolyTyp!==h.PolyTyp&&(r.WindDelta===0&&Math.abs(h.WindCnt)===1&&(this.m_ClipType!==n.ClipType.ctUnion||h.WindCnt2===0)?(this.AddOutPt(r,u),m&&(r.OutIdx=-1)):h.WindDelta===0&&Math.abs(r.WindCnt)===1&&(this.m_ClipType!==n.ClipType.ctUnion||r.WindCnt2===0)&&(this.AddOutPt(h,u),M&&(h.OutIdx=-1)));return}if(r.PolyTyp===h.PolyTyp)if(this.IsEvenOddFillType(r)){var I=r.WindCnt;r.WindCnt=h.WindCnt,h.WindCnt=I}else r.WindCnt+h.WindDelta===0?r.WindCnt=-r.WindCnt:r.WindCnt+=h.WindDelta,h.WindCnt-r.WindDelta===0?h.WindCnt=-h.WindCnt:h.WindCnt-=r.WindDelta;else this.IsEvenOddFillType(h)?r.WindCnt2=r.WindCnt2===0?1:0:r.WindCnt2+=h.WindDelta,this.IsEvenOddFillType(r)?h.WindCnt2=h.WindCnt2===0?1:0:h.WindCnt2-=r.WindDelta;var k,$,Z,nt;r.PolyTyp===n.PolyType.ptSubject?(k=this.m_SubjFillType,Z=this.m_ClipFillType):(k=this.m_ClipFillType,Z=this.m_SubjFillType),h.PolyTyp===n.PolyType.ptSubject?($=this.m_SubjFillType,nt=this.m_ClipFillType):($=this.m_ClipFillType,nt=this.m_SubjFillType);var yt,mt;switch(k){case n.PolyFillType.pftPositive:yt=r.WindCnt;break;case n.PolyFillType.pftNegative:yt=-r.WindCnt;break;default:yt=Math.abs(r.WindCnt);break}switch($){case n.PolyFillType.pftPositive:mt=h.WindCnt;break;case n.PolyFillType.pftNegative:mt=-h.WindCnt;break;default:mt=Math.abs(h.WindCnt);break}if(m&&M)yt!==0&&yt!==1||mt!==0&&mt!==1||r.PolyTyp!==h.PolyTyp&&this.m_ClipType!==n.ClipType.ctXor?this.AddLocalMaxPoly(r,h,u):(this.AddOutPt(r,u),this.AddOutPt(h,u),n.Clipper.SwapSides(r,h),n.Clipper.SwapPolyIndexes(r,h));else if(m)(mt===0||mt===1)&&(this.AddOutPt(r,u),n.Clipper.SwapSides(r,h),n.Clipper.SwapPolyIndexes(r,h));else if(M)(yt===0||yt===1)&&(this.AddOutPt(h,u),n.Clipper.SwapSides(r,h),n.Clipper.SwapPolyIndexes(r,h));else if((yt===0||yt===1)&&(mt===0||mt===1)){var St,$t;switch(Z){case n.PolyFillType.pftPositive:St=r.WindCnt2;break;case n.PolyFillType.pftNegative:St=-r.WindCnt2;break;default:St=Math.abs(r.WindCnt2);break}switch(nt){case n.PolyFillType.pftPositive:$t=h.WindCnt2;break;case n.PolyFillType.pftNegative:$t=-h.WindCnt2;break;default:$t=Math.abs(h.WindCnt2);break}if(r.PolyTyp!==h.PolyTyp)this.AddLocalMinPoly(r,h,u);else if(yt===1&&mt===1)switch(this.m_ClipType){case n.ClipType.ctIntersection:St>0&&$t>0&&this.AddLocalMinPoly(r,h,u);break;case n.ClipType.ctUnion:St<=0&&$t<=0&&this.AddLocalMinPoly(r,h,u);break;case n.ClipType.ctDifference:(r.PolyTyp===n.PolyType.ptClip&&St>0&&$t>0||r.PolyTyp===n.PolyType.ptSubject&&St<=0&&$t<=0)&&this.AddLocalMinPoly(r,h,u);break;case n.ClipType.ctXor:this.AddLocalMinPoly(r,h,u);break}else n.Clipper.SwapSides(r,h)}},n.Clipper.prototype.DeleteFromSEL=function(r){var h=r.PrevInSEL,u=r.NextInSEL;h===null&&u===null&&r!==this.m_SortedEdges||(h!==null?h.NextInSEL=u:this.m_SortedEdges=u,u!==null&&(u.PrevInSEL=h),r.NextInSEL=null,r.PrevInSEL=null)},n.Clipper.prototype.ProcessHorizontals=function(){for(var r={};this.PopEdgeFromSEL(r);)this.ProcessHorizontal(r.v)},n.Clipper.prototype.GetHorzDirection=function(r,h){r.Bot.X<r.Top.X?(h.Left=r.Bot.X,h.Right=r.Top.X,h.Dir=n.Direction.dLeftToRight):(h.Left=r.Top.X,h.Right=r.Bot.X,h.Dir=n.Direction.dRightToLeft)},n.Clipper.prototype.ProcessHorizontal=function(r){var h={Dir:null,Left:null,Right:null};this.GetHorzDirection(r,h);for(var u=h.Dir,m=h.Left,M=h.Right,I=r.WindDelta===0,k=r,$=null;k.NextInLML!==null&&n.ClipperBase.IsHorizontal(k.NextInLML);)k=k.NextInLML;k.NextInLML===null&&($=this.GetMaximaPair(k));var Z=this.m_Maxima;if(Z!==null)if(u===n.Direction.dLeftToRight){for(;Z!==null&&Z.X<=r.Bot.X;)Z=Z.Next;Z!==null&&Z.X>=k.Top.X&&(Z=null)}else{for(;Z.Next!==null&&Z.Next.X<r.Bot.X;)Z=Z.Next;Z.X<=k.Top.X&&(Z=null)}for(var nt=null;;){for(var yt=r===k,mt=this.GetNextInAEL(r,u);mt!==null;){if(Z!==null)if(u===n.Direction.dLeftToRight)for(;Z!==null&&Z.X<mt.Curr.X;)r.OutIdx>=0&&!I&&this.AddOutPt(r,new n.IntPoint2(Z.X,r.Bot.Y)),Z=Z.Next;else for(;Z!==null&&Z.X>mt.Curr.X;)r.OutIdx>=0&&!I&&this.AddOutPt(r,new n.IntPoint2(Z.X,r.Bot.Y)),Z=Z.Prev;if(u===n.Direction.dLeftToRight&&mt.Curr.X>M||u===n.Direction.dRightToLeft&&mt.Curr.X<m||mt.Curr.X===r.Top.X&&r.NextInLML!==null&&mt.Dx<r.NextInLML.Dx)break;if(r.OutIdx>=0&&!I){n.use_xyz&&(u===n.Direction.dLeftToRight?this.SetZ(mt.Curr,r,mt):this.SetZ(mt.Curr,mt,r)),nt=this.AddOutPt(r,mt.Curr);for(var St=this.m_SortedEdges;St!==null;){if(St.OutIdx>=0&&this.HorzSegmentsOverlap(r.Bot.X,r.Top.X,St.Bot.X,St.Top.X)){var $t=this.GetLastOutPt(St);this.AddJoin($t,nt,St.Top)}St=St.NextInSEL}this.AddGhostJoin(nt,r.Bot)}if(mt===$&&yt){r.OutIdx>=0&&this.AddLocalMaxPoly(r,$,r.Top),this.DeleteFromAEL(r),this.DeleteFromAEL($);return}if(u===n.Direction.dLeftToRight){var se=new n.IntPoint2(mt.Curr.X,r.Curr.Y);this.IntersectEdges(r,mt,se)}else{var se=new n.IntPoint2(mt.Curr.X,r.Curr.Y);this.IntersectEdges(mt,r,se)}var he=this.GetNextInAEL(mt,u);this.SwapPositionsInAEL(r,mt),mt=he}if(r.NextInLML===null||!n.ClipperBase.IsHorizontal(r.NextInLML))break;r=this.UpdateEdgeIntoAEL(r),r.OutIdx>=0&&this.AddOutPt(r,r.Bot),h={Dir:u,Left:m,Right:M},this.GetHorzDirection(r,h),u=h.Dir,m=h.Left,M=h.Right}if(r.OutIdx>=0&&nt===null){nt=this.GetLastOutPt(r);for(var St=this.m_SortedEdges;St!==null;){if(St.OutIdx>=0&&this.HorzSegmentsOverlap(r.Bot.X,r.Top.X,St.Bot.X,St.Top.X)){var $t=this.GetLastOutPt(St);this.AddJoin($t,nt,St.Top)}St=St.NextInSEL}this.AddGhostJoin(nt,r.Top)}if(r.NextInLML!==null)if(r.OutIdx>=0){if(nt=this.AddOutPt(r,r.Top),r=this.UpdateEdgeIntoAEL(r),r.WindDelta===0)return;var Re=r.PrevInAEL,he=r.NextInAEL;if(Re!==null&&Re.Curr.X===r.Bot.X&&Re.Curr.Y===r.Bot.Y&&Re.WindDelta===0&&Re.OutIdx>=0&&Re.Curr.Y>Re.Top.Y&&n.ClipperBase.SlopesEqual3(r,Re,this.m_UseFullRange)){var $t=this.AddOutPt(Re,r.Bot);this.AddJoin(nt,$t,r.Top)}else if(he!==null&&he.Curr.X===r.Bot.X&&he.Curr.Y===r.Bot.Y&&he.WindDelta!==0&&he.OutIdx>=0&&he.Curr.Y>he.Top.Y&&n.ClipperBase.SlopesEqual3(r,he,this.m_UseFullRange)){var $t=this.AddOutPt(he,r.Bot);this.AddJoin(nt,$t,r.Top)}}else r=this.UpdateEdgeIntoAEL(r);else r.OutIdx>=0&&this.AddOutPt(r,r.Top),this.DeleteFromAEL(r)},n.Clipper.prototype.GetNextInAEL=function(r,h){return h===n.Direction.dLeftToRight?r.NextInAEL:r.PrevInAEL},n.Clipper.prototype.IsMinima=function(r){return r!==null&&r.Prev.NextInLML!==r&&r.Next.NextInLML!==r},n.Clipper.prototype.IsMaxima=function(r,h){return r!==null&&r.Top.Y===h&&r.NextInLML===null},n.Clipper.prototype.IsIntermediate=function(r,h){return r.Top.Y===h&&r.NextInLML!==null},n.Clipper.prototype.GetMaximaPair=function(r){return n.IntPoint.op_Equality(r.Next.Top,r.Top)&&r.Next.NextInLML===null?r.Next:n.IntPoint.op_Equality(r.Prev.Top,r.Top)&&r.Prev.NextInLML===null?r.Prev:null},n.Clipper.prototype.GetMaximaPairEx=function(r){var h=this.GetMaximaPair(r);return h===null||h.OutIdx===n.ClipperBase.Skip||h.NextInAEL===h.PrevInAEL&&!n.ClipperBase.IsHorizontal(h)?null:h},n.Clipper.prototype.ProcessIntersections=function(r){if(this.m_ActiveEdges===null)return!0;try{if(this.BuildIntersectList(r),this.m_IntersectList.length===0)return!0;if(this.m_IntersectList.length===1||this.FixupIntersectionOrder())this.ProcessIntersectList();else return!1}catch{this.m_SortedEdges=null,this.m_IntersectList.length=0,n.Error("ProcessIntersections error")}return this.m_SortedEdges=null,!0},n.Clipper.prototype.BuildIntersectList=function(r){if(this.m_ActiveEdges!==null){var h=this.m_ActiveEdges;for(this.m_SortedEdges=h;h!==null;)h.PrevInSEL=h.PrevInAEL,h.NextInSEL=h.NextInAEL,h.Curr.X=n.Clipper.TopX(h,r),h=h.NextInAEL;for(var u=!0;u&&this.m_SortedEdges!==null;){for(u=!1,h=this.m_SortedEdges;h.NextInSEL!==null;){var m=h.NextInSEL,M=new n.IntPoint0;if(h.Curr.X>m.Curr.X){this.IntersectPoint(h,m,M),M.Y<r&&(M=new n.IntPoint2(n.Clipper.TopX(h,r),r));var I=new n.IntersectNode;I.Edge1=h,I.Edge2=m,I.Pt.X=M.X,I.Pt.Y=M.Y,n.use_xyz&&(I.Pt.Z=M.Z),this.m_IntersectList.push(I),this.SwapPositionsInSEL(h,m),u=!0}else h=m}if(h.PrevInSEL!==null)h.PrevInSEL.NextInSEL=null;else break}this.m_SortedEdges=null}},n.Clipper.prototype.EdgesAdjacent=function(r){return r.Edge1.NextInSEL===r.Edge2||r.Edge1.PrevInSEL===r.Edge2},n.Clipper.IntersectNodeSort=function(r,h){return h.Pt.Y-r.Pt.Y},n.Clipper.prototype.FixupIntersectionOrder=function(){this.m_IntersectList.sort(this.m_IntersectNodeComparer),this.CopyAELToSEL();for(var r=this.m_IntersectList.length,h=0;h<r;h++){if(!this.EdgesAdjacent(this.m_IntersectList[h])){for(var u=h+1;u<r&&!this.EdgesAdjacent(this.m_IntersectList[u]);)u++;if(u===r)return!1;var m=this.m_IntersectList[h];this.m_IntersectList[h]=this.m_IntersectList[u],this.m_IntersectList[u]=m}this.SwapPositionsInSEL(this.m_IntersectList[h].Edge1,this.m_IntersectList[h].Edge2)}return!0},n.Clipper.prototype.ProcessIntersectList=function(){for(var r=0,h=this.m_IntersectList.length;r<h;r++){var u=this.m_IntersectList[r];this.IntersectEdges(u.Edge1,u.Edge2,u.Pt),this.SwapPositionsInAEL(u.Edge1,u.Edge2)}this.m_IntersectList.length=0};var Ut=function(r){return r<0?Math.ceil(r-.5):Math.round(r)},ce=function(r){return r<0?Math.ceil(r-.5):Math.floor(r+.5)},De=function(r){return r<0?-Math.round(Math.abs(r)):Math.round(r)},Ie=function(r){return r<0?(r-=.5,r<-2147483648?Math.ceil(r):r|0):(r+=.5,r>2147483647?Math.floor(r):r|0)};s.msie?n.Clipper.Round=Ut:s.chromium?n.Clipper.Round=De:s.safari?n.Clipper.Round=Ie:n.Clipper.Round=ce,n.Clipper.TopX=function(r,h){return h===r.Top.Y?r.Top.X:r.Bot.X+n.Clipper.Round(r.Dx*(h-r.Bot.Y))},n.Clipper.prototype.IntersectPoint=function(r,h,u){u.X=0,u.Y=0;var m,M;if(r.Dx===h.Dx){u.Y=r.Curr.Y,u.X=n.Clipper.TopX(r,u.Y);return}if(r.Delta.X===0)u.X=r.Bot.X,n.ClipperBase.IsHorizontal(h)?u.Y=h.Bot.Y:(M=h.Bot.Y-h.Bot.X/h.Dx,u.Y=n.Clipper.Round(u.X/h.Dx+M));else if(h.Delta.X===0)u.X=h.Bot.X,n.ClipperBase.IsHorizontal(r)?u.Y=r.Bot.Y:(m=r.Bot.Y-r.Bot.X/r.Dx,u.Y=n.Clipper.Round(u.X/r.Dx+m));else{m=r.Bot.X-r.Bot.Y*r.Dx,M=h.Bot.X-h.Bot.Y*h.Dx;var I=(M-m)/(r.Dx-h.Dx);u.Y=n.Clipper.Round(I),Math.abs(r.Dx)<Math.abs(h.Dx)?u.X=n.Clipper.Round(r.Dx*I+m):u.X=n.Clipper.Round(h.Dx*I+M)}if(u.Y<r.Top.Y||u.Y<h.Top.Y){if(r.Top.Y>h.Top.Y)return u.Y=r.Top.Y,u.X=n.Clipper.TopX(h,r.Top.Y),u.X<r.Top.X;u.Y=h.Top.Y,Math.abs(r.Dx)<Math.abs(h.Dx)?u.X=n.Clipper.TopX(r,u.Y):u.X=n.Clipper.TopX(h,u.Y)}u.Y>r.Curr.Y&&(u.Y=r.Curr.Y,Math.abs(r.Dx)>Math.abs(h.Dx)?u.X=n.Clipper.TopX(h,u.Y):u.X=n.Clipper.TopX(r,u.Y))},n.Clipper.prototype.ProcessEdgesAtTopOfScanbeam=function(r){for(var h=this.m_ActiveEdges;h!==null;){var u=this.IsMaxima(h,r);if(u){var m=this.GetMaximaPairEx(h);u=m===null||!n.ClipperBase.IsHorizontal(m)}if(u){this.StrictlySimple&&this.InsertMaxima(h.Top.X);var M=h.PrevInAEL;this.DoMaxima(h),M===null?h=this.m_ActiveEdges:h=M.NextInAEL}else{if(this.IsIntermediate(h,r)&&n.ClipperBase.IsHorizontal(h.NextInLML)?(h=this.UpdateEdgeIntoAEL(h),h.OutIdx>=0&&this.AddOutPt(h,h.Bot),this.AddEdgeToSEL(h)):(h.Curr.X=n.Clipper.TopX(h,r),h.Curr.Y=r),n.use_xyz&&(h.Top.Y===r?h.Curr.Z=h.Top.Z:h.Bot.Y===r?h.Curr.Z=h.Bot.Z:h.Curr.Z=0),this.StrictlySimple){var M=h.PrevInAEL;if(h.OutIdx>=0&&h.WindDelta!==0&&M!==null&&M.OutIdx>=0&&M.Curr.X===h.Curr.X&&M.WindDelta!==0){var I=new n.IntPoint1(h.Curr);n.use_xyz&&this.SetZ(I,M,h);var k=this.AddOutPt(M,I),$=this.AddOutPt(h,I);this.AddJoin(k,$,I)}}h=h.NextInAEL}}for(this.ProcessHorizontals(),this.m_Maxima=null,h=this.m_ActiveEdges;h!==null;){if(this.IsIntermediate(h,r)){var k=null;h.OutIdx>=0&&(k=this.AddOutPt(h,h.Top)),h=this.UpdateEdgeIntoAEL(h);var M=h.PrevInAEL,Z=h.NextInAEL;if(M!==null&&M.Curr.X===h.Bot.X&&M.Curr.Y===h.Bot.Y&&k!==null&&M.OutIdx>=0&&M.Curr.Y===M.Top.Y&&n.ClipperBase.SlopesEqual5(h.Curr,h.Top,M.Curr,M.Top,this.m_UseFullRange)&&h.WindDelta!==0&&M.WindDelta!==0){var $=this.AddOutPt(ePrev2,h.Bot);this.AddJoin(k,$,h.Top)}else if(Z!==null&&Z.Curr.X===h.Bot.X&&Z.Curr.Y===h.Bot.Y&&k!==null&&Z.OutIdx>=0&&Z.Curr.Y===Z.Top.Y&&n.ClipperBase.SlopesEqual5(h.Curr,h.Top,Z.Curr,Z.Top,this.m_UseFullRange)&&h.WindDelta!==0&&Z.WindDelta!==0){var $=this.AddOutPt(Z,h.Bot);this.AddJoin(k,$,h.Top)}}h=h.NextInAEL}},n.Clipper.prototype.DoMaxima=function(r){var h=this.GetMaximaPairEx(r);if(h===null){r.OutIdx>=0&&this.AddOutPt(r,r.Top),this.DeleteFromAEL(r);return}for(var u=r.NextInAEL;u!==null&&u!==h;)this.IntersectEdges(r,u,r.Top),this.SwapPositionsInAEL(r,u),u=r.NextInAEL;r.OutIdx===-1&&h.OutIdx===-1?(this.DeleteFromAEL(r),this.DeleteFromAEL(h)):r.OutIdx>=0&&h.OutIdx>=0?(r.OutIdx>=0&&this.AddLocalMaxPoly(r,h,r.Top),this.DeleteFromAEL(r),this.DeleteFromAEL(h)):n.use_lines&&r.WindDelta===0?(r.OutIdx>=0&&(this.AddOutPt(r,r.Top),r.OutIdx=n.ClipperBase.Unassigned),this.DeleteFromAEL(r),h.OutIdx>=0&&(this.AddOutPt(h,r.Top),h.OutIdx=n.ClipperBase.Unassigned),this.DeleteFromAEL(h)):n.Error("DoMaxima error")},n.Clipper.ReversePaths=function(r){for(var h=0,u=r.length;h<u;h++)r[h].reverse()},n.Clipper.Orientation=function(r){return n.Clipper.Area(r)>=0},n.Clipper.prototype.PointCount=function(r){if(r===null)return 0;var h=0,u=r;do h++,u=u.Next;while(u!==r);return h},n.Clipper.prototype.BuildResult=function(r){n.Clear(r);for(var h=0,u=this.m_PolyOuts.length;h<u;h++){var m=this.m_PolyOuts[h];if(m.Pts!==null){var M=m.Pts.Prev,I=this.PointCount(M);if(!(I<2)){for(var k=new Array(I),$=0;$<I;$++)k[$]=M.Pt,M=M.Prev;r.push(k)}}}},n.Clipper.prototype.BuildResult2=function(r){r.Clear();for(var h=0,u=this.m_PolyOuts.length;h<u;h++){var m=this.m_PolyOuts[h],M=this.PointCount(m.Pts);if(!(m.IsOpen&&M<2||!m.IsOpen&&M<3)){this.FixHoleLinkage(m);var I=new n.PolyNode;r.m_AllPolys.push(I),m.PolyNode=I,I.m_polygon.length=M;for(var k=m.Pts.Prev,$=0;$<M;$++)I.m_polygon[$]=k.Pt,k=k.Prev}}for(var h=0,u=this.m_PolyOuts.length;h<u;h++){var m=this.m_PolyOuts[h];m.PolyNode!==null&&(m.IsOpen?(m.PolyNode.IsOpen=!0,r.AddChild(m.PolyNode)):m.FirstLeft!==null&&m.FirstLeft.PolyNode!==null?m.FirstLeft.PolyNode.AddChild(m.PolyNode):r.AddChild(m.PolyNode))}},n.Clipper.prototype.FixupOutPolyline=function(r){for(var h=r.Pts,u=h.Prev;h!==u;)if(h=h.Next,n.IntPoint.op_Equality(h.Pt,h.Prev.Pt)){h===u&&(u=h.Prev);var m=h.Prev;m.Next=h.Next,h.Next.Prev=m,h=m}h===h.Prev&&(r.Pts=null)},n.Clipper.prototype.FixupOutPolygon=function(r){var h=null;r.BottomPt=null;for(var u=r.Pts,m=this.PreserveCollinear||this.StrictlySimple;;){if(u.Prev===u||u.Prev===u.Next){r.Pts=null;return}if(n.IntPoint.op_Equality(u.Pt,u.Next.Pt)||n.IntPoint.op_Equality(u.Pt,u.Prev.Pt)||n.ClipperBase.SlopesEqual4(u.Prev.Pt,u.Pt,u.Next.Pt,this.m_UseFullRange)&&(!m||!this.Pt2IsBetweenPt1AndPt3(u.Prev.Pt,u.Pt,u.Next.Pt)))h=null,u.Prev.Next=u.Next,u.Next.Prev=u.Prev,u=u.Prev;else{if(u===h)break;h===null&&(h=u),u=u.Next}}r.Pts=u},n.Clipper.prototype.DupOutPt=function(r,h){var u=new n.OutPt;return u.Pt.X=r.Pt.X,u.Pt.Y=r.Pt.Y,n.use_xyz&&(u.Pt.Z=r.Pt.Z),u.Idx=r.Idx,h?(u.Next=r.Next,u.Prev=r,r.Next.Prev=u,r.Next=u):(u.Prev=r.Prev,u.Next=r,r.Prev.Next=u,r.Prev=u),u},n.Clipper.prototype.GetOverlap=function(r,h,u,m,M){return r<h?u<m?(M.Left=Math.max(r,u),M.Right=Math.min(h,m)):(M.Left=Math.max(r,m),M.Right=Math.min(h,u)):u<m?(M.Left=Math.max(h,u),M.Right=Math.min(r,m)):(M.Left=Math.max(h,m),M.Right=Math.min(r,u)),M.Left<M.Right},n.Clipper.prototype.JoinHorz=function(r,h,u,m,M,I){var k=r.Pt.X>h.Pt.X?n.Direction.dRightToLeft:n.Direction.dLeftToRight,$=u.Pt.X>m.Pt.X?n.Direction.dRightToLeft:n.Direction.dLeftToRight;if(k===$)return!1;if(k===n.Direction.dLeftToRight){for(;r.Next.Pt.X<=M.X&&r.Next.Pt.X>=r.Pt.X&&r.Next.Pt.Y===M.Y;)r=r.Next;I&&r.Pt.X!==M.X&&(r=r.Next),h=this.DupOutPt(r,!I),n.IntPoint.op_Inequality(h.Pt,M)&&(r=h,r.Pt.X=M.X,r.Pt.Y=M.Y,n.use_xyz&&(r.Pt.Z=M.Z),h=this.DupOutPt(r,!I))}else{for(;r.Next.Pt.X>=M.X&&r.Next.Pt.X<=r.Pt.X&&r.Next.Pt.Y===M.Y;)r=r.Next;!I&&r.Pt.X!==M.X&&(r=r.Next),h=this.DupOutPt(r,I),n.IntPoint.op_Inequality(h.Pt,M)&&(r=h,r.Pt.X=M.X,r.Pt.Y=M.Y,n.use_xyz&&(r.Pt.Z=M.Z),h=this.DupOutPt(r,I))}if($===n.Direction.dLeftToRight){for(;u.Next.Pt.X<=M.X&&u.Next.Pt.X>=u.Pt.X&&u.Next.Pt.Y===M.Y;)u=u.Next;I&&u.Pt.X!==M.X&&(u=u.Next),m=this.DupOutPt(u,!I),n.IntPoint.op_Inequality(m.Pt,M)&&(u=m,u.Pt.X=M.X,u.Pt.Y=M.Y,n.use_xyz&&(u.Pt.Z=M.Z),m=this.DupOutPt(u,!I))}else{for(;u.Next.Pt.X>=M.X&&u.Next.Pt.X<=u.Pt.X&&u.Next.Pt.Y===M.Y;)u=u.Next;!I&&u.Pt.X!==M.X&&(u=u.Next),m=this.DupOutPt(u,I),n.IntPoint.op_Inequality(m.Pt,M)&&(u=m,u.Pt.X=M.X,u.Pt.Y=M.Y,n.use_xyz&&(u.Pt.Z=M.Z),m=this.DupOutPt(u,I))}return k===n.Direction.dLeftToRight===I?(r.Prev=u,u.Next=r,h.Next=m,m.Prev=h):(r.Next=u,u.Prev=r,h.Prev=m,m.Next=h),!0},n.Clipper.prototype.JoinPoints=function(r,h,u){var m=r.OutPt1,M=new n.OutPt,I=r.OutPt2,k=new n.OutPt,$=r.OutPt1.Pt.Y===r.OffPt.Y;if($&&n.IntPoint.op_Equality(r.OffPt,r.OutPt1.Pt)&&n.IntPoint.op_Equality(r.OffPt,r.OutPt2.Pt)){if(h!==u)return!1;for(M=r.OutPt1.Next;M!==m&&n.IntPoint.op_Equality(M.Pt,r.OffPt);)M=M.Next;var Z=M.Pt.Y>r.OffPt.Y;for(k=r.OutPt2.Next;k!==I&&n.IntPoint.op_Equality(k.Pt,r.OffPt);)k=k.Next;var nt=k.Pt.Y>r.OffPt.Y;return Z===nt?!1:Z?(M=this.DupOutPt(m,!1),k=this.DupOutPt(I,!0),m.Prev=I,I.Next=m,M.Next=k,k.Prev=M,r.OutPt1=m,r.OutPt2=M,!0):(M=this.DupOutPt(m,!0),k=this.DupOutPt(I,!1),m.Next=I,I.Prev=m,M.Prev=k,k.Next=M,r.OutPt1=m,r.OutPt2=M,!0)}else if($){for(M=m;m.Prev.Pt.Y===m.Pt.Y&&m.Prev!==M&&m.Prev!==I;)m=m.Prev;for(;M.Next.Pt.Y===M.Pt.Y&&M.Next!==m&&M.Next!==I;)M=M.Next;if(M.Next===m||M.Next===I)return!1;for(k=I;I.Prev.Pt.Y===I.Pt.Y&&I.Prev!==k&&I.Prev!==M;)I=I.Prev;for(;k.Next.Pt.Y===k.Pt.Y&&k.Next!==I&&k.Next!==m;)k=k.Next;if(k.Next===I||k.Next===m)return!1;var yt={Left:null,Right:null};if(!this.GetOverlap(m.Pt.X,M.Pt.X,I.Pt.X,k.Pt.X,yt))return!1;var mt=yt.Left,St=yt.Right,$t=new n.IntPoint0,se;return m.Pt.X>=mt&&m.Pt.X<=St?($t.X=m.Pt.X,$t.Y=m.Pt.Y,n.use_xyz&&($t.Z=m.Pt.Z),se=m.Pt.X>M.Pt.X):I.Pt.X>=mt&&I.Pt.X<=St?($t.X=I.Pt.X,$t.Y=I.Pt.Y,n.use_xyz&&($t.Z=I.Pt.Z),se=I.Pt.X>k.Pt.X):M.Pt.X>=mt&&M.Pt.X<=St?($t.X=M.Pt.X,$t.Y=M.Pt.Y,n.use_xyz&&($t.Z=M.Pt.Z),se=M.Pt.X>m.Pt.X):($t.X=k.Pt.X,$t.Y=k.Pt.Y,n.use_xyz&&($t.Z=k.Pt.Z),se=k.Pt.X>I.Pt.X),r.OutPt1=m,r.OutPt2=I,this.JoinHorz(m,M,I,k,$t,se)}else{for(M=m.Next;n.IntPoint.op_Equality(M.Pt,m.Pt)&&M!==m;)M=M.Next;var he=M.Pt.Y>m.Pt.Y||!n.ClipperBase.SlopesEqual4(m.Pt,M.Pt,r.OffPt,this.m_UseFullRange);if(he){for(M=m.Prev;n.IntPoint.op_Equality(M.Pt,m.Pt)&&M!==m;)M=M.Prev;if(M.Pt.Y>m.Pt.Y||!n.ClipperBase.SlopesEqual4(m.Pt,M.Pt,r.OffPt,this.m_UseFullRange))return!1}for(k=I.Next;n.IntPoint.op_Equality(k.Pt,I.Pt)&&k!==I;)k=k.Next;var Re=k.Pt.Y>I.Pt.Y||!n.ClipperBase.SlopesEqual4(I.Pt,k.Pt,r.OffPt,this.m_UseFullRange);if(Re){for(k=I.Prev;n.IntPoint.op_Equality(k.Pt,I.Pt)&&k!==I;)k=k.Prev;if(k.Pt.Y>I.Pt.Y||!n.ClipperBase.SlopesEqual4(I.Pt,k.Pt,r.OffPt,this.m_UseFullRange))return!1}return M===m||k===I||M===k||h===u&&he===Re?!1:he?(M=this.DupOutPt(m,!1),k=this.DupOutPt(I,!0),m.Prev=I,I.Next=m,M.Next=k,k.Prev=M,r.OutPt1=m,r.OutPt2=M,!0):(M=this.DupOutPt(m,!0),k=this.DupOutPt(I,!1),m.Next=I,I.Prev=m,M.Prev=k,k.Next=M,r.OutPt1=m,r.OutPt2=M,!0)}},n.Clipper.GetBounds=function(r){for(var h=0,u=r.length;h<u&&r[h].length===0;)h++;if(h===u)return new n.IntRect(0,0,0,0);var m=new n.IntRect;for(m.left=r[h][0].X,m.right=m.left,m.top=r[h][0].Y,m.bottom=m.top;h<u;h++)for(var M=0,I=r[h].length;M<I;M++)r[h][M].X<m.left?m.left=r[h][M].X:r[h][M].X>m.right&&(m.right=r[h][M].X),r[h][M].Y<m.top?m.top=r[h][M].Y:r[h][M].Y>m.bottom&&(m.bottom=r[h][M].Y);return m},n.Clipper.prototype.GetBounds2=function(r){var h=r,u=new n.IntRect;for(u.left=r.Pt.X,u.right=r.Pt.X,u.top=r.Pt.Y,u.bottom=r.Pt.Y,r=r.Next;r!==h;)r.Pt.X<u.left&&(u.left=r.Pt.X),r.Pt.X>u.right&&(u.right=r.Pt.X),r.Pt.Y<u.top&&(u.top=r.Pt.Y),r.Pt.Y>u.bottom&&(u.bottom=r.Pt.Y),r=r.Next;return u},n.Clipper.PointInPolygon=function(r,h){var u=0,m=h.length;if(m<3)return 0;for(var M=h[0],I=1;I<=m;++I){var k=I===m?h[0]:h[I];if(k.Y===r.Y&&(k.X===r.X||M.Y===r.Y&&k.X>r.X==M.X<r.X))return-1;if(M.Y<r.Y!=k.Y<r.Y){if(M.X>=r.X)if(k.X>r.X)u=1-u;else{var $=(M.X-r.X)*(k.Y-r.Y)-(k.X-r.X)*(M.Y-r.Y);if($===0)return-1;$>0==k.Y>M.Y&&(u=1-u)}else if(k.X>r.X){var $=(M.X-r.X)*(k.Y-r.Y)-(k.X-r.X)*(M.Y-r.Y);if($===0)return-1;$>0==k.Y>M.Y&&(u=1-u)}}M=k}return u},n.Clipper.prototype.PointInPolygon=function(r,h){var u=0,m=h,M=r.X,I=r.Y,k=h.Pt.X,$=h.Pt.Y;do{h=h.Next;var Z=h.Pt.X,nt=h.Pt.Y;if(nt===I&&(Z===M||$===I&&Z>M==k<M))return-1;if($<I!=nt<I){if(k>=M)if(Z>M)u=1-u;else{var yt=(k-M)*(nt-I)-(Z-M)*($-I);if(yt===0)return-1;yt>0==nt>$&&(u=1-u)}else if(Z>M){var yt=(k-M)*(nt-I)-(Z-M)*($-I);if(yt===0)return-1;yt>0==nt>$&&(u=1-u)}}k=Z,$=nt}while(m!==h);return u},n.Clipper.prototype.Poly2ContainsPoly1=function(r,h){var u=r;do{var m=this.PointInPolygon(u.Pt,h);if(m>=0)return m>0;u=u.Next}while(u!==r);return!0},n.Clipper.prototype.FixupFirstLefts1=function(r,h){for(var u,m,M=0,I=this.m_PolyOuts.length;M<I;M++)u=this.m_PolyOuts[M],m=n.Clipper.ParseFirstLeft(u.FirstLeft),u.Pts!==null&&m===r&&this.Poly2ContainsPoly1(u.Pts,h.Pts)&&(u.FirstLeft=h)},n.Clipper.prototype.FixupFirstLefts2=function(r,h){for(var u=h.FirstLeft,m,M,I=0,k=this.m_PolyOuts.length;I<k;I++)m=this.m_PolyOuts[I],!(m.Pts===null||m===h||m===r)&&(M=n.Clipper.ParseFirstLeft(m.FirstLeft),!(M!==u&&M!==r&&M!==h)&&(this.Poly2ContainsPoly1(m.Pts,r.Pts)?m.FirstLeft=r:this.Poly2ContainsPoly1(m.Pts,h.Pts)?m.FirstLeft=h:(m.FirstLeft===r||m.FirstLeft===h)&&(m.FirstLeft=u)))},n.Clipper.prototype.FixupFirstLefts3=function(r,h){for(var u,m,M=0,I=this.m_PolyOuts.length;M<I;M++)u=this.m_PolyOuts[M],m=n.Clipper.ParseFirstLeft(u.FirstLeft),u.Pts!==null&&m===r&&(u.FirstLeft=h)},n.Clipper.ParseFirstLeft=function(r){for(;r!==null&&r.Pts===null;)r=r.FirstLeft;return r},n.Clipper.prototype.JoinCommonEdges=function(){for(var r=0,h=this.m_Joins.length;r<h;r++){var u=this.m_Joins[r],m=this.GetOutRec(u.OutPt1.Idx),M=this.GetOutRec(u.OutPt2.Idx);if(!(m.Pts===null||M.Pts===null)&&!(m.IsOpen||M.IsOpen)){var I;m===M?I=m:this.OutRec1RightOfOutRec2(m,M)?I=M:this.OutRec1RightOfOutRec2(M,m)?I=m:I=this.GetLowermostRec(m,M),this.JoinPoints(u,m,M)&&(m===M?(m.Pts=u.OutPt1,m.BottomPt=null,M=this.CreateOutRec(),M.Pts=u.OutPt2,this.UpdateOutPtIdxs(M),this.Poly2ContainsPoly1(M.Pts,m.Pts)?(M.IsHole=!m.IsHole,M.FirstLeft=m,this.m_UsingPolyTree&&this.FixupFirstLefts2(M,m),(M.IsHole^this.ReverseSolution)==this.Area$1(M)>0&&this.ReversePolyPtLinks(M.Pts)):this.Poly2ContainsPoly1(m.Pts,M.Pts)?(M.IsHole=m.IsHole,m.IsHole=!M.IsHole,M.FirstLeft=m.FirstLeft,m.FirstLeft=M,this.m_UsingPolyTree&&this.FixupFirstLefts2(m,M),(m.IsHole^this.ReverseSolution)==this.Area$1(m)>0&&this.ReversePolyPtLinks(m.Pts)):(M.IsHole=m.IsHole,M.FirstLeft=m.FirstLeft,this.m_UsingPolyTree&&this.FixupFirstLefts1(m,M))):(M.Pts=null,M.BottomPt=null,M.Idx=m.Idx,m.IsHole=I.IsHole,I===M&&(m.FirstLeft=M.FirstLeft),M.FirstLeft=m,this.m_UsingPolyTree&&this.FixupFirstLefts3(M,m)))}}},n.Clipper.prototype.UpdateOutPtIdxs=function(r){var h=r.Pts;do h.Idx=r.Idx,h=h.Prev;while(h!==r.Pts)},n.Clipper.prototype.DoSimplePolygons=function(){for(var r=0;r<this.m_PolyOuts.length;){var h=this.m_PolyOuts[r++],u=h.Pts;if(!(u===null||h.IsOpen))do{for(var m=u.Next;m!==h.Pts;){if(n.IntPoint.op_Equality(u.Pt,m.Pt)&&m.Next!==u&&m.Prev!==u){var M=u.Prev,I=m.Prev;u.Prev=I,I.Next=u,m.Prev=M,M.Next=m,h.Pts=u;var k=this.CreateOutRec();k.Pts=m,this.UpdateOutPtIdxs(k),this.Poly2ContainsPoly1(k.Pts,h.Pts)?(k.IsHole=!h.IsHole,k.FirstLeft=h,this.m_UsingPolyTree&&this.FixupFirstLefts2(k,h)):this.Poly2ContainsPoly1(h.Pts,k.Pts)?(k.IsHole=h.IsHole,h.IsHole=!k.IsHole,k.FirstLeft=h.FirstLeft,h.FirstLeft=k,this.m_UsingPolyTree&&this.FixupFirstLefts2(h,k)):(k.IsHole=h.IsHole,k.FirstLeft=h.FirstLeft,this.m_UsingPolyTree&&this.FixupFirstLefts1(h,k)),m=u}m=m.Next}u=u.Next}while(u!==h.Pts)}},n.Clipper.Area=function(r){if(!Array.isArray(r))return 0;var h=r.length;if(h<3)return 0;for(var u=0,m=0,M=h-1;m<h;++m)u+=(r[M].X+r[m].X)*(r[M].Y-r[m].Y),M=m;return-u*.5},n.Clipper.prototype.Area=function(r){var h=r;if(r===null)return 0;var u=0;do u=u+(r.Prev.Pt.X+r.Pt.X)*(r.Prev.Pt.Y-r.Pt.Y),r=r.Next;while(r!==h);return u*.5},n.Clipper.prototype.Area$1=function(r){return this.Area(r.Pts)},n.Clipper.SimplifyPolygon=function(r,h){var u=new Array,m=new n.Clipper(0);return m.StrictlySimple=!0,m.AddPath(r,n.PolyType.ptSubject,!0),m.Execute(n.ClipType.ctUnion,u,h,h),u},n.Clipper.SimplifyPolygons=function(r,h){typeof h>"u"&&(h=n.PolyFillType.pftEvenOdd);var u=new Array,m=new n.Clipper(0);return m.StrictlySimple=!0,m.AddPaths(r,n.PolyType.ptSubject,!0),m.Execute(n.ClipType.ctUnion,u,h,h),u},n.Clipper.DistanceSqrd=function(r,h){var u=r.X-h.X,m=r.Y-h.Y;return u*u+m*m},n.Clipper.DistanceFromLineSqrd=function(r,h,u){var m=h.Y-u.Y,M=u.X-h.X,I=m*h.X+M*h.Y;return I=m*r.X+M*r.Y-I,I*I/(m*m+M*M)},n.Clipper.SlopesNearCollinear=function(r,h,u,m){return Math.abs(r.X-h.X)>Math.abs(r.Y-h.Y)?r.X>h.X==r.X<u.X?n.Clipper.DistanceFromLineSqrd(r,h,u)<m:h.X>r.X==h.X<u.X?n.Clipper.DistanceFromLineSqrd(h,r,u)<m:n.Clipper.DistanceFromLineSqrd(u,r,h)<m:r.Y>h.Y==r.Y<u.Y?n.Clipper.DistanceFromLineSqrd(r,h,u)<m:h.Y>r.Y==h.Y<u.Y?n.Clipper.DistanceFromLineSqrd(h,r,u)<m:n.Clipper.DistanceFromLineSqrd(u,r,h)<m},n.Clipper.PointsAreClose=function(r,h,u){var m=r.X-h.X,M=r.Y-h.Y;return m*m+M*M<=u},n.Clipper.ExcludeOp=function(r){var h=r.Prev;return h.Next=r.Next,r.Next.Prev=h,h.Idx=0,h},n.Clipper.CleanPolygon=function(r,h){typeof h>"u"&&(h=1.415);var u=r.length;if(u===0)return new Array;for(var m=new Array(u),M=0;M<u;++M)m[M]=new n.OutPt;for(var M=0;M<u;++M)m[M].Pt=r[M],m[M].Next=m[(M+1)%u],m[M].Next.Prev=m[M],m[M].Idx=0;for(var I=h*h,k=m[0];k.Idx===0&&k.Next!==k.Prev;)n.Clipper.PointsAreClose(k.Pt,k.Prev.Pt,I)?(k=n.Clipper.ExcludeOp(k),u--):n.Clipper.PointsAreClose(k.Prev.Pt,k.Next.Pt,I)?(n.Clipper.ExcludeOp(k.Next),k=n.Clipper.ExcludeOp(k),u-=2):n.Clipper.SlopesNearCollinear(k.Prev.Pt,k.Pt,k.Next.Pt,I)?(k=n.Clipper.ExcludeOp(k),u--):(k.Idx=1,k=k.Next);u<3&&(u=0);for(var $=new Array(u),M=0;M<u;++M)$[M]=new n.IntPoint1(k.Pt),k=k.Next;return m=null,$},n.Clipper.CleanPolygons=function(r,h){for(var u=new Array(r.length),m=0,M=r.length;m<M;m++)u[m]=n.Clipper.CleanPolygon(r[m],h);return u},n.Clipper.Minkowski=function(r,h,u,m){var M=m?1:0,I=r.length,k=h.length,$=new Array;if(u)for(var Z=0;Z<k;Z++){for(var nt=new Array(I),yt=0,mt=r.length,St=r[yt];yt<mt;yt++,St=r[yt])nt[yt]=new n.IntPoint2(h[Z].X+St.X,h[Z].Y+St.Y);$.push(nt)}else for(var Z=0;Z<k;Z++){for(var nt=new Array(I),yt=0,mt=r.length,St=r[yt];yt<mt;yt++,St=r[yt])nt[yt]=new n.IntPoint2(h[Z].X-St.X,h[Z].Y-St.Y);$.push(nt)}for(var $t=new Array,Z=0;Z<k-1+M;Z++)for(var yt=0;yt<I;yt++){var se=new Array;se.push($[Z%k][yt%I]),se.push($[(Z+1)%k][yt%I]),se.push($[(Z+1)%k][(yt+1)%I]),se.push($[Z%k][(yt+1)%I]),n.Clipper.Orientation(se)||se.reverse(),$t.push(se)}return $t},n.Clipper.MinkowskiSum=function(r,h,u){if(h[0]instanceof Array){for(var M=h,k=new n.Paths,I=new n.Clipper,$=0;$<M.length;++$){var Z=n.Clipper.Minkowski(r,M[$],!0,u);if(I.AddPaths(Z,n.PolyType.ptSubject,!0),u){var m=n.Clipper.TranslatePath(M[$],r[0]);I.AddPath(m,n.PolyType.ptClip,!0)}}return I.Execute(n.ClipType.ctUnion,k,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),k}else{var m=h,M=n.Clipper.Minkowski(r,m,!0,u),I=new n.Clipper;return I.AddPaths(M,n.PolyType.ptSubject,!0),I.Execute(n.ClipType.ctUnion,M,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),M}},n.Clipper.TranslatePath=function(r,h){for(var u=new n.Path,m=0;m<r.length;m++)u.push(new n.IntPoint2(r[m].X+h.X,r[m].Y+h.Y));return u},n.Clipper.MinkowskiDiff=function(r,h){var u=n.Clipper.Minkowski(r,h,!1,!0),m=new n.Clipper;return m.AddPaths(u,n.PolyType.ptSubject,!0),m.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),u},n.Clipper.PolyTreeToPaths=function(r){var h=new Array;return n.Clipper.AddPolyNodeToPaths(r,n.Clipper.NodeType.ntAny,h),h},n.Clipper.AddPolyNodeToPaths=function(r,h,u){var m=!0;switch(h){case n.Clipper.NodeType.ntOpen:return;case n.Clipper.NodeType.ntClosed:m=!r.IsOpen;break;default:break}r.m_polygon.length>0&&m&&u.push(r.m_polygon);for(var M=0,I=r.Childs(),k=I.length,$=I[M];M<k;M++,$=I[M])n.Clipper.AddPolyNodeToPaths($,h,u)},n.Clipper.OpenPathsFromPolyTree=function(r){for(var h=new n.Paths,u=0,m=r.ChildCount();u<m;u++)r.Childs()[u].IsOpen&&h.push(r.Childs()[u].m_polygon);return h},n.Clipper.ClosedPathsFromPolyTree=function(r){var h=new n.Paths;return n.Clipper.AddPolyNodeToPaths(r,n.Clipper.NodeType.ntClosed,h),h},Xt(n.Clipper,n.ClipperBase),n.Clipper.NodeType={ntAny:0,ntOpen:1,ntClosed:2},n.ClipperOffset=function(r,h){typeof r>"u"&&(r=2),typeof h>"u"&&(h=n.ClipperOffset.def_arc_tolerance),this.m_destPolys=new n.Paths,this.m_srcPoly=new n.Path,this.m_destPoly=new n.Path,this.m_normals=new Array,this.m_delta=0,this.m_sinA=0,this.m_sin=0,this.m_cos=0,this.m_miterLim=0,this.m_StepsPerRad=0,this.m_lowest=new n.IntPoint0,this.m_polyNodes=new n.PolyNode,this.MiterLimit=r,this.ArcTolerance=h,this.m_lowest.X=-1},n.ClipperOffset.two_pi=6.28318530717959,n.ClipperOffset.def_arc_tolerance=.25,n.ClipperOffset.prototype.Clear=function(){n.Clear(this.m_polyNodes.Childs()),this.m_lowest.X=-1},n.ClipperOffset.Round=n.Clipper.Round,n.ClipperOffset.prototype.AddPath=function(r,h,u){var m=r.length-1;if(!(m<0)){var M=new n.PolyNode;if(M.m_jointype=h,M.m_endtype=u,u===n.EndType.etClosedLine||u===n.EndType.etClosedPolygon)for(;m>0&&n.IntPoint.op_Equality(r[0],r[m]);)m--;M.m_polygon.push(r[0]);for(var I=0,k=0,$=1;$<=m;$++)n.IntPoint.op_Inequality(M.m_polygon[I],r[$])&&(I++,M.m_polygon.push(r[$]),(r[$].Y>M.m_polygon[k].Y||r[$].Y===M.m_polygon[k].Y&&r[$].X<M.m_polygon[k].X)&&(k=I));if(!(u===n.EndType.etClosedPolygon&&I<2)&&(this.m_polyNodes.AddChild(M),u===n.EndType.etClosedPolygon))if(this.m_lowest.X<0)this.m_lowest=new n.IntPoint2(this.m_polyNodes.ChildCount()-1,k);else{var Z=this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon[this.m_lowest.Y];(M.m_polygon[k].Y>Z.Y||M.m_polygon[k].Y===Z.Y&&M.m_polygon[k].X<Z.X)&&(this.m_lowest=new n.IntPoint2(this.m_polyNodes.ChildCount()-1,k))}}},n.ClipperOffset.prototype.AddPaths=function(r,h,u){for(var m=0,M=r.length;m<M;m++)this.AddPath(r[m],h,u)},n.ClipperOffset.prototype.FixOrientations=function(){if(this.m_lowest.X>=0&&!n.Clipper.Orientation(this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon))for(var r=0;r<this.m_polyNodes.ChildCount();r++){var h=this.m_polyNodes.Childs()[r];(h.m_endtype===n.EndType.etClosedPolygon||h.m_endtype===n.EndType.etClosedLine&&n.Clipper.Orientation(h.m_polygon))&&h.m_polygon.reverse()}else for(var r=0;r<this.m_polyNodes.ChildCount();r++){var h=this.m_polyNodes.Childs()[r];h.m_endtype===n.EndType.etClosedLine&&!n.Clipper.Orientation(h.m_polygon)&&h.m_polygon.reverse()}},n.ClipperOffset.GetUnitNormal=function(r,h){var u=h.X-r.X,m=h.Y-r.Y;if(u===0&&m===0)return new n.DoublePoint2(0,0);var M=1/Math.sqrt(u*u+m*m);return u*=M,m*=M,new n.DoublePoint2(m,-u)},n.ClipperOffset.prototype.DoOffset=function(r){if(this.m_destPolys=new Array,this.m_delta=r,n.ClipperBase.near_zero(r)){for(var h=0;h<this.m_polyNodes.ChildCount();h++){var u=this.m_polyNodes.Childs()[h];u.m_endtype===n.EndType.etClosedPolygon&&this.m_destPolys.push(u.m_polygon)}return}this.MiterLimit>2?this.m_miterLim=2/(this.MiterLimit*this.MiterLimit):this.m_miterLim=.5;var m;this.ArcTolerance<=0?m=n.ClipperOffset.def_arc_tolerance:this.ArcTolerance>Math.abs(r)*n.ClipperOffset.def_arc_tolerance?m=Math.abs(r)*n.ClipperOffset.def_arc_tolerance:m=this.ArcTolerance;var M=3.14159265358979/Math.acos(1-m/Math.abs(r));this.m_sin=Math.sin(n.ClipperOffset.two_pi/M),this.m_cos=Math.cos(n.ClipperOffset.two_pi/M),this.m_StepsPerRad=M/n.ClipperOffset.two_pi,r<0&&(this.m_sin=-this.m_sin);for(var h=0;h<this.m_polyNodes.ChildCount();h++){var u=this.m_polyNodes.Childs()[h];this.m_srcPoly=u.m_polygon;var I=this.m_srcPoly.length;if(!(I===0||r<=0&&(I<3||u.m_endtype!==n.EndType.etClosedPolygon))){if(this.m_destPoly=new Array,I===1){if(u.m_jointype===n.JoinType.jtRound)for(var k=1,$=0,Z=1;Z<=M;Z++){this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+k*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y+$*r)));var nt=k;k=k*this.m_cos-this.m_sin*$,$=nt*this.m_sin+$*this.m_cos}else for(var k=-1,$=-1,Z=0;Z<4;++Z)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+k*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y+$*r))),k<0?k=1:$<0?$=1:k=-1;this.m_destPolys.push(this.m_destPoly);continue}this.m_normals.length=0;for(var Z=0;Z<I-1;Z++)this.m_normals.push(n.ClipperOffset.GetUnitNormal(this.m_srcPoly[Z],this.m_srcPoly[Z+1]));if(u.m_endtype===n.EndType.etClosedLine||u.m_endtype===n.EndType.etClosedPolygon?this.m_normals.push(n.ClipperOffset.GetUnitNormal(this.m_srcPoly[I-1],this.m_srcPoly[0])):this.m_normals.push(new n.DoublePoint1(this.m_normals[I-2])),u.m_endtype===n.EndType.etClosedPolygon){for(var yt=I-1,Z=0;Z<I;Z++)yt=this.OffsetPoint(Z,yt,u.m_jointype);this.m_destPolys.push(this.m_destPoly)}else if(u.m_endtype===n.EndType.etClosedLine){for(var yt=I-1,Z=0;Z<I;Z++)yt=this.OffsetPoint(Z,yt,u.m_jointype);this.m_destPolys.push(this.m_destPoly),this.m_destPoly=new Array;for(var mt=this.m_normals[I-1],Z=I-1;Z>0;Z--)this.m_normals[Z]=new n.DoublePoint2(-this.m_normals[Z-1].X,-this.m_normals[Z-1].Y);this.m_normals[0]=new n.DoublePoint2(-mt.X,-mt.Y),yt=0;for(var Z=I-1;Z>=0;Z--)yt=this.OffsetPoint(Z,yt,u.m_jointype);this.m_destPolys.push(this.m_destPoly)}else{for(var yt=0,Z=1;Z<I-1;++Z)yt=this.OffsetPoint(Z,yt,u.m_jointype);var St;if(u.m_endtype===n.EndType.etOpenButt){var Z=I-1;St=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[Z].X+this.m_normals[Z].X*r),n.ClipperOffset.Round(this.m_srcPoly[Z].Y+this.m_normals[Z].Y*r)),this.m_destPoly.push(St),St=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[Z].X-this.m_normals[Z].X*r),n.ClipperOffset.Round(this.m_srcPoly[Z].Y-this.m_normals[Z].Y*r)),this.m_destPoly.push(St)}else{var Z=I-1;yt=I-2,this.m_sinA=0,this.m_normals[Z]=new n.DoublePoint2(-this.m_normals[Z].X,-this.m_normals[Z].Y),u.m_endtype===n.EndType.etOpenSquare?this.DoSquare(Z,yt):this.DoRound(Z,yt)}for(var Z=I-1;Z>0;Z--)this.m_normals[Z]=new n.DoublePoint2(-this.m_normals[Z-1].X,-this.m_normals[Z-1].Y);this.m_normals[0]=new n.DoublePoint2(-this.m_normals[1].X,-this.m_normals[1].Y),yt=I-1;for(var Z=yt-1;Z>0;--Z)yt=this.OffsetPoint(Z,yt,u.m_jointype);u.m_endtype===n.EndType.etOpenButt?(St=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X-this.m_normals[0].X*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y-this.m_normals[0].Y*r)),this.m_destPoly.push(St),St=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+this.m_normals[0].X*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y+this.m_normals[0].Y*r)),this.m_destPoly.push(St)):(yt=1,this.m_sinA=0,u.m_endtype===n.EndType.etOpenSquare?this.DoSquare(0,1):this.DoRound(0,1)),this.m_destPolys.push(this.m_destPoly)}}}},n.ClipperOffset.prototype.Execute=function(){var r=arguments,h=r[0]instanceof n.PolyTree;if(h){var u=r[0],m=r[1];u.Clear(),this.FixOrientations(),this.DoOffset(m);var M=new n.Clipper(0);if(M.AddPaths(this.m_destPolys,n.PolyType.ptSubject,!0),m>0)M.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftPositive,n.PolyFillType.pftPositive);else{var I=n.Clipper.GetBounds(this.m_destPolys),k=new n.Path;if(k.push(new n.IntPoint2(I.left-10,I.bottom+10)),k.push(new n.IntPoint2(I.right+10,I.bottom+10)),k.push(new n.IntPoint2(I.right+10,I.top-10)),k.push(new n.IntPoint2(I.left-10,I.top-10)),M.AddPath(k,n.PolyType.ptSubject,!0),M.ReverseSolution=!0,M.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftNegative,n.PolyFillType.pftNegative),u.ChildCount()===1&&u.Childs()[0].ChildCount()>0){var $=u.Childs()[0];u.Childs()[0]=$.Childs()[0],u.Childs()[0].m_Parent=u;for(var Z=1;Z<$.ChildCount();Z++)u.AddChild($.Childs()[Z])}else u.Clear()}}else{var u=r[0],m=r[1];n.Clear(u),this.FixOrientations(),this.DoOffset(m);var M=new n.Clipper(0);if(M.AddPaths(this.m_destPolys,n.PolyType.ptSubject,!0),m>0)M.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftPositive,n.PolyFillType.pftPositive);else{var I=n.Clipper.GetBounds(this.m_destPolys),k=new n.Path;k.push(new n.IntPoint2(I.left-10,I.bottom+10)),k.push(new n.IntPoint2(I.right+10,I.bottom+10)),k.push(new n.IntPoint2(I.right+10,I.top-10)),k.push(new n.IntPoint2(I.left-10,I.top-10)),M.AddPath(k,n.PolyType.ptSubject,!0),M.ReverseSolution=!0,M.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftNegative,n.PolyFillType.pftNegative),u.length>0&&u.splice(0,1)}}},n.ClipperOffset.prototype.OffsetPoint=function(r,h,u){if(this.m_sinA=this.m_normals[h].X*this.m_normals[r].Y-this.m_normals[r].X*this.m_normals[h].Y,Math.abs(this.m_sinA*this.m_delta)<1){var m=this.m_normals[h].X*this.m_normals[r].X+this.m_normals[r].Y*this.m_normals[h].Y;if(m>0)return this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[h].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[h].Y*this.m_delta))),h}else this.m_sinA>1?this.m_sinA=1:this.m_sinA<-1&&(this.m_sinA=-1);if(this.m_sinA*this.m_delta<0)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[h].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[h].Y*this.m_delta))),this.m_destPoly.push(new n.IntPoint1(this.m_srcPoly[r])),this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[r].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[r].Y*this.m_delta)));else switch(u){case n.JoinType.jtMiter:{var M=1+(this.m_normals[r].X*this.m_normals[h].X+this.m_normals[r].Y*this.m_normals[h].Y);M>=this.m_miterLim?this.DoMiter(r,h,M):this.DoSquare(r,h);break}case n.JoinType.jtSquare:this.DoSquare(r,h);break;case n.JoinType.jtRound:this.DoRound(r,h);break}return h=r,h},n.ClipperOffset.prototype.DoSquare=function(r,h){var u=Math.tan(Math.atan2(this.m_sinA,this.m_normals[h].X*this.m_normals[r].X+this.m_normals[h].Y*this.m_normals[r].Y)/4);this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_delta*(this.m_normals[h].X-this.m_normals[h].Y*u)),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_delta*(this.m_normals[h].Y+this.m_normals[h].X*u)))),this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_delta*(this.m_normals[r].X+this.m_normals[r].Y*u)),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_delta*(this.m_normals[r].Y-this.m_normals[r].X*u))))},n.ClipperOffset.prototype.DoMiter=function(r,h,u){var m=this.m_delta/u;this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+(this.m_normals[h].X+this.m_normals[r].X)*m),n.ClipperOffset.Round(this.m_srcPoly[r].Y+(this.m_normals[h].Y+this.m_normals[r].Y)*m)))},n.ClipperOffset.prototype.DoRound=function(r,h){for(var u=Math.atan2(this.m_sinA,this.m_normals[h].X*this.m_normals[r].X+this.m_normals[h].Y*this.m_normals[r].Y),m=Math.max(n.Cast_Int32(n.ClipperOffset.Round(this.m_StepsPerRad*Math.abs(u))),1),M=this.m_normals[h].X,I=this.m_normals[h].Y,k,$=0;$<m;++$)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+M*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+I*this.m_delta))),k=M,M=M*this.m_cos-this.m_sin*I,I=k*this.m_sin+I*this.m_cos;this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[r].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[r].Y*this.m_delta)))},n.Error=function(r){try{throw new Error(r)}catch(h){alert(h.message)}},n.JS={},n.JS.AreaOfPolygon=function(r,h){return h||(h=1),n.Clipper.Area(r)/(h*h)},n.JS.AreaOfPolygons=function(r,h){h||(h=1);for(var u=0,m=0;m<r.length;m++)u+=n.Clipper.Area(r[m]);return u/(h*h)},n.JS.BoundsOfPath=function(r,h){return n.JS.BoundsOfPaths([r],h)},n.JS.BoundsOfPaths=function(r,h){h||(h=1);var u=n.Clipper.GetBounds(r);return u.left/=h,u.bottom/=h,u.right/=h,u.top/=h,u},n.JS.Clean=function(m,h){if(!(m instanceof Array))return[];var u=m[0]instanceof Array,m=n.JS.Clone(m);if(typeof h!="number"||h===null)return n.Error("Delta is not a number in Clean()."),m;if(m.length===0||m.length===1&&m[0].length===0||h<0)return m;u||(m=[m]);for(var M=m.length,I,k,$,Z,nt,yt,mt,St=[],$t=0;$t<M;$t++)if(k=m[$t],I=k.length,I!==0){if(I<3){$=k,St.push($);continue}for($=k,Z=h*h,nt=k[0],yt=1,mt=1;mt<I;mt++)(k[mt].X-nt.X)*(k[mt].X-nt.X)+(k[mt].Y-nt.Y)*(k[mt].Y-nt.Y)<=Z||($[yt]=k[mt],nt=k[mt],yt++);nt=k[yt-1],(k[0].X-nt.X)*(k[0].X-nt.X)+(k[0].Y-nt.Y)*(k[0].Y-nt.Y)<=Z&&yt--,yt<I&&$.splice(yt,I-yt),$.length&&St.push($)}return!u&&St.length?St=St[0]:!u&&St.length===0?St=[]:u&&St.length===0&&(St=[[]]),St},n.JS.Clone=function(r){if(!(r instanceof Array))return[];if(r.length===0)return[];if(r.length===1&&r[0].length===0)return[[]];var h=r[0]instanceof Array;h||(r=[r]);var u=r.length,m,M,I,k,$=new Array(u);for(M=0;M<u;M++){for(m=r[M].length,k=new Array(m),I=0;I<m;I++)k[I]={X:r[M][I].X,Y:r[M][I].Y};$[M]=k}return h||($=$[0]),$},n.JS.Lighten=function(r,h){if(!(r instanceof Array))return[];if(typeof h!="number"||h===null)return n.Error("Tolerance is not a number in Lighten()."),n.JS.Clone(r);if(r.length===0||r.length===1&&r[0].length===0||h<0)return n.JS.Clone(r);var u=r[0]instanceof Array;u||(r=[r]);var m,M,I,k,$,Z,nt,yt,mt,St,$t,se,he,Re,_n,ni,Us,Vm=r.length,Hm=h*h,ks=[];for(m=0;m<Vm;m++)if(I=r[m],Z=I.length,Z!==0){for(k=0;k<1e6;k++){for($=[],Z=I.length,I[Z-1].X!==I[0].X||I[Z-1].Y!==I[0].Y?(se=1,I.push({X:I[0].X,Y:I[0].Y}),Z=I.length):se=0,$t=[],M=0;M<Z-2;M++)nt=I[M],mt=I[M+1],yt=I[M+2],ni=nt.X,Us=nt.Y,he=yt.X-ni,Re=yt.Y-Us,(he!==0||Re!==0)&&(_n=((mt.X-ni)*he+(mt.Y-Us)*Re)/(he*he+Re*Re),_n>1?(ni=yt.X,Us=yt.Y):_n>0&&(ni+=he*_n,Us+=Re*_n)),he=mt.X-ni,Re=mt.Y-Us,St=he*he+Re*Re,St<=Hm&&($t[M+1]=1,M++);for($.push({X:I[0].X,Y:I[0].Y}),M=1;M<Z-1;M++)$t[M]||$.push({X:I[M].X,Y:I[M].Y});if($.push({X:I[Z-1].X,Y:I[Z-1].Y}),se&&I.pop(),$t.length)I=$;else break}Z=$.length,$[Z-1].X===$[0].X&&$[Z-1].Y===$[0].Y&&$.pop(),$.length>2&&ks.push($)}return u||(ks=ks[0]),typeof ks>"u"&&(ks=[]),ks},n.JS.PerimeterOfPath=function(r,h,u){if(typeof r>"u")return 0;var m=Math.sqrt,M=0,I,k,$=0,Z=0,nt=0,yt=0,mt=r.length;if(mt<2)return 0;for(h&&(r[mt]=r[0],mt++);--mt;)I=r[mt],$=I.X,Z=I.Y,k=r[mt-1],nt=k.X,yt=k.Y,M+=m(($-nt)*($-nt)+(Z-yt)*(Z-yt));return h&&r.pop(),M/u},n.JS.PerimeterOfPaths=function(r,h,u){u||(u=1);for(var m=0,M=0;M<r.length;M++)m+=n.JS.PerimeterOfPath(r[M],h,u);return m},n.JS.ScaleDownPath=function(r,h){var u,m;for(h||(h=1),u=r.length;u--;)m=r[u],m.X=m.X/h,m.Y=m.Y/h},n.JS.ScaleDownPaths=function(r,h){var u,m,M;for(h||(h=1),u=r.length;u--;)for(m=r[u].length;m--;)M=r[u][m],M.X=M.X/h,M.Y=M.Y/h},n.JS.ScaleUpPath=function(r,h){var u,m,M=Math.round;for(h||(h=1),u=r.length;u--;)m=r[u],m.X=M(m.X*h),m.Y=M(m.Y*h)},n.JS.ScaleUpPaths=function(r,h){var u,m,M,I=Math.round;for(h||(h=1),u=r.length;u--;)for(m=r[u].length;m--;)M=r[u][m],M.X=I(M.X*h),M.Y=I(M.Y*h)},n.ExPolygons=function(){return[]},n.ExPolygon=function(){this.outer=null,this.holes=null},n.JS.AddOuterPolyNodeToExPolygons=function(r,h){var u=new n.ExPolygon;u.outer=r.Contour();var m=r.Childs(),M=m.length;u.holes=new Array(M);var I,k,$,Z,nt,yt;for($=0;$<M;$++)for(I=m[$],u.holes[$]=I.Contour(),Z=0,nt=I.Childs(),yt=nt.length;Z<yt;Z++)k=nt[Z],n.JS.AddOuterPolyNodeToExPolygons(k,h);h.push(u)},n.JS.ExPolygonsToPaths=function(r){var h,u,m,M,I=new n.Paths;for(h=0,m=r.length;h<m;h++)for(I.push(r[h].outer),u=0,M=r[h].holes.length;u<M;u++)I.push(r[h].holes[u]);return I},n.JS.PolyTreeToExPolygons=function(r){var h=new n.ExPolygons,u,m,M,I;for(m=0,M=r.Childs(),I=M.length;m<I;m++)u=M[m],n.JS.AddOuterPolyNodeToExPolygons(u,h);return h}})()});function ca(n,t,e,i=Xe.default.PolyFillType.pftNonZero){let s=new Xe.default.Clipper;s.AddPaths(la(t),Xe.default.PolyType.ptSubject,!0),e&&s.AddPaths(la(e),Xe.default.PolyType.ptClip,!0);let o=new Xe.default.Paths;return s.Execute(n,o,i,i),$c(o)}function ye(n,t,e=f0/Li){return n.length?(t<-2*Yc&&(n=Cf(n,-Yc,e),t+=Yc),Cf(n,t,e)):[]}function Cf(n,t,e){if(!n.length)return[];let i=new Xe.default.ClipperOffset(2,e*Li);i.AddPaths(la(n),Xe.default.JoinType.jtRound,Xe.default.EndType.etClosedPolygon);let s=new Xe.default.Paths;return i.Execute(s,t*Li),$c(s)}function qe(n){let t=0;for(let e=0,i=n.length-1;e<n.length;i=e++)t+=(n[i][0]+n[e][0])*(n[i][1]-n[e][1]);return-t/2}function ls(n){let t=1/0,e=1/0,i=-1/0,s=-1/0;for(let o of n)for(let[c,l]of o)c<t&&(t=c),c>i&&(i=c),l<e&&(e=l),l>s&&(s=l);return{minX:t,minY:e,maxX:i,maxY:s}}function Un(n){if(!n.length)return[];let t=new Xe.default.Clipper;t.AddPaths(la(n),Xe.default.PolyType.ptSubject,!0);let e=new Xe.default.PolyTree;t.Execute(Xe.default.ClipType.ctUnion,e,Xe.default.PolyFillType.pftNonZero,Xe.default.PolyFillType.pftNonZero);let i=[],s=o=>{for(let c of o.Childs()){if(c.IsHole()){s(c);continue}let l=c.Childs().map(a=>a.Contour());i.push($c([c.Contour(),...l]));for(let a of c.Childs())s(a)}};return s(e),i}function xi([n,t],e){let i=!1;for(let s=0,o=e.length-1;s<e.length;o=s++){let[c,l]=e[s],[a,f]=e[o];l>t!=f>t&&n<(a-c)*(t-l)/(f-l)+c&&(i=!i)}return i}function We(n,t=1e-4){return n.filter(e=>e.length>=3&&Math.abs(qe(e))>t)}function d0(n,t=.005){if(n.length<8)return n;let e=0,i=-1;for(let l=1;l<n.length;l++){let a=(n[l][0]-n[0][0])**2+(n[l][1]-n[0][1])**2;a>i&&(i=a,e=l)}let s=l=>{let a=new Uint8Array(l.length);a[0]=a[l.length-1]=1;let f=[[0,l.length-1]];for(;f.length;){let[d,g]=f.pop(),[p,x]=l[d],[y,b]=l[g],v=Math.hypot(y-p,b-x)||1e-12,_=-1,A=t;for(let C=d+1;C<g;C++){let S=Math.abs((y-p)*(x-l[C][1])-(p-l[C][0])*(b-x))/v;S>A&&(A=S,_=C)}_>0&&(a[_]=1,f.push([d,_],[_,g]))}return l.filter((d,g)=>a[g])},o=s(n.slice(0,e+1)),c=s([...n.slice(e),n[0]]);return[...o,...c.slice(1,-1)]}var Xe,Li,f0,la,$c,Pf,Fn,si,ha,Yc,gi,ri,Vs=Qt(()=>{Xe=Xu(Af(),1),Li=1e3,f0=.01*Li,la=n=>n.map(t=>t.map(([e,i])=>({X:Math.round(e*Li),Y:Math.round(i*Li)}))),$c=n=>n.map(t=>t.map(e=>[e.X/Li,e.Y/Li]));Pf=n=>ca(Xe.default.ClipType.ctUnion,n,null,Xe.default.PolyFillType.pftEvenOdd),Fn=n=>ca(Xe.default.ClipType.ctUnion,n,null),si=(n,t)=>ca(Xe.default.ClipType.ctDifference,n,t),ha=(n,t)=>ca(Xe.default.ClipType.ctIntersection,n,t);Yc=.005;gi=n=>n.reduce((t,e)=>t+qe(e),0);ri=(n,t)=>n.map(e=>d0(e,t)).filter(e=>e.length>=3)});function If(n,t,e,i,s,o){var c=ua[e]||ua.mdf,l=i||{},a={conservative:{chip:.75,cut:.75},aggressive:{chip:1.25,cut:1.2}}[s]||{chip:1,cut:1},f=Math.round(Math.min(l.maxRpm||24e3,Math.max(l.minRpm||0,c.rpm))),d=n>0?n:0,g=Math.min(c.maxChip,c.chip*d),p=t>=1?t:2,x=Math.min(l.maxFeed||4e3,4e3),y=Math.min(f,Math.max(l.minRpm||0,12e3)),b=f*p*g>x&&f>y;b&&(f=Math.max(y,Math.round(x/(p*g)/100)*100));var v=f<=y&&f*p*g>x?Math.max(x,l.maxFeed||0):x,_=Math.floor(l.maxRpm||24e3),A=Math.min(150,x),C=!b&&g>0&&f*p*g<A&&f<_;C&&(f=Math.min(_,Math.ceil(A/(p*g)/100)*100));var S=f*p,L=Math.min(v,S*g),T=a.chip<1?L*(c.keepChip?1:a.chip):S*Math.min(c.maxChip,c.chip*d*a.chip),P=o||{},E=Math.max(.05,n*c.stepdown*a.cut),O=0;if(P.compression&&c.wood&&P.depthMm>0&&n>0){var B=n>=9.5&&s!=="aggressive"?1:n>=6?3:n>=3?2:1,D=Math.min(P.fluteMm>0?P.fluteMm:1/0,B*n);O=Math.max(1,Math.ceil(P.depthMm/D-1e-9)),E=P.depthMm/O}P.fluteMm>0&&(E=Math.min(E,P.fluteMm));var V=P.stepMm>0?P.stepMm:E,H=n>0?V/n:0,z=Math.min(v,T);if(!c.keepChip&&H>1&&T>0){var Y=T*Math.max(.75,1-.125*(H-1)),q=Math.min(T,S*(c.minChip||0)*a.chip);T=Math.max(Y,q)}var Q=Math.min(v,T),ht=Math.round(Q),j=z>0?Q/z:1;return{rpm:f,chipMm:Q/S,feedMm:ht,capped:T>v,maxFeedMm:v,rpmLowered:b,rpmRaised:C,deepChip:j,passes:O,plungeMm:Math.round(Math.min(l.maxPlunge||1/0,x*.3,Math.max(ht*.3,Math.min(60,ht*.5)))),stepMm:E,stepoverPct:Math.round(Math.min(.9,c.stepover*a.cut)*100)}}var ua,Rf=Qt(()=>{ua={softwood:{name:"Softwood",note:"Pine, cedar",rpm:18e3,chip:.012,maxChip:.25,minChip:.05,stepdown:.5,stepover:.45,ramp:5,wood:!0},hardwood:{name:"Hardwood",note:"Oak, maple, walnut",rpm:18e3,chip:.009,maxChip:.2,minChip:.05,stepdown:.35,stepover:.4,ramp:4,wood:!0},mdf:{name:"MDF / Plywood",note:"Sheet goods",rpm:18e3,chip:.012,maxChip:.25,minChip:.05,stepdown:.5,stepover:.45,ramp:5,wood:!0},hdpe:{name:"HDPE",note:"Cutting boards, UHMW",rpm:15e3,chip:.02,maxChip:.25,stepdown:.3,stepover:.4,ramp:3,keepChip:!0},acrylic:{name:"Acrylic",note:"Cast or extruded",rpm:16e3,chip:.015,maxChip:.2,stepdown:.3,stepover:.4,ramp:3,keepChip:!0},polycarbonate:{name:"Polycarbonate",note:"Lexan",rpm:16e3,chip:.018,maxChip:.22,stepdown:.3,stepover:.4,ramp:3,keepChip:!0},aluminum:{name:"Aluminum",note:"6061",rpm:18e3,chip:.0045,maxChip:.06,stepdown:.1,stepover:.25,ramp:2,keepChip:!0},foam:{name:"Foam",note:"Tooling board",rpm:12e3,chip:.02,maxChip:.4,minChip:.05,stepdown:1,stepover:.6,ramp:10}}});function to(n){let t=String(n.type||"").toLowerCase().replace(/[-_]/g," ");return Lf.has(t)?t:/keyhole|round ?over|\bcove\b|bowl|ogee|dovetail/i.test(n.name||"")?"profile":m0.has(t)||t.startsWith("flat")?"flat":t.startsWith("surfac")?"surfacing":t.startsWith("drill")?"drill":t.startsWith("ball")?"ball":t.startsWith("v")?"vbit":t.startsWith("chamfer")?"chamfer":t.startsWith("thread")?"threadmill":t||"flat"}function cs(n,t){return(typeof t=="string"?t:t?.mode)==="toolId"?n.toolId??n.id:n.toolNumber?n.toolNumber:t?.manual?.get(n.id)??n.toolId??n.id}function Nf(n,t,e=0,i=null){if(n==="toolId")return{mode:n};let s=new Set(t.filter(a=>a.toolNumber).map(a=>a.toolNumber));for(let a=1;a<=e;a++)s.add(a);i&&s.add(i);let o=new Map,c=t.filter(a=>!a.toolNumber);for(let a of c){let f=a.toolId??a.id;f>e&&!s.has(f)&&(o.set(a.id,f),s.add(f))}let l=e+1;for(let a of c)if(!o.has(a.id)){for(;s.has(l);)l++;o.set(a.id,l),s.add(l)}return{mode:n,manual:o}}function Df(n){return(n||[]).filter(t=>t&&t.diameter>0).map(t=>({id:t.id,toolId:t.toolId??t.id,toolNumber:t.toolNumber??null,name:t.name||`${t.diameter} mm ${to(t)}`,kind:to(t),diameter:Number(t.diameter),fluteLength:Number(t.dimensions?.flute_length)||null,flutes:Number(t.metadata?.flutes)||2,cut:g0(t),.../^(vbit|chamfer)$/.test(to(t))?{angle:y0(t)}:{},...to(t)==="threadmill"?x0(t):{}}))}function g0(n){let t=String(n.type||""),e=String(n.name||"");return/^compression$/i.test(t)||/\bcompression\b/i.test(e)?"compression":/^down[-_ ]?cut$/i.test(t)||/\bdown[-_ ]?(cut|shear|spiral)\b/i.test(e)?"down":""}function x0(n){let t=n.metadata||{},i=[t.sku,n.name,t.notes].filter(Boolean).join(" ").match(/D\s*(\d+(?:\.\d+)?)\s*[×xX*]\s*P(?:itch)?\s*(\d+(?:\.\d+)?)\s*-\s*(\d+(?:\.\d+)?)/),s=Number(t.cut_diameter)||Number(i?i[1]:n.diameter),o=Number(t.reach)||Number(n.dimensions?.neck_length)||0;return{cut:s,pitchMin:Number(t.pitch_min)||(i?Number(i[2]):0),pitchMax:Number(t.pitch_max)||(i?Number(i[3]):1/0),reach:o||3*s,reachAssumed:!o,neck:Number(t.neck_diameter)||.7*s}}function y0(n){let t=Number(n.dimensions?.taper_angle);if(t>0&&t<90)return t*2;let e=String(n.name||"").match(/(\d{2,3}(?:\.\d+)?)\s*(?:°|º|deg\b|degrees?\b)/i),i=e?Number(e[1]):0;return i>0&&i<180?i:90}function Of(n=[]){let t=[];for(let e of n){let i=String(e).trim().match(/^\[SPINDLE:([^\]]*)\]$/);if(!i)continue;let[s,o,c,l="",a="",f=""]=i[1].split("|"),[d,g]=f.split(",").map(Number);t.push({id:Number(s),num:o==="-"||o===""?null:Number(o),type:Number(c),current:l.includes("*"),name:a.trim(),minRpm:Number.isFinite(d)&&d>0?d:void 0,maxRpm:Number.isFinite(g)&&g>0?g:void 0})}return t}function Ff(n={},t=[]){let e=t.find(c=>c.current);if(e?.maxRpm>0)return{maxRpm:e.maxRpm,minRpm:e.minRpm,source:`the ${e.name||"active"} spindle's range`};let i=c=>{let l=parseFloat(n[c]?.value);return Number.isFinite(l)&&l>0?l:void 0},s=n[395];return(s?.format?String(s.format).split(",").map(c=>c.trim())[parseInt(s.value,10)]:void 0)==="PWM2"?{maxRpm:i("730"),minRpm:i("731"),source:"$730"}:{maxRpm:i("30"),minRpm:i("31"),source:"$30"}}function qc(n,t,e,i={}){let s=Hs(t),o=Ni[s],c=oi[e]||oi.balanced;if(!eo(n)){let g=Math.round(Math.min(i.maxFeed||1/0,v0*c.feed)),p=Math.round(Math.min(i.maxPlunge||1/0,Math.max(60,g*.3)));return{rpm:0,feed:g,plunge:p,stepdown:n.fluteLength>0?n.fluteLength:1e3,stepover:Math.max(.05,n.diameter),rampAngle:60}}let l=n.fluteLength>0?n.fluteLength:0,a=If(n.diameter,n.flutes,s,i,"average",{fluteMm:l}),f=Math.round(Math.min(a.maxFeedMm,Math.max(Math.min(150,a.feedMm),a.feedMm*c.feed))),d=Math.max(.05,a.stepMm*c.stepdown);return{rpm:a.rpm,feed:f,plunge:Math.round(Math.min(i.maxPlunge||1/0,Math.min(i.maxFeed||4e3,4e3)*.3,Math.max(f*.3,Math.min(60,f*.5)))),stepdown:l?Math.min(d,l):d,stepover:Math.max(.05,n.diameter*Math.min(.9,o.stepover*c.stepover)),rampAngle:o.ramp}}var Ni,p0,Hs,oi,m0,Lf,eo,v0,yi,Gs=Qt(()=>{Rf();Ni=ua,p0={plastic:"acrylic"},Hs=n=>p0[n]||(Ni[n]?n:"mdf"),oi={fast:{name:"Fast",feed:1.15,stepdown:1.2,stepover:1.1,allowance:0},balanced:{name:"Balanced",feed:1,stepdown:1,stepover:1,allowance:.2},smooth:{name:"Smooth",feed:.85,stepdown:.8,stepover:.7,allowance:.25}},m0=new Set(["flat","flat end mill","endmill","end mill","flat_end_mill"]),Lf=new Set(["pen","drag knife"]),eo=n=>!Lf.has(n.kind??to(n));v0=1905;yi=n=>n==="aluminum"?{height:1,length:1}:{height:3,length:2}});var hs={};Gu(hs,{INCH:()=>_0,len:()=>fa,num:()=>Uf,toMm:()=>M0,unitsFrom:()=>b0});function Uf(n,t="mm",e=t==="in"?3:1){let i=t==="in"?n/25.4:n;return(Math.round(i*10**e)/10**e).toLocaleString("en-US",{maximumFractionDigits:e})}var _0,b0,fa,M0,da=Qt(()=>{_0=25.4,b0=n=>n==="imperial"?"in":"mm";fa=(n,t="mm",e)=>`${Uf(n,t,e)} ${t}`,M0=(n,t="mm")=>t==="in"?n*25.4:n});function S0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function w0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function go(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function jd(){let n=go("canvas");return n.style.display="block",n}function xo(...n){let t="THREE."+n.shift();ur?ur("log",t,...n):console.log(t,...n)}function Kd(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function qt(...n){n=Kd(n);let t="THREE."+n.shift();if(ur)ur("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Zt(...n){n=Kd(n);let t="THREE."+n.shift();if(ur)ur("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ms(...n){let t=n.join(" ");t in kf||(kf[t]=!0,qt(...n))}function Qd(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}function wi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function fe(n,t,e){return Math.max(t,Math.min(e,n))}function eu(n,t){return(n%t+t)%t}function E0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function T0(n,t,e){return n!==t?(e-n)/(t-n):0}function uo(n,t,e){return(1-e)*n+e*t}function A0(n,t,e,i){return uo(n,t,1-Math.exp(-e*i))}function C0(n,t=1){return t-Math.abs(eu(n,t*2)-t)}function P0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function I0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function R0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function L0(n,t){return n+Math.random()*(t-n)}function N0(n){return n*(.5-Math.random())}function D0(n){n!==void 0&&(Bf=n);let t=Bf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function O0(n){return n*ar}function F0(n){return n*fr}function U0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function k0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function B0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function z0(n,t,e,i,s){let o=Math.cos,c=Math.sin,l=o(e/2),a=c(e/2),f=o((t+i)/2),d=c((t+i)/2),g=o((t-i)/2),p=c((t-i)/2),x=o((i-t)/2),y=c((i-t)/2);switch(s){case"XYX":n.set(l*d,a*g,a*p,l*f);break;case"YZY":n.set(a*p,l*d,a*g,l*f);break;case"ZXZ":n.set(a*g,a*p,l*d,l*f);break;case"XZX":n.set(l*d,a*y,a*x,l*f);break;case"YXY":n.set(a*x,l*d,a*y,l*f);break;case"ZYZ":n.set(a*y,a*x,l*d,l*f);break;default:qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $n(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Ee(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function V0(){let n={enabled:!0,workingColorSpace:po,spaces:{},convert:function(s,o,c){return this.enabled===!1||o===c||!o||!c||(this.spaces[o].transfer===we&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b)),this.spaces[o].primaries!==this.spaces[c].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===we&&(s.r=lr(s.r),s.g=lr(s.g),s.b=lr(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?mo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,c){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[c].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return ms("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return ms("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,o)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[po]:{primaries:t,whitePoint:i,transfer:mo,toXYZ:Vf,fromXYZ:Hf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:t,whitePoint:i,transfer:we,toXYZ:Vf,fromXYZ:Hf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),n}function Ei(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function lr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function jc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?nl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}function th(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}function lh(n,t,e,i,s){for(let o=0,c=n.length-3;o<=c;o+=3){fs.fromArray(n,o);let l=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),a=t.dot(fs),f=e.dot(fs),d=i.dot(fs);if(Math.max(-Math.max(a,f,d),Math.min(a,f,d))>l)return!1}return!0}function Sa(n,t,e,i,s,o){ir.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(ao.x=o*ir.x-s*ir.y,ao.y=s*ir.x+o*ir.y):ao.copy(ir),n.copy(t),n.x+=ao.x,n.y+=ao.y,n.applyMatrix4(np)}function ig(n,t,e,i,s,o,c,l){let a;if(t.side===yn?a=i.intersectTriangle(c,o,s,!0,l):a=i.intersectTriangle(s,o,c,t.side===Zi,l),a===null)return null;Ra.copy(l),Ra.applyMatrix4(n.matrixWorld);let f=e.ray.origin.distanceTo(Ra);return f<e.near||f>e.far?null:{distance:f,point:Ra.clone(),object:n}}function La(n,t,e,i,s,o,c,l,a,f){n.getVertexPosition(l,Aa),n.getVertexPosition(a,Ca),n.getVertexPosition(f,Pa);let d=ig(n,t,e,i,Aa,Ca,Pa,ed);if(d){let g=new tt;li.getBarycoord(ed,Aa,Ca,Pa,g),s&&(d.uv=li.getInterpolatedAttribute(s,l,a,f,g,new Wt)),o&&(d.uv1=li.getInterpolatedAttribute(o,l,a,f,g,new Wt)),c&&(d.normal=li.getInterpolatedAttribute(c,l,a,f,g,new tt),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let p={a:l,b:a,c:f,normal:new tt,materialIndex:0};li.getNormal(Aa,Ca,Pa,p.normal),d.face=p,d.barycoord=g}return d}function Oa(n,t,e,i,s,o,c){let l=n.geometry.attributes.position;if(al.fromBufferAttribute(l,s),ll.fromBufferAttribute(l,o),e.distanceSqToSegment(al,ll,mh,id)>i)return;mh.applyMatrix4(n.matrixWorld);let f=t.ray.origin.distanceTo(mh);if(!(f<t.near||f>t.far))return{distance:f,point:id.clone().applyMatrix4(n.matrixWorld),index:c,face:null,faceIndex:null,barycoord:null,object:n}}function rg(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,o=ip(n,0,s,e,!0),c=[];if(!o||o.next===o.prev)return c;let l,a,f;if(i&&(o=hg(n,t,o,e)),n.length>80*e){l=n[0],a=n[1];let d=l,g=a;for(let p=e;p<s;p+=e){let x=n[p],y=n[p+1];x<l&&(l=x),y<a&&(a=y),x>d&&(d=x),y>g&&(g=y)}f=Math.max(d-l,g-a),f=f!==0?32767/f:0}return Ao(o,c,e,l,a,f,0),c}function ip(n,t,e,i,s){let o;if(s===bg(n,t,e,i)>0)for(let c=t;c<e;c+=i)o=od(c/i|0,n[c],n[c+1],o);else for(let c=e-i;c>=t;c-=i)o=od(c/i|0,n[c],n[c+1],o);return o&&vr(o,o.next)&&(Po(o),o=o.next),o}function _s(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(vr(e,e.next)||Ve(e.prev,e,e.next)===0)){if(Po(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ao(n,t,e,i,s,o,c){if(!n)return;!c&&o&&mg(n,i,s,o);let l=n;for(;n.prev!==n.next;){let a=n.prev,f=n.next;if(o?ag(n,i,s,o):og(n)){t.push(a.i,n.i,f.i),Po(n),n=f.next,l=f.next;continue}if(n=f,n===l){c?c===1?(n=lg(_s(n),t),Ao(n,t,e,i,s,o,2)):c===2&&cg(n,t,e,i,s,o):Ao(_s(n),t,e,i,s,o,1);break}}}function og(n){let t=n.prev,e=n,i=n.next;if(Ve(t,e,i)>=0)return!1;let s=t.x,o=e.x,c=i.x,l=t.y,a=e.y,f=i.y,d=Math.min(s,o,c),g=Math.min(l,a,f),p=Math.max(s,o,c),x=Math.max(l,a,f),y=i.next;for(;y!==t;){if(y.x>=d&&y.x<=p&&y.y>=g&&y.y<=x&&ho(s,l,o,a,c,f,y.x,y.y)&&Ve(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function ag(n,t,e,i){let s=n.prev,o=n,c=n.next;if(Ve(s,o,c)>=0)return!1;let l=s.x,a=o.x,f=c.x,d=s.y,g=o.y,p=c.y,x=Math.min(l,a,f),y=Math.min(d,g,p),b=Math.max(l,a,f),v=Math.max(d,g,p),_=wh(x,y,t,e,i),A=wh(b,v,t,e,i),C=n.prevZ,S=n.nextZ;for(;C&&C.z>=_&&S&&S.z<=A;){if(C.x>=x&&C.x<=b&&C.y>=y&&C.y<=v&&C!==s&&C!==c&&ho(l,d,a,g,f,p,C.x,C.y)&&Ve(C.prev,C,C.next)>=0||(C=C.prevZ,S.x>=x&&S.x<=b&&S.y>=y&&S.y<=v&&S!==s&&S!==c&&ho(l,d,a,g,f,p,S.x,S.y)&&Ve(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;C&&C.z>=_;){if(C.x>=x&&C.x<=b&&C.y>=y&&C.y<=v&&C!==s&&C!==c&&ho(l,d,a,g,f,p,C.x,C.y)&&Ve(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;S&&S.z<=A;){if(S.x>=x&&S.x<=b&&S.y>=y&&S.y<=v&&S!==s&&S!==c&&ho(l,d,a,g,f,p,S.x,S.y)&&Ve(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function lg(n,t){let e=n;do{let i=e.prev,s=e.next.next;!vr(i,s)&&rp(i,e,e.next,s)&&Co(i,s)&&Co(s,i)&&(t.push(i.i,e.i,s.i),Po(e),Po(e.next),e=n=s),e=e.next}while(e!==n);return _s(e)}function cg(n,t,e,i,s,o){let c=n;do{let l=c.next.next;for(;l!==c.prev;){if(c.i!==l.i&&yg(c,l)){let a=op(c,l);c=_s(c,c.next),a=_s(a,a.next),Ao(c,t,e,i,s,o,0),Ao(a,t,e,i,s,o,0);return}l=l.next}c=c.next}while(c!==n)}function hg(n,t,e,i){let s=[];for(let o=0,c=t.length;o<c;o++){let l=t[o]*i,a=o<c-1?t[o+1]*i:n.length,f=ip(n,l,a,i,!1);f===f.next&&(f.steiner=!0),s.push(xg(f))}s.sort(ug);for(let o=0;o<s.length;o++)e=fg(s[o],e);return e}function ug(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function fg(n,t){let e=dg(n,t);if(!e)return t;let i=op(e,n);return _s(i,i.next),_s(e,e.next)}function dg(n,t){let e=t,i=n.x,s=n.y,o=-1/0,c;if(vr(n,e))return e;do{if(vr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let g=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=i&&g>o&&(o=g,c=e.x<e.next.x?e:e.next,g===i))return c}e=e.next}while(e!==t);if(!c)return null;let l=c,a=c.x,f=c.y,d=1/0;e=c;do{if(i>=e.x&&e.x>=a&&i!==e.x&&sp(s<f?i:o,s,a,f,s<f?o:i,s,e.x,e.y)){let g=Math.abs(s-e.y)/(i-e.x);Co(e,n)&&(g<d||g===d&&(e.x>c.x||e.x===c.x&&pg(c,e)))&&(c=e,d=g)}e=e.next}while(e!==l);return c}function pg(n,t){return Ve(n.prev,n,t.prev)<0&&Ve(t.next,n,n.next)<0}function mg(n,t,e,i){let s=n;do s.z===0&&(s.z=wh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,gg(s)}function gg(n){let t,e=1;do{let i=n,s;n=null;let o=null;for(t=0;i;){t++;let c=i,l=0;for(let f=0;f<e&&(l++,c=c.nextZ,!!c);f++);let a=e;for(;l>0||a>0&&c;)l!==0&&(a===0||!c||i.z<=c.z)?(s=i,i=i.nextZ,l--):(s=c,c=c.nextZ,a--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;i=c}o.nextZ=null,e*=2}while(t>1);return n}function wh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function xg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function sp(n,t,e,i,s,o,c,l){return(s-c)*(t-l)>=(n-c)*(o-l)&&(n-c)*(i-l)>=(e-c)*(t-l)&&(e-c)*(o-l)>=(s-c)*(i-l)}function ho(n,t,e,i,s,o,c,l){return!(n===c&&t===l)&&sp(n,t,e,i,s,o,c,l)}function yg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!vg(n,t)&&(Co(n,t)&&Co(t,n)&&_g(n,t)&&(Ve(n.prev,n,t.prev)||Ve(n,t.prev,t))||vr(n,t)&&Ve(n.prev,n,n.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function vr(n,t){return n.x===t.x&&n.y===t.y}function rp(n,t,e,i){let s=za(Ve(n,t,e)),o=za(Ve(n,t,i)),c=za(Ve(e,i,n)),l=za(Ve(e,i,t));return!!(s!==o&&c!==l||s===0&&Ba(n,e,t)||o===0&&Ba(n,i,t)||c===0&&Ba(e,n,i)||l===0&&Ba(e,t,i))}function Ba(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function za(n){return n>0?1:n<0?-1:0}function vg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&rp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Co(n,t){return Ve(n.prev,n,n.next)<0?Ve(n,t,n.next)>=0&&Ve(n,n.prev,t)>=0:Ve(n,t,n.prev)<0||Ve(n,n.next,t)<0}function _g(n,t){let e=n,i=!1,s=(n.x+t.x)/2,o=(n.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function op(n,t){let e=Eh(n.i,n.x,n.y),i=Eh(t.i,t.x,t.y),s=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,o.next=i,i.prev=o,i}function od(n,t,e,i){let s=Eh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Po(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Eh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bg(n,t,e,i){let s=0;for(let o=t,c=e-i;o<e;o+=i)s+=(n[c]-n[o])*(n[o+1]+n[c+1]),c=o;return s}function ad(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function ld(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}function ws(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(cd(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(cd(s[0])){let o=[];for(let c=0,l=s.length;c<l;c++)o[c]=s[c].clone();t[e][i]=o}else t[e][i]=s.slice();else t[e][i]=s}}return t}function fn(n){let t={};for(let e=0;e<n.length;e++){let i=ws(n[e]);for(let s in i)t[s]=i[s]}return t}function cd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Mg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function iu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}function sr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function xh(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function lp(n,t,e,i,s){let o=1-n;return o*o*o*t+3*o*o*n*e+3*o*n*n*i+n*n*n*s}function Eg(n,t,e,i,s){let o=1-n;return 3*o*o*(e-t)+6*o*n*(i-e)+3*n*n*(s-i)}function Tg(n,t,e,i,s){let o=(n-t)/(s-t);for(let c=0;c<8;c++){let l=lp(o,t,e,i,s)-n;if(Math.abs(l)<1e-10)break;let a=Eg(o,t,e,i,s);if(Math.abs(a)<1e-10)break;o=Math.max(0,Math.min(1,o-l/a))}return o}function hd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}function gd(n,t){return n.distance-t.distance}function Ph(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let o=n.children;for(let c=0,l=o.length;c<l;c++)Ph(o[c],t,e,!0)}}function ou(n,t,e,i){let s=Og(i);switch(e){case Jh:return n*t;case Kh:return n*t/s.components*s.byteLength;case Ll:return n*t/s.components*s.byteLength;case Qi:return n*t*2/s.components*s.byteLength;case Nl:return n*t*2/s.components*s.byteLength;case jh:return n*t*3/s.components*s.byteLength;case zn:return n*t*4/s.components*s.byteLength;case Dl:return n*t*4/s.components*s.byteLength;case Xo:case Wo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Yo:case $o:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Fl:case kl:return Math.max(n,16)*Math.max(t,8)/4;case Ol:case Ul:return Math.max(n,8)*Math.max(t,8)/2;case Bl:case zl:case Hl:case Gl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Vl:case qo:case Xl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case $l:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ql:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case jl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ql:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case tc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ec:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case nc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ic:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case sc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case rc:case oc:case ac:return Math.ceil(n/4)*Math.ceil(t/4)*16;case lc:case cc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Zo:case hc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Og(n){switch(n){case Mn:case Yh:return{byteLength:1,components:1};case Er:case $h:case ti:return{byteLength:2,components:1};case Il:case Rl:return{byteLength:2,components:4};case Kn:case Pl:case Qn:return{byteLength:4,components:1};case qh:case Zh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var $i,qi,yd,Rh,vd,Vo,_d,Sr,Zi,yn,un,fi,wr,Lh,Nh,Dh,bd,bs,Md,Sd,wd,Ed,Td,Ad,Cd,Pd,Oh,Fh,Id,Rd,Ld,Nd,Dd,Od,Fd,Ud,kd,Ya,$a,qa,cr,Za,Ja,ja,Ka,Uh,Bd,zd,jn,kh,Bh,zh,Vh,Hh,Gh,Xh,Wh,Ji,Ms,Tl,Al,Ho,Qa,ci,tl,nn,Vd,Go,on,Cl,ji,Mn,Yh,$h,Er,Pl,Kn,Qn,ti,Il,Rl,Tr,qh,Zh,Jh,jh,zn,hi,Ki,Kh,Ll,Qi,Nl,Dl,Xo,Wo,Yo,$o,Ol,Fl,Ul,kl,Bl,zl,Vl,Hl,Gl,qo,Xl,Wl,Yl,$l,ql,Zl,Jl,jl,Kl,Ql,tc,ec,nc,ic,sc,rc,oc,ac,lc,cc,Zo,hc,fo,el,Xa,_h,bh,Mh,Sh,Hd,uc,Gd,Ai,mn,po,mo,we,Wa,Xd,Wd,Yd,$d,fc,qd,Zd,dc,Jd,Qh,Ss,tu,qn,hr,kf,ur,tp,Zn,ln,Bf,ar,fr,nu,Wt,Pn,tt,Zc,zf,re,Jc,Vf,Hf,xe,Xs,nl,H0,dr,G0,Kc,gn,ke,il,bn,yo,sl,Te,Ws,Xn,X0,W0,Di,pa,En,Gf,Xf,Ti,pr,Y0,Wf,Ys,vi,ma,no,$0,q0,Yf,$f,qf,Zf,Z0,$s,Qc,je,Cn,J0,mr,ep,Oi,ga,te,cn,vo,Wn,_i,eh,bi,qs,Zs,Jf,nh,ih,sh,rh,oh,ah,li,Bi,Mi,Yn,xa,Js,js,Ks,Fi,Ui,us,io,ya,va,fs,Ze,_a,j0,Le,_o,bo,Ne,K0,so,ch,gs,Q0,kn,hh,Qs,Tn,ro,en,Fe,rl,pn,Mo,uh,tg,eg,An,ng,ui,gr,tr,oo,er,nr,ir,ao,np,ba,lo,Ma,jf,fh,Kf,So,Si,dh,wa,Ea,zi,In,Qf,ds,Ta,td,Aa,Ca,Pa,ph,Ia,ed,Ra,ve,ol,ps,sg,Na,xr,Jn,al,ll,nd,co,Da,mh,id,xs,sd,rd,ys,wo,Eo,Vi,cl,To,Hi,Bn,vs,Fa,Ua,gh,ka,yr,Th,Io,Ro,Lo,Gi,ap,Sg,wg,Rn,hl,xn,ul,fl,No,Xi,dl,pl,ml,gl,Ln,Wi,xl,yl,vl,Do,Yi,_l,bl,cp,Ml,Oo,Fo,yh,ud,fd,Sl,Va,Ha,ai,Uo,ki,dd,pd,hn,_r,Ah,br,rr,or,wl,El,su,Ag,ru,Cg,Pg,Ig,Rg,Lg,Ng,Dg,Ch,Oe,jS,md,ko,Mr,Ih,xd,Ga,vh,Bo,zo,au=Qt(()=>{$i={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},qi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},yd=0,Rh=1,vd=2,Vo=1,_d=2,Sr=3,Zi=0,yn=1,un=2,fi=0,wr=1,Lh=2,Nh=3,Dh=4,bd=5,bs=100,Md=101,Sd=102,wd=103,Ed=104,Td=200,Ad=201,Cd=202,Pd=203,Oh=204,Fh=205,Id=206,Rd=207,Ld=208,Nd=209,Dd=210,Od=211,Fd=212,Ud=213,kd=214,Ya=0,$a=1,qa=2,cr=3,Za=4,Ja=5,ja=6,Ka=7,Uh=0,Bd=1,zd=2,jn=0,kh=1,Bh=2,zh=3,Vh=4,Hh=5,Gh=6,Xh=7,Wh=300,Ji=301,Ms=302,Tl=303,Al=304,Ho=306,Qa=1e3,ci=1001,tl=1002,nn=1003,Vd=1004,Go=1005,on=1006,Cl=1007,ji=1008,Mn=1009,Yh=1010,$h=1011,Er=1012,Pl=1013,Kn=1014,Qn=1015,ti=1016,Il=1017,Rl=1018,Tr=1020,qh=35902,Zh=35899,Jh=1021,jh=1022,zn=1023,hi=1026,Ki=1027,Kh=1028,Ll=1029,Qi=1030,Nl=1031,Dl=1033,Xo=33776,Wo=33777,Yo=33778,$o=33779,Ol=35840,Fl=35841,Ul=35842,kl=35843,Bl=36196,zl=37492,Vl=37496,Hl=37488,Gl=37489,qo=37490,Xl=37491,Wl=37808,Yl=37809,$l=37810,ql=37811,Zl=37812,Jl=37813,jl=37814,Kl=37815,Ql=37816,tc=37817,ec=37818,nc=37819,ic=37820,sc=37821,rc=36492,oc=36494,ac=36495,lc=36283,cc=36284,Zo=36285,hc=36286,fo=2300,el=2301,Xa=2302,_h=2303,bh=2400,Mh=2401,Sh=2402,Hd=3200,uc=0,Gd=1,Ai="",mn="srgb",po="srgb-linear",mo="linear",we="srgb",Wa=7680,Xd=519,Wd=512,Yd=513,$d=514,fc=515,qd=516,Zd=517,dc=518,Jd=519,Qh=35044,Ss=35048,tu="300 es",qn=2e3,hr=2001;kf={},ur=null;tp={[Ya]:$a,[qa]:ja,[Za]:Ka,[cr]:Ja,[$a]:Ya,[ja]:qa,[Ka]:Za,[Ja]:cr},Zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let o=0,c=s.length;o<c;o++)s[o].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bf=1234567,ar=Math.PI/180,fr=180/Math.PI;nu={DEG2RAD:ar,RAD2DEG:fr,generateUUID:wi,clamp:fe,euclideanModulo:eu,mapLinear:E0,inverseLerp:T0,lerp:uo,damp:A0,pingpong:C0,smoothstep:P0,smootherstep:I0,randInt:R0,randFloat:L0,randFloatSpread:N0,seededRandom:D0,degToRad:O0,radToDeg:F0,isPowerOfTwo:U0,ceilPowerOfTwo:k0,floorPowerOfTwo:B0,setQuaternionFromProperEuler:z0,normalize:Ee,denormalize:$n},Wt=class n{static{n.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(fe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,c=this.y-t.y;return this.x=o*i-c*s+t.x,this.y=o*s+c*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,c,l){let a=i[s+0],f=i[s+1],d=i[s+2],g=i[s+3],p=o[c+0],x=o[c+1],y=o[c+2],b=o[c+3];if(g!==b||a!==p||f!==x||d!==y){let v=a*p+f*x+d*y+g*b;v<0&&(p=-p,x=-x,y=-y,b=-b,v=-v);let _=1-l;if(v<.9995){let A=Math.acos(v),C=Math.sin(A);_=Math.sin(_*A)/C,l=Math.sin(l*A)/C,a=a*_+p*l,f=f*_+x*l,d=d*_+y*l,g=g*_+b*l}else{a=a*_+p*l,f=f*_+x*l,d=d*_+y*l,g=g*_+b*l;let A=1/Math.sqrt(a*a+f*f+d*d+g*g);a*=A,f*=A,d*=A,g*=A}}t[e]=a,t[e+1]=f,t[e+2]=d,t[e+3]=g}static multiplyQuaternionsFlat(t,e,i,s,o,c){let l=i[s],a=i[s+1],f=i[s+2],d=i[s+3],g=o[c],p=o[c+1],x=o[c+2],y=o[c+3];return t[e]=l*y+d*g+a*x-f*p,t[e+1]=a*y+d*p+f*g-l*x,t[e+2]=f*y+d*x+l*p-a*g,t[e+3]=d*y-l*g-a*p-f*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,o=t._z,c=t._order,l=Math.cos,a=Math.sin,f=l(i/2),d=l(s/2),g=l(o/2),p=a(i/2),x=a(s/2),y=a(o/2);switch(c){case"XYZ":this._x=p*d*g+f*x*y,this._y=f*x*g-p*d*y,this._z=f*d*y+p*x*g,this._w=f*d*g-p*x*y;break;case"YXZ":this._x=p*d*g+f*x*y,this._y=f*x*g-p*d*y,this._z=f*d*y-p*x*g,this._w=f*d*g+p*x*y;break;case"ZXY":this._x=p*d*g-f*x*y,this._y=f*x*g+p*d*y,this._z=f*d*y+p*x*g,this._w=f*d*g-p*x*y;break;case"ZYX":this._x=p*d*g-f*x*y,this._y=f*x*g+p*d*y,this._z=f*d*y-p*x*g,this._w=f*d*g+p*x*y;break;case"YZX":this._x=p*d*g+f*x*y,this._y=f*x*g+p*d*y,this._z=f*d*y-p*x*g,this._w=f*d*g-p*x*y;break;case"XZY":this._x=p*d*g-f*x*y,this._y=f*x*g-p*d*y,this._z=f*d*y+p*x*g,this._w=f*d*g+p*x*y;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+c)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],o=e[8],c=e[1],l=e[5],a=e[9],f=e[2],d=e[6],g=e[10],p=i+l+g;if(p>0){let x=.5/Math.sqrt(p+1);this._w=.25/x,this._x=(d-a)*x,this._y=(o-f)*x,this._z=(c-s)*x}else if(i>l&&i>g){let x=2*Math.sqrt(1+i-l-g);this._w=(d-a)/x,this._x=.25*x,this._y=(s+c)/x,this._z=(o+f)/x}else if(l>g){let x=2*Math.sqrt(1+l-i-g);this._w=(o-f)/x,this._x=(s+c)/x,this._y=.25*x,this._z=(a+d)/x}else{let x=2*Math.sqrt(1+g-i-l);this._w=(c-s)/x,this._x=(o+f)/x,this._y=(a+d)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,o=t._z,c=t._w,l=e._x,a=e._y,f=e._z,d=e._w;return this._x=i*d+c*l+s*f-o*a,this._y=s*d+c*a+o*l-i*f,this._z=o*d+c*f+i*a-s*l,this._w=c*d-i*l-s*a-o*f,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,o=t._z,c=t._w,l=this.dot(t);l<0&&(i=-i,s=-s,o=-o,c=-c,l=-l);let a=1-e;if(l<.9995){let f=Math.acos(l),d=Math.sin(f);a=Math.sin(a*f)/d,e=Math.sin(e*f)/d,this._x=this._x*a+i*e,this._y=this._y*a+s*e,this._z=this._z*a+o*e,this._w=this._w*a+c*e,this._onChangeCallback()}else this._x=this._x*a+i*e,this._y=this._y*a+s*e,this._z=this._z*a+o*e,this._w=this._w*a+c*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},tt=class n{static{n.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,o=t.elements,c=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*c,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*c,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*c,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,o=t.x,c=t.y,l=t.z,a=t.w,f=2*(c*s-l*i),d=2*(l*e-o*s),g=2*(o*i-c*e);return this.x=e+a*f+c*g-l*d,this.y=i+a*d+l*f-o*g,this.z=s+a*g+o*d-c*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(fe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,o=t.z,c=e.x,l=e.y,a=e.z;return this.x=s*a-o*l,this.y=o*c-i*a,this.z=i*l-s*c,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Zc.copy(this).projectOnVector(t),this.sub(Zc)}reflect(t){return this.sub(Zc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zc=new tt,zf=new Pn,re=class n{static{n.prototype.isMatrix3=!0}constructor(t,e,i,s,o,c,l,a,f){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,c,l,a,f)}set(t,e,i,s,o,c,l,a,f){let d=this.elements;return d[0]=t,d[1]=s,d[2]=l,d[3]=e,d[4]=o,d[5]=a,d[6]=i,d[7]=c,d[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,o=this.elements,c=i[0],l=i[3],a=i[6],f=i[1],d=i[4],g=i[7],p=i[2],x=i[5],y=i[8],b=s[0],v=s[3],_=s[6],A=s[1],C=s[4],S=s[7],L=s[2],T=s[5],P=s[8];return o[0]=c*b+l*A+a*L,o[3]=c*v+l*C+a*T,o[6]=c*_+l*S+a*P,o[1]=f*b+d*A+g*L,o[4]=f*v+d*C+g*T,o[7]=f*_+d*S+g*P,o[2]=p*b+x*A+y*L,o[5]=p*v+x*C+y*T,o[8]=p*_+x*S+y*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],c=t[4],l=t[5],a=t[6],f=t[7],d=t[8];return e*c*d-e*l*f-i*o*d+i*l*a+s*o*f-s*c*a}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],c=t[4],l=t[5],a=t[6],f=t[7],d=t[8],g=d*c-l*f,p=l*a-d*o,x=f*o-c*a,y=e*g+i*p+s*x;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/y;return t[0]=g*b,t[1]=(s*f-d*i)*b,t[2]=(l*i-s*c)*b,t[3]=p*b,t[4]=(d*e-s*a)*b,t[5]=(s*o-l*e)*b,t[6]=x*b,t[7]=(i*a-f*e)*b,t[8]=(c*e-i*o)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,c,l){let a=Math.cos(o),f=Math.sin(o);return this.set(i*a,i*f,-i*(a*c+f*l)+c+t,-s*f,s*a,-s*(-f*c+a*l)+l+e,0,0,1),this}scale(t,e){return ms("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Jc.makeScale(t,e)),this}rotate(t){return ms("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Jc.makeRotation(-t)),this}translate(t,e){return ms("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Jc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Jc=new re,Vf=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hf=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);xe=V0();nl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Xs===void 0&&(Xs=go("canvas")),Xs.width=t.width,Xs.height=t.height;let s=Xs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Xs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=go("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let c=0;c<o.length;c++)o[c]=Ei(o[c]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ei(e[i]/255)*255):e[i]=Ei(e[i]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},H0=0,dr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=wi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let c=0,l=s.length;c<l;c++)s[c].isDataTexture?o.push(jc(s[c].image)):o.push(jc(s[c]))}else o=jc(s);i.url=o}return e||(t.images[this.uuid]=i),i}};G0=0,Kc=new tt,gn=class n extends Zn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ci,s=ci,o=on,c=ji,l=zn,a=Mn,f=n.DEFAULT_ANISOTROPY,d=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=wi(),this.name="",this.source=new dr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=c,this.anisotropy=f,this.format=l,this.internalFormat=null,this.type=a,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Kc).x}get height(){return this.source.getSize(Kc).y}get depth(){return this.source.getSize(Kc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qa:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case tl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qa:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case tl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Wh;gn.DEFAULT_ANISOTROPY=1;ke=class n{static{n.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,o=this.w,c=t.elements;return this.x=c[0]*e+c[4]*i+c[8]*s+c[12]*o,this.y=c[1]*e+c[5]*i+c[9]*s+c[13]*o,this.z=c[2]*e+c[6]*i+c[10]*s+c[14]*o,this.w=c[3]*e+c[7]*i+c[11]*s+c[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o,a=t.elements,f=a[0],d=a[4],g=a[8],p=a[1],x=a[5],y=a[9],b=a[2],v=a[6],_=a[10];if(Math.abs(d-p)<.01&&Math.abs(g-b)<.01&&Math.abs(y-v)<.01){if(Math.abs(d+p)<.1&&Math.abs(g+b)<.1&&Math.abs(y+v)<.1&&Math.abs(f+x+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(f+1)/2,S=(x+1)/2,L=(_+1)/2,T=(d+p)/4,P=(g+b)/4,E=(y+v)/4;return C>S&&C>L?C<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(C),s=T/i,o=P/i):S>L?S<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(S),i=T/s,o=E/s):L<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(L),i=P/o,s=E/o),this.set(i,s,o,e),this}let A=Math.sqrt((v-y)*(v-y)+(g-b)*(g-b)+(p-d)*(p-d));return Math.abs(A)<.001&&(A=1),this.x=(v-y)/A,this.y=(g-b)/A,this.z=(p-d)/A,this.w=Math.acos((f+x+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(fe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},il=class extends Zn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:i.depth},o=new gn(s),c=i.count;for(let l=0;l<c;l++)this.textures[l]=o.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new dr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends il{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},yo=class extends gn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},sl=class extends gn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Te=class n{static{n.prototype.isMatrix4=!0}constructor(t,e,i,s,o,c,l,a,f,d,g,p,x,y,b,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,c,l,a,f,d,g,p,x,y,b,v)}set(t,e,i,s,o,c,l,a,f,d,g,p,x,y,b,v){let _=this.elements;return _[0]=t,_[4]=e,_[8]=i,_[12]=s,_[1]=o,_[5]=c,_[9]=l,_[13]=a,_[2]=f,_[6]=d,_[10]=g,_[14]=p,_[3]=x,_[7]=y,_[11]=b,_[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Ws.setFromMatrixColumn(t,0).length(),o=1/Ws.setFromMatrixColumn(t,1).length(),c=1/Ws.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*c,e[9]=i[9]*c,e[10]=i[10]*c,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,o=t.z,c=Math.cos(i),l=Math.sin(i),a=Math.cos(s),f=Math.sin(s),d=Math.cos(o),g=Math.sin(o);if(t.order==="XYZ"){let p=c*d,x=c*g,y=l*d,b=l*g;e[0]=a*d,e[4]=-a*g,e[8]=f,e[1]=x+y*f,e[5]=p-b*f,e[9]=-l*a,e[2]=b-p*f,e[6]=y+x*f,e[10]=c*a}else if(t.order==="YXZ"){let p=a*d,x=a*g,y=f*d,b=f*g;e[0]=p+b*l,e[4]=y*l-x,e[8]=c*f,e[1]=c*g,e[5]=c*d,e[9]=-l,e[2]=x*l-y,e[6]=b+p*l,e[10]=c*a}else if(t.order==="ZXY"){let p=a*d,x=a*g,y=f*d,b=f*g;e[0]=p-b*l,e[4]=-c*g,e[8]=y+x*l,e[1]=x+y*l,e[5]=c*d,e[9]=b-p*l,e[2]=-c*f,e[6]=l,e[10]=c*a}else if(t.order==="ZYX"){let p=c*d,x=c*g,y=l*d,b=l*g;e[0]=a*d,e[4]=y*f-x,e[8]=p*f+b,e[1]=a*g,e[5]=b*f+p,e[9]=x*f-y,e[2]=-f,e[6]=l*a,e[10]=c*a}else if(t.order==="YZX"){let p=c*a,x=c*f,y=l*a,b=l*f;e[0]=a*d,e[4]=b-p*g,e[8]=y*g+x,e[1]=g,e[5]=c*d,e[9]=-l*d,e[2]=-f*d,e[6]=x*g+y,e[10]=p-b*g}else if(t.order==="XZY"){let p=c*a,x=c*f,y=l*a,b=l*f;e[0]=a*d,e[4]=-g,e[8]=f*d,e[1]=p*g+b,e[5]=c*d,e[9]=x*g-y,e[2]=y*g-x,e[6]=l*d,e[10]=b*g+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(X0,t,W0)}lookAt(t,e,i){let s=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),Di.crossVectors(i,En),Di.lengthSq()===0&&(Math.abs(i.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Di.crossVectors(i,En)),Di.normalize(),pa.crossVectors(En,Di),s[0]=Di.x,s[4]=pa.x,s[8]=En.x,s[1]=Di.y,s[5]=pa.y,s[9]=En.y,s[2]=Di.z,s[6]=pa.z,s[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,o=this.elements,c=i[0],l=i[4],a=i[8],f=i[12],d=i[1],g=i[5],p=i[9],x=i[13],y=i[2],b=i[6],v=i[10],_=i[14],A=i[3],C=i[7],S=i[11],L=i[15],T=s[0],P=s[4],E=s[8],O=s[12],B=s[1],D=s[5],V=s[9],H=s[13],z=s[2],Y=s[6],q=s[10],Q=s[14],ht=s[3],j=s[7],rt=s[11],lt=s[15];return o[0]=c*T+l*B+a*z+f*ht,o[4]=c*P+l*D+a*Y+f*j,o[8]=c*E+l*V+a*q+f*rt,o[12]=c*O+l*H+a*Q+f*lt,o[1]=d*T+g*B+p*z+x*ht,o[5]=d*P+g*D+p*Y+x*j,o[9]=d*E+g*V+p*q+x*rt,o[13]=d*O+g*H+p*Q+x*lt,o[2]=y*T+b*B+v*z+_*ht,o[6]=y*P+b*D+v*Y+_*j,o[10]=y*E+b*V+v*q+_*rt,o[14]=y*O+b*H+v*Q+_*lt,o[3]=A*T+C*B+S*z+L*ht,o[7]=A*P+C*D+S*Y+L*j,o[11]=A*E+C*V+S*q+L*rt,o[15]=A*O+C*H+S*Q+L*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],c=t[1],l=t[5],a=t[9],f=t[13],d=t[2],g=t[6],p=t[10],x=t[14],y=t[3],b=t[7],v=t[11],_=t[15],A=a*x-f*p,C=l*x-f*g,S=l*p-a*g,L=c*x-f*d,T=c*p-a*d,P=c*g-l*d;return e*(b*A-v*C+_*S)-i*(y*A-v*L+_*T)+s*(y*C-b*L+_*P)-o*(y*S-b*T+v*P)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],o=t[1],c=t[5],l=t[9],a=t[2],f=t[6],d=t[10];return e*(c*d-l*f)-i*(o*d-l*a)+s*(o*f-c*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],c=t[4],l=t[5],a=t[6],f=t[7],d=t[8],g=t[9],p=t[10],x=t[11],y=t[12],b=t[13],v=t[14],_=t[15],A=e*l-i*c,C=e*a-s*c,S=e*f-o*c,L=i*a-s*l,T=i*f-o*l,P=s*f-o*a,E=d*b-g*y,O=d*v-p*y,B=d*_-x*y,D=g*v-p*b,V=g*_-x*b,H=p*_-x*v,z=A*H-C*V+S*D+L*B-T*O+P*E;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/z;return t[0]=(l*H-a*V+f*D)*Y,t[1]=(s*V-i*H-o*D)*Y,t[2]=(b*P-v*T+_*L)*Y,t[3]=(p*T-g*P-x*L)*Y,t[4]=(a*B-c*H-f*O)*Y,t[5]=(e*H-s*B+o*O)*Y,t[6]=(v*S-y*P-_*C)*Y,t[7]=(d*P-p*S+x*C)*Y,t[8]=(c*V-l*B+f*E)*Y,t[9]=(i*B-e*V-o*E)*Y,t[10]=(y*T-b*S+_*A)*Y,t[11]=(g*S-d*T-x*A)*Y,t[12]=(l*O-c*D-a*E)*Y,t[13]=(e*D-i*O+s*E)*Y,t[14]=(b*C-y*L-v*A)*Y,t[15]=(d*L-g*C+p*A)*Y,this}scale(t){let e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),o=1-i,c=t.x,l=t.y,a=t.z,f=o*c,d=o*l;return this.set(f*c+i,f*l-s*a,f*a+s*l,0,f*l+s*a,d*l+i,d*a-s*c,0,f*a-s*l,d*a+s*c,o*a*a+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,c){return this.set(1,i,o,0,t,1,c,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,o=e._x,c=e._y,l=e._z,a=e._w,f=o+o,d=c+c,g=l+l,p=o*f,x=o*d,y=o*g,b=c*d,v=c*g,_=l*g,A=a*f,C=a*d,S=a*g,L=i.x,T=i.y,P=i.z;return s[0]=(1-(b+_))*L,s[1]=(x+S)*L,s[2]=(y-C)*L,s[3]=0,s[4]=(x-S)*T,s[5]=(1-(p+_))*T,s[6]=(v+A)*T,s[7]=0,s[8]=(y+C)*P,s[9]=(v-A)*P,s[10]=(1-(p+b))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let o=this.determinantAffine();if(o===0)return i.set(1,1,1),e.identity(),this;let c=Ws.set(s[0],s[1],s[2]).length(),l=Ws.set(s[4],s[5],s[6]).length(),a=Ws.set(s[8],s[9],s[10]).length();o<0&&(c=-c),Xn.copy(this);let f=1/c,d=1/l,g=1/a;return Xn.elements[0]*=f,Xn.elements[1]*=f,Xn.elements[2]*=f,Xn.elements[4]*=d,Xn.elements[5]*=d,Xn.elements[6]*=d,Xn.elements[8]*=g,Xn.elements[9]*=g,Xn.elements[10]*=g,e.setFromRotationMatrix(Xn),i.x=c,i.y=l,i.z=a,this}makePerspective(t,e,i,s,o,c,l=qn,a=!1){let f=this.elements,d=2*o/(e-t),g=2*o/(i-s),p=(e+t)/(e-t),x=(i+s)/(i-s),y,b;if(a)y=o/(c-o),b=c*o/(c-o);else if(l===qn)y=-(c+o)/(c-o),b=-2*c*o/(c-o);else if(l===hr)y=-c/(c-o),b=-c*o/(c-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return f[0]=d,f[4]=0,f[8]=p,f[12]=0,f[1]=0,f[5]=g,f[9]=x,f[13]=0,f[2]=0,f[6]=0,f[10]=y,f[14]=b,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(t,e,i,s,o,c,l=qn,a=!1){let f=this.elements,d=2/(e-t),g=2/(i-s),p=-(e+t)/(e-t),x=-(i+s)/(i-s),y,b;if(a)y=1/(c-o),b=c/(c-o);else if(l===qn)y=-2/(c-o),b=-(c+o)/(c-o);else if(l===hr)y=-1/(c-o),b=-o/(c-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return f[0]=d,f[4]=0,f[8]=0,f[12]=p,f[1]=0,f[5]=g,f[9]=0,f[13]=x,f[2]=0,f[6]=0,f[10]=y,f[14]=b,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ws=new tt,Xn=new Te,X0=new tt(0,0,0),W0=new tt(1,1,1),Di=new tt,pa=new tt,En=new tt,Gf=new Te,Xf=new Pn,Ti=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,o=s[0],c=s[4],l=s[8],a=s[1],f=s[5],d=s[9],g=s[2],p=s[6],x=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,x),this._z=Math.atan2(-c,o)):(this._x=Math.atan2(p,f),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,x),this._z=Math.atan2(a,f)):(this._y=Math.atan2(-g,o),this._z=0);break;case"ZXY":this._x=Math.asin(fe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-c,f)):(this._y=0,this._z=Math.atan2(a,o));break;case"ZYX":this._y=Math.asin(-fe(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(p,x),this._z=Math.atan2(a,o)):(this._x=0,this._z=Math.atan2(-c,f));break;case"YZX":this._z=Math.asin(fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._y=Math.atan2(-g,o)):(this._x=0,this._y=Math.atan2(l,x));break;case"XZY":this._z=Math.asin(-fe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(p,f),this._y=Math.atan2(l,o)):(this._x=Math.atan2(-d,x),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Gf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xf.setFromEuler(this),this.setFromQuaternion(Xf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ti.DEFAULT_ORDER="XYZ";pr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Y0=0,Wf=new tt,Ys=new Pn,vi=new Te,ma=new tt,no=new tt,$0=new tt,q0=new Pn,Yf=new tt(1,0,0),$f=new tt(0,1,0),qf=new tt(0,0,1),Zf={type:"added"},Z0={type:"removed"},$s={type:"childadded",child:null},Qc={type:"childremoved",child:null},je=class n extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new tt,e=new Ti,i=new Pn,s=new tt(1,1,1);function o(){i.setFromEuler(e,!1)}function c(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Te},normalMatrix:{value:new re}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.premultiply(Ys),this}rotateX(t){return this.rotateOnAxis(Yf,t)}rotateY(t){return this.rotateOnAxis($f,t)}rotateZ(t){return this.rotateOnAxis(qf,t)}translateOnAxis(t,e){return Wf.copy(t).applyQuaternion(this.quaternion),this.position.add(Wf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yf,t)}translateY(t){return this.translateOnAxis($f,t)}translateZ(t){return this.translateOnAxis(qf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ma.copy(t):ma.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),no.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(no,ma,this.up):vi.lookAt(ma,no,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),Ys.setFromRotationMatrix(vi),this.quaternion.premultiply(Ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zf),$s.child=t,this.dispatchEvent($s),$s.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Z0),Qc.child=t,this.dispatchEvent(Qc),Qc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zf),$s.child=t,this.dispatchEvent($s),$s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let c=this.children[i].getObjectByProperty(t,e);if(c!==void 0)return c}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let o=0,c=s.length;o<c;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,t,$0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,q0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*i-o[8]*s,o[13]+=i-o[1]*e-o[5]*i-o[9]*s,o[14]+=s-o[2]*e-o[6]*i-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let o=this.children;for(let c=0,l=o.length;c<l;c++)o[c].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let f=0,d=a.length;f<d;f++){let g=a[f];o(t.shapes,g)}else o(t.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,f=this.material.length;a<f;a++)l.push(o(t.materials,this.material[a]));s.material=l}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(o(t.animations,a))}}if(e){let l=c(t.geometries),a=c(t.materials),f=c(t.textures),d=c(t.images),g=c(t.shapes),p=c(t.skeletons),x=c(t.animations),y=c(t.nodes);l.length>0&&(i.geometries=l),a.length>0&&(i.materials=a),f.length>0&&(i.textures=f),d.length>0&&(i.images=d),g.length>0&&(i.shapes=g),p.length>0&&(i.skeletons=p),x.length>0&&(i.animations=x),y.length>0&&(i.nodes=y)}return i.object=s,i;function c(l){let a=[];for(let f in l){let d=l[f];delete d.metadata,a.push(d)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};je.DEFAULT_UP=new tt(0,1,0);je.DEFAULT_MATRIX_AUTO_UPDATE=!0;je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Cn=class extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}},J0={type:"move"},mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new tt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new tt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new tt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new tt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,c=null,l=this._targetRay,a=this._grip,f=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(f&&t.hand){c=!0;for(let b of t.hand.values()){let v=e.getJointPose(b,i),_=this._getHandJoint(f,b);v!==null&&(_.matrix.fromArray(v.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=v.radius),_.visible=v!==null}let d=f.joints["index-finger-tip"],g=f.joints["thumb-tip"],p=d.position.distanceTo(g.position),x=.02,y=.005;f.inputState.pinching&&p>x+y?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!f.inputState.pinching&&p<=x-y&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(J0)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=o!==null),f!==null&&(f.visible=c!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Cn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ep={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},ga={h:0,s:0,l:0};te=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=i,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=xe.workingColorSpace){if(t=eu(t,1),e=fe(e,0,1),i=fe(i,0,1),e===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+e):i+e-i*e,c=2*i-o;this.r=th(c,o,t+1/3),this.g=th(c,o,t),this.b=th(c,o,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=mn){function i(o){o!==void 0&&parseFloat(o)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,c=s[1],l=s[2];switch(c){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=s[1],c=o.length;if(c===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(c===6)return this.setHex(parseInt(o,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=mn){let i=ep[t.toLowerCase()];return i!==void 0?this.setHex(i,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ei(t.r),this.g=Ei(t.g),this.b=Ei(t.b),this}copyLinearToSRGB(t){return this.r=lr(t.r),this.g=lr(t.g),this.b=lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mn){return xe.workingToColorSpace(cn.copy(this),t),Math.round(fe(cn.r*255,0,255))*65536+Math.round(fe(cn.g*255,0,255))*256+Math.round(fe(cn.b*255,0,255))}getHexString(t=mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(cn.copy(this),e);let i=cn.r,s=cn.g,o=cn.b,c=Math.max(i,s,o),l=Math.min(i,s,o),a,f,d=(l+c)/2;if(l===c)a=0,f=0;else{let g=c-l;switch(f=d<=.5?g/(c+l):g/(2-c-l),c){case i:a=(s-o)/g+(s<o?6:0);break;case s:a=(o-i)/g+2;break;case o:a=(i-s)/g+4;break}a/=6}return t.h=a,t.s=f,t.l=d,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=mn){xe.workingToColorSpace(cn.copy(this),t);let e=cn.r,i=cn.g,s=cn.b;return t!==mn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Oi),this.setHSL(Oi.h+t,Oi.s+e,Oi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Oi),t.getHSL(ga);let i=uo(Oi.h,ga.h,e),s=uo(Oi.s,ga.s,e),o=uo(Oi.l,ga.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new te;te.NAMES=ep;vo=class extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Wn=new tt,_i=new tt,eh=new tt,bi=new tt,qs=new tt,Zs=new tt,Jf=new tt,nh=new tt,ih=new tt,sh=new tt,rh=new ke,oh=new ke,ah=new ke,li=class n{constructor(t=new tt,e=new tt,i=new tt){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Wn.subVectors(t,e),s.cross(Wn);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){Wn.subVectors(s,e),_i.subVectors(i,e),eh.subVectors(t,e);let c=Wn.dot(Wn),l=Wn.dot(_i),a=Wn.dot(eh),f=_i.dot(_i),d=_i.dot(eh),g=c*f-l*l;if(g===0)return o.set(0,0,0),null;let p=1/g,x=(f*a-l*d)*p,y=(c*d-l*a)*p;return o.set(1-x-y,y,x)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(t,e,i,s,o,c,l,a){return this.getBarycoord(t,e,i,s,bi)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(o,bi.x),a.addScaledVector(c,bi.y),a.addScaledVector(l,bi.z),a)}static getInterpolatedAttribute(t,e,i,s,o,c){return rh.setScalar(0),oh.setScalar(0),ah.setScalar(0),rh.fromBufferAttribute(t,e),oh.fromBufferAttribute(t,i),ah.fromBufferAttribute(t,s),c.setScalar(0),c.addScaledVector(rh,o.x),c.addScaledVector(oh,o.y),c.addScaledVector(ah,o.z),c}static isFrontFacing(t,e,i,s){return Wn.subVectors(i,e),_i.subVectors(t,e),Wn.cross(_i).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Wn.cross(_i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,o=this.c,c,l;qs.subVectors(s,i),Zs.subVectors(o,i),nh.subVectors(t,i);let a=qs.dot(nh),f=Zs.dot(nh);if(a<=0&&f<=0)return e.copy(i);ih.subVectors(t,s);let d=qs.dot(ih),g=Zs.dot(ih);if(d>=0&&g<=d)return e.copy(s);let p=a*g-d*f;if(p<=0&&a>=0&&d<=0)return c=a/(a-d),e.copy(i).addScaledVector(qs,c);sh.subVectors(t,o);let x=qs.dot(sh),y=Zs.dot(sh);if(y>=0&&x<=y)return e.copy(o);let b=x*f-a*y;if(b<=0&&f>=0&&y<=0)return l=f/(f-y),e.copy(i).addScaledVector(Zs,l);let v=d*y-x*g;if(v<=0&&g-d>=0&&x-y>=0)return Jf.subVectors(o,s),l=(g-d)/(g-d+(x-y)),e.copy(s).addScaledVector(Jf,l);let _=1/(v+b+p);return c=b*_,l=p*_,e.copy(i).addScaledVector(qs,c).addScaledVector(Zs,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bi=class{constructor(t=new tt(1/0,1/0,1/0),e=new tt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let c=0,l=o.count;c<l;c++)t.isMesh===!0?t.getVertexPosition(c,Yn):Yn.fromBufferAttribute(o,c),Yn.applyMatrix4(t.matrixWorld),this.expandByPoint(Yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xa.copy(i.boundingBox)),xa.applyMatrix4(t.matrixWorld),this.union(xa)}let s=t.children;for(let o=0,c=s.length;o<c;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Yn),Yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(io),ya.subVectors(this.max,io),Js.subVectors(t.a,io),js.subVectors(t.b,io),Ks.subVectors(t.c,io),Fi.subVectors(js,Js),Ui.subVectors(Ks,js),us.subVectors(Js,Ks);let e=[0,-Fi.z,Fi.y,0,-Ui.z,Ui.y,0,-us.z,us.y,Fi.z,0,-Fi.x,Ui.z,0,-Ui.x,us.z,0,-us.x,-Fi.y,Fi.x,0,-Ui.y,Ui.x,0,-us.y,us.x,0];return!lh(e,Js,js,Ks,ya)||(e=[1,0,0,0,1,0,0,0,1],!lh(e,Js,js,Ks,ya))?!1:(va.crossVectors(Fi,Ui),e=[va.x,va.y,va.z],lh(e,Js,js,Ks,ya))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Mi=[new tt,new tt,new tt,new tt,new tt,new tt,new tt,new tt],Yn=new tt,xa=new Bi,Js=new tt,js=new tt,Ks=new tt,Fi=new tt,Ui=new tt,us=new tt,io=new tt,ya=new tt,va=new tt,fs=new tt;Ze=new tt,_a=new Wt,j0=0,Le=class extends Zn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:j0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Qh,this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)_a.fromBufferAttribute(this,e),_a.applyMatrix3(t),this.setXY(e,_a.x,_a.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=$n(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ee(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=$n(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=$n(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=$n(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=$n(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),s=Ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),s=Ee(s,this.array),o=Ee(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}},_o=class extends Le{constructor(t,e,i){super(new Uint16Array(t),e,i)}},bo=class extends Le{constructor(t,e,i){super(new Uint32Array(t),e,i)}},Ne=class extends Le{constructor(t,e,i){super(new Float32Array(t),e,i)}},K0=new Bi,so=new tt,ch=new tt,gs=class{constructor(t=new tt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):K0.setFromPoints(t).getCenter(i);let s=0;for(let o=0,c=t.length;o<c;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;so.subVectors(t,this.center);let e=so.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(so,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ch.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(so.copy(t.center).add(ch)),this.expandByPoint(so.copy(t.center).sub(ch))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Q0=0,kn=new Te,hh=new je,Qs=new tt,Tn=new Bi,ro=new Bi,en=new tt,Fe=class n extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(S0(t)?bo:_o)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new re().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return kn.makeRotationFromQuaternion(t),this.applyMatrix4(kn),this}rotateX(t){return kn.makeRotationX(t),this.applyMatrix4(kn),this}rotateY(t){return kn.makeRotationY(t),this.applyMatrix4(kn),this}rotateZ(t){return kn.makeRotationZ(t),this.applyMatrix4(kn),this}translate(t,e,i){return kn.makeTranslation(t,e,i),this.applyMatrix4(kn),this}scale(t,e,i){return kn.makeScale(t,e,i),this.applyMatrix4(kn),this}lookAt(t){return hh.lookAt(t),hh.updateMatrix(),this.applyMatrix4(hh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,o=t.length;s<o;s++){let c=t[s];i.push(c.x,c.y,c.z||0)}this.setAttribute("position",new Ne(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new tt(-1/0,-1/0,-1/0),new tt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let o=e[i];Tn.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new tt,1/0);return}if(t){let i=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let o=0,c=e.length;o<c;o++){let l=e[o];ro.setFromBufferAttribute(l),this.morphTargetsRelative?(en.addVectors(Tn.min,ro.min),Tn.expandByPoint(en),en.addVectors(Tn.max,ro.max),Tn.expandByPoint(en)):(Tn.expandByPoint(ro.min),Tn.expandByPoint(ro.max))}Tn.getCenter(i);let s=0;for(let o=0,c=t.count;o<c;o++)en.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(en));if(e)for(let o=0,c=e.length;o<c;o++){let l=e[o],a=this.morphTargetsRelative;for(let f=0,d=l.count;f<d;f++)en.fromBufferAttribute(l,f),a&&(Qs.fromBufferAttribute(t,f),en.add(Qs)),s=Math.max(s,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,o=e.uv,c=this.getAttribute("tangent");(c===void 0||c.count!==i.count)&&(c=new Le(new Float32Array(4*i.count),4),this.setAttribute("tangent",c));let l=[],a=[];for(let E=0;E<i.count;E++)l[E]=new tt,a[E]=new tt;let f=new tt,d=new tt,g=new tt,p=new Wt,x=new Wt,y=new Wt,b=new tt,v=new tt;function _(E,O,B){f.fromBufferAttribute(i,E),d.fromBufferAttribute(i,O),g.fromBufferAttribute(i,B),p.fromBufferAttribute(o,E),x.fromBufferAttribute(o,O),y.fromBufferAttribute(o,B),d.sub(f),g.sub(f),x.sub(p),y.sub(p);let D=1/(x.x*y.y-y.x*x.y);isFinite(D)&&(b.copy(d).multiplyScalar(y.y).addScaledVector(g,-x.y).multiplyScalar(D),v.copy(g).multiplyScalar(x.x).addScaledVector(d,-y.x).multiplyScalar(D),l[E].add(b),l[O].add(b),l[B].add(b),a[E].add(v),a[O].add(v),a[B].add(v))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let E=0,O=A.length;E<O;++E){let B=A[E],D=B.start,V=B.count;for(let H=D,z=D+V;H<z;H+=3)_(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let C=new tt,S=new tt,L=new tt,T=new tt;function P(E){L.fromBufferAttribute(s,E),T.copy(L);let O=l[E];C.copy(O),C.sub(L.multiplyScalar(L.dot(O))).normalize(),S.crossVectors(T,O);let D=S.dot(a[E])<0?-1:1;c.setXYZW(E,C.x,C.y,C.z,D)}for(let E=0,O=A.length;E<O;++E){let B=A[E],D=B.start,V=B.count;for(let H=D,z=D+V;H<z;H+=3)P(t.getX(H+0)),P(t.getX(H+1)),P(t.getX(H+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,x=i.count;p<x;p++)i.setXYZ(p,0,0,0);let s=new tt,o=new tt,c=new tt,l=new tt,a=new tt,f=new tt,d=new tt,g=new tt;if(t)for(let p=0,x=t.count;p<x;p+=3){let y=t.getX(p+0),b=t.getX(p+1),v=t.getX(p+2);s.fromBufferAttribute(e,y),o.fromBufferAttribute(e,b),c.fromBufferAttribute(e,v),d.subVectors(c,o),g.subVectors(s,o),d.cross(g),l.fromBufferAttribute(i,y),a.fromBufferAttribute(i,b),f.fromBufferAttribute(i,v),l.add(d),a.add(d),f.add(d),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(b,a.x,a.y,a.z),i.setXYZ(v,f.x,f.y,f.z)}else for(let p=0,x=e.count;p<x;p+=3)s.fromBufferAttribute(e,p+0),o.fromBufferAttribute(e,p+1),c.fromBufferAttribute(e,p+2),d.subVectors(c,o),g.subVectors(s,o),d.cross(g),i.setXYZ(p+0,d.x,d.y,d.z),i.setXYZ(p+1,d.x,d.y,d.z),i.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(l,a){let f=l.array,d=l.itemSize,g=l.normalized,p=new f.constructor(a.length*d),x=0,y=0;for(let b=0,v=a.length;b<v;b++){l.isInterleavedBufferAttribute?x=a[b]*l.data.stride+l.offset:x=a[b]*d;for(let _=0;_<d;_++)p[y++]=f[x++]}return new Le(p,d,g)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let l in s){let a=s[l],f=t(a,i);e.setAttribute(l,f)}let o=this.morphAttributes;for(let l in o){let a=[],f=o[l];for(let d=0,g=f.length;d<g;d++){let p=f[d],x=t(p,i);a.push(x)}e.morphAttributes[l]=a}e.morphTargetsRelative=this.morphTargetsRelative;let c=this.groups;for(let l=0,a=c.length;l<a;l++){let f=c[l];e.addGroup(f.start,f.count,f.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let f in a)a[f]!==void 0&&(t[f]=a[f]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let a in i){let f=i[a];t.data.attributes[a]=f.toJSON(t.data)}let s={},o=!1;for(let a in this.morphAttributes){let f=this.morphAttributes[a],d=[];for(let g=0,p=f.length;g<p;g++){let x=f[g];d.push(x.toJSON(t.data))}d.length>0&&(s[a]=d,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let c=this.groups;c.length>0&&(t.data.groups=JSON.parse(JSON.stringify(c)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let f in s){let d=s[f];this.setAttribute(f,d.clone(e))}let o=t.morphAttributes;for(let f in o){let d=[],g=o[f];for(let p=0,x=g.length;p<x;p++)d.push(g[p].clone(e));this.morphAttributes[f]=d}this.morphTargetsRelative=t.morphTargetsRelative;let c=t.groups;for(let f=0,d=c.length;f<d;f++){let g=c[f];this.addGroup(g.start,g.count,g.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},rl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Qh,this.updateRanges=[],this.version=0,this.uuid=wi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},pn=new tt,Mo=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=$n(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ee(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=$n(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=$n(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=$n(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=$n(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),s=Ee(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),s=Ee(s,this.array),o=Ee(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){xo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new Le(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){xo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},uh=new tt,tg=new tt,eg=new re,An=class{constructor(t=new tt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=uh.subVectors(i,e).cross(tg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(uh),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let c=-(t.start.dot(this.normal)+this.constant)/o;return i===!0&&(c<0||c>1)?null:e.copy(t.start).addScaledVector(s,c)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||eg.getNormalMatrix(t),s=this.coplanarPoint(uh).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ng=0,ui=class extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=wi(),this.name="",this.type="Material",this.blending=wr,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oh,this.blendDst=Fh,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wa,this.stencilZFail=Wa,this.stencilZPass=Wa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){let c=[];for(let l in o){let a=o[l];delete a.metadata,c.push(a)}return c}if(e){let o=s(t.textures),c=s(t.images);o.length>0&&(i.textures=o),c.length>0&&(i.images=c)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new An().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Wt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Wt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},gr=class extends ui{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},oo=new tt,er=new tt,nr=new tt,ir=new Wt,ao=new Wt,np=new Te,ba=new tt,lo=new tt,Ma=new tt,jf=new Wt,fh=new Wt,Kf=new Wt,So=class extends je{constructor(t=new gr){if(super(),this.isSprite=!0,this.type="Sprite",tr===void 0){tr=new Fe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new rl(e,5);tr.setIndex([0,1,2,0,2,3]),tr.setAttribute("position",new Mo(i,3,0,!1)),tr.setAttribute("uv",new Mo(i,2,3,!1))}this.geometry=tr,this.material=t,this.center=new Wt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Zt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),er.setFromMatrixScale(this.matrixWorld),np.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),nr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&er.multiplyScalar(-nr.z);let i=this.material.rotation,s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));let c=this.center;Sa(ba.set(-.5,-.5,0),nr,c,er,s,o),Sa(lo.set(.5,-.5,0),nr,c,er,s,o),Sa(Ma.set(.5,.5,0),nr,c,er,s,o),jf.set(0,0),fh.set(1,0),Kf.set(1,1);let l=t.ray.intersectTriangle(ba,lo,Ma,!1,oo);if(l===null&&(Sa(lo.set(-.5,.5,0),nr,c,er,s,o),fh.set(0,1),l=t.ray.intersectTriangle(ba,Ma,lo,!1,oo),l===null))return;let a=t.ray.origin.distanceTo(oo);a<t.near||a>t.far||e.push({distance:a,point:oo.clone(),uv:li.getInterpolation(oo,ba,lo,Ma,jf,fh,Kf,new Wt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};Si=new tt,dh=new tt,wa=new tt,Ea=new tt,zi=class{constructor(t=new tt,e=new tt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Si.copy(this.origin).addScaledVector(this.direction,e),Si.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){dh.copy(t).add(e).multiplyScalar(.5),wa.copy(e).sub(t).normalize(),Ea.copy(this.origin).sub(dh);let o=t.distanceTo(e)*.5,c=-this.direction.dot(wa),l=Ea.dot(this.direction),a=-Ea.dot(wa),f=Ea.lengthSq(),d=Math.abs(1-c*c),g,p,x,y;if(d>0)if(g=c*a-l,p=c*l-a,y=o*d,g>=0)if(p>=-y)if(p<=y){let b=1/d;g*=b,p*=b,x=g*(g+c*p+2*l)+p*(c*g+p+2*a)+f}else p=o,g=Math.max(0,-(c*p+l)),x=-g*g+p*(p+2*a)+f;else p=-o,g=Math.max(0,-(c*p+l)),x=-g*g+p*(p+2*a)+f;else p<=-y?(g=Math.max(0,-(-c*o+l)),p=g>0?-o:Math.min(Math.max(-o,-a),o),x=-g*g+p*(p+2*a)+f):p<=y?(g=0,p=Math.min(Math.max(-o,-a),o),x=p*(p+2*a)+f):(g=Math.max(0,-(c*o+l)),p=g>0?o:Math.min(Math.max(-o,-a),o),x=-g*g+p*(p+2*a)+f);else p=c>0?-o:o,g=Math.max(0,-(c*p+l)),x=-g*g+p*(p+2*a)+f;return i&&i.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(dh).addScaledVector(wa,p),x}intersectSphere(t,e){if(t.radius<0)return null;Si.subVectors(t.center,this.origin);let i=Si.dot(this.direction),s=Si.dot(Si)-i*i,o=t.radius*t.radius;if(s>o)return null;let c=Math.sqrt(o-s),l=i-c,a=i+c;return a<0?null:l<0?this.at(a,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,c,l,a,f=1/this.direction.x,d=1/this.direction.y,g=1/this.direction.z,p=this.origin;return f>=0?(i=(t.min.x-p.x)*f,s=(t.max.x-p.x)*f):(i=(t.max.x-p.x)*f,s=(t.min.x-p.x)*f),d>=0?(o=(t.min.y-p.y)*d,c=(t.max.y-p.y)*d):(o=(t.max.y-p.y)*d,c=(t.min.y-p.y)*d),i>c||o>s||((o>i||isNaN(i))&&(i=o),(c<s||isNaN(s))&&(s=c),g>=0?(l=(t.min.z-p.z)*g,a=(t.max.z-p.z)*g):(l=(t.max.z-p.z)*g,a=(t.min.z-p.z)*g),i>a||l>s)||((l>i||i!==i)&&(i=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Si)!==null}intersectTriangle(t,e,i,s,o){let c=this.origin,l=this.direction,a=l.x,f=l.y,d=l.z,g=t.x-c.x,p=t.y-c.y,x=t.z-c.z,y=e.x-c.x,b=e.y-c.y,v=e.z-c.z,_=i.x-c.x,A=i.y-c.y,C=i.z-c.z,S=Math.abs(a),L=Math.abs(f),T=Math.abs(d),P,E,O,B,D,V,H,z,Y,q,Q,ht;if(S>=L&&S>=T?(O=a,V=g,Y=y,ht=_,a>=0?(P=f,E=d,B=p,D=x,H=b,z=v,q=A,Q=C):(P=d,E=f,B=x,D=p,H=v,z=b,q=C,Q=A)):L>=T?(O=f,V=p,Y=b,ht=A,f>=0?(P=d,E=a,B=x,D=g,H=v,z=y,q=C,Q=_):(P=a,E=d,B=g,D=x,H=y,z=v,q=_,Q=C)):(O=d,V=x,Y=v,ht=C,d>=0?(P=a,E=f,B=g,D=p,H=y,z=b,q=_,Q=A):(P=f,E=a,B=p,D=g,H=b,z=y,q=A,Q=_)),O===0)return null;let j=P/O,rt=E/O,lt=1/O,Et=B-j*V,Ft=D-rt*V,kt=H-j*Y,ne=z-rt*Y,ie=q-j*ht,ut=Q-rt*ht,gt=ie*ne-ut*kt,zt=Et*ut-Ft*ie,jt=kt*Ft-ne*Et;if(s){if(gt<0||zt<0||jt<0)return null}else if((gt<0||zt<0||jt<0)&&(gt>0||zt>0||jt>0))return null;let Nt=gt+zt+jt;if(Nt===0)return null;let oe=lt*(gt*V+zt*Y+jt*ht);return(Nt>0?oe<0:oe>0)?null:this.at(oe/Nt,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},In=class extends ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=Uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Qf=new Te,ds=new zi,Ta=new gs,td=new tt,Aa=new tt,Ca=new tt,Pa=new tt,ph=new tt,Ia=new tt,ed=new tt,Ra=new tt,ve=class extends je{constructor(t=new Fe,e=new In){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,c=s.length;o<c;o++){let l=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=o}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,c=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(o&&l){Ia.set(0,0,0);for(let a=0,f=o.length;a<f;a++){let d=l[a],g=o[a];d!==0&&(ph.fromBufferAttribute(g,t),c?Ia.addScaledVector(ph,d):Ia.addScaledVector(ph.sub(e),d))}e.add(Ia)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ta.copy(i.boundingSphere),Ta.applyMatrix4(o),ds.copy(t.ray).recast(t.near),!(Ta.containsPoint(ds.origin)===!1&&(ds.intersectSphere(Ta,td)===null||ds.origin.distanceToSquared(td)>(t.far-t.near)**2))&&(Qf.copy(o).invert(),ds.copy(t.ray).applyMatrix4(Qf),!(i.boundingBox!==null&&ds.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ds)))}_computeIntersections(t,e,i){let s,o=this.geometry,c=this.material,l=o.index,a=o.attributes.position,f=o.attributes.uv,d=o.attributes.uv1,g=o.attributes.normal,p=o.groups,x=o.drawRange;if(l!==null)if(Array.isArray(c))for(let y=0,b=p.length;y<b;y++){let v=p[y],_=c[v.materialIndex],A=Math.max(v.start,x.start),C=Math.min(l.count,Math.min(v.start+v.count,x.start+x.count));for(let S=A,L=C;S<L;S+=3){let T=l.getX(S),P=l.getX(S+1),E=l.getX(S+2);s=La(this,_,t,i,f,d,g,T,P,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let y=Math.max(0,x.start),b=Math.min(l.count,x.start+x.count);for(let v=y,_=b;v<_;v+=3){let A=l.getX(v),C=l.getX(v+1),S=l.getX(v+2);s=La(this,c,t,i,f,d,g,A,C,S),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}else if(a!==void 0)if(Array.isArray(c))for(let y=0,b=p.length;y<b;y++){let v=p[y],_=c[v.materialIndex],A=Math.max(v.start,x.start),C=Math.min(a.count,Math.min(v.start+v.count,x.start+x.count));for(let S=A,L=C;S<L;S+=3){let T=S,P=S+1,E=S+2;s=La(this,_,t,i,f,d,g,T,P,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let y=Math.max(0,x.start),b=Math.min(a.count,x.start+x.count);for(let v=y,_=b;v<_;v+=3){let A=v,C=v+1,S=v+2;s=La(this,c,t,i,f,d,g,A,C,S),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}}};ol=class extends gn{constructor(t=null,e=1,i=1,s,o,c,l,a,f=nn,d=nn,g,p){super(null,c,l,a,f,d,s,o,g,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ps=new gs,sg=new Wt(.5,.5),Na=new tt,xr=class{constructor(t=new An,e=new An,i=new An,s=new An,o=new An,c=new An){this.planes=[t,e,i,s,o,c]}set(t,e,i,s,o,c){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(i),l[3].copy(s),l[4].copy(o),l[5].copy(c),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=qn,i=!1){let s=this.planes,o=t.elements,c=o[0],l=o[1],a=o[2],f=o[3],d=o[4],g=o[5],p=o[6],x=o[7],y=o[8],b=o[9],v=o[10],_=o[11],A=o[12],C=o[13],S=o[14],L=o[15];if(s[0].setComponents(f-c,x-d,_-y,L-A).normalize(),s[1].setComponents(f+c,x+d,_+y,L+A).normalize(),s[2].setComponents(f+l,x+g,_+b,L+C).normalize(),s[3].setComponents(f-l,x-g,_-b,L-C).normalize(),i)s[4].setComponents(a,p,v,S).normalize(),s[5].setComponents(f-a,x-p,_-v,L-S).normalize();else if(s[4].setComponents(f-a,x-p,_-v,L-S).normalize(),e===qn)s[5].setComponents(f+a,x+p,_+v,L+S).normalize();else if(e===hr)s[5].setComponents(a,p,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(t){ps.center.set(0,0,0);let e=sg.distanceTo(t.center);return ps.radius=.7071067811865476+e,ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Na.x=s.normal.x>0?t.max.x:t.min.x,Na.y=s.normal.y>0?t.max.y:t.min.y,Na.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Na)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Jn=class extends ui{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},al=new tt,ll=new tt,nd=new Te,co=new zi,Da=new gs,mh=new tt,id=new tt,xs=class extends je{constructor(t=new Fe,e=new Jn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,o=e.count;s<o;s++)al.fromBufferAttribute(e,s-1),ll.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=al.distanceTo(ll);t.setAttribute("lineDistance",new Ne(i,1))}else qt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,c=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Da.copy(i.boundingSphere),Da.applyMatrix4(s),Da.radius+=o,t.ray.intersectsSphere(Da)===!1)return;nd.copy(s).invert(),co.copy(t.ray).applyMatrix4(nd);let l=o/((this.scale.x+this.scale.y+this.scale.z)/3),a=l*l,f=this.isLineSegments?2:1,d=i.index,p=i.attributes.position;if(d!==null){let x=Math.max(0,c.start),y=Math.min(d.count,c.start+c.count);for(let b=x,v=y-1;b<v;b+=f){let _=d.getX(b),A=d.getX(b+1),C=Oa(this,t,co,a,_,A,b);C&&e.push(C)}if(this.isLineLoop){let b=d.getX(y-1),v=d.getX(x),_=Oa(this,t,co,a,b,v,y-1);_&&e.push(_)}}else{let x=Math.max(0,c.start),y=Math.min(p.count,c.start+c.count);for(let b=x,v=y-1;b<v;b+=f){let _=Oa(this,t,co,a,b,b+1,b);_&&e.push(_)}if(this.isLineLoop){let b=Oa(this,t,co,a,y-1,x,y-1);b&&e.push(b)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,c=s.length;o<c;o++){let l=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=o}}}}};sd=new tt,rd=new tt,ys=class extends xs{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,o=e.count;s<o;s+=2)sd.fromBufferAttribute(e,s),rd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+sd.distanceTo(rd);t.setAttribute("lineDistance",new Ne(i,1))}else qt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},wo=class extends gn{constructor(t=[],e=Ji,i,s,o,c,l,a,f,d){super(t,e,i,s,o,c,l,a,f,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Eo=class extends gn{constructor(t,e,i,s,o,c,l,a,f){super(t,e,i,s,o,c,l,a,f),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vi=class extends gn{constructor(t,e,i=Kn,s,o,c,l=nn,a=nn,f,d=hi,g=1){if(d!==hi&&d!==Ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:g};super(p,s,o,c,l,a,d,i,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new dr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},cl=class extends Vi{constructor(t,e=Kn,i=Ji,s,o,c=nn,l=nn,a,f=hi){let d={width:t,height:t,depth:1},g=[d,d,d,d,d,d];super(t,t,e,i,s,o,c,l,a,f),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},To=class extends gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Hi=class n extends Fe{constructor(t=1,e=1,i=1,s=1,o=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:c};let l=this;s=Math.floor(s),o=Math.floor(o),c=Math.floor(c);let a=[],f=[],d=[],g=[],p=0,x=0;y("z","y","x",-1,-1,i,e,t,c,o,0),y("z","y","x",1,-1,i,e,-t,c,o,1),y("x","z","y",1,1,t,i,e,s,c,2),y("x","z","y",1,-1,t,i,-e,s,c,3),y("x","y","z",1,-1,t,e,i,s,o,4),y("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(a),this.setAttribute("position",new Ne(f,3)),this.setAttribute("normal",new Ne(d,3)),this.setAttribute("uv",new Ne(g,2));function y(b,v,_,A,C,S,L,T,P,E,O){let B=S/P,D=L/E,V=S/2,H=L/2,z=T/2,Y=P+1,q=E+1,Q=0,ht=0,j=new tt;for(let rt=0;rt<q;rt++){let lt=rt*D-H;for(let Et=0;Et<Y;Et++){let Ft=Et*B-V;j[b]=Ft*A,j[v]=lt*C,j[_]=z,f.push(j.x,j.y,j.z),j[b]=0,j[v]=0,j[_]=T>0?1:-1,d.push(j.x,j.y,j.z),g.push(Et/P),g.push(1-rt/E),Q+=1}}for(let rt=0;rt<E;rt++)for(let lt=0;lt<P;lt++){let Et=p+lt+Y*rt,Ft=p+lt+Y*(rt+1),kt=p+(lt+1)+Y*(rt+1),ne=p+(lt+1)+Y*rt;a.push(Et,Ft,ne),a.push(Ft,kt,ne),ht+=6}l.addGroup(x,ht,O),x+=ht,p+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Bn=class n extends Fe{constructor(t=1,e=1,i=1,s=32,o=1,c=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:c,thetaStart:l,thetaLength:a};let f=this;s=Math.floor(s),o=Math.floor(o);let d=[],g=[],p=[],x=[],y=0,b=[],v=i/2,_=0;A(),c===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(d),this.setAttribute("position",new Ne(g,3)),this.setAttribute("normal",new Ne(p,3)),this.setAttribute("uv",new Ne(x,2));function A(){let S=new tt,L=new tt,T=0,P=(e-t)/i;for(let E=0;E<=o;E++){let O=[],B=E/o,D=B*(e-t)+t;for(let V=0;V<=s;V++){let H=V/s,z=H*a+l,Y=Math.sin(z),q=Math.cos(z);L.x=D*Y,L.y=-B*i+v,L.z=D*q,g.push(L.x,L.y,L.z),S.set(Y,P,q).normalize(),p.push(S.x,S.y,S.z),x.push(H,1-B),O.push(y++)}b.push(O)}for(let E=0;E<s;E++)for(let O=0;O<o;O++){let B=b[O][E],D=b[O+1][E],V=b[O+1][E+1],H=b[O][E+1];(t>0||O!==0)&&(d.push(B,D,H),T+=3),(e>0||O!==o-1)&&(d.push(D,V,H),T+=3)}f.addGroup(_,T,0),_+=T}function C(S){let L=y,T=new Wt,P=new tt,E=0,O=S===!0?t:e,B=S===!0?1:-1;for(let V=1;V<=s;V++)g.push(0,v*B,0),p.push(0,B,0),x.push(.5,.5),y++;let D=y;for(let V=0;V<=s;V++){let z=V/s*a+l,Y=Math.cos(z),q=Math.sin(z);P.x=O*q,P.y=v*B,P.z=O*Y,g.push(P.x,P.y,P.z),p.push(0,B,0),T.x=Y*.5+.5,T.y=q*.5*B+.5,x.push(T.x,T.y),y++}for(let V=0;V<s;V++){let H=L+V,z=D+V;S===!0?d.push(z,z+1,H):d.push(z+1,z,H),E+=3}f.addGroup(_,E,S===!0?1:2),_+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vs=class n extends Bn{constructor(t=1,e=1,i=32,s=1,o=!1,c=0,l=Math.PI*2){super(0,t,e,i,s,o,c,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:c,thetaLength:l}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fa=new tt,Ua=new tt,gh=new tt,ka=new li,yr=class extends Fe{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),o=Math.cos(ar*e),c=t.getIndex(),l=t.getAttribute("position"),a=c?c.count:l.count,f=[0,0,0],d=["a","b","c"],g=new Array(3),p={},x=[];for(let y=0;y<a;y+=3){c?(f[0]=c.getX(y),f[1]=c.getX(y+1),f[2]=c.getX(y+2)):(f[0]=y,f[1]=y+1,f[2]=y+2);let{a:b,b:v,c:_}=ka;if(b.fromBufferAttribute(l,f[0]),v.fromBufferAttribute(l,f[1]),_.fromBufferAttribute(l,f[2]),ka.getNormal(gh),g[0]=`${Math.round(b.x*s)},${Math.round(b.y*s)},${Math.round(b.z*s)}`,g[1]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,g[2]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,!(g[0]===g[1]||g[1]===g[2]||g[2]===g[0]))for(let A=0;A<3;A++){let C=(A+1)%3,S=g[A],L=g[C],T=ka[d[A]],P=ka[d[C]],E=`${S}_${L}`,O=`${L}_${S}`;O in p&&p[O]?(gh.dot(p[O].normal)<=o&&(x.push(T.x,T.y,T.z),x.push(P.x,P.y,P.z)),p[O]=null):E in p||(p[E]={index0:f[A],index1:f[C],normal:gh.clone()})}}for(let y in p)if(p[y]){let{index0:b,index1:v}=p[y];Fa.fromBufferAttribute(l,b),Ua.fromBufferAttribute(l,v),x.push(Fa.x,Fa.y,Fa.z),x.push(Ua.x,Ua.y,Ua.z)}this.setAttribute("position",new Ne(x,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};Th=class{static triangulate(t,e,i=2){return rg(t,e,i)}},Io=class n{static area(t){let e=t.length,i=0;for(let s=e-1,o=0;o<e;s=o++)i+=t[s].x*t[o].y-t[o].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],o=[];ad(t),ld(i,t);let c=t.length;e.forEach(ad);for(let a=0;a<e.length;a++)s.push(c),c+=e[a].length,ld(i,e[a]);let l=Th.triangulate(i,s);for(let a=0;a<l.length;a+=3)o.push(l.slice(a,a+3));return o}};Ro=class n extends Fe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let o=t/2,c=e/2,l=Math.floor(i),a=Math.floor(s),f=l+1,d=a+1,g=t/l,p=e/a,x=[],y=[],b=[],v=[];for(let _=0;_<d;_++){let A=_*p-c;for(let C=0;C<f;C++){let S=C*g-o;y.push(S,-A,0),b.push(0,0,1),v.push(C/l),v.push(1-_/a)}}for(let _=0;_<a;_++)for(let A=0;A<l;A++){let C=A+f*_,S=A+f*(_+1),L=A+1+f*(_+1),T=A+1+f*_;x.push(C,S,T),x.push(S,L,T)}this.setIndex(x),this.setAttribute("position",new Ne(y,3)),this.setAttribute("normal",new Ne(b,3)),this.setAttribute("uv",new Ne(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Lo=class n extends Fe{constructor(t=.5,e=1,i=32,s=1,o=0,c=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:c},i=Math.max(3,i),s=Math.max(1,s);let l=[],a=[],f=[],d=[],g=t,p=(e-t)/s,x=new tt,y=new Wt;for(let b=0;b<=s;b++){for(let v=0;v<=i;v++){let _=o+v/i*c;x.x=g*Math.cos(_),x.y=g*Math.sin(_),a.push(x.x,x.y,x.z),f.push(0,0,1),y.x=(x.x/e+1)/2,y.y=(x.y/e+1)/2,d.push(y.x,y.y)}g+=p}for(let b=0;b<s;b++){let v=b*(i+1);for(let _=0;_<i;_++){let A=_+v,C=A,S=A+i+1,L=A+i+2,T=A+1;l.push(C,S,T),l.push(S,L,T)}}this.setIndex(l),this.setAttribute("position",new Ne(a,3)),this.setAttribute("normal",new Ne(f,3)),this.setAttribute("uv",new Ne(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Gi=class n extends Fe{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,c=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:c,thetaLength:l},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let a=Math.min(c+l,Math.PI),f=0,d=[],g=new tt,p=new tt,x=[],y=[],b=[],v=[];for(let _=0;_<=i;_++){let A=[],C=_/i,S=c+C*l,L=t*Math.cos(S),T=Math.sqrt(t*t-L*L),P=0;_===0&&c===0?P=.5/e:_===i&&a===Math.PI&&(P=-.5/e);for(let E=0;E<=e;E++){let O=E/e,B=s+O*o;g.x=-T*Math.cos(B),g.y=L,g.z=T*Math.sin(B),y.push(g.x,g.y,g.z),p.copy(g).normalize(),b.push(p.x,p.y,p.z),v.push(O+P,1-C),A.push(f++)}d.push(A)}for(let _=0;_<i;_++)for(let A=0;A<e;A++){let C=d[_][A+1],S=d[_][A],L=d[_+1][A],T=d[_+1][A+1];(_!==0||c>0)&&x.push(C,S,T),(_!==i-1||a<Math.PI)&&x.push(S,L,T)}this.setIndex(x),this.setAttribute("position",new Ne(y,3)),this.setAttribute("normal",new Ne(b,3)),this.setAttribute("uv",new Ne(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};ap={clone:ws,merge:fn},Sg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rn=class extends ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sg,this.fragmentShader=wg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ws(t.uniforms),this.uniformsGroups=Mg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let c=this.uniforms[s].value;c&&c.isTexture?e.uniforms[s]={type:"t",value:c.toJSON(t).uuid}:c&&c.isColor?e.uniforms[s]={type:"c",value:c.getHex()}:c&&c.isVector2?e.uniforms[s]={type:"v2",value:c.toArray()}:c&&c.isVector3?e.uniforms[s]={type:"v3",value:c.toArray()}:c&&c.isVector4?e.uniforms[s]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?e.uniforms[s]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?e.uniforms[s]={type:"m4",value:c.toArray()}:e.uniforms[s]={value:c}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new te().setHex(s.value);break;case"v2":this.uniforms[i].value=new Wt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new tt().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ke().fromArray(s.value);break;case"m3":this.uniforms[i].value=new re().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Te().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},hl=class extends Rn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},xn=class extends ui{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uc,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ul=class extends ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},fl=class extends ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},No=class extends Jn{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};Xi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],o=e[i-1];n:{t:{let c;e:{i:if(!(t<s)){for(let l=i+2;;){if(s===void 0){if(t<o)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(o=s,s=e[++i],t<s)break t}c=e.length;break e}if(!(t>=o)){let l=e[1];t<l&&(i=2,o=l);for(let a=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===a)break;if(s=o,o=e[--i-1],t>=o)break t}c=i,i=0;break e}break n}for(;i<c;){let l=i+c>>>1;t<e[l]?c=l:i=l+1}if(s=e[i],o=e[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,s)}return this.interpolate_(i,o,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,o=t*s;for(let c=0;c!==s;++c)e[c]=i[o+c];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},dl=class extends Xi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bh,endingEnd:bh}}intervalChanged_(t,e,i){let s=this.parameterPositions,o=t-2,c=t+1,l=s[o],a=s[c];if(l===void 0)switch(this.getSettings_().endingStart){case Mh:o=t,l=2*e-i;break;case Sh:o=s.length-2,l=e+s[o]-s[o+1];break;default:o=t,l=i}if(a===void 0)switch(this.getSettings_().endingEnd){case Mh:c=t,a=2*i-e;break;case Sh:c=1,a=i+s[1]-s[0];break;default:c=t-1,a=e}let f=(i-e)*.5,d=this.valueSize;this._weightPrev=f/(e-l),this._weightNext=f/(a-i),this._offsetPrev=o*d,this._offsetNext=c*d}interpolate_(t,e,i,s){let o=this.resultBuffer,c=this.sampleValues,l=this.valueSize,a=t*l,f=a-l,d=this._offsetPrev,g=this._offsetNext,p=this._weightPrev,x=this._weightNext,y=(i-e)/(s-e),b=y*y,v=b*y,_=-p*v+2*p*b-p*y,A=(1+p)*v+(-1.5-2*p)*b+(-.5+p)*y+1,C=(-1-x)*v+(1.5+x)*b+.5*y,S=x*v-x*b;for(let L=0;L!==l;++L)o[L]=_*c[d+L]+A*c[f+L]+C*c[a+L]+S*c[g+L];return o}},pl=class extends Xi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let o=this.resultBuffer,c=this.sampleValues,l=this.valueSize,a=t*l,f=a-l,d=(i-e)/(s-e),g=1-d;for(let p=0;p!==l;++p)o[p]=c[f+p]*g+c[a+p]*d;return o}},ml=class extends Xi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},gl=class extends Xi{interpolate_(t,e,i,s){let o=this.resultBuffer,c=this.sampleValues,l=this.valueSize,a=t*l,f=a-l,d=this.inTangents,g=this.outTangents;if(!d||!g){let y=(i-e)/(s-e),b=1-y;for(let v=0;v!==l;++v)o[v]=c[f+v]*b+c[a+v]*y;return o}let p=l*2,x=t-1;for(let y=0;y!==l;++y){let b=c[f+y],v=c[a+y],_=x*p+y*2,A=g[_],C=g[_+1],S=t*p+y*2,L=d[S],T=d[S+1],P=Tg(i,e,A,L,s);o[y]=lp(P,b,C,T,v)}return o}};Ln=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=sr(e,this.TimeBufferType),this.values=sr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:sr(t.times,Array),values:sr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),xh(t.settings)&&(i.settings={inTangents:sr(t.settings.inTangents,Array),outTangents:sr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new gl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case fo:e=this.InterpolantFactoryMethodDiscrete;break;case el:e=this.InterpolantFactoryMethodLinear;break;case Xa:e=this.InterpolantFactoryMethodSmooth;break;case _h:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return qt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fo;case this.InterpolantFactoryMethodLinear:return el;case this.InterpolantFactoryMethodSmooth:return Xa;case this.InterpolantFactoryMethodBezier:return _h}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;xh(this.settings)&&(hd(this.settings.inTangents,t),hd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,o=0,c=s-1;for(;o!==s&&i[o]<t;)++o;for(;c!==-1&&i[c]>e;)--c;if(++c,o!==0||c!==s){o>=c&&(c=Math.max(c,1),o=c-1);let l=this.getValueSize();this.times=i.slice(o,c),this.values=this.values.slice(o*l,c*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,o=i.length;o===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let c=null;for(let l=0;l!==o;l++){let a=i[l];if(typeof a=="number"&&isNaN(a)){Zt("KeyframeTrack: Time is not a valid number.",this,l,a),t=!1;break}if(c!==null&&c>a){Zt("KeyframeTrack: Out of order keys.",this,l,a,c),t=!1;break}c=a}if(s!==void 0&&w0(s))for(let l=0,a=s.length;l!==a;++l){let f=s[l];if(isNaN(f)){Zt("KeyframeTrack: Value is not a valid number.",this,l,f),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Xa,o=t.length-1,c=1;for(let l=1;l<o;++l){let a=!1,f=t[l],d=t[l+1];if(f!==d&&(l!==1||f!==t[0]))if(s)a=!0;else{let g=l*i,p=g-i,x=g+i;for(let y=0;y!==i;++y){let b=e[g+y];if(b!==e[p+y]||b!==e[x+y]){a=!0;break}}}if(a){if(l!==c){t[c]=t[l];let g=l*i,p=c*i;for(let x=0;x!==i;++x)e[p+x]=e[g+x]}++c}}if(o>0){t[c]=t[o];for(let l=o*i,a=c*i,f=0;f!==i;++f)e[a+f]=e[l+f];++c}return c!==t.length?(this.times=t.slice(0,c),this.values=e.slice(0,c*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,xh(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=el;Wi=class extends Ln{constructor(t,e,i){super(t,e,i)}};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=fo;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;xl=class extends Ln{constructor(t,e,i,s){super(t,e,i,s)}};xl.prototype.ValueTypeName="color";yl=class extends Ln{constructor(t,e,i,s){super(t,e,i,s)}};yl.prototype.ValueTypeName="number";vl=class extends Xi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let o=this.resultBuffer,c=this.sampleValues,l=this.valueSize,a=(i-e)/(s-e),f=t*l;for(let d=f+l;f!==d;f+=4)Pn.slerpFlat(o,0,c,f-l,c,f,a);return o}},Do=class extends Ln{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new vl(this.times,this.values,this.getValueSize(),t)}};Do.prototype.ValueTypeName="quaternion";Do.prototype.InterpolantFactoryMethodSmooth=void 0;Yi=class extends Ln{constructor(t,e,i){super(t,e,i)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=fo;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;_l=class extends Ln{constructor(t,e,i,s){super(t,e,i,s)}};_l.prototype.ValueTypeName="vector";bl=class{constructor(t,e,i){let s=this,o=!1,c=0,l=0,a,f=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(d){l++,o===!1&&s.onStart!==void 0&&s.onStart(d,c,l),o=!0},this.itemEnd=function(d){c++,s.onProgress!==void 0&&s.onProgress(d,c,l),c===l&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),a?a(d):d},this.setURLModifier=function(d){return a=d,this},this.addHandler=function(d,g){return f.push(d,g),this},this.removeHandler=function(d){let g=f.indexOf(d);return g!==-1&&f.splice(g,2),this},this.getHandler=function(d){for(let g=0,p=f.length;g<p;g+=2){let x=f[g],y=f[g+1];if(x.global&&(x.lastIndex=0),x.test(d))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cp=new bl,Ml=class{constructor(t){this.manager=t!==void 0?t:cp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,o){i.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ml.DEFAULT_MATERIAL_NAME="__DEFAULT";Oo=class extends je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Fo=class extends Oo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},yh=new Te,ud=new tt,fd=new tt,Sl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Wt(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xr,this._frameExtents=new Wt(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ud.setFromMatrixPosition(t.matrixWorld),e.position.copy(ud),fd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){yh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(yh,t.coordinateSystem,t.reversedDepth);let o=this._frameExtents,c=s?s.z/o.x:1,l=s?s.w/o.y:1,a=s?s.x/o.x:0,f=s?s.y/o.y:0;t.coordinateSystem===hr||t.reversedDepth?e.set(.5*c,0,0,.5*c+a,0,.5*l,0,.5*l+f,0,0,1,0,0,0,0,1):e.set(.5*c,0,0,.5*c+a,0,.5*l,0,.5*l+f,0,0,.5,.5,0,0,0,1),e.multiply(yh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Va=new tt,Ha=new Pn,ai=new tt,Uo=class extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Va,Ha,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Ha,ai.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Va,Ha,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Ha,ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ki=new tt,dd=new Wt,pd=new Wt,hn=class extends Uo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ar*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,dd,pd),e.subVectors(pd,dd)}setViewOffset(t,e,i,s,o,c){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ar*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s,c=this.view;if(this.view!==null&&this.view.enabled){let a=c.fullWidth,f=c.fullHeight;o+=c.offsetX*s/a,e-=c.offsetY*i/f,s*=c.width/a,i*=c.height/f}let l=this.filmOffset;l!==0&&(o+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},_r=class extends Uo{constructor(t=-1,e=1,i=1,s=-1,o=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=c,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=i-t,c=i+t,l=s+e,a=s-e;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=f*this.view.offsetX,c=o+f*this.view.width,l-=d*this.view.offsetY,a=l-d*this.view.height}this.projectionMatrix.makeOrthographic(o,c,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ah=class extends Sl{constructor(){super(new _r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},br=class extends Oo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new Ah}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},rr=-90,or=1,wl=class extends je{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(rr,or,t,e);s.layers=this.layers,this.add(s);let o=new hn(rr,or,t,e);o.layers=this.layers,this.add(o);let c=new hn(rr,or,t,e);c.layers=this.layers,this.add(c);let l=new hn(rr,or,t,e);l.layers=this.layers,this.add(l);let a=new hn(rr,or,t,e);a.layers=this.layers,this.add(a);let f=new hn(rr,or,t,e);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,o,c,l,a]=e;for(let f of e)this.remove(f);if(t===qn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===hr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let f of e)this.add(f),f.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[o,c,l,a,f,d]=this.children,g=t.getRenderTarget(),p=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let v=!1;t.isWebGLRenderer===!0?v=t.state.buffers.depth.getReversed():v=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,1,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,2,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,3,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,4,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),i.texture.generateMipmaps=b,t.setRenderTarget(i,5,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(g,p,x),t.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},El=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},su="\\[\\]\\.:\\/",Ag=new RegExp("["+su+"]","g"),ru="[^"+su+"]",Cg="[^"+su.replace("\\.","")+"]",Pg=/((?:WC+[\/:])*)/.source.replace("WC",ru),Ig=/(WCOD+)?/.source.replace("WCOD",Cg),Rg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ru),Lg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ru),Ng=new RegExp("^"+Pg+Ig+Rg+Lg+"$"),Dg=["material","materials","bones","map"],Ch=class{constructor(t,e,i){let s=i||Oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=i.length;s!==o;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Oe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ag,"")}static parseTrackName(t){let e=Ng.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=i.nodeName.substring(s+1);Dg.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(o){for(let c=0;c<o.length;c++){let l=o[c];if(l.name===e||l.uuid===e)return l;let a=i(l.children);if(a)return a}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,o=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let f=e.objectIndex;switch(i){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===f){f=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(f!==void 0){if(t[f]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[f]}}let c=t[s];if(c===void 0){let f=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+f+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}a=this.BindingType.ArrayElement,this.resolvedProperty=c,this.propertyIndex=o}else c.fromArray!==void 0&&c.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=c):Array.isArray(c)?(a=this.BindingType.EntireArray,this.resolvedProperty=c):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Oe.Composite=Ch;Oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Oe.prototype.GetterByBindingType=[Oe.prototype._getValue_direct,Oe.prototype._getValue_array,Oe.prototype._getValue_arrayElement,Oe.prototype._getValue_toArray];Oe.prototype.SetterByBindingTypeAndVersioning=[[Oe.prototype._setValue_direct,Oe.prototype._setValue_direct_setNeedsUpdate,Oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_array,Oe.prototype._setValue_array_setNeedsUpdate,Oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_arrayElement,Oe.prototype._setValue_arrayElement_setNeedsUpdate,Oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_fromArray,Oe.prototype._setValue_fromArray_setNeedsUpdate,Oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];jS=new Float32Array(1),md=new Te,ko=class{constructor(t,e,i=0,s=1/0){this.ray=new zi(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new pr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Zt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return md.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(md),this}intersectObject(t,e=!0,i=[]){return Ph(t,this,i,e),i.sort(gd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,o=t.length;s<o;s++)Ph(t[s],this,i,e);return i.sort(gd),i}};Mr=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=fe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(fe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Ih=class n{static{n.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let o=this.elements;return o[0]=t,o[2]=e,o[1]=i,o[3]=s,this}},xd=new tt,Bo=class extends je{constructor(t=new tt(0,0,1),e=new tt(0,0,0),i=1,s=16776960,o=i*.2,c=o*.2){super(),this.type="ArrowHelper",Ga===void 0&&(Ga=new Fe,Ga.setAttribute("position",new Ne([0,0,0,0,1,0],3)),vh=new vs(.5,1,5,1),vh.translate(0,-.5,0)),this.position.copy(e),this.line=new xs(Ga,new Jn({color:s,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new ve(vh,new In({color:s,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(i,o,c)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{xd.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(xd,e)}}setLength(t,e=t*.2,i=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(i,e,i),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},zo=class extends Zn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186")});function Rp(){let n=null,t=!1,e=null,i=null;function s(o,c){i=n.requestAnimationFrame(s),e(o,c)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function Ug(n){let t=new WeakMap;function e(l,a){let f=l.array,d=l.usage,g=f.byteLength,p=n.createBuffer();n.bindBuffer(a,p),n.bufferData(a,f,d),l.onUploadCallback();let x;if(f instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)x=n.HALF_FLOAT;else if(f instanceof Uint16Array)l.isFloat16BufferAttribute?x=n.HALF_FLOAT:x=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)x=n.SHORT;else if(f instanceof Uint32Array)x=n.UNSIGNED_INT;else if(f instanceof Int32Array)x=n.INT;else if(f instanceof Int8Array)x=n.BYTE;else if(f instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:x,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:g}}function i(l,a,f){let d=a.array,g=a.updateRanges;if(n.bindBuffer(f,l),g.length===0)n.bufferSubData(f,0,d);else{g.sort((x,y)=>x.start-y.start);let p=0;for(let x=1;x<g.length;x++){let y=g[p],b=g[x];b.start<=y.start+y.count+1?y.count=Math.max(y.count,b.start+b.count-y.start):(++p,g[p]=b)}g.length=p+1;for(let x=0,y=g.length;x<y;x++){let b=g[x];n.bufferSubData(f,b.start*d.BYTES_PER_ELEMENT,d,b.start,b.count)}a.clearUpdateRanges()}a.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let a=t.get(l);a&&(n.deleteBuffer(a.buffer),t.delete(l))}function c(l,a){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,a));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,l,a),f.version=l.version}}return{get:s,remove:o,update:c}}function vv(n,t,e,i,s,o){let c=new te(0),l=s===!0?0:1,a,f,d=null,g=0,p=null;function x(A){let C=A.isScene===!0?A.background:null;if(C&&C.isTexture){let S=A.backgroundBlurriness>0;C=t.get(C,S)}return C}function y(A){let C=!1,S=x(A);S===null?v(c,l):S&&S.isColor&&(v(S,1),C=!0);let L=n.xr.getEnvironmentBlendMode();L==="additive"?e.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(n.autoClear||C)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(A,C){let S=x(C);S&&(S.isCubeTexture||S.mapping===Ho)?(f===void 0&&(f=new ve(new Hi(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:ws(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(L,T,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),f.material.uniforms.envMap.value=S,f.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(yv.makeRotationFromEuler(C.backgroundRotation)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(Lp),f.material.toneMapped=xe.getTransfer(S.colorSpace)!==we,(d!==S||g!==S.version||p!==n.toneMapping)&&(f.material.needsUpdate=!0,d=S,g=S.version,p=n.toneMapping),f.layers.enableAll(),A.unshift(f,f.geometry,f.material,0,0,null)):S&&S.isTexture&&(a===void 0&&(a=new ve(new Ro(2,2),new Rn({name:"BackgroundMaterial",uniforms:ws(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(a)),a.material.uniforms.t2D.value=S,a.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,a.material.toneMapped=xe.getTransfer(S.colorSpace)!==we,S.matrixAutoUpdate===!0&&S.updateMatrix(),a.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||g!==S.version||p!==n.toneMapping)&&(a.material.needsUpdate=!0,d=S,g=S.version,p=n.toneMapping),a.layers.enableAll(),A.unshift(a,a.geometry,a.material,0,0,null))}function v(A,C){A.getRGB(pc,iu(n)),e.buffers.color.setClear(pc.r,pc.g,pc.b,C,o)}function _(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0)}return{getClearColor:function(){return c},setClearColor:function(A,C=1){c.set(A),l=C,v(c,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,v(c,l)},render:y,addToRenderList:b,dispose:_}}function _v(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),o=s,c=!1;function l(D,V,H,z,Y){let q=!1,Q=g(D,z,H,V);o!==Q&&(o=Q,f(o.object)),q=x(D,z,H,Y),q&&y(D,z,H,Y),Y!==null&&t.update(Y,n.ELEMENT_ARRAY_BUFFER),(q||c)&&(c=!1,S(D,V,H,z),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function a(){return n.createVertexArray()}function f(D){return n.bindVertexArray(D)}function d(D){return n.deleteVertexArray(D)}function g(D,V,H,z){let Y=z.wireframe===!0,q=i[V.id];q===void 0&&(q={},i[V.id]=q);let Q=D.isInstancedMesh===!0?D.id:0,ht=q[Q];ht===void 0&&(ht={},q[Q]=ht);let j=ht[H.id];j===void 0&&(j={},ht[H.id]=j);let rt=j[Y];return rt===void 0&&(rt=p(a()),j[Y]=rt),rt}function p(D){let V=[],H=[],z=[];for(let Y=0;Y<e;Y++)V[Y]=0,H[Y]=0,z[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:H,attributeDivisors:z,object:D,attributes:{},index:null}}function x(D,V,H,z){let Y=o.attributes,q=V.attributes,Q=0,ht=H.getAttributes();for(let j in ht)if(ht[j].location>=0){let lt=Y[j],Et=q[j];if(Et===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(Et=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(Et=D.instanceColor)),lt===void 0||lt.attribute!==Et||Et&&lt.data!==Et.data)return!0;Q++}return o.attributesNum!==Q||o.index!==z}function y(D,V,H,z){let Y={},q=V.attributes,Q=0,ht=H.getAttributes();for(let j in ht)if(ht[j].location>=0){let lt=q[j];lt===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(lt=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(lt=D.instanceColor));let Et={};Et.attribute=lt,lt&&lt.data&&(Et.data=lt.data),Y[j]=Et,Q++}o.attributes=Y,o.attributesNum=Q,o.index=z}function b(){let D=o.newAttributes;for(let V=0,H=D.length;V<H;V++)D[V]=0}function v(D){_(D,0)}function _(D,V){let H=o.newAttributes,z=o.enabledAttributes,Y=o.attributeDivisors;H[D]=1,z[D]===0&&(n.enableVertexAttribArray(D),z[D]=1),Y[D]!==V&&(n.vertexAttribDivisor(D,V),Y[D]=V)}function A(){let D=o.newAttributes,V=o.enabledAttributes;for(let H=0,z=V.length;H<z;H++)V[H]!==D[H]&&(n.disableVertexAttribArray(H),V[H]=0)}function C(D,V,H,z,Y,q,Q){Q===!0?n.vertexAttribIPointer(D,V,H,Y,q):n.vertexAttribPointer(D,V,H,z,Y,q)}function S(D,V,H,z){b();let Y=z.attributes,q=H.getAttributes(),Q=V.defaultAttributeValues;for(let ht in q){let j=q[ht];if(j.location>=0){let rt=Y[ht];if(rt===void 0&&(ht==="instanceMatrix"&&D.instanceMatrix&&(rt=D.instanceMatrix),ht==="instanceColor"&&D.instanceColor&&(rt=D.instanceColor)),rt!==void 0){let lt=rt.normalized,Et=rt.itemSize,Ft=t.get(rt);if(Ft===void 0)continue;let kt=Ft.buffer,ne=Ft.type,ie=Ft.bytesPerElement,ut=ne===n.INT||ne===n.UNSIGNED_INT||rt.gpuType===Pl;if(rt.isInterleavedBufferAttribute){let gt=rt.data,zt=gt.stride,jt=rt.offset;if(gt.isInstancedInterleavedBuffer){for(let Nt=0;Nt<j.locationSize;Nt++)_(j.location+Nt,gt.meshPerAttribute);D.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Nt=0;Nt<j.locationSize;Nt++)v(j.location+Nt);n.bindBuffer(n.ARRAY_BUFFER,kt);for(let Nt=0;Nt<j.locationSize;Nt++)C(j.location+Nt,Et/j.locationSize,ne,lt,zt*ie,(jt+Et/j.locationSize*Nt)*ie,ut)}else{if(rt.isInstancedBufferAttribute){for(let gt=0;gt<j.locationSize;gt++)_(j.location+gt,rt.meshPerAttribute);D.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let gt=0;gt<j.locationSize;gt++)v(j.location+gt);n.bindBuffer(n.ARRAY_BUFFER,kt);for(let gt=0;gt<j.locationSize;gt++)C(j.location+gt,Et/j.locationSize,ne,lt,Et*ie,Et/j.locationSize*gt*ie,ut)}}else if(Q!==void 0){let lt=Q[ht];if(lt!==void 0)switch(lt.length){case 2:n.vertexAttrib2fv(j.location,lt);break;case 3:n.vertexAttrib3fv(j.location,lt);break;case 4:n.vertexAttrib4fv(j.location,lt);break;default:n.vertexAttrib1fv(j.location,lt)}}}}A()}function L(){O();for(let D in i){let V=i[D];for(let H in V){let z=V[H];for(let Y in z){let q=z[Y];for(let Q in q)d(q[Q].object),delete q[Q];delete z[Y]}}delete i[D]}}function T(D){if(i[D.id]===void 0)return;let V=i[D.id];for(let H in V){let z=V[H];for(let Y in z){let q=z[Y];for(let Q in q)d(q[Q].object),delete q[Q];delete z[Y]}}delete i[D.id]}function P(D){for(let V in i){let H=i[V];for(let z in H){let Y=H[z];if(Y[D.id]===void 0)continue;let q=Y[D.id];for(let Q in q)d(q[Q].object),delete q[Q];delete Y[D.id]}}}function E(D){for(let V in i){let H=i[V],z=D.isInstancedMesh===!0?D.id:0,Y=H[z];if(Y!==void 0){for(let q in Y){let Q=Y[q];for(let ht in Q)d(Q[ht].object),delete Q[ht];delete Y[q]}delete H[z],Object.keys(H).length===0&&delete i[V]}}}function O(){B(),c=!0,o!==s&&(o=s,f(o.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:O,resetDefaultState:B,dispose:L,releaseStatesOfGeometry:T,releaseStatesOfObject:E,releaseStatesOfProgram:P,initAttributes:b,enableAttribute:v,disableUnusedAttributes:A}}function bv(n,t,e){let i;function s(a){i=a}function o(a,f){n.drawArrays(i,a,f),e.update(f,i,1)}function c(a,f,d){d!==0&&(n.drawArraysInstanced(i,a,f,d),e.update(f,i,d))}function l(a,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,f,0,d);let p=0;for(let x=0;x<d;x++)p+=f[x];e.update(p,i,1)}this.setMode=s,this.render=o,this.renderInstances=c,this.renderMultiDraw=l}function Mv(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function c(P){return!(P!==zn&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(P){let E=P===ti&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Mn&&P!==Qn&&!E&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function a(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=e.precision!==void 0?e.precision:"highp",d=a(f);d!==f&&(qt("WebGLRenderer:",f,"not supported, using",d,"instead."),f=d);let g=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&p===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:a,textureFormatReadable:c,textureTypeReadable:l,precision:f,logarithmicDepthBuffer:g,reversedDepthBuffer:p,maxTextures:x,maxVertexTextures:y,maxTextureSize:b,maxCubemapSize:v,maxAttributes:_,maxVertexUniforms:A,maxVaryings:C,maxFragmentUniforms:S,maxSamples:L,samples:T}}function Sv(n){let t=this,e=null,i=0,s=!1,o=!1,c=new An,l=new re,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(g,p){let x=g.length!==0||p||i!==0||s;return s=p,i=g.length,x},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(g,p){e=d(g,p,0)},this.setState=function(g,p,x){let y=g.clippingPlanes,b=g.clipIntersection,v=g.clipShadows,_=n.get(g);if(!s||y===null||y.length===0||o&&!v)o?d(null):f();else{let A=o?0:i,C=A*4,S=_.clippingState||null;a.value=S,S=d(y,p,C,x);for(let L=0;L!==C;++L)S[L]=e[L];_.clippingState=S,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=A}};function f(){a.value!==e&&(a.value=e,a.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(g,p,x,y){let b=g!==null?g.length:0,v=null;if(b!==0){if(v=a.value,y!==!0||v===null){let _=x+b*4,A=p.matrixWorldInverse;l.getNormalMatrix(A),(v===null||v.length<_)&&(v=new Float32Array(_));for(let C=0,S=x;C!==b;++C,S+=4)c.copy(g[C]).applyMatrix4(A,l),c.normal.toArray(v,S),v[S+3]=c.constant}a.value=v,a.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,v}}function Cv(n){let t=[],e=[],i=n,s=n-Cr+1+wv;for(let o=0;o<s;o++){let c=Math.pow(2,i);t.push(c);let l=1/(c-2),a=-l,f=1+l,d=[a,a,f,a,f,f,a,a,f,f,a,f],g=6,p=6,x=3,y=new Float32Array(x*p*g),b=new Float32Array(x*p*g);for(let _=0;_<g;_++){let A=_%3*2/3-1,C=_>2?0:-1,S=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];y.set(S,x*p*_);for(let L=0;L<p;L++){let T=d[L*2]*2-1,P=d[L*2+1]*2-1;_===0?Es.set(1,P,T):_===1?Es.set(-T,1,-P):_===2?Es.set(-T,P,1):_===3?Es.set(-1,P,-T):_===4?Es.set(-T,-1,P):Es.set(T,P,-1),Es.toArray(b,(_*p+L)*x)}}let v=new Fe;v.setAttribute("position",new Le(y,x)),v.setAttribute("outputDirection",new Le(b,x)),e.push(new ve(v,null)),i>Cr&&i--}return{lodMeshes:e,sizeLods:t}}function up(n,t,e){let i=new bn(n,t,e);return i.texture.mapping=Ho,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ar(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Pv(n,t,e){return new Rn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Tv,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:vc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Iv(n,t,e){return new Rn({name:"SphericalGaussianBlur",defines:{SAMPLES:Ev,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:vc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function fp(){return new Rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function dp(){return new Rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function vc(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}function Rv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(p,x=!1){return p==null?null:x?c(p):o(p)}function o(p){if(p&&p.isTexture){let x=p.mapping;if(x===Tl||x===Al)if(t.has(p)){let y=t.get(p).texture;return l(y,p.mapping)}else{let y=p.image;if(y&&y.height>0){let b=new xc(y.height);return b.fromEquirectangularTexture(n,p),t.set(p,b),p.addEventListener("dispose",f),l(b.texture,p.mapping)}else return null}}return p}function c(p){if(p&&p.isTexture){let x=p.mapping,y=x===Tl||x===Al,b=x===Ji||x===Ms;if(y||b){let v=e.get(p),_=v!==void 0?v.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==_)return i===null&&(i=new gc(n)),v=y?i.fromEquirectangular(p,v):i.fromCubemap(p,v),v.texture.pmremVersion=p.pmremVersion,e.set(p,v),v.texture;if(v!==void 0)return v.texture;{let A=p.image;return y&&A&&A.height>0||b&&A&&a(A)?(i===null&&(i=new gc(n)),v=y?i.fromEquirectangular(p):i.fromCubemap(p),v.texture.pmremVersion=p.pmremVersion,e.set(p,v),p.addEventListener("dispose",d),v.texture):null}}}return p}function l(p,x){return x===Tl?p.mapping=Ji:x===Al&&(p.mapping=Ms),p}function a(p){let x=0,y=6;for(let b=0;b<y;b++)p[b]!==void 0&&x++;return x===y}function f(p){let x=p.target;x.removeEventListener("dispose",f);let y=t.get(x);y!==void 0&&(t.delete(x),y.dispose())}function d(p){let x=p.target;x.removeEventListener("dispose",d);let y=e.get(x);y!==void 0&&(e.delete(x),y.dispose())}function g(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:g}}function Lv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ms("WebGLRenderer: "+i+" extension not supported."),s}}}function Nv(n,t,e,i){let s={},o=new WeakMap;function c(g){let p=g.target;p.index!==null&&t.remove(p.index);for(let y in p.attributes)t.remove(p.attributes[y]);p.removeEventListener("dispose",c),delete s[p.id];let x=o.get(p);x&&(t.remove(x),o.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(g,p){return s[p.id]===!0||(p.addEventListener("dispose",c),s[p.id]=!0,e.memory.geometries++),p}function a(g){let p=g.attributes;for(let x in p)t.update(p[x],n.ARRAY_BUFFER)}function f(g){let p=[],x=g.index,y=g.attributes.position,b=0;if(y===void 0)return;if(x!==null){let A=x.array;b=x.version;for(let C=0,S=A.length;C<S;C+=3){let L=A[C+0],T=A[C+1],P=A[C+2];p.push(L,T,T,P,P,L)}}else{let A=y.array;b=y.version;for(let C=0,S=A.length/3-1;C<S;C+=3){let L=C+0,T=C+1,P=C+2;p.push(L,T,T,P,P,L)}}let v=new(y.count>=65535?bo:_o)(p,1);v.version=b;let _=o.get(g);_&&t.remove(_),o.set(g,v)}function d(g){let p=o.get(g);if(p){let x=g.index;x!==null&&p.version<x.version&&f(g)}else f(g);return o.get(g)}return{get:l,update:a,getWireframeAttribute:d}}function Dv(n,t,e){let i;function s(g){i=g}let o,c;function l(g){o=g.type,c=g.bytesPerElement}function a(g,p){n.drawElements(i,p,o,g*c),e.update(p,i,1)}function f(g,p,x){x!==0&&(n.drawElementsInstanced(i,p,o,g*c,x),e.update(p,i,x))}function d(g,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,o,g,0,x);let b=0;for(let v=0;v<x;v++)b+=p[v];e.update(b,i,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=f,this.renderMultiDraw=d}function Ov(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,c,l){switch(e.calls++,c){case n.TRIANGLES:e.triangles+=l*(o/3);break;case n.LINES:e.lines+=l*(o/2);break;case n.LINE_STRIP:e.lines+=l*(o-1);break;case n.LINE_LOOP:e.lines+=l*o;break;case n.POINTS:e.points+=l*o;break;default:Zt("WebGLInfo: Unknown draw mode:",c);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Fv(n,t,e){let i=new WeakMap,s=new ke;function o(c,l,a){let f=c.morphTargetInfluences,d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,g=d!==void 0?d.length:0,p=i.get(l);if(p===void 0||p.count!==g){let O=function(){P.dispose(),i.delete(l),l.removeEventListener("dispose",O)};p!==void 0&&p.texture.dispose();let x=l.morphAttributes.position!==void 0,y=l.morphAttributes.normal!==void 0,b=l.morphAttributes.color!==void 0,v=l.morphAttributes.position||[],_=l.morphAttributes.normal||[],A=l.morphAttributes.color||[],C=0;x===!0&&(C=1),y===!0&&(C=2),b===!0&&(C=3);let S=l.attributes.position.count*C,L=1;S>t.maxTextureSize&&(L=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let T=new Float32Array(S*L*4*g),P=new yo(T,S,L,g);P.type=Qn,P.needsUpdate=!0;let E=C*4;for(let B=0;B<g;B++){let D=v[B],V=_[B],H=A[B],z=S*L*4*B;for(let Y=0;Y<D.count;Y++){let q=Y*E;x===!0&&(s.fromBufferAttribute(D,Y),T[z+q+0]=s.x,T[z+q+1]=s.y,T[z+q+2]=s.z,T[z+q+3]=0),y===!0&&(s.fromBufferAttribute(V,Y),T[z+q+4]=s.x,T[z+q+5]=s.y,T[z+q+6]=s.z,T[z+q+7]=0),b===!0&&(s.fromBufferAttribute(H,Y),T[z+q+8]=s.x,T[z+q+9]=s.y,T[z+q+10]=s.z,T[z+q+11]=H.itemSize===4?s.w:1)}}p={count:g,texture:P,size:new Wt(S,L)},i.set(l,p),l.addEventListener("dispose",O)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",c.morphTexture,e);else{let x=0;for(let b=0;b<f.length;b++)x+=f[b];let y=l.morphTargetsRelative?1:1-x;a.getUniforms().setValue(n,"morphTargetBaseInfluence",y),a.getUniforms().setValue(n,"morphTargetInfluences",f)}a.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),a.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:o}}function Uv(n,t,e,i,s){let o=new WeakMap;function c(f){let d=s.render.frame,g=f.geometry,p=t.get(f,g);if(o.get(p)!==d&&(t.update(p),o.set(p,d)),f.isInstancedMesh&&(f.hasEventListener("dispose",a)===!1&&f.addEventListener("dispose",a),o.get(f)!==d&&(e.update(f.instanceMatrix,n.ARRAY_BUFFER),f.instanceColor!==null&&e.update(f.instanceColor,n.ARRAY_BUFFER),o.set(f,d))),f.isSkinnedMesh){let x=f.skeleton;o.get(x)!==d&&(x.update(),o.set(x,d))}return p}function l(){o=new WeakMap}function a(f){let d=f.target;d.removeEventListener("dispose",a),i.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:c,dispose:l}}function Bv(n,t,e,i,s,o){let c=new bn(t,e,{type:n,depthBuffer:s,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,f=new Fe;f.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Ne([0,2,0,0,2,0],2));let d=new hl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),g=new ve(f,d),p=new _r(-1,1,1,-1,0,1),x=null,y=null,b=!1,v,_=null,A=[],C=!1;this.setSize=function(S,L){c.setSize(S,L),l!==null&&l.setSize(S,L),a!==null&&a.setSize(S,L);for(let T=0;T<A.length;T++){let P=A[T];P.setSize&&P.setSize(S,L)}},this.setEffects=function(S){A=S,C=A.length>0&&A[0].isRenderPass===!0;let L=c.width,T=c.height;A.length>0&&l===null&&(l=new bn(L,T,{type:ti,depthBuffer:!1,stencilBuffer:!1}),a=new bn(L,T,{type:ti,depthBuffer:!1,stencilBuffer:!1}));for(let P=0;P<A.length;P++){let E=A[P];E.setSize&&E.setSize(L,T)}},this.begin=function(S,L){if(b||S.toneMapping===jn&&A.length===0)return!1;if(_=L,L!==null){let T=L.width,P=L.height;(c.width!==T||c.height!==P)&&this.setSize(T,P)}return C===!1&&S.setRenderTarget(c),v=S.toneMapping,S.toneMapping=jn,!0},this.hasRenderPass=function(){return C},this.end=function(S,L){S.toneMapping=v,b=!0;let T=c,P=l;for(let E=0;E<A.length;E++){let O=A[E];O.enabled!==!1&&(O.render(S,P,T,L),O.needsSwap!==!1&&(T=P,P=P===l?a:l))}if(x!==S.outputColorSpace||y!==S.toneMapping){x=S.outputColorSpace,y=S.toneMapping,d.defines={},xe.getTransfer(x)===we&&(d.defines.SRGB_TRANSFER="");let E=kv[y];E&&(d.defines[E]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=T.texture,S.setRenderTarget(_),S.render(g,p),_=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){c.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),f.dispose(),d.dispose()}}function Ir(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,o=pp[s];if(o===void 0&&(o=new Float32Array(s),pp[s]=o),t!==0){i.toArray(o,0);for(let c=1,l=0;c!==t;++c)l+=e,n[c].toArray(o,l)}return o}function Ke(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Qe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function _c(n,t){let e=mp[t];e===void 0&&(e=new Int32Array(t),mp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function zv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Vv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2fv(this.addr,t),Qe(e,t)}}function Hv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;n.uniform3fv(this.addr,t),Qe(e,t)}}function Gv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4fv(this.addr,t),Qe(e,t)}}function Xv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(Ke(e,i))return;yp.set(i),n.uniformMatrix2fv(this.addr,!1,yp),Qe(e,i)}}function Wv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(Ke(e,i))return;xp.set(i),n.uniformMatrix3fv(this.addr,!1,xp),Qe(e,i)}}function Yv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(Ke(e,i))return;gp.set(i),n.uniformMatrix4fv(this.addr,!1,gp),Qe(e,i)}}function $v(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function qv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2iv(this.addr,t),Qe(e,t)}}function Zv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;n.uniform3iv(this.addr,t),Qe(e,t)}}function Jv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4iv(this.addr,t),Qe(e,t)}}function jv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Kv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2uiv(this.addr,t),Qe(e,t)}}function Qv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;n.uniform3uiv(this.addr,t),Qe(e,t)}}function t_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4uiv(this.addr,t),Qe(e,t)}}function e_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(pu.compareFunction=e.isReversedDepthBuffer()?dc:fc,o=pu):o=Np,e.setTexture2D(t||o,s)}function n_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Op,s)}function i_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Fp,s)}function s_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Dp,s)}function r_(n){switch(n){case 5126:return zv;case 35664:return Vv;case 35665:return Hv;case 35666:return Gv;case 35674:return Xv;case 35675:return Wv;case 35676:return Yv;case 5124:case 35670:return $v;case 35667:case 35671:return qv;case 35668:case 35672:return Zv;case 35669:case 35673:return Jv;case 5125:return jv;case 36294:return Kv;case 36295:return Qv;case 36296:return t_;case 35678:case 36198:case 36298:case 36306:case 35682:return e_;case 35679:case 36299:case 36307:return n_;case 35680:case 36300:case 36308:case 36293:return i_;case 36289:case 36303:case 36311:case 36292:return s_}}function o_(n,t){n.uniform1fv(this.addr,t)}function a_(n,t){let e=Ir(t,this.size,2);n.uniform2fv(this.addr,e)}function l_(n,t){let e=Ir(t,this.size,3);n.uniform3fv(this.addr,e)}function c_(n,t){let e=Ir(t,this.size,4);n.uniform4fv(this.addr,e)}function h_(n,t){let e=Ir(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function u_(n,t){let e=Ir(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function f_(n,t){let e=Ir(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function d_(n,t){n.uniform1iv(this.addr,t)}function p_(n,t){n.uniform2iv(this.addr,t)}function m_(n,t){n.uniform3iv(this.addr,t)}function g_(n,t){n.uniform4iv(this.addr,t)}function x_(n,t){n.uniform1uiv(this.addr,t)}function y_(n,t){n.uniform2uiv(this.addr,t)}function v_(n,t){n.uniform3uiv(this.addr,t)}function __(n,t){n.uniform4uiv(this.addr,t)}function b_(n,t,e){let i=this.cache,s=t.length,o=_c(e,s);Ke(i,o)||(n.uniform1iv(this.addr,o),Qe(i,o));let c;this.type===n.SAMPLER_2D_SHADOW?c=pu:c=Np;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||c,o[l])}function M_(n,t,e){let i=this.cache,s=t.length,o=_c(e,s);Ke(i,o)||(n.uniform1iv(this.addr,o),Qe(i,o));for(let c=0;c!==s;++c)e.setTexture3D(t[c]||Op,o[c])}function S_(n,t,e){let i=this.cache,s=t.length,o=_c(e,s);Ke(i,o)||(n.uniform1iv(this.addr,o),Qe(i,o));for(let c=0;c!==s;++c)e.setTextureCube(t[c]||Fp,o[c])}function w_(n,t,e){let i=this.cache,s=t.length,o=_c(e,s);Ke(i,o)||(n.uniform1iv(this.addr,o),Qe(i,o));for(let c=0;c!==s;++c)e.setTexture2DArray(t[c]||Dp,o[c])}function E_(n){switch(n){case 5126:return o_;case 35664:return a_;case 35665:return l_;case 35666:return c_;case 35674:return h_;case 35675:return u_;case 35676:return f_;case 5124:case 35670:return d_;case 35667:case 35671:return p_;case 35668:case 35672:return m_;case 35669:case 35673:return g_;case 5125:return x_;case 36294:return y_;case 36295:return v_;case 36296:return __;case 35678:case 36198:case 36298:case 36306:case 35682:return b_;case 35679:case 36299:case 36307:return M_;case 35680:case 36300:case 36308:case 36293:return S_;case 36289:case 36303:case 36311:case 36292:return w_}}function vp(n,t){n.seq.push(t),n.map[t.id]=t}function T_(n,t,e){let i=n.name,s=i.length;for(fu.lastIndex=0;;){let o=fu.exec(i),c=fu.lastIndex,l=o[1],a=o[2]==="]",f=o[3];if(a&&(l=l|0),f===void 0||f==="["&&c+2===s){vp(e,f===void 0?new mu(l,n,t):new gu(l,n,t));break}else{let g=e.map[l];g===void 0&&(g=new xu(l),vp(e,g)),e=g}}}function _p(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}function P_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let c=s;c<o;c++){let l=c+1;i.push(`${l===t?">":" "} ${l}: ${e[c]}`)}return i.join(`
`)}function I_(n){xe._getMatrix(bp,xe.workingColorSpace,n);let t=`mat3( ${bp.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(n)){case mo:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Mp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),o=(n.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";let c=/ERROR: 0:(\d+)/.exec(o);if(c){let l=parseInt(c[1]);return e.toUpperCase()+`

`+o+`

`+P_(n.getShaderSource(t),l)}else return o}function R_(n,t){let e=I_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function N_(n,t){let e=L_[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function D_(){xe.getLuminanceCoefficients(mc);let n=mc.x.toFixed(4),t=mc.y.toFixed(4),e=mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ko).join(`
`)}function F_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function U_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let o=n.getActiveAttrib(t,s),c=o.name,l=1;o.type===n.FLOAT_MAT2&&(l=2),o.type===n.FLOAT_MAT3&&(l=3),o.type===n.FLOAT_MAT4&&(l=4),e[c]={type:o.type,location:n.getAttribLocation(t,c),locationSize:l}}return e}function Ko(n){return n!==""}function Sp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function wp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function yu(n){return n.replace(k_,z_)}function z_(n,t){let e=ae[t];if(e===void 0){let i=B_.get(t);if(i!==void 0)e=ae[i],qt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return yu(e)}function Ep(n){return n.replace(V_,H_)}function H_(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Tp(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function X_(n){return G_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Y_(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":W_[n.envMapMode]||"ENVMAP_TYPE_CUBE"}function q_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":$_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function J_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Z_[n.combine]||"ENVMAP_BLENDING_NONE"}function j_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function K_(n,t,e,i){let s=n.getContext(),o=e.defines,c=e.vertexShader,l=e.fragmentShader,a=X_(e),f=Y_(e),d=q_(e),g=J_(e),p=j_(e),x=O_(e),y=F_(o),b=s.createProgram(),v,_,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(Ko).join(`
`),v.length>0&&(v+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(Ko).join(`
`),_.length>0&&(_+=`
`)):(v=[Tp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ko).join(`
`),_=[Tp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",e.envMap?"#define "+g:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==jn?"#define TONE_MAPPING":"",e.toneMapping!==jn?ae.tonemapping_pars_fragment:"",e.toneMapping!==jn?N_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,R_("linearToOutputTexel",e.outputColorSpace),D_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ko).join(`
`)),c=yu(c),c=Sp(c,e),c=wp(c,e),l=yu(l),l=Sp(l,e),l=wp(l,e),c=Ep(c),l=Ep(l),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,v=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,_=["#define varying in",e.glslVersion===tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let C=A+v+c,S=A+_+l,L=_p(s,s.VERTEX_SHADER,C),T=_p(s,s.FRAGMENT_SHADER,S);s.attachShader(b,L),s.attachShader(b,T),e.index0AttributeName!==void 0?s.bindAttribLocation(b,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function P(D){if(n.debug.checkShaderErrors){let V=s.getProgramInfoLog(b)||"",H=s.getShaderInfoLog(L)||"",z=s.getShaderInfoLog(T)||"",Y=V.trim(),q=H.trim(),Q=z.trim(),ht=!0,j=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(ht=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,b,L,T);else{let rt=Mp(s,L,"vertex"),lt=Mp(s,T,"fragment");Zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+Y+`
`+rt+`
`+lt)}else Y!==""?qt("WebGLProgram: Program Info Log:",Y):(q===""||Q==="")&&(j=!1);j&&(D.diagnostics={runnable:ht,programLog:Y,vertexShader:{log:q,prefix:v},fragmentShader:{log:Q,prefix:_}})}s.deleteShader(L),s.deleteShader(T),E=new Pr(s,b),O=U_(s,b)}let E;this.getUniforms=function(){return E===void 0&&P(this),E};let O;this.getAttributes=function(){return O===void 0&&P(this),O};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(b,A_)),B},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=C_++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=L,this.fragmentShader=T,this}function tb(n){return n===Qi||n===qo||n===Zo}function eb(n,t,e,i,s,o){let c=new pr,l=new vu,a=new Set,f=[],d=new Map,g=i.logarithmicDepthBuffer,p=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(E){return a.add(E),E===0?"uv":`uv${E}`}function b(E,O,B,D,V,H){let z=D.fog,Y=V.geometry,q=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?D.environment:null,Q=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,ht=t.get(E.envMap||q,Q),j=ht&&ht.mapping===Ho?ht.image.height:null,rt=x[E.type];E.precision!==null&&(p=i.getMaxPrecision(E.precision),p!==E.precision&&qt("WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));let lt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Et=lt!==void 0?lt.length:0,Ft=0;Y.morphAttributes.position!==void 0&&(Ft=1),Y.morphAttributes.normal!==void 0&&(Ft=2),Y.morphAttributes.color!==void 0&&(Ft=3);let kt,ne,ie,ut;if(rt){let Se=pi[rt];kt=Se.vertexShader,ne=Se.fragmentShader}else{kt=E.vertexShader,ne=E.fragmentShader;let Se=l.getVertexShaderStage(E),me=l.getFragmentShaderStage(E);l.update(E,Se,me),ie=Se.id,ut=me.id}let gt=n.getRenderTarget(),zt=n.state.buffers.depth.getReversed(),jt=V.isInstancedMesh===!0,Nt=V.isBatchedMesh===!0,oe=!!E.map,ze=!!E.matcap,le=!!ht,de=!!E.aoMap,Me=!!E.lightMap,ue=!!E.bumpMap&&E.wireframe===!1,Ce=!!E.normalMap,Ge=!!E.displacementMap,$e=!!E.emissiveMap,Pe=!!E.metalnessMap,Ue=!!E.roughnessMap,et=E.anisotropy>0,He=E.clearcoat>0,pe=E.dispersion>0,W=E.retroreflectivity>0,R=E.iridescence>0,st=E.sheen>0,ct=E.transmission>0,ft=et&&!!E.anisotropyMap,Tt=He&&!!E.clearcoatMap,Ct=He&&!!E.clearcoatNormalMap,dt=He&&!!E.clearcoatRoughnessMap,_t=R&&!!E.iridescenceMap,Rt=R&&!!E.iridescenceThicknessMap,Vt=st&&!!E.sheenColorMap,Lt=st&&!!E.sheenRoughnessMap,Pt=!!E.specularMap,Ht=!!E.specularColorMap,Yt=!!E.specularIntensityMap,ee=ct&&!!E.transmissionMap,U=ct&&!!E.thicknessMap,It=!!E.gradientMap,xt=!!E.alphaMap,At=E.alphaTest>0,Dt=!!E.alphaHash,bt=!!E.extensions,Gt=jn;E.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(Gt=n.toneMapping);let Bt={shaderID:rt,shaderType:E.type,shaderName:E.name,vertexShader:kt,fragmentShader:ne,defines:E.defines,customVertexShaderID:ie,customFragmentShaderID:ut,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:Nt,batchingColor:Nt&&V._colorsTexture!==null,instancing:jt,instancingColor:jt&&V.instanceColor!==null,instancingMorph:jt&&V.morphTexture!==null,outputColorSpace:gt===null?n.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:oe,matcap:ze,envMap:le,envMapMode:le&&ht.mapping,envMapCubeUVHeight:j,aoMap:de,lightMap:Me,bumpMap:ue,normalMap:Ce,displacementMap:Ge,emissiveMap:$e,normalMapObjectSpace:Ce&&E.normalMapType===Gd,normalMapTangentSpace:Ce&&E.normalMapType===uc,packedNormalMap:Ce&&E.normalMapType===uc&&tb(E.normalMap.format),metalnessMap:Pe,roughnessMap:Ue,anisotropy:et,anisotropyMap:ft,clearcoat:He,clearcoatMap:Tt,clearcoatNormalMap:Ct,clearcoatRoughnessMap:dt,dispersion:pe,retroreflection:W,iridescence:R,iridescenceMap:_t,iridescenceThicknessMap:Rt,sheen:st,sheenColorMap:Vt,sheenRoughnessMap:Lt,specularMap:Pt,specularColorMap:Ht,specularIntensityMap:Yt,transmission:ct,transmissionMap:ee,thicknessMap:U,gradientMap:It,opaque:E.transparent===!1&&E.blending===wr&&E.alphaToCoverage===!1,alphaMap:xt,alphaTest:At,alphaHash:Dt,combine:E.combine,mapUv:oe&&y(E.map.channel),aoMapUv:de&&y(E.aoMap.channel),lightMapUv:Me&&y(E.lightMap.channel),bumpMapUv:ue&&y(E.bumpMap.channel),normalMapUv:Ce&&y(E.normalMap.channel),displacementMapUv:Ge&&y(E.displacementMap.channel),emissiveMapUv:$e&&y(E.emissiveMap.channel),metalnessMapUv:Pe&&y(E.metalnessMap.channel),roughnessMapUv:Ue&&y(E.roughnessMap.channel),anisotropyMapUv:ft&&y(E.anisotropyMap.channel),clearcoatMapUv:Tt&&y(E.clearcoatMap.channel),clearcoatNormalMapUv:Ct&&y(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&y(E.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&y(E.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&y(E.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&y(E.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&y(E.sheenRoughnessMap.channel),specularMapUv:Pt&&y(E.specularMap.channel),specularColorMapUv:Ht&&y(E.specularColorMap.channel),specularIntensityMapUv:Yt&&y(E.specularIntensityMap.channel),transmissionMapUv:ee&&y(E.transmissionMap.channel),thicknessMapUv:U&&y(E.thicknessMap.channel),alphaMapUv:xt&&y(E.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Ce||et),vertexNormals:!!Y.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!Y.attributes.uv&&(oe||xt),fog:!!z,useFog:E.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||Y.attributes.normal===void 0&&Ce===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:zt,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:Y.attributes.position!==void 0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Ft,numSunLights:O.sun.length,numDirLights:O.directional.length,numPointLights:O.point.length,numSpotLights:O.spot.length,numSpotLightMaps:O.spotLightMap.length,numRectAreaLights:O.rectArea.length,numHemiLights:O.hemi.length,numSunLightShadows:O.sunShadowMap.length,numDirLightShadows:O.directionalShadowMap.length,numPointLightShadows:O.pointShadowMap.length,numSpotLightShadows:O.spotShadowMap.length,numSpotLightShadowsWithMaps:O.numSpotLightShadowsWithMaps,numLightProbes:O.numLightProbes,numLightProbeGrids:H.length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:Gt,decodeVideoTexture:oe&&E.map.isVideoTexture===!0&&xe.getTransfer(E.map.colorSpace)===we,decodeVideoTextureEmissive:$e&&E.emissiveMap.isVideoTexture===!0&&xe.getTransfer(E.emissiveMap.colorSpace)===we,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===un,flipSided:E.side===yn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:bt&&E.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bt&&E.extensions.multiDraw===!0||Nt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Bt.vertexUv1s=a.has(1),Bt.vertexUv2s=a.has(2),Bt.vertexUv3s=a.has(3),a.clear(),Bt}function v(E){let O=[];if(E.shaderID?O.push(E.shaderID):(O.push(E.customVertexShaderID),O.push(E.customFragmentShaderID)),E.defines!==void 0)for(let B in E.defines)O.push(B),O.push(E.defines[B]);return E.isRawShaderMaterial===!1&&(_(O,E),A(O,E),O.push(n.outputColorSpace)),O.push(E.customProgramCacheKey),O.join()}function _(E,O){E.push(O.precision),E.push(O.outputColorSpace),E.push(O.envMapMode),E.push(O.envMapCubeUVHeight),E.push(O.mapUv),E.push(O.alphaMapUv),E.push(O.lightMapUv),E.push(O.aoMapUv),E.push(O.bumpMapUv),E.push(O.normalMapUv),E.push(O.displacementMapUv),E.push(O.emissiveMapUv),E.push(O.metalnessMapUv),E.push(O.roughnessMapUv),E.push(O.anisotropyMapUv),E.push(O.clearcoatMapUv),E.push(O.clearcoatNormalMapUv),E.push(O.clearcoatRoughnessMapUv),E.push(O.iridescenceMapUv),E.push(O.iridescenceThicknessMapUv),E.push(O.sheenColorMapUv),E.push(O.sheenRoughnessMapUv),E.push(O.specularMapUv),E.push(O.specularColorMapUv),E.push(O.specularIntensityMapUv),E.push(O.transmissionMapUv),E.push(O.thicknessMapUv),E.push(O.combine),E.push(O.fogExp2),E.push(O.sizeAttenuation),E.push(O.morphTargetsCount),E.push(O.morphAttributeCount),E.push(O.numSunLights),E.push(O.numDirLights),E.push(O.numPointLights),E.push(O.numSpotLights),E.push(O.numSpotLightMaps),E.push(O.numHemiLights),E.push(O.numRectAreaLights),E.push(O.numSunLightShadows),E.push(O.numDirLightShadows),E.push(O.numPointLightShadows),E.push(O.numSpotLightShadows),E.push(O.numSpotLightShadowsWithMaps),E.push(O.numLightProbes),E.push(O.shadowMapType),E.push(O.toneMapping),E.push(O.numClippingPlanes),E.push(O.numClipIntersection),E.push(O.depthPacking)}function A(E,O){c.disableAll(),O.instancing&&c.enable(0),O.instancingColor&&c.enable(1),O.instancingMorph&&c.enable(2),O.matcap&&c.enable(3),O.envMap&&c.enable(4),O.normalMapObjectSpace&&c.enable(5),O.normalMapTangentSpace&&c.enable(6),O.clearcoat&&c.enable(7),O.iridescence&&c.enable(8),O.alphaTest&&c.enable(9),O.vertexColors&&c.enable(10),O.vertexAlphas&&c.enable(11),O.vertexUv1s&&c.enable(12),O.vertexUv2s&&c.enable(13),O.vertexUv3s&&c.enable(14),O.vertexTangents&&c.enable(15),O.anisotropy&&c.enable(16),O.alphaHash&&c.enable(17),O.batching&&c.enable(18),O.dispersion&&c.enable(19),O.retroreflection&&c.enable(24),O.batchingColor&&c.enable(20),O.gradientMap&&c.enable(21),O.packedNormalMap&&c.enable(22),O.vertexNormals&&c.enable(23),E.push(c.mask),c.disableAll(),O.fog&&c.enable(0),O.useFog&&c.enable(1),O.flatShading&&c.enable(2),O.logarithmicDepthBuffer&&c.enable(3),O.reversedDepthBuffer&&c.enable(4),O.skinning&&c.enable(5),O.morphTargets&&c.enable(6),O.morphNormals&&c.enable(7),O.morphColors&&c.enable(8),O.premultipliedAlpha&&c.enable(9),O.shadowMapEnabled&&c.enable(10),O.doubleSided&&c.enable(11),O.flipSided&&c.enable(12),O.useDepthPacking&&c.enable(13),O.dithering&&c.enable(14),O.transmission&&c.enable(15),O.sheen&&c.enable(16),O.opaque&&c.enable(17),O.pointsUvs&&c.enable(18),O.decodeVideoTexture&&c.enable(19),O.decodeVideoTextureEmissive&&c.enable(20),O.alphaToCoverage&&c.enable(21),O.numLightProbeGrids>0&&c.enable(22),O.hasPositionAttribute&&c.enable(23),E.push(c.mask)}function C(E){let O=x[E.type],B;if(O){let D=pi[O];B=ap.clone(D.uniforms)}else B=E.uniforms;return B}function S(E,O){let B=d.get(O);return B!==void 0?++B.usedTimes:(B=new K_(n,O,E,s),f.push(B),d.set(O,B)),B}function L(E){if(--E.usedTimes===0){let O=f.indexOf(E);f[O]=f[f.length-1],f.pop(),d.delete(E.cacheKey),E.destroy()}}function T(E){l.remove(E)}function P(){l.dispose()}return{getParameters:b,getProgramCacheKey:v,getUniforms:C,acquireProgram:S,releaseProgram:L,releaseShaderCache:T,programs:f,dispose:P}}function nb(){let n=new WeakMap;function t(c){return n.has(c)}function e(c){let l=n.get(c);return l===void 0&&(l={},n.set(c,l)),l}function i(c){n.delete(c)}function s(c,l,a){n.get(c)[l]=a}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function ib(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Ap(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Cp(){let n=[],t=0,e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function c(p){let x=0;return p.isInstancedMesh&&(x+=2),p.isSkinnedMesh&&(x+=1),x}function l(p,x,y,b,v,_){let A=n[t];return A===void 0?(A={id:p.id,object:p,geometry:x,material:y,materialVariant:c(p),groupOrder:b,renderOrder:p.renderOrder,z:v,group:_},n[t]=A):(A.id=p.id,A.object=p,A.geometry=x,A.material=y,A.materialVariant=c(p),A.groupOrder=b,A.renderOrder=p.renderOrder,A.z=v,A.group=_),t++,A}function a(p,x,y,b,v,_,A){A.reversedDepth===!0&&(v=-v);let C=l(p,x,y,b,v,_);y.transmission>0?i.push(C):y.transparent===!0?s.push(C):e.push(C)}function f(p,x,y,b,v,_){let A=l(p,x,y,b,v,_);y.transmission>0?i.unshift(A):y.transparent===!0?s.unshift(A):e.unshift(A)}function d(p,x){e.length>1&&e.sort(p||ib),i.length>1&&i.sort(x||Ap),s.length>1&&s.sort(x||Ap)}function g(){for(let p=t,x=n.length;p<x;p++){let y=n[p];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:a,unshift:f,finish:g,sort:d}}function sb(){let n=new WeakMap;function t(i,s){let o=n.get(i),c;return o===void 0?(c=new Cp,n.set(i,[c])):s>=o.length?(c=new Cp,o.push(c)):c=o[s],c}function e(){n=new WeakMap}return{get:t,dispose:e}}function rb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new tt,color:new te};break;case"SpotLight":e={position:new tt,direction:new tt,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new tt,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new tt,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new tt,halfWidth:new tt,halfHeight:new tt};break}return n[t.id]=e,e}}}function ob(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}function lb(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function cb(n){let t=new rb,e=ob(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)i.probe.push(new tt);let s=new tt,o=new Te,c=new Te;function l(f){let d=0,g=0,p=0;for(let V=0;V<9;V++)i.probe[V].set(0,0,0);let x=0,y=0,b=0,v=0,_=0,A=0,C=0,S=0,L=0,T=0,P=0,E=0,O=0,B=0;f.sort(lb);for(let V=0,H=f.length;V<H;V++){let z=f[V],Y=z.color,q=z.intensity,Q=z.distance,ht=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===Qi?ht=z.shadow.map.texture:ht=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)d+=Y.r*q,g+=Y.g*q,p+=Y.b*q;else if(z.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(z.sh.coefficients[j],q);B++}else if(z.isSunLight){let j=t.get(z);if(j.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let rt=z.shadow,lt=e.get(z);lt.shadowIntensity=rt.intensity,lt.shadowBias=rt.bias,lt.shadowNormalBias=rt.normalBias,lt.shadowRadius=rt.radius,lt.shadowMapSize.copy(rt.mapSize).multiply(rt.getFrameExtents()),i.sunShadow[y]=lt,i.sunShadowMap[y]=ht;let Et=rt.getViewportCount();for(let Ft=0;Ft<Et;Ft++)i.sunShadowMatrix[b+Ft]=rt.getMatrix(Ft),i.sunShadowCascade[b+Ft]=rt._cascadeData[Ft];b+=Et,y++}i.sun[x]=j,x++}else if(z.isDirectionalLight){let j=t.get(z);if(j.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let rt=z.shadow,lt=e.get(z);lt.shadowIntensity=rt.intensity,lt.shadowBias=rt.bias,lt.shadowNormalBias=rt.normalBias,lt.shadowRadius=rt.radius,lt.shadowMapSize=rt.mapSize,i.directionalShadow[v]=lt,i.directionalShadowMap[v]=ht,i.directionalShadowMatrix[v]=z.shadow.matrix,L++}i.directional[v]=j,v++}else if(z.isSpotLight){let j=t.get(z);j.position.setFromMatrixPosition(z.matrixWorld),j.color.copy(Y).multiplyScalar(q),j.distance=Q,j.coneCos=Math.cos(z.angle),j.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),j.decay=z.decay,i.spot[A]=j;let rt=z.shadow;if(z.map&&(i.spotLightMap[E]=z.map,E++,rt.updateMatrices(z),z.castShadow&&O++),i.spotLightMatrix[A]=rt.matrix,z.castShadow){let lt=e.get(z);lt.shadowIntensity=rt.intensity,lt.shadowBias=rt.bias,lt.shadowNormalBias=rt.normalBias,lt.shadowRadius=rt.radius,lt.shadowMapSize=rt.mapSize,i.spotShadow[A]=lt,i.spotShadowMap[A]=ht,P++}A++}else if(z.isRectAreaLight){let j=t.get(z);j.color.copy(Y).multiplyScalar(q),j.halfWidth.set(z.width*.5,0,0),j.halfHeight.set(0,z.height*.5,0),i.rectArea[C]=j,C++}else if(z.isPointLight){let j=t.get(z);if(j.color.copy(z.color).multiplyScalar(z.intensity),j.distance=z.distance,j.decay=z.decay,z.castShadow){let rt=z.shadow,lt=e.get(z);lt.shadowIntensity=rt.intensity,lt.shadowBias=rt.bias,lt.shadowNormalBias=rt.normalBias,lt.shadowRadius=rt.radius,lt.shadowMapSize=rt.mapSize,lt.shadowCameraNear=rt.camera.near,lt.shadowCameraFar=rt.camera.far,i.pointShadow[_]=lt,i.pointShadowMap[_]=ht,i.pointShadowMatrix[_]=z.shadow.matrix,T++}i.point[_]=j,_++}else if(z.isHemisphereLight){let j=t.get(z);j.skyColor.copy(z.color).multiplyScalar(q),j.groundColor.copy(z.groundColor).multiplyScalar(q),i.hemi[S]=j,S++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ot.LTC_FLOAT_1,i.rectAreaLTC2=Ot.LTC_FLOAT_2):(i.rectAreaLTC1=Ot.LTC_HALF_1,i.rectAreaLTC2=Ot.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=g,i.ambient[2]=p;let D=i.hash;(D.sunLength!==x||D.directionalLength!==v||D.pointLength!==_||D.spotLength!==A||D.rectAreaLength!==C||D.hemiLength!==S||D.numSunShadows!==y||D.numDirectionalShadows!==L||D.numPointShadows!==T||D.numSpotShadows!==P||D.numSpotMaps!==E||D.numLightProbes!==B)&&(i.sun.length=x,i.directional.length=v,i.spot.length=A,i.rectArea.length=C,i.point.length=_,i.hemi.length=S,i.sunShadow.length=y,i.sunShadowMap.length=y,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=L,i.directionalShadowMap.length=L,i.directionalShadowMatrix.length=L,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=P,i.spotShadowMap.length=P,i.spotLightMatrix.length=P+E-O,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=O,i.numLightProbes=B,D.sunLength=x,D.directionalLength=v,D.pointLength=_,D.spotLength=A,D.rectAreaLength=C,D.hemiLength=S,D.numSunShadows=y,D.numDirectionalShadows=L,D.numPointShadows=T,D.numSpotShadows=P,D.numSpotMaps=E,D.numLightProbes=B,i.version=ab++)}function a(f,d){let g=0,p=0,x=0,y=0,b=0,v=0,_=d.matrixWorldInverse;for(let A=0,C=f.length;A<C;A++){let S=f[A];if(S.isSunLight){let L=i.sun[g];L.direction.setFromMatrixPosition(S.matrixWorld),L.direction.transformDirection(_),g++}else if(S.isDirectionalLight){let L=i.directional[p];L.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(_),p++}else if(S.isSpotLight){let L=i.spot[y];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(_),L.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(_),y++}else if(S.isRectAreaLight){let L=i.rectArea[b];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(_),c.identity(),o.copy(S.matrixWorld),o.premultiply(_),c.extractRotation(o),L.halfWidth.set(S.width*.5,0,0),L.halfHeight.set(0,S.height*.5,0),L.halfWidth.applyMatrix4(c),L.halfHeight.applyMatrix4(c),b++}else if(S.isPointLight){let L=i.point[x];L.position.setFromMatrixPosition(S.matrixWorld),L.position.applyMatrix4(_),x++}else if(S.isHemisphereLight){let L=i.hemi[v];L.direction.setFromMatrixPosition(S.matrixWorld),L.direction.transformDirection(_),v++}}}return{setup:l,setupView:a,state:i}}function Pp(n){let t=new cb(n),e=[],i=[],s=[];function o(p){g.camera=p,e.length=0,i.length=0,s.length=0}function c(p){e.push(p)}function l(p){i.push(p)}function a(p){s.push(p)}function f(){t.setup(e)}function d(p){t.setupView(e,p)}let g={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:g,setupLights:f,setupLightsView:d,pushLight:c,pushShadow:l,pushLightProbeGrid:a}}function hb(n){let t=new WeakMap;function e(s,o=0){let c=t.get(s),l;return c===void 0?(l=new Pp(n),t.set(s,[l])):o>=c.length?(l=new Pp(n),c.push(l)):l=c[o],l}function i(){t=new WeakMap}return{get:e,dispose:i}}function mb(n,t,e){let i=new xr,s=new Wt,o=new Wt,c=new ke,l=new ul,a=new fl,f={},d=e.maxTextureSize,g={[Zi]:yn,[yn]:Zi,[un]:un},p=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:ub,fragmentShader:fb}),x=p.clone();x.defines.HORIZONTAL_PASS=1;let y=new Fe;y.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ve(y,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vo;let _=this.type;this.render=function(T,P,E){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||T.length===0)return;this.type===_d&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vo);let O=n.getRenderTarget(),B=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),V=n.state;V.setBlending(fi),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let H=_!==this.type;H&&P.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(Y=>Y.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,Y=T.length;z<Y;z++){let q=T[z],Q=q.shadow;if(Q===void 0){qt("WebGLShadowMap:",q,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let ht=Q.getFrameExtents();s.multiply(ht),o.copy(Q.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(o.x=Math.floor(d/ht.x),s.x=o.x*ht.x,Q.mapSize.x=o.x),s.y>d&&(o.y=Math.floor(d/ht.y),s.y=o.y*ht.y,Q.mapSize.y=o.y));let j=n.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=j,Q.map===null||H===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===Sr){if(q.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new bn(s.x,s.y,{format:Qi,type:ti,minFilter:on,magFilter:on,generateMipmaps:!1}),Q.map.texture.name=q.name+".shadowMap",Q.map.depthTexture=new Vi(s.x,s.y,Qn),Q.map.depthTexture.name=q.name+".shadowMapDepth",Q.map.depthTexture.format=hi,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=nn,Q.map.depthTexture.magFilter=nn}else q.isPointLight?(Q.map=new xc(s.x),Q.map.depthTexture=new cl(s.x,Kn)):(Q.map=new bn(s.x,s.y),Q.map.depthTexture=new Vi(s.x,s.y,Kn)),Q.map.depthTexture.name=q.name+".shadowMap",Q.map.depthTexture.format=hi,this.type===Vo?(Q.map.depthTexture.compareFunction=j?dc:fc,Q.map.depthTexture.minFilter=on,Q.map.depthTexture.magFilter=on):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=nn,Q.map.depthTexture.magFilter=nn);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==s.x||Q.map.height!==s.y)&&Q.map.setSize(s.x,s.y);let rt=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();q.isPointLight!==!0&&Q.updateMatrices(q,E);for(let lt=0;lt<rt;lt++){let Et=Q.getCamera(lt);if(q.isPointLight){let Ft=Q.camera,kt=Q.matrix,ne=q.distance||Ft.far;ne!==Ft.far&&(Ft.far=ne,Ft.updateProjectionMatrix()),jo.setFromMatrixPosition(q.matrixWorld),Ft.position.copy(jo),du.copy(Ft.position),du.add(db[lt]),Ft.up.copy(pb[lt]),Ft.lookAt(du),Ft.updateMatrixWorld(),kt.makeTranslation(-jo.x,-jo.y,-jo.z),Ip.multiplyMatrices(Ft.projectionMatrix,Ft.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(Ip,Ft.coordinateSystem,Ft.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)n.setRenderTarget(Q.map,lt),n.clear();else{lt===0&&(n.setRenderTarget(Q.map),n.clear());let Ft=Q.getViewport(lt);c.set(o.x*Ft.x,o.y*Ft.y,o.x*Ft.z,o.y*Ft.w),V.viewport(c)}i=Q.getFrustum(lt),S(P,E,Et,q,this.type)}Q.isPointLightShadow!==!0&&this.type===Sr&&A(Q,E),Q.needsUpdate=!1}_=this.type,v.needsUpdate=!1,n.setRenderTarget(O,B,D)};function A(T,P){let E=t.update(b);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,x.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,x.needsUpdate=!0),T.mapPass===null?T.mapPass=new bn(s.x,s.y,{format:Qi,type:ti}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),p.uniforms.shadow_pass.value=T.map.depthTexture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(P,null,E,p,b,null),x.uniforms.shadow_pass.value=T.mapPass.texture,x.uniforms.resolution.value.set(T.map.width,T.map.height),x.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(P,null,E,x,b,null)}function C(T,P,E,O){let B=null,D=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)B=D;else if(B=E.isPointLight===!0?a:l,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let V=B.uuid,H=P.uuid,z=f[V];z===void 0&&(z={},f[V]=z);let Y=z[H];Y===void 0&&(Y=B.clone(),z[H]=Y,P.addEventListener("dispose",L)),B=Y}if(B.visible=P.visible,B.wireframe=P.wireframe,O===Sr?B.side=P.shadowSide!==null?P.shadowSide:P.side:B.side=P.shadowSide!==null?P.shadowSide:g[P.side],B.alphaMap=P.alphaMap,B.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,B.map=P.map,B.clipShadows=P.clipShadows,B.clippingPlanes=P.clippingPlanes,B.clipIntersection=P.clipIntersection,B.displacementMap=P.displacementMap,B.displacementScale=P.displacementScale,B.displacementBias=P.displacementBias,B.wireframeLinewidth=P.wireframeLinewidth,B.linewidth=P.linewidth,E.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let V=n.properties.get(B);V.light=E}return B}function S(T,P,E,O,B){if(T.visible===!1)return;if(T.layers.test(P.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&B===Sr)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let H=t.update(T),z=T.material;if(Array.isArray(z)){let Y=H.groups;for(let q=0,Q=Y.length;q<Q;q++){let ht=Y[q],j=z[ht.materialIndex];if(j&&j.visible){let rt=C(T,j,O,B);T.onBeforeShadow(n,T,P,E,H,rt,ht),n.renderBufferDirect(E,null,H,rt,T,ht),T.onAfterShadow(n,T,P,E,H,rt,ht)}}}else if(z.visible){let Y=C(T,z,O,B);T.onBeforeShadow(n,T,P,E,H,Y,null),n.renderBufferDirect(E,null,H,Y,T,null),T.onAfterShadow(n,T,P,E,H,Y,null)}}let V=T.children;for(let H=0,z=V.length;H<z;H++)S(V[H],P,E,O,B)}function L(T){T.target.removeEventListener("dispose",L);for(let E in f){let O=f[E],B=T.target.uuid;B in O&&(O[B].dispose(),delete O[B])}}}function gb(n,t){function e(){let U=!1,It=new ke,xt=null,At=new ke(0,0,0,0);return{setMask:function(Dt){xt!==Dt&&!U&&(n.colorMask(Dt,Dt,Dt,Dt),xt=Dt)},setLocked:function(Dt){U=Dt},setClear:function(Dt,bt,Gt,Bt,Se){Se===!0&&(Dt*=Bt,bt*=Bt,Gt*=Bt),It.set(Dt,bt,Gt,Bt),At.equals(It)===!1&&(n.clearColor(Dt,bt,Gt,Bt),At.copy(It))},reset:function(){U=!1,xt=null,At.set(-1,0,0,0)}}}function i(){let U=!1,It=!1,xt=null,At=null,Dt=null;return{setReversed:function(bt){if(It!==bt){let Gt=t.get("EXT_clip_control");bt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),It=bt;let Bt=Dt;Dt=null,this.setClear(Bt)}},getReversed:function(){return It},setTest:function(bt){bt?gt(n.DEPTH_TEST):zt(n.DEPTH_TEST)},setMask:function(bt){xt!==bt&&!U&&(n.depthMask(bt),xt=bt)},setFunc:function(bt){if(It&&(bt=tp[bt]),At!==bt){switch(bt){case Ya:n.depthFunc(n.NEVER);break;case $a:n.depthFunc(n.ALWAYS);break;case qa:n.depthFunc(n.LESS);break;case cr:n.depthFunc(n.LEQUAL);break;case Za:n.depthFunc(n.EQUAL);break;case Ja:n.depthFunc(n.GEQUAL);break;case ja:n.depthFunc(n.GREATER);break;case Ka:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}At=bt}},setLocked:function(bt){U=bt},setClear:function(bt){Dt!==bt&&(Dt=bt,It&&(bt=1-bt),n.clearDepth(bt))},reset:function(){U=!1,xt=null,At=null,Dt=null,It=!1}}}function s(){let U=!1,It=null,xt=null,At=null,Dt=null,bt=null,Gt=null,Bt=null,Se=null;return{setTest:function(me){U||(me?gt(n.STENCIL_TEST):zt(n.STENCIL_TEST))},setMask:function(me){It!==me&&!U&&(n.stencilMask(me),It=me)},setFunc:function(me,Je,dn){(xt!==me||At!==Je||Dt!==dn)&&(n.stencilFunc(me,Je,dn),xt=me,At=Je,Dt=dn)},setOp:function(me,Je,dn){(bt!==me||Gt!==Je||Bt!==dn)&&(n.stencilOp(me,Je,dn),bt=me,Gt=Je,Bt=dn)},setLocked:function(me){U=me},setClear:function(me){Se!==me&&(n.clearStencil(me),Se=me)},reset:function(){U=!1,It=null,xt=null,At=null,Dt=null,bt=null,Gt=null,Bt=null,Se=null}}}let o=new e,c=new i,l=new s,a=new WeakMap,f=new WeakMap,d={},g={},p={},x=new WeakMap,y=[],b=null,v=!1,_=null,A=null,C=null,S=null,L=null,T=null,P=null,E=new te(0,0,0),O=0,B=!1,D=null,V=null,H=null,z=null,Y=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,ht=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(j)[1]),Q=ht>=1):j.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),Q=ht>=2);let rt=null,lt={},Et=n.getParameter(n.SCISSOR_BOX),Ft=n.getParameter(n.VIEWPORT),kt=new ke().fromArray(Et),ne=new ke().fromArray(Ft);function ie(U,It,xt,At){let Dt=new Uint8Array(4),bt=n.createTexture();n.bindTexture(U,bt),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Gt=0;Gt<xt;Gt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(It,0,n.RGBA,1,1,At,0,n.RGBA,n.UNSIGNED_BYTE,Dt):n.texImage2D(It+Gt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Dt);return bt}let ut={};ut[n.TEXTURE_2D]=ie(n.TEXTURE_2D,n.TEXTURE_2D,1),ut[n.TEXTURE_CUBE_MAP]=ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[n.TEXTURE_2D_ARRAY]=ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ut[n.TEXTURE_3D]=ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),c.setClear(1),l.setClear(0),gt(n.DEPTH_TEST),c.setFunc(cr),ue(!1),Ce(Rh),gt(n.CULL_FACE),de(fi);function gt(U){d[U]!==!0&&(n.enable(U),d[U]=!0)}function zt(U){d[U]!==!1&&(n.disable(U),d[U]=!1)}function jt(U,It){return p[U]!==It?(n.bindFramebuffer(U,It),p[U]=It,U===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=It),U===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=It),!0):!1}function Nt(U,It){let xt=y,At=!1;if(U){xt=x.get(It),xt===void 0&&(xt=[],x.set(It,xt));let Dt=U.textures;if(xt.length!==Dt.length||xt[0]!==n.COLOR_ATTACHMENT0){for(let bt=0,Gt=Dt.length;bt<Gt;bt++)xt[bt]=n.COLOR_ATTACHMENT0+bt;xt.length=Dt.length,At=!0}}else xt[0]!==n.BACK&&(xt[0]=n.BACK,At=!0);At&&n.drawBuffers(xt)}function oe(U){return b!==U?(n.useProgram(U),b=U,!0):!1}let ze={[bs]:n.FUNC_ADD,[Md]:n.FUNC_SUBTRACT,[Sd]:n.FUNC_REVERSE_SUBTRACT};ze[wd]=n.MIN,ze[Ed]=n.MAX;let le={[Td]:n.ZERO,[Ad]:n.ONE,[Cd]:n.SRC_COLOR,[Oh]:n.SRC_ALPHA,[Dd]:n.SRC_ALPHA_SATURATE,[Ld]:n.DST_COLOR,[Id]:n.DST_ALPHA,[Pd]:n.ONE_MINUS_SRC_COLOR,[Fh]:n.ONE_MINUS_SRC_ALPHA,[Nd]:n.ONE_MINUS_DST_COLOR,[Rd]:n.ONE_MINUS_DST_ALPHA,[Od]:n.CONSTANT_COLOR,[Fd]:n.ONE_MINUS_CONSTANT_COLOR,[Ud]:n.CONSTANT_ALPHA,[kd]:n.ONE_MINUS_CONSTANT_ALPHA};function de(U,It,xt,At,Dt,bt,Gt,Bt,Se,me){if(U===fi){v===!0&&(zt(n.BLEND),v=!1);return}if(v===!1&&(gt(n.BLEND),v=!0),U!==bd){if(U!==_||me!==B){if((A!==bs||L!==bs)&&(n.blendEquation(n.FUNC_ADD),A=bs,L=bs),me)switch(U){case wr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lh:n.blendFunc(n.ONE,n.ONE);break;case Nh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Dh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Zt("WebGLState: Invalid blending: ",U);break}else switch(U){case wr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Nh:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dh:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",U);break}C=null,S=null,T=null,P=null,E.set(0,0,0),O=0,_=U,B=me}return}Dt=Dt||It,bt=bt||xt,Gt=Gt||At,(It!==A||Dt!==L)&&(n.blendEquationSeparate(ze[It],ze[Dt]),A=It,L=Dt),(xt!==C||At!==S||bt!==T||Gt!==P)&&(n.blendFuncSeparate(le[xt],le[At],le[bt],le[Gt]),C=xt,S=At,T=bt,P=Gt),(Bt.equals(E)===!1||Se!==O)&&(n.blendColor(Bt.r,Bt.g,Bt.b,Se),E.copy(Bt),O=Se),_=U,B=!1}function Me(U,It){U.side===un?zt(n.CULL_FACE):gt(n.CULL_FACE);let xt=U.side===yn;It&&(xt=!xt),ue(xt),U.blending===wr&&U.transparent===!1?de(fi):de(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),c.setFunc(U.depthFunc),c.setTest(U.depthTest),c.setMask(U.depthWrite),o.setMask(U.colorWrite);let At=U.stencilWrite;l.setTest(At),At&&(l.setMask(U.stencilWriteMask),l.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),l.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),$e(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?gt(n.SAMPLE_ALPHA_TO_COVERAGE):zt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ue(U){D!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),D=U)}function Ce(U){U!==yd?(gt(n.CULL_FACE),U!==V&&(U===Rh?n.cullFace(n.BACK):U===vd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):zt(n.CULL_FACE),V=U}function Ge(U){U!==H&&(Q&&n.lineWidth(U),H=U)}function $e(U,It,xt){U?(gt(n.POLYGON_OFFSET_FILL),(z!==It||Y!==xt)&&(z=It,Y=xt,c.getReversed()&&(It=-It),n.polygonOffset(It,xt))):zt(n.POLYGON_OFFSET_FILL)}function Pe(U){U?gt(n.SCISSOR_TEST):zt(n.SCISSOR_TEST)}function Ue(U){U===void 0&&(U=n.TEXTURE0+q-1),rt!==U&&(n.activeTexture(U),rt=U)}function et(U,It,xt){xt===void 0&&(rt===null?xt=n.TEXTURE0+q-1:xt=rt);let At=lt[xt];At===void 0&&(At={type:void 0,texture:void 0},lt[xt]=At),(At.type!==U||At.texture!==It)&&(rt!==xt&&(n.activeTexture(xt),rt=xt),n.bindTexture(U,It||ut[U]),At.type=U,At.texture=It)}function He(){let U=lt[rt];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function pe(){try{n.compressedTexImage2D(...arguments)}catch(U){Zt("WebGLState:",U)}}function W(){try{n.compressedTexImage3D(...arguments)}catch(U){Zt("WebGLState:",U)}}function R(){try{n.texSubImage2D(...arguments)}catch(U){Zt("WebGLState:",U)}}function st(){try{n.texSubImage3D(...arguments)}catch(U){Zt("WebGLState:",U)}}function ct(){try{n.compressedTexSubImage2D(...arguments)}catch(U){Zt("WebGLState:",U)}}function ft(){try{n.compressedTexSubImage3D(...arguments)}catch(U){Zt("WebGLState:",U)}}function Tt(){try{n.texStorage2D(...arguments)}catch(U){Zt("WebGLState:",U)}}function Ct(){try{n.texStorage3D(...arguments)}catch(U){Zt("WebGLState:",U)}}function dt(){try{n.texImage2D(...arguments)}catch(U){Zt("WebGLState:",U)}}function _t(){try{n.texImage3D(...arguments)}catch(U){Zt("WebGLState:",U)}}function Rt(U){return g[U]!==void 0?g[U]:n.getParameter(U)}function Vt(U,It){g[U]!==It&&(n.pixelStorei(U,It),g[U]=It)}function Lt(U){kt.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),kt.copy(U))}function Pt(U){ne.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),ne.copy(U))}function Ht(U,It){let xt=f.get(It);xt===void 0&&(xt=new WeakMap,f.set(It,xt));let At=xt.get(U);At===void 0&&(At=n.getUniformBlockIndex(It,U.name),xt.set(U,At))}function Yt(U,It){let At=f.get(It).get(U);a.get(It)!==At&&(n.uniformBlockBinding(It,At,U.__bindingPointIndex),a.set(It,At))}function ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),c.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},g={},rt=null,lt={},p={},x=new WeakMap,y=[],b=null,v=!1,_=null,A=null,C=null,S=null,L=null,T=null,P=null,E=new te(0,0,0),O=0,B=!1,D=null,V=null,H=null,z=null,Y=null,kt.set(0,0,n.canvas.width,n.canvas.height),ne.set(0,0,n.canvas.width,n.canvas.height),o.reset(),c.reset(),l.reset()}return{buffers:{color:o,depth:c,stencil:l},enable:gt,disable:zt,bindFramebuffer:jt,drawBuffers:Nt,useProgram:oe,setBlending:de,setMaterial:Me,setFlipSided:ue,setCullFace:Ce,setLineWidth:Ge,setPolygonOffset:$e,setScissorTest:Pe,activeTexture:Ue,bindTexture:et,unbindTexture:He,compressedTexImage2D:pe,compressedTexImage3D:W,texImage2D:dt,texImage3D:_t,pixelStorei:Vt,getParameter:Rt,updateUBOMapping:Ht,uniformBlockBinding:Yt,texStorage2D:Tt,texStorage3D:Ct,texSubImage2D:R,texSubImage3D:st,compressedTexSubImage2D:ct,compressedTexSubImage3D:ft,scissor:Lt,viewport:Pt,reset:ee}}function xb(n,t,e,i,s,o,c){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new Wt,d=new WeakMap,g=new Set,p,x=new WeakMap,y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(W,R){return y?new OffscreenCanvas(W,R):go("canvas")}function v(W,R,st){let ct=1,ft=pe(W);if((ft.width>st||ft.height>st)&&(ct=st/Math.max(ft.width,ft.height)),ct<1)if(typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&W instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&W instanceof ImageBitmap||typeof VideoFrame<"u"&&W instanceof VideoFrame){let Tt=Math.floor(ct*ft.width),Ct=Math.floor(ct*ft.height);p===void 0&&(p=b(Tt,Ct));let dt=R?b(Tt,Ct):p;return dt.width=Tt,dt.height=Ct,dt.getContext("2d").drawImage(W,0,0,Tt,Ct),qt("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+Tt+"x"+Ct+")."),dt}else return"data"in W&&qt("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),W;return W}function _(W){return W.generateMipmaps}function A(W){n.generateMipmap(W)}function C(W){return W.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:W.isWebGL3DRenderTarget?n.TEXTURE_3D:W.isWebGLArrayRenderTarget||W.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(W,R,st,ct,ft,Tt=!1){if(W!==null){if(n[W]!==void 0)return n[W];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+W+"'")}let Ct;ct&&(Ct=t.get("EXT_texture_norm16"),Ct||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=R;if(R===n.RED&&(st===n.FLOAT&&(dt=n.R32F),st===n.HALF_FLOAT&&(dt=n.R16F),st===n.UNSIGNED_BYTE&&(dt=n.R8),st===n.UNSIGNED_SHORT&&Ct&&(dt=Ct.R16_EXT),st===n.SHORT&&Ct&&(dt=Ct.R16_SNORM_EXT)),R===n.RED_INTEGER&&(st===n.UNSIGNED_BYTE&&(dt=n.R8UI),st===n.UNSIGNED_SHORT&&(dt=n.R16UI),st===n.UNSIGNED_INT&&(dt=n.R32UI),st===n.BYTE&&(dt=n.R8I),st===n.SHORT&&(dt=n.R16I),st===n.INT&&(dt=n.R32I)),R===n.RG&&(st===n.FLOAT&&(dt=n.RG32F),st===n.HALF_FLOAT&&(dt=n.RG16F),st===n.UNSIGNED_BYTE&&(dt=n.RG8),st===n.UNSIGNED_SHORT&&Ct&&(dt=Ct.RG16_EXT),st===n.SHORT&&Ct&&(dt=Ct.RG16_SNORM_EXT)),R===n.RG_INTEGER&&(st===n.UNSIGNED_BYTE&&(dt=n.RG8UI),st===n.UNSIGNED_SHORT&&(dt=n.RG16UI),st===n.UNSIGNED_INT&&(dt=n.RG32UI),st===n.BYTE&&(dt=n.RG8I),st===n.SHORT&&(dt=n.RG16I),st===n.INT&&(dt=n.RG32I)),R===n.RGB_INTEGER&&(st===n.UNSIGNED_BYTE&&(dt=n.RGB8UI),st===n.UNSIGNED_SHORT&&(dt=n.RGB16UI),st===n.UNSIGNED_INT&&(dt=n.RGB32UI),st===n.BYTE&&(dt=n.RGB8I),st===n.SHORT&&(dt=n.RGB16I),st===n.INT&&(dt=n.RGB32I)),R===n.RGBA_INTEGER&&(st===n.UNSIGNED_BYTE&&(dt=n.RGBA8UI),st===n.UNSIGNED_SHORT&&(dt=n.RGBA16UI),st===n.UNSIGNED_INT&&(dt=n.RGBA32UI),st===n.BYTE&&(dt=n.RGBA8I),st===n.SHORT&&(dt=n.RGBA16I),st===n.INT&&(dt=n.RGBA32I)),R===n.RGB&&(st===n.UNSIGNED_SHORT&&Ct&&(dt=Ct.RGB16_EXT),st===n.SHORT&&Ct&&(dt=Ct.RGB16_SNORM_EXT),st===n.UNSIGNED_INT_5_9_9_9_REV&&(dt=n.RGB9_E5),st===n.UNSIGNED_INT_10F_11F_11F_REV&&(dt=n.R11F_G11F_B10F)),R===n.RGBA){let _t=Tt?mo:xe.getTransfer(ft);st===n.FLOAT&&(dt=n.RGBA32F),st===n.HALF_FLOAT&&(dt=n.RGBA16F),st===n.UNSIGNED_BYTE&&(dt=_t===we?n.SRGB8_ALPHA8:n.RGBA8),st===n.UNSIGNED_SHORT&&Ct&&(dt=Ct.RGBA16_EXT),st===n.SHORT&&Ct&&(dt=Ct.RGBA16_SNORM_EXT),st===n.UNSIGNED_SHORT_4_4_4_4&&(dt=n.RGBA4),st===n.UNSIGNED_SHORT_5_5_5_1&&(dt=n.RGB5_A1)}return(dt===n.R16F||dt===n.R32F||dt===n.RG16F||dt===n.RG32F||dt===n.RGBA16F||dt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function L(W,R){let st;return W?R===null||R===Kn||R===Tr?st=n.DEPTH24_STENCIL8:R===Qn?st=n.DEPTH32F_STENCIL8:R===Er&&(st=n.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Kn||R===Tr?st=n.DEPTH_COMPONENT24:R===Qn?st=n.DEPTH_COMPONENT32F:R===Er&&(st=n.DEPTH_COMPONENT16),st}function T(W,R){return _(W)===!0||W.isFramebufferTexture&&W.minFilter!==nn&&W.minFilter!==on?Math.log2(Math.max(R.width,R.height))+1:W.mipmaps!==void 0&&W.mipmaps.length>0?W.mipmaps.length:W.isCompressedTexture&&Array.isArray(W.image)?R.mipmaps.length:1}function P(W){let R=W.target;R.removeEventListener("dispose",P),O(R),R.isVideoTexture&&d.delete(R),R.isHTMLTexture&&g.delete(R)}function E(W){let R=W.target;R.removeEventListener("dispose",E),D(R)}function O(W){let R=i.get(W);if(R.__webglInit===void 0)return;let st=W.source,ct=x.get(st);if(ct){let ft=ct[R.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&B(W),Object.keys(ct).length===0&&x.delete(st)}i.remove(W)}function B(W){let R=i.get(W);n.deleteTexture(R.__webglTexture);let st=W.source,ct=x.get(st);delete ct[R.__cacheKey],c.memory.textures--}function D(W){let R=i.get(W);if(W.depthTexture&&(W.depthTexture.dispose(),i.remove(W.depthTexture)),W.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(R.__webglFramebuffer[ct]))for(let ft=0;ft<R.__webglFramebuffer[ct].length;ft++)n.deleteFramebuffer(R.__webglFramebuffer[ct][ft]);else n.deleteFramebuffer(R.__webglFramebuffer[ct]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[ct])}else{if(Array.isArray(R.__webglFramebuffer))for(let ct=0;ct<R.__webglFramebuffer.length;ct++)n.deleteFramebuffer(R.__webglFramebuffer[ct]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ct=0;ct<R.__webglColorRenderbuffer.length;ct++)R.__webglColorRenderbuffer[ct]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[ct]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let st=W.textures;for(let ct=0,ft=st.length;ct<ft;ct++){let Tt=i.get(st[ct]);Tt.__webglTexture&&(n.deleteTexture(Tt.__webglTexture),c.memory.textures--),i.remove(st[ct])}i.remove(W)}let V=0;function H(){V=0}function z(){return V}function Y(W){V=W}function q(){let W=V;return W>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(W+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,W}function Q(W){let R=[];return R.push(W.wrapS),R.push(W.wrapT),R.push(W.wrapR||0),R.push(W.magFilter),R.push(W.minFilter),R.push(W.anisotropy),R.push(W.internalFormat),R.push(W.format),R.push(W.type),R.push(W.generateMipmaps),R.push(W.premultiplyAlpha),R.push(W.flipY),R.push(W.unpackAlignment),R.push(W.colorSpace),R.join()}function ht(W,R){let st=i.get(W);if(W.isVideoTexture&&et(W),W.isRenderTargetTexture===!1&&W.isExternalTexture!==!0&&W.version>0&&st.__version!==W.version){let ct=W.image;if(ct===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{zt(st,W,R);return}}else W.isExternalTexture&&(st.__webglTexture=W.sourceTexture?W.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,st.__webglTexture,n.TEXTURE0+R)}function j(W,R){let st=i.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&st.__version!==W.version){zt(st,W,R);return}else W.isExternalTexture&&(st.__webglTexture=W.sourceTexture?W.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,st.__webglTexture,n.TEXTURE0+R)}function rt(W,R){let st=i.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&st.__version!==W.version){zt(st,W,R);return}e.bindTexture(n.TEXTURE_3D,st.__webglTexture,n.TEXTURE0+R)}function lt(W,R){let st=i.get(W);if(W.isCubeDepthTexture!==!0&&W.version>0&&st.__version!==W.version){jt(st,W,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture,n.TEXTURE0+R)}let Et={[Qa]:n.REPEAT,[ci]:n.CLAMP_TO_EDGE,[tl]:n.MIRRORED_REPEAT},Ft={[nn]:n.NEAREST,[Vd]:n.NEAREST_MIPMAP_NEAREST,[Go]:n.NEAREST_MIPMAP_LINEAR,[on]:n.LINEAR,[Cl]:n.LINEAR_MIPMAP_NEAREST,[ji]:n.LINEAR_MIPMAP_LINEAR},kt={[Wd]:n.NEVER,[Jd]:n.ALWAYS,[Yd]:n.LESS,[fc]:n.LEQUAL,[$d]:n.EQUAL,[dc]:n.GEQUAL,[qd]:n.GREATER,[Zd]:n.NOTEQUAL};function ne(W,R){if(R.type===Qn&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===on||R.magFilter===Cl||R.magFilter===Go||R.magFilter===ji||R.minFilter===on||R.minFilter===Cl||R.minFilter===Go||R.minFilter===ji)&&qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(W,n.TEXTURE_WRAP_S,Et[R.wrapS]),n.texParameteri(W,n.TEXTURE_WRAP_T,Et[R.wrapT]),(W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY)&&n.texParameteri(W,n.TEXTURE_WRAP_R,Et[R.wrapR]),n.texParameteri(W,n.TEXTURE_MAG_FILTER,Ft[R.magFilter]),n.texParameteri(W,n.TEXTURE_MIN_FILTER,Ft[R.minFilter]),R.compareFunction&&(n.texParameteri(W,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(W,n.TEXTURE_COMPARE_FUNC,kt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===nn||R.minFilter!==Go&&R.minFilter!==ji||R.type===Qn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");n.texParameterf(W,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function ie(W,R){let st=!1;W.__webglInit===void 0&&(W.__webglInit=!0,R.addEventListener("dispose",P));let ct=R.source,ft=x.get(ct);ft===void 0&&(ft={},x.set(ct,ft));let Tt=Q(R);if(Tt!==W.__cacheKey){ft[Tt]===void 0&&(ft[Tt]={texture:n.createTexture(),usedTimes:0},c.memory.textures++,st=!0),ft[Tt].usedTimes++;let Ct=ft[W.__cacheKey];Ct!==void 0&&(ft[W.__cacheKey].usedTimes--,Ct.usedTimes===0&&B(R)),W.__cacheKey=Tt,W.__webglTexture=ft[Tt].texture}return st}function ut(W,R,st){return Math.floor(Math.floor(W/st)/R)}function gt(W,R,st,ct){let Tt=W.updateRanges;if(Tt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,st,ct,R.data);else{Tt.sort((Vt,Lt)=>Vt.start-Lt.start);let Ct=0;for(let Vt=1;Vt<Tt.length;Vt++){let Lt=Tt[Ct],Pt=Tt[Vt],Ht=Lt.start+Lt.count,Yt=ut(Pt.start,R.width,4),ee=ut(Lt.start,R.width,4);Pt.start<=Ht+1&&Yt===ee&&ut(Pt.start+Pt.count-1,R.width,4)===Yt?Lt.count=Math.max(Lt.count,Pt.start+Pt.count-Lt.start):(++Ct,Tt[Ct]=Pt)}Tt.length=Ct+1;let dt=e.getParameter(n.UNPACK_ROW_LENGTH),_t=e.getParameter(n.UNPACK_SKIP_PIXELS),Rt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let Vt=0,Lt=Tt.length;Vt<Lt;Vt++){let Pt=Tt[Vt],Ht=Math.floor(Pt.start/4),Yt=Math.ceil(Pt.count/4),ee=Ht%R.width,U=Math.floor(Ht/R.width),It=Yt,xt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),e.pixelStorei(n.UNPACK_SKIP_ROWS,U),e.texSubImage2D(n.TEXTURE_2D,0,ee,U,It,xt,st,ct,R.data)}W.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,dt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(n.UNPACK_SKIP_ROWS,Rt)}}function zt(W,R,st){let ct=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ct=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ct=n.TEXTURE_3D);let ft=ie(W,R),Tt=R.source;e.bindTexture(ct,W.__webglTexture,n.TEXTURE0+st);let Ct=i.get(Tt);if(Tt.version!==Ct.__version||ft===!0){if(e.activeTexture(n.TEXTURE0+st),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let xt=xe.getPrimaries(xe.workingColorSpace),At=R.colorSpace===Ai?null:xe.getPrimaries(R.colorSpace),Dt=R.colorSpace===Ai||xt===At?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment);let _t=v(R.image,!1,s.maxTextureSize);_t=He(R,_t);let Rt=o.convert(R.format,R.colorSpace),Vt=o.convert(R.type),Lt=S(R.internalFormat,Rt,Vt,R.normalized,R.colorSpace,R.isVideoTexture);ne(ct,R);let Pt,Ht=R.mipmaps,Yt=R.isVideoTexture!==!0,ee=Ct.__version===void 0||ft===!0,U=Tt.dataReady,It=T(R,_t);if(R.isDepthTexture)Lt=L(R.format===Ki,R.type),ee&&(Yt?e.texStorage2D(n.TEXTURE_2D,1,Lt,_t.width,_t.height):e.texImage2D(n.TEXTURE_2D,0,Lt,_t.width,_t.height,0,Rt,Vt,null));else if(R.isDataTexture)if(Ht.length>0){Yt&&ee&&e.texStorage2D(n.TEXTURE_2D,It,Lt,Ht[0].width,Ht[0].height);for(let xt=0,At=Ht.length;xt<At;xt++)Pt=Ht[xt],Yt?U&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,Pt.width,Pt.height,Rt,Vt,Pt.data):e.texImage2D(n.TEXTURE_2D,xt,Lt,Pt.width,Pt.height,0,Rt,Vt,Pt.data);R.generateMipmaps=!1}else Yt?(ee&&e.texStorage2D(n.TEXTURE_2D,It,Lt,_t.width,_t.height),U&&gt(R,_t,Rt,Vt)):e.texImage2D(n.TEXTURE_2D,0,Lt,_t.width,_t.height,0,Rt,Vt,_t.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Yt&&ee&&e.texStorage3D(n.TEXTURE_2D_ARRAY,It,Lt,Ht[0].width,Ht[0].height,_t.depth);for(let xt=0,At=Ht.length;xt<At;xt++)if(Pt=Ht[xt],R.format!==zn)if(Rt!==null)if(Yt){if(U)if(R.layerUpdates.size>0){let Dt=ou(Pt.width,Pt.height,R.format,R.type);for(let bt of R.layerUpdates){let Gt=Pt.data.subarray(bt*Dt/Pt.data.BYTES_PER_ELEMENT,(bt+1)*Dt/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,bt,Pt.width,Pt.height,1,Rt,Gt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,Pt.width,Pt.height,_t.depth,Rt,Pt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,xt,Lt,Pt.width,Pt.height,_t.depth,0,Pt.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?U&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,Pt.width,Pt.height,_t.depth,Rt,Vt,Pt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,xt,Lt,Pt.width,Pt.height,_t.depth,0,Rt,Vt,Pt.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Yt&&ee&&e.texStorage2D(n.TEXTURE_2D,It,Lt,Ht[0].width,Ht[0].height);for(let xt=0,At=Ht.length;xt<At;xt++)Pt=Ht[xt],R.format!==zn?Rt!==null?Yt?U&&e.compressedTexSubImage2D(n.TEXTURE_2D,xt,0,0,Pt.width,Pt.height,Rt,Pt.data):e.compressedTexImage2D(n.TEXTURE_2D,xt,Lt,Pt.width,Pt.height,0,Pt.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?U&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,Pt.width,Pt.height,Rt,Vt,Pt.data):e.texImage2D(n.TEXTURE_2D,xt,Lt,Pt.width,Pt.height,0,Rt,Vt,Pt.data)}else if(R.isDataArrayTexture)if(Yt){if(ee&&e.texStorage3D(n.TEXTURE_2D_ARRAY,It,Lt,_t.width,_t.height,_t.depth),U)if(R.layerUpdates.size>0){let xt=ou(_t.width,_t.height,R.format,R.type);for(let At of R.layerUpdates){let Dt=_t.data.subarray(At*xt/_t.data.BYTES_PER_ELEMENT,(At+1)*xt/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,At,_t.width,_t.height,1,Rt,Vt,Dt)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,Rt,Vt,_t.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Lt,_t.width,_t.height,_t.depth,0,Rt,Vt,_t.data);else if(R.isData3DTexture)Yt?(ee&&e.texStorage3D(n.TEXTURE_3D,It,Lt,_t.width,_t.height,_t.depth),U&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,Rt,Vt,_t.data)):e.texImage3D(n.TEXTURE_3D,0,Lt,_t.width,_t.height,_t.depth,0,Rt,Vt,_t.data);else if(R.isFramebufferTexture){if(ee)if(Yt)e.texStorage2D(n.TEXTURE_2D,It,Lt,_t.width,_t.height);else{let xt=_t.width,At=_t.height;for(let Dt=0;Dt<It;Dt++)e.texImage2D(n.TEXTURE_2D,Dt,Lt,xt,At,0,Rt,Vt,null),xt>>=1,At>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in n){let xt=n.canvas;if(xt.hasAttribute("layoutsubtree")||xt.setAttribute("layoutsubtree","true"),_t.parentNode!==xt){xt.appendChild(_t),g.add(R),xt.onpaint=At=>{let Dt=At.changedElements;for(let bt of g)Dt.includes(bt.image)&&(bt.needsUpdate=!0)},xt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,_t);else{let Dt=n.RGBA,bt=n.RGBA,Gt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Dt,bt,Gt,_t)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ht.length>0){if(Yt&&ee){let xt=pe(Ht[0]);e.texStorage2D(n.TEXTURE_2D,It,Lt,xt.width,xt.height)}for(let xt=0,At=Ht.length;xt<At;xt++)Pt=Ht[xt],Yt?U&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,Rt,Vt,Pt):e.texImage2D(n.TEXTURE_2D,xt,Lt,Rt,Vt,Pt);R.generateMipmaps=!1}else if(Yt){if(ee){let xt=pe(_t);e.texStorage2D(n.TEXTURE_2D,It,Lt,xt.width,xt.height)}U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Rt,Vt,_t)}else e.texImage2D(n.TEXTURE_2D,0,Lt,Rt,Vt,_t);_(R)&&A(ct),Ct.__version=Tt.version,R.onUpdate&&R.onUpdate(R)}W.__version=R.version}function jt(W,R,st){if(R.image.length!==6)return;let ct=ie(W,R),ft=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+st);let Tt=i.get(ft);if(ft.version!==Tt.__version||ct===!0){e.activeTexture(n.TEXTURE0+st);let Ct=xe.getPrimaries(xe.workingColorSpace),dt=R.colorSpace===Ai?null:xe.getPrimaries(R.colorSpace),_t=R.colorSpace===Ai||Ct===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let Rt=R.isCompressedTexture||R.image[0].isCompressedTexture,Vt=R.image[0]&&R.image[0].isDataTexture,Lt=[];for(let bt=0;bt<6;bt++)!Rt&&!Vt?Lt[bt]=v(R.image[bt],!0,s.maxCubemapSize):Lt[bt]=Vt?R.image[bt].image:R.image[bt],Lt[bt]=He(R,Lt[bt]);let Pt=Lt[0],Ht=o.convert(R.format,R.colorSpace),Yt=o.convert(R.type),ee=S(R.internalFormat,Ht,Yt,R.normalized,R.colorSpace),U=R.isVideoTexture!==!0,It=Tt.__version===void 0||ct===!0,xt=ft.dataReady,At=T(R,Pt);ne(n.TEXTURE_CUBE_MAP,R);let Dt;if(Rt){U&&It&&e.texStorage2D(n.TEXTURE_CUBE_MAP,At,ee,Pt.width,Pt.height);for(let bt=0;bt<6;bt++){Dt=Lt[bt].mipmaps;for(let Gt=0;Gt<Dt.length;Gt++){let Bt=Dt[Gt];R.format!==zn?Ht!==null?U?xt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Gt,0,0,Bt.width,Bt.height,Ht,Bt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Gt,ee,Bt.width,Bt.height,0,Bt.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Gt,0,0,Bt.width,Bt.height,Ht,Yt,Bt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Gt,ee,Bt.width,Bt.height,0,Ht,Yt,Bt.data)}}}else{if(Dt=R.mipmaps,U&&It){Dt.length>0&&At++;let bt=pe(Lt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,At,ee,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Vt){U?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,Lt[bt].width,Lt[bt].height,Ht,Yt,Lt[bt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ee,Lt[bt].width,Lt[bt].height,0,Ht,Yt,Lt[bt].data);for(let Gt=0;Gt<Dt.length;Gt++){let Se=Dt[Gt].image[bt].image;U?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Gt+1,0,0,Se.width,Se.height,Ht,Yt,Se.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Gt+1,ee,Se.width,Se.height,0,Ht,Yt,Se.data)}}else{U?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,Ht,Yt,Lt[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ee,Ht,Yt,Lt[bt]);for(let Gt=0;Gt<Dt.length;Gt++){let Bt=Dt[Gt];U?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Gt+1,0,0,Ht,Yt,Bt.image[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Gt+1,ee,Ht,Yt,Bt.image[bt])}}}_(R)&&A(n.TEXTURE_CUBE_MAP),Tt.__version=ft.version,R.onUpdate&&R.onUpdate(R)}W.__version=R.version}function Nt(W,R,st,ct,ft,Tt){let Ct=o.convert(st.format,st.colorSpace),dt=o.convert(st.type),_t=S(st.internalFormat,Ct,dt,st.normalized,st.colorSpace),Rt=i.get(R),Vt=i.get(st);if(Vt.__renderTarget=R,!Rt.__hasExternalTextures){let Lt=Math.max(1,R.width>>Tt),Pt=Math.max(1,R.height>>Tt);ft===n.TEXTURE_3D||ft===n.TEXTURE_2D_ARRAY?e.texImage3D(ft,Tt,_t,Lt,Pt,R.depth,0,Ct,dt,null):e.texImage2D(ft,Tt,_t,Lt,Pt,0,Ct,dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,W),Ue(R)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,ft,Vt.__webglTexture,0,Pe(R)):(ft===n.TEXTURE_2D||ft>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ct,ft,Vt.__webglTexture,Tt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(W,R,st){if(n.bindRenderbuffer(n.RENDERBUFFER,W),R.depthBuffer){let ct=R.depthTexture,ft=ct&&ct.isDepthTexture?ct.type:null,Tt=L(R.stencilBuffer,ft),Ct=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ue(R)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe(R),Tt,R.width,R.height):st?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe(R),Tt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Tt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ct,n.RENDERBUFFER,W)}else{let ct=R.textures;for(let ft=0;ft<ct.length;ft++){let Tt=ct[ft],Ct=o.convert(Tt.format,Tt.colorSpace),dt=o.convert(Tt.type),_t=S(Tt.internalFormat,Ct,dt,Tt.normalized,Tt.colorSpace);Ue(R)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe(R),_t,R.width,R.height):st?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe(R),_t,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,_t,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ze(W,R,st){let ct=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,W),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=i.get(R.depthTexture);if(ft.__renderTarget=R,(!ft.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),ct){if(ft.__webglInit===void 0&&(ft.__webglInit=!0,R.depthTexture.addEventListener("dispose",P)),ft.__webglTexture===void 0){ft.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,ft.__webglTexture),ne(n.TEXTURE_CUBE_MAP,R.depthTexture);let Rt=o.convert(R.depthTexture.format),Vt=o.convert(R.depthTexture.type),Lt;R.depthTexture.format===hi?Lt=n.DEPTH_COMPONENT24:R.depthTexture.format===Ki&&(Lt=n.DEPTH24_STENCIL8);for(let Pt=0;Pt<6;Pt++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Lt,R.width,R.height,0,Rt,Vt,null)}}else ht(R.depthTexture,0);let Tt=ft.__webglTexture,Ct=Pe(R),dt=ct?n.TEXTURE_CUBE_MAP_POSITIVE_X+st:n.TEXTURE_2D,_t=R.depthTexture.format===Ki?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(R.depthTexture.format===hi)Ue(R)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,dt,Tt,0,Ct):n.framebufferTexture2D(n.FRAMEBUFFER,_t,dt,Tt,0);else if(R.depthTexture.format===Ki)Ue(R)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,dt,Tt,0,Ct):n.framebufferTexture2D(n.FRAMEBUFFER,_t,dt,Tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function le(W){let R=i.get(W),st=W.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==W.depthTexture){let ct=W.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ct){let ft=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ct.removeEventListener("dispose",ft)};ct.addEventListener("dispose",ft),R.__depthDisposeCallback=ft}R.__boundDepthTexture=ct}if(W.depthTexture&&!R.__autoAllocateDepthBuffer)if(st)for(let ct=0;ct<6;ct++)ze(R.__webglFramebuffer[ct],W,ct);else{let ct=W.texture.mipmaps;ct&&ct.length>0?ze(R.__webglFramebuffer[0],W,0):ze(R.__webglFramebuffer,W,0)}else if(st){R.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[ct]),R.__webglDepthbuffer[ct]===void 0)R.__webglDepthbuffer[ct]=n.createRenderbuffer(),oe(R.__webglDepthbuffer[ct],W,!1);else{let ft=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=R.__webglDepthbuffer[ct];n.bindRenderbuffer(n.RENDERBUFFER,Tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,Tt)}}else{let ct=W.texture.mipmaps;if(ct&&ct.length>0?e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),oe(R.__webglDepthbuffer,W,!1);else{let ft=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,Tt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function de(W,R,st){let ct=i.get(W);R!==void 0&&Nt(ct.__webglFramebuffer,W,W.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),st!==void 0&&le(W)}function Me(W){let R=W.texture,st=i.get(W),ct=i.get(R);W.addEventListener("dispose",E);let ft=W.textures,Tt=W.isWebGLCubeRenderTarget===!0,Ct=ft.length>1;if(Ct||(ct.__webglTexture===void 0&&(ct.__webglTexture=n.createTexture()),ct.__version=R.version,c.memory.textures++),Tt){st.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(R.mipmaps&&R.mipmaps.length>0){st.__webglFramebuffer[dt]=[];for(let _t=0;_t<R.mipmaps.length;_t++)st.__webglFramebuffer[dt][_t]=n.createFramebuffer()}else st.__webglFramebuffer[dt]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){st.__webglFramebuffer=[];for(let dt=0;dt<R.mipmaps.length;dt++)st.__webglFramebuffer[dt]=n.createFramebuffer()}else st.__webglFramebuffer=n.createFramebuffer();if(Ct)for(let dt=0,_t=ft.length;dt<_t;dt++){let Rt=i.get(ft[dt]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=n.createTexture(),c.memory.textures++)}if(W.samples>0&&Ue(W)===!1){st.__webglMultisampledFramebuffer=n.createFramebuffer(),st.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let dt=0;dt<ft.length;dt++){let _t=ft[dt];st.__webglColorRenderbuffer[dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,st.__webglColorRenderbuffer[dt]);let Rt=o.convert(_t.format,_t.colorSpace),Vt=o.convert(_t.type),Lt=S(_t.internalFormat,Rt,Vt,_t.normalized,_t.colorSpace,W.isXRRenderTarget===!0),Pt=Pe(W);n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt,Lt,W.width,W.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,st.__webglColorRenderbuffer[dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),W.depthBuffer&&(st.__webglDepthRenderbuffer=n.createRenderbuffer(),oe(st.__webglDepthRenderbuffer,W,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Tt){e.bindTexture(n.TEXTURE_CUBE_MAP,ct.__webglTexture),ne(n.TEXTURE_CUBE_MAP,R);for(let dt=0;dt<6;dt++)if(R.mipmaps&&R.mipmaps.length>0)for(let _t=0;_t<R.mipmaps.length;_t++)Nt(st.__webglFramebuffer[dt][_t],W,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,_t);else Nt(st.__webglFramebuffer[dt],W,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);_(R)&&A(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let dt=0,_t=ft.length;dt<_t;dt++){let Rt=ft[dt],Vt=i.get(Rt),Lt=n.TEXTURE_2D;(W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(Lt=W.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Lt,Vt.__webglTexture),ne(Lt,Rt),Nt(st.__webglFramebuffer,W,Rt,n.COLOR_ATTACHMENT0+dt,Lt,0),_(Rt)&&A(Lt)}e.unbindTexture()}else{let dt=n.TEXTURE_2D;if((W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(dt=W.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,ct.__webglTexture),ne(dt,R),R.mipmaps&&R.mipmaps.length>0)for(let _t=0;_t<R.mipmaps.length;_t++)Nt(st.__webglFramebuffer[_t],W,R,n.COLOR_ATTACHMENT0,dt,_t);else Nt(st.__webglFramebuffer,W,R,n.COLOR_ATTACHMENT0,dt,0);_(R)&&A(dt),e.unbindTexture()}W.depthBuffer&&le(W)}function ue(W){let R=W.textures;for(let st=0,ct=R.length;st<ct;st++){let ft=R[st];if(_(ft)){let Tt=C(W),Ct=i.get(ft).__webglTexture;e.bindTexture(Tt,Ct),A(Tt),e.unbindTexture()}}}let Ce=[],Ge=[];function $e(W){if(W.samples>0){if(Ue(W)===!1){let R=W.textures,st=W.width,ct=W.height,ft=n.COLOR_BUFFER_BIT,Tt=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=i.get(W),dt=R.length>1;if(dt)for(let Rt=0;Rt<R.length;Rt++)e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer);let _t=W.texture.mipmaps;_t&&_t.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Rt=0;Rt<R.length;Rt++){if(W.resolveDepthBuffer&&(W.depthBuffer&&(ft|=n.DEPTH_BUFFER_BIT),W.stencilBuffer&&W.resolveStencilBuffer&&(ft|=n.STENCIL_BUFFER_BIT)),dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[Rt]);let Vt=i.get(R[Rt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Vt,0)}n.blitFramebuffer(0,0,st,ct,0,0,st,ct,ft,n.NEAREST),a===!0&&(Ce.length=0,Ge.length=0,Ce.push(n.COLOR_ATTACHMENT0+Rt),W.depthBuffer&&W.storeMultisampledDepthBuffer===!1&&(Ce.push(Tt),Ge.push(Tt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ge)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ce))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),dt)for(let Rt=0;Rt<R.length;Rt++){e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[Rt]);let Vt=i.get(R[Rt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,Vt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(W.depthBuffer&&W.storeMultisampledDepthBuffer===!1&&a){let R=W.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function Pe(W){return Math.min(s.maxSamples,W.samples)}function Ue(W){let R=i.get(W);return W.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function et(W){let R=c.render.frame;d.get(W)!==R&&(d.set(W,R),W.update())}function He(W,R){let st=W.colorSpace,ct=W.format,ft=W.type;return W.isCompressedTexture===!0||W.isVideoTexture===!0||st!==po&&st!==Ai&&(xe.getTransfer(st)===we?(ct!==zn||ft!==Mn)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",st)),R}function pe(W){return typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement?(f.width=W.naturalWidth||W.width,f.height=W.naturalHeight||W.height):typeof VideoFrame<"u"&&W instanceof VideoFrame?(f.width=W.displayWidth,f.height=W.displayHeight):(f.width=W.width,f.height=W.height),f}this.allocateTextureUnit=q,this.resetTextureUnits=H,this.getTextureUnits=z,this.setTextureUnits=Y,this.setTexture2D=ht,this.setTexture2DArray=j,this.setTexture3D=rt,this.setTextureCube=lt,this.rebindTextures=de,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=Nt,this.useMultisampledRTT=Ue,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function yb(n,t){function e(i,s=Ai){let o,c=xe.getTransfer(s);if(i===Mn)return n.UNSIGNED_BYTE;if(i===Il)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Rl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===qh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Zh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Yh)return n.BYTE;if(i===$h)return n.SHORT;if(i===Er)return n.UNSIGNED_SHORT;if(i===Pl)return n.INT;if(i===Kn)return n.UNSIGNED_INT;if(i===Qn)return n.FLOAT;if(i===ti)return n.HALF_FLOAT;if(i===Jh)return n.ALPHA;if(i===jh)return n.RGB;if(i===zn)return n.RGBA;if(i===hi)return n.DEPTH_COMPONENT;if(i===Ki)return n.DEPTH_STENCIL;if(i===Kh)return n.RED;if(i===Ll)return n.RED_INTEGER;if(i===Qi)return n.RG;if(i===Nl)return n.RG_INTEGER;if(i===Dl)return n.RGBA_INTEGER;if(i===Xo||i===Wo||i===Yo||i===$o)if(c===we)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Xo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Wo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Yo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$o)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Xo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Wo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Yo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$o)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ol||i===Fl||i===Ul||i===kl)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Ol)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ul)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===kl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Bl||i===zl||i===Vl||i===Hl||i===Gl||i===qo||i===Xl)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Bl||i===zl)return c===we?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Vl)return c===we?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===Hl)return o.COMPRESSED_R11_EAC;if(i===Gl)return o.COMPRESSED_SIGNED_R11_EAC;if(i===qo)return o.COMPRESSED_RG11_EAC;if(i===Xl)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Wl||i===Yl||i===$l||i===ql||i===Zl||i===Jl||i===jl||i===Kl||i===Ql||i===tc||i===ec||i===nc||i===ic||i===sc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Wl)return c===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yl)return c===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$l)return c===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ql)return c===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Zl)return c===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Jl)return c===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===jl)return c===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Kl)return c===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ql)return c===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===tc)return c===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ec)return c===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nc)return c===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ic)return c===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===sc)return c===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===rc||i===oc||i===ac)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===rc)return c===we?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===oc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ac)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===lc||i===cc||i===Zo||i===hc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===lc)return o.COMPRESSED_RED_RGTC1_EXT;if(i===cc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zo)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===hc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Tr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}function Mb(n,t){function e(v,_){v.matrixAutoUpdate===!0&&v.updateMatrix(),_.value.copy(v.matrix)}function i(v,_){_.color.getRGB(v.fogColor.value,iu(n)),_.isFog?(v.fogNear.value=_.near,v.fogFar.value=_.far):_.isFogExp2&&(v.fogDensity.value=_.density)}function s(v,_,A,C,S){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?o(v,_):_.isMeshLambertMaterial?(o(v,_),_.envMap&&(v.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(o(v,_),g(v,_)):_.isMeshPhongMaterial?(o(v,_),d(v,_),_.envMap&&(v.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(o(v,_),p(v,_),_.isMeshPhysicalMaterial&&x(v,_,S)):_.isMeshMatcapMaterial?(o(v,_),y(v,_)):_.isMeshDepthMaterial?o(v,_):_.isMeshDistanceMaterial?(o(v,_),b(v,_)):_.isMeshNormalMaterial?o(v,_):_.isLineBasicMaterial?(c(v,_),_.isLineDashedMaterial&&l(v,_)):_.isPointsMaterial?a(v,_,A,C):_.isSpriteMaterial?f(v,_):_.isShadowMaterial?(v.color.value.copy(_.color),v.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function o(v,_){v.opacity.value=_.opacity,_.color&&v.diffuse.value.copy(_.color),_.emissive&&v.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(v.map.value=_.map,e(_.map,v.mapTransform)),_.alphaMap&&(v.alphaMap.value=_.alphaMap,e(_.alphaMap,v.alphaMapTransform)),_.bumpMap&&(v.bumpMap.value=_.bumpMap,e(_.bumpMap,v.bumpMapTransform),v.bumpScale.value=_.bumpScale,_.side===yn&&(v.bumpScale.value*=-1)),_.normalMap&&(v.normalMap.value=_.normalMap,e(_.normalMap,v.normalMapTransform),v.normalScale.value.copy(_.normalScale),_.side===yn&&v.normalScale.value.negate()),_.displacementMap&&(v.displacementMap.value=_.displacementMap,e(_.displacementMap,v.displacementMapTransform),v.displacementScale.value=_.displacementScale,v.displacementBias.value=_.displacementBias),_.emissiveMap&&(v.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,v.emissiveMapTransform)),_.specularMap&&(v.specularMap.value=_.specularMap,e(_.specularMap,v.specularMapTransform)),_.alphaTest>0&&(v.alphaTest.value=_.alphaTest);let A=t.get(_),C=A.envMap,S=A.envMapRotation;C&&(v.envMap.value=C,v.envMapRotation.value.setFromMatrix4(bb.makeRotationFromEuler(S)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Up),v.reflectivity.value=_.reflectivity,v.ior.value=_.ior,v.refractionRatio.value=_.refractionRatio),_.lightMap&&(v.lightMap.value=_.lightMap,v.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,v.lightMapTransform)),_.aoMap&&(v.aoMap.value=_.aoMap,v.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,v.aoMapTransform))}function c(v,_){v.diffuse.value.copy(_.color),v.opacity.value=_.opacity,_.map&&(v.map.value=_.map,e(_.map,v.mapTransform))}function l(v,_){v.dashSize.value=_.dashSize,v.totalSize.value=_.dashSize+_.gapSize,v.scale.value=_.scale}function a(v,_,A,C){v.diffuse.value.copy(_.color),v.opacity.value=_.opacity,v.size.value=_.size*A,v.scale.value=C*.5,_.map&&(v.map.value=_.map,e(_.map,v.uvTransform)),_.alphaMap&&(v.alphaMap.value=_.alphaMap,e(_.alphaMap,v.alphaMapTransform)),_.alphaTest>0&&(v.alphaTest.value=_.alphaTest)}function f(v,_){v.diffuse.value.copy(_.color),v.opacity.value=_.opacity,v.rotation.value=_.rotation,_.map&&(v.map.value=_.map,e(_.map,v.mapTransform)),_.alphaMap&&(v.alphaMap.value=_.alphaMap,e(_.alphaMap,v.alphaMapTransform)),_.alphaTest>0&&(v.alphaTest.value=_.alphaTest)}function d(v,_){v.specular.value.copy(_.specular),v.shininess.value=Math.max(_.shininess,1e-4)}function g(v,_){_.gradientMap&&(v.gradientMap.value=_.gradientMap)}function p(v,_){v.metalness.value=_.metalness,_.metalnessMap&&(v.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,v.metalnessMapTransform)),v.roughness.value=_.roughness,_.roughnessMap&&(v.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,v.roughnessMapTransform)),_.envMap&&(v.envMapIntensity.value=_.envMapIntensity)}function x(v,_,A){v.ior.value=_.ior,_.sheen>0&&(v.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),v.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(v.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,v.sheenColorMapTransform)),_.sheenRoughnessMap&&(v.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,v.sheenRoughnessMapTransform))),_.clearcoat>0&&(v.clearcoat.value=_.clearcoat,v.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(v.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,v.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(v.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===yn&&v.clearcoatNormalScale.value.negate())),_.dispersion>0&&(v.dispersion.value=_.dispersion),_.retroreflectivity>0&&(v.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(v.iridescence.value=_.iridescence,v.iridescenceIOR.value=_.iridescenceIOR,v.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(v.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,v.iridescenceMapTransform)),_.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),_.transmission>0&&(v.transmission.value=_.transmission,v.transmissionSamplerMap.value=A.texture,v.transmissionSamplerSize.value.set(A.width,A.height),_.transmissionMap&&(v.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,v.transmissionMapTransform)),v.thickness.value=_.thickness,_.thicknessMap&&(v.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=_.attenuationDistance,v.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(v.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(v.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=_.specularIntensity,v.specularColor.value.copy(_.specularColor),_.specularColorMap&&(v.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,v.specularColorMapTransform)),_.specularIntensityMap&&(v.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,v.specularIntensityMapTransform))}function y(v,_){_.matcap&&(v.matcap.value=_.matcap)}function b(v,_){let A=t.get(_).light;v.referencePosition.value.setFromMatrixPosition(A.matrixWorld),v.nearDistance.value=A.shadow.camera.near,v.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Sb(n,t,e,i){let s={},o={},c=[],l=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function a(S,L){let T=L.program;i.uniformBlockBinding(S,T)}function f(S,L){let T=s[S.id];T===void 0&&(v(S),T=d(S),s[S.id]=T,S.addEventListener("dispose",A));let P=L.program;i.updateUBOMapping(S,P);let E=t.render.frame;o[S.id]!==E&&(p(S),o[S.id]=E)}function d(S){let L=g();S.__bindingPointIndex=L;let T=n.createBuffer(),P=S.__size,E=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,P,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,L,T),T}function g(){for(let S=0;S<l;S++)if(c.indexOf(S)===-1)return c.push(S),S;return Zt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(S){let L=s[S.id],T=S.uniforms,P=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,L);for(let E=0,O=T.length;E<O;E++){let B=T[E];if(Array.isArray(B))for(let D=0,V=B.length;D<V;D++)x(B[D],E,D,P);else x(B,E,0,P)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function x(S,L,T,P){if(b(S,L,T,P)===!0){let E=S.__offset,O=S.value;if(Array.isArray(O)){let B=0;for(let D=0;D<O.length;D++){let V=O[D],H=_(V);y(V,S.__data,B),typeof V!="number"&&typeof V!="boolean"&&!V.isMatrix3&&!ArrayBuffer.isView(V)&&(B+=H.storage/Float32Array.BYTES_PER_ELEMENT)}}else y(O,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,S.__data)}}function y(S,L,T){typeof S=="number"||typeof S=="boolean"?L[0]=S:S.isMatrix3?(L[0]=S.elements[0],L[1]=S.elements[1],L[2]=S.elements[2],L[3]=0,L[4]=S.elements[3],L[5]=S.elements[4],L[6]=S.elements[5],L[7]=0,L[8]=S.elements[6],L[9]=S.elements[7],L[10]=S.elements[8],L[11]=0):ArrayBuffer.isView(S)?L.set(new S.constructor(S.buffer,S.byteOffset,L.length)):S.toArray(L,T)}function b(S,L,T,P){let E=S.value,O=L+"_"+T;if(P[O]===void 0)return typeof E=="number"||typeof E=="boolean"?P[O]=E:ArrayBuffer.isView(E)?P[O]=E.slice():P[O]=E.clone(),!0;{let B=P[O];if(typeof E=="number"||typeof E=="boolean"){if(B!==E)return P[O]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(B.equals(E)===!1)return B.copy(E),!0}}return!1}function v(S){let L=S.uniforms,T=0,P=16;for(let O=0,B=L.length;O<B;O++){let D=Array.isArray(L[O])?L[O]:[L[O]];for(let V=0,H=D.length;V<H;V++){let z=D[V],Y=Array.isArray(z.value)?z.value:[z.value];for(let q=0,Q=Y.length;q<Q;q++){let ht=Y[q],j=_(ht),rt=T%P,lt=rt%j.boundary,Et=rt+lt;T+=lt,Et!==0&&P-Et<j.storage&&(T+=P-Et),z.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=T,T+=j.storage}}}let E=T%P;return E>0&&(T+=P-E),S.__size=T,S.__cache={},this}function _(S){let L={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(L.boundary=4,L.storage=4):S.isVector2?(L.boundary=8,L.storage=8):S.isVector3||S.isColor?(L.boundary=16,L.storage=12):S.isVector4?(L.boundary=16,L.storage=16):S.isMatrix3?(L.boundary=48,L.storage=48):S.isMatrix4?(L.boundary=64,L.storage=64):S.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(L.boundary=16,L.storage=S.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",S),L}function A(S){let L=S.target;L.removeEventListener("dispose",A);let T=c.indexOf(L.__bindingPointIndex);c.splice(T,1),n.deleteBuffer(s[L.id]),delete s[L.id],delete o[L.id]}function C(){for(let S in s)n.deleteBuffer(s[S]);c=[],s={},o={}}return{bind:a,update:f,dispose:C}}function Eb(){return di===null&&(di=new ol(wb,16,16,Qi,ti),di.name="DFG_LUT",di.minFilter=on,di.magFilter=on,di.wrapS=ci,di.wrapT=ci,di.generateMipmaps=!1,di.needsUpdate=!0),di}var kg,Bg,zg,Vg,Hg,Gg,Xg,Wg,Yg,$g,qg,Zg,Jg,jg,Kg,Qg,tx,ex,nx,ix,sx,rx,ox,ax,lx,cx,hx,ux,fx,dx,px,mx,gx,xx,yx,vx,_x,bx,Mx,Sx,wx,Ex,Tx,Ax,Cx,Px,Ix,Rx,Lx,Nx,Dx,Ox,Fx,Ux,kx,Bx,zx,Vx,Hx,Gx,Xx,Wx,Yx,$x,qx,Zx,Jx,jx,Kx,Qx,ty,ey,ny,iy,sy,ry,oy,ay,ly,cy,hy,uy,fy,dy,py,my,gy,xy,yy,vy,_y,by,My,Sy,wy,Ey,Ty,Ay,Cy,Py,Iy,Ry,Ly,Ny,Dy,Oy,Fy,Uy,ky,By,zy,Vy,Hy,Gy,Xy,Wy,Yy,$y,qy,Zy,Jy,jy,Ky,Qy,tv,ev,nv,iv,sv,rv,ov,av,lv,cv,hv,uv,fv,dv,pv,mv,gv,xv,ae,Ot,pi,pc,yv,Lp,Cr,wv,Ev,Tv,Jo,hp,lu,cu,hu,uu,Av,Es,gc,xc,kv,Np,pu,Dp,Op,Fp,pp,mp,gp,xp,yp,mu,gu,xu,fu,Pr,A_,C_,bp,L_,mc,k_,B_,V_,G_,W_,$_,Z_,Q_,vu,_u,ab,ub,fb,db,pb,Ip,jo,du,vb,_b,bu,Mu,bb,Up,wb,di,yc,Qo=Qt(()=>{au();au();kg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,zg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Wg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,$g=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,jg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Kg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,tx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ix=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,ax=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,lx=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,cx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,hx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ux=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,px="gl_FragColor = linearToOutputTexel( gl_FragColor );",mx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,xx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,yx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,vx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_x=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,bx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ex=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Tx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ax=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Px=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Ix=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Rx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ox=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Fx=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ux=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,kx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Bx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zx=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Vx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$x=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,qx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ty=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ey=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ny=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,iy=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,sy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ry=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,oy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ay=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ly=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dy=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,py=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,my=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_y=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,by=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,My=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Sy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,wy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ey=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ty=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ay=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Cy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Py=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Iy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ry=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ly=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ny=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Oy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Uy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ky=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,By=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vy=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Wy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Yy=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,$y=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,jy=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ky=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Qy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ev=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,iv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,rv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ov=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,av=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,cv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,uv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,dv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,pv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,mv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,xv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ae={alphahash_fragment:kg,alphahash_pars_fragment:Bg,alphamap_fragment:zg,alphamap_pars_fragment:Vg,alphatest_fragment:Hg,alphatest_pars_fragment:Gg,aomap_fragment:Xg,aomap_pars_fragment:Wg,batching_pars_vertex:Yg,batching_vertex:$g,begin_vertex:qg,beginnormal_vertex:Zg,bsdfs:Jg,iridescence_fragment:jg,bumpmap_pars_fragment:Kg,clipping_planes_fragment:Qg,clipping_planes_pars_fragment:tx,clipping_planes_pars_vertex:ex,clipping_planes_vertex:nx,color_fragment:ix,color_pars_fragment:sx,color_pars_vertex:rx,color_vertex:ox,common:ax,cube_uv_reflection_fragment:lx,defaultnormal_vertex:cx,displacementmap_pars_vertex:hx,displacementmap_vertex:ux,emissivemap_fragment:fx,emissivemap_pars_fragment:dx,colorspace_fragment:px,colorspace_pars_fragment:mx,envmap_fragment:gx,envmap_common_pars_fragment:xx,envmap_pars_fragment:yx,envmap_pars_vertex:vx,envmap_physical_pars_fragment:Ix,envmap_vertex:_x,fog_vertex:bx,fog_pars_vertex:Mx,fog_fragment:Sx,fog_pars_fragment:wx,gradientmap_pars_fragment:Ex,lightmap_pars_fragment:Tx,lights_lambert_fragment:Ax,lights_lambert_pars_fragment:Cx,lights_pars_begin:Px,lights_toon_fragment:Rx,lights_toon_pars_fragment:Lx,lights_phong_fragment:Nx,lights_phong_pars_fragment:Dx,lights_physical_fragment:Ox,lights_physical_pars_fragment:Fx,lights_fragment_begin:Ux,lights_fragment_maps:kx,lights_fragment_end:Bx,lightprobes_pars_fragment:zx,logdepthbuf_fragment:Vx,logdepthbuf_pars_fragment:Hx,logdepthbuf_pars_vertex:Gx,logdepthbuf_vertex:Xx,map_fragment:Wx,map_pars_fragment:Yx,map_particle_fragment:$x,map_particle_pars_fragment:qx,metalnessmap_fragment:Zx,metalnessmap_pars_fragment:Jx,morphinstance_vertex:jx,morphcolor_vertex:Kx,morphnormal_vertex:Qx,morphtarget_pars_vertex:ty,morphtarget_vertex:ey,normal_fragment_begin:ny,normal_fragment_maps:iy,normal_pars_fragment:sy,normal_pars_vertex:ry,normal_vertex:oy,normalmap_pars_fragment:ay,clearcoat_normal_fragment_begin:ly,clearcoat_normal_fragment_maps:cy,clearcoat_pars_fragment:hy,iridescence_pars_fragment:uy,opaque_fragment:fy,packing:dy,premultiplied_alpha_fragment:py,project_vertex:my,dithering_fragment:gy,dithering_pars_fragment:xy,roughnessmap_fragment:yy,roughnessmap_pars_fragment:vy,shadowmap_pars_fragment:_y,shadowmap_pars_vertex:by,shadowmap_vertex:My,shadowmask_pars_fragment:Sy,skinbase_vertex:wy,skinning_pars_vertex:Ey,skinning_vertex:Ty,skinnormal_vertex:Ay,specularmap_fragment:Cy,specularmap_pars_fragment:Py,tonemapping_fragment:Iy,tonemapping_pars_fragment:Ry,transmission_fragment:Ly,transmission_pars_fragment:Ny,uv_pars_fragment:Dy,uv_pars_vertex:Oy,uv_vertex:Fy,worldpos_vertex:Uy,background_vert:ky,background_frag:By,backgroundCube_vert:zy,backgroundCube_frag:Vy,cube_vert:Hy,cube_frag:Gy,depth_vert:Xy,depth_frag:Wy,distance_vert:Yy,distance_frag:$y,equirect_vert:qy,equirect_frag:Zy,linedashed_vert:Jy,linedashed_frag:jy,meshbasic_vert:Ky,meshbasic_frag:Qy,meshlambert_vert:tv,meshlambert_frag:ev,meshmatcap_vert:nv,meshmatcap_frag:iv,meshnormal_vert:sv,meshnormal_frag:rv,meshphong_vert:ov,meshphong_frag:av,meshphysical_vert:lv,meshphysical_frag:cv,meshtoon_vert:hv,meshtoon_frag:uv,points_vert:fv,points_frag:dv,shadow_vert:pv,shadow_frag:mv,sprite_vert:gv,sprite_frag:xv},Ot={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new tt},probesMax:{value:new tt},probesResolution:{value:new tt}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},pi={basic:{uniforms:fn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:fn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:fn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:fn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:fn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new te(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:fn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:fn([Ot.points,Ot.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:fn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:fn([Ot.common,Ot.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:fn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:fn([Ot.sprite,Ot.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:fn([Ot.common,Ot.displacementmap,{referencePosition:{value:new tt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:fn([Ot.lights,Ot.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};pi.physical={uniforms:fn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};pc={r:0,b:0,g:0},yv=new Te,Lp=new re;Lp.set(-1,0,0,0,1,0,0,0,1);Cr=4,wv=6,Ev=20,Tv=256,Jo=new _r,hp=new te,lu=null,cu=0,hu=0,uu=!1,Av=new tt,Es=new tt,gc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,o={}){let{size:c=256,position:l=Av}=o;lu=this._renderer.getRenderTarget(),cu=this._renderer.getActiveCubeFace(),hu=this._renderer.getActiveMipmapLevel(),uu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(c);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,i,s,a,l),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(lu,cu,hu),this._renderer.xr.enabled=uu,t.scissorTest=!1,Ar(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ji||t.mapping===Ms?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),lu=this._renderer.getRenderTarget(),cu=this._renderer.getActiveCubeFace(),hu=this._renderer.getActiveMipmapLevel(),uu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:on,minFilter:on,generateMipmaps:!1,type:ti,format:zn,colorSpace:po,depthBuffer:!1},s=up(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=up(t,e,i);let{_lodMax:o}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Cv(o)),this._blurMaterial=Iv(o,t,e),this._ggxMaterial=Pv(o,t,e)}return s}_compileMaterial(t){let e=new ve(new Fe,t);this._renderer.compile(e,Jo)}_sceneToCubeUV(t,e,i,s,o){let a=new hn(90,1,e,i),f=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],g=this._renderer,p=g.autoClear,x=g.toneMapping;g.getClearColor(hp),g.toneMapping=jn,g.autoClear=!1,g.state.buffers.depth.getReversed()&&(g.setRenderTarget(s),g.clearDepth(),g.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ve(new Hi,new In({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1})));let b=this._backgroundBox,v=b.material,_=!1,A=t.background;A?A.isColor&&(v.color.copy(A),t.background=null,_=!0):(v.color.copy(hp),_=!0);for(let C=0;C<6;C++){let S=C%3;S===0?(a.up.set(0,f[C],0),a.position.set(o.x,o.y,o.z),a.lookAt(o.x+d[C],o.y,o.z)):S===1?(a.up.set(0,0,f[C]),a.position.set(o.x,o.y,o.z),a.lookAt(o.x,o.y+d[C],o.z)):(a.up.set(0,f[C],0),a.position.set(o.x,o.y,o.z),a.lookAt(o.x,o.y,o.z+d[C]));let L=this._cubeSize;Ar(s,S*L,C>2?L:0,L,L),g.setRenderTarget(s),_&&g.render(b,a),g.render(t,a)}g.toneMapping=x,g.autoClear=p,t.background=A}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ji||t.mapping===Ms;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=dp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fp());let o=s?this._cubemapMaterial:this._equirectMaterial,c=this._lodMeshes[0];c.material=o;let l=o.uniforms;l.envMap.value=t;let a=this._cubeSize;Ar(e,0,0,3*a,2*a),i.setRenderTarget(e),i.render(c,Jo)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let o=1;o<s;o++)this._applyGGXFilter(t,o-1,o);e.autoClear=i}_applyGGXFilter(t,e,i){let s=this._renderer,o=this._pingPongRenderTarget,c=this._ggxMaterial,l=this._lodMeshes[i];l.material=c;let a=c.uniforms,f=i/(this._lodMeshes.length-1),d=e/(this._lodMeshes.length-1),g=Math.sqrt(f*f-d*d),p=f*1.25,x=g*p,{_lodMax:y}=this,b=this._sizeLods[i],v=3*b*(i>y-Cr?i-y+Cr:0),_=4*(this._cubeSize-b);a.envMap.value=t.texture,a.roughness.value=x,a.mipInt.value=y-e,Ar(o,v,_,3*b,2*b),s.setRenderTarget(o),s.render(l,Jo),a.envMap.value=o.texture,a.roughness.value=0,a.mipInt.value=y-i,Ar(t,v,_,3*b,2*b),s.setRenderTarget(t),s.render(l,Jo)}_blur(t,e,i,s){let o=this._pingPongRenderTarget,c=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,o,e,i,c),this._blurPass(o,t,i,i,c)}_blurPass(t,e,i,s,o){let c=this._renderer,l=this._blurMaterial,a=this._lodMeshes[s];a.material=l;let f=l.uniforms;f.envMap.value=t.texture,f.sigma.value=o,f.mipInt.value=this._lodMax-i;let d=this._sizeLods[s],g=3*d*(s>this._lodMax-Cr?s-this._lodMax+Cr:0),p=4*(this._cubeSize-d);Ar(e,g,p,3*d,2*d),c.setRenderTarget(e),c.render(a,Jo)}};xc=class extends bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new wo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Hi(5,5,5),o=new Rn({name:"CubemapFromEquirect",uniforms:ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:fi});o.uniforms.tEquirect.value=e;let c=new ve(s,o),l=e.minFilter;return e.minFilter===ji&&(e.minFilter=on),new wl(1,10,this).update(t,c),e.minFilter=l,c.geometry.dispose(),c.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let o=t.getRenderTarget();for(let c=0;c<6;c++)t.setRenderTarget(this,c),t.clear(e,i,s);t.setRenderTarget(o)}};kv={[kh]:"LINEAR_TONE_MAPPING",[Bh]:"REINHARD_TONE_MAPPING",[zh]:"CINEON_TONE_MAPPING",[Vh]:"ACES_FILMIC_TONE_MAPPING",[Gh]:"AGX_TONE_MAPPING",[Xh]:"NEUTRAL_TONE_MAPPING",[Hh]:"CUSTOM_TONE_MAPPING"};Np=new gn,pu=new Vi(1,1),Dp=new yo,Op=new sl,Fp=new wo,pp=[],mp=[],gp=new Float32Array(16),xp=new Float32Array(9),yp=new Float32Array(4);mu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=r_(e.type)}},gu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=E_(e.type)}},xu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let o=0,c=s.length;o!==c;++o){let l=s[o];l.setValue(t,e[l.id],i)}}},fu=/(\w+)(\])?(\[|\.)?/g;Pr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let c=0;c<i;++c){let l=t.getActiveUniform(e,c),a=t.getUniformLocation(e,l.name);T_(l,a,this)}let s=[],o=[];for(let c of this.seq)c.type===t.SAMPLER_2D_SHADOW||c.type===t.SAMPLER_CUBE_SHADOW||c.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(c):o.push(c);s.length>0&&(this.seq=s.concat(o))}setValue(t,e,i,s){let o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,c=e.length;o!==c;++o){let l=e[o],a=i[l.id];a.needsUpdate!==!1&&l.setValue(t,a.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,o=t.length;s!==o;++s){let c=t[s];c.id in e&&i.push(c)}return i}};A_=37297,C_=0;bp=new re;L_={[kh]:"Linear",[Bh]:"Reinhard",[zh]:"Cineon",[Vh]:"ACESFilmic",[Gh]:"AgX",[Xh]:"Neutral",[Hh]:"Custom"};mc=new tt;k_=/^[ \t]*#include +<([\w\d./]+)>/gm;B_=new Map;V_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;G_={[Vo]:"SHADOWMAP_TYPE_PCF",[Sr]:"SHADOWMAP_TYPE_VSM"};W_={[Ji]:"ENVMAP_TYPE_CUBE",[Ms]:"ENVMAP_TYPE_CUBE",[Ho]:"ENVMAP_TYPE_CUBE_UV"};$_={[Ms]:"ENVMAP_MODE_REFRACTION"};Z_={[Uh]:"ENVMAP_BLENDING_MULTIPLY",[Bd]:"ENVMAP_BLENDING_MIX",[zd]:"ENVMAP_BLENDING_ADD"};Q_=0,vu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new _u(t),e.set(t,i)),i}},_u=class{constructor(t){this.id=Q_++,this.code=t,this.usedTimes=0}};ab=0;ub=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,db=[new tt(1,0,0),new tt(-1,0,0),new tt(0,1,0),new tt(0,-1,0),new tt(0,0,1),new tt(0,0,-1)],pb=[new tt(0,-1,0),new tt(0,-1,0),new tt(0,0,1),new tt(0,0,-1),new tt(0,-1,0),new tt(0,-1,0)],Ip=new Te,jo=new tt,du=new tt;vb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_b=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,bu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new To(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Rn({vertexShader:vb,fragmentShader:_b,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ve(new Ro(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mu=class extends Zn{constructor(t,e){super();let i=this,s=null,o=1,c=null,l="local-floor",a=1,f=null,d=null,g=null,p=null,x=null,y=null,b=typeof XRWebGLBinding<"u",v=new bu,_={},A=e.getContextAttributes(),C=null,S=null,L=[],T=[],P=new Wt,E=null,O=null,B=new hn;B.viewport=new ke;let D=new hn;D.viewport=new ke;let V=[B,D],H=new El,z=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ut){let gt=L[ut];return gt===void 0&&(gt=new mr,L[ut]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(ut){let gt=L[ut];return gt===void 0&&(gt=new mr,L[ut]=gt),gt.getGripSpace()},this.getHand=function(ut){let gt=L[ut];return gt===void 0&&(gt=new mr,L[ut]=gt),gt.getHandSpace()};function q(ut){let gt=T.indexOf(ut.inputSource);if(gt===-1)return;let zt=L[gt];zt!==void 0&&(zt.update(ut.inputSource,ut.frame,f||c),zt.dispatchEvent({type:ut.type,data:ut.inputSource}))}function Q(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",ht);for(let ut=0;ut<L.length;ut++){let gt=T[ut];gt!==null&&(T[ut]=null,L[ut].disconnect(gt))}z=null,Y=null,v.reset();for(let ut in _)delete _[ut];if(t.setRenderTarget(C),x=null,p=null,g=null,s=null,S=null,ie.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(P.width,P.height,!1),O!==null){let ut=O.camera;ut.fov=O.fov,ut.zoom=O.zoom,ut.updateProjectionMatrix(),O=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ut){o=ut,i.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ut){l=ut,i.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||c},this.setReferenceSpace=function(ut){f=ut},this.getBaseLayer=function(){return p!==null?p:x},this.getBinding=function(){return g===null&&b&&(g=new XRWebGLBinding(s,e)),g},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(ut){if(s=ut,s!==null){if(C=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",ht),A.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(P),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let zt=null,jt=null,Nt=null;A.depth&&(Nt=A.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,zt=A.stencil?Ki:hi,jt=A.stencil?Tr:Kn);let oe={colorFormat:e.RGBA8,depthFormat:Nt,scaleFactor:o};g=this.getBinding(),p=g.createProjectionLayer(oe),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),S=new bn(p.textureWidth,p.textureHeight,{format:zn,type:Mn,depthTexture:new Vi(p.textureWidth,p.textureHeight,jt,void 0,void 0,void 0,void 0,void 0,void 0,zt),stencilBuffer:A.stencil,colorSpace:t.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let zt={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:o};x=new XRWebGLLayer(s,e,zt),s.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),S=new bn(x.framebufferWidth,x.framebufferHeight,{format:zn,type:Mn,colorSpace:t.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(a),f=null,c=await s.requestReferenceSpace(l),ie.setContext(s),ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function ht(ut){for(let gt=0;gt<ut.removed.length;gt++){let zt=ut.removed[gt],jt=T.indexOf(zt);jt>=0&&(T[jt]=null,L[jt].disconnect(zt))}for(let gt=0;gt<ut.added.length;gt++){let zt=ut.added[gt],jt=T.indexOf(zt);if(jt===-1){for(let oe=0;oe<L.length;oe++)if(oe>=T.length){T.push(zt),jt=oe;break}else if(T[oe]===null){T[oe]=zt,jt=oe;break}if(jt===-1)break}let Nt=L[jt];Nt&&Nt.connect(zt)}}let j=new tt,rt=new tt;function lt(ut,gt,zt){j.setFromMatrixPosition(gt.matrixWorld),rt.setFromMatrixPosition(zt.matrixWorld);let jt=j.distanceTo(rt),Nt=gt.projectionMatrix.elements,oe=zt.projectionMatrix.elements,ze=Nt[14]/(Nt[10]-1),le=Nt[14]/(Nt[10]+1),de=(Nt[9]+1)/Nt[5],Me=(Nt[9]-1)/Nt[5],ue=(Nt[8]-1)/Nt[0],Ce=(oe[8]+1)/oe[0],Ge=ze*ue,$e=ze*Ce,Pe=jt/(-ue+Ce),Ue=Pe*-ue;if(gt.matrixWorld.decompose(ut.position,ut.quaternion,ut.scale),ut.translateX(Ue),ut.translateZ(Pe),ut.matrixWorld.compose(ut.position,ut.quaternion,ut.scale),ut.matrixWorldInverse.copy(ut.matrixWorld).invert(),Nt[10]===-1)ut.projectionMatrix.copy(gt.projectionMatrix),ut.projectionMatrixInverse.copy(gt.projectionMatrixInverse);else{let et=ze+Pe,He=le+Pe,pe=Ge-Ue,W=$e+(jt-Ue),R=de*le/He*et,st=Me*le/He*et;ut.projectionMatrix.makePerspective(pe,W,R,st,et,He),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert()}}function Et(ut,gt){gt===null?ut.matrixWorld.copy(ut.matrix):ut.matrixWorld.multiplyMatrices(gt.matrixWorld,ut.matrix),ut.matrixWorldInverse.copy(ut.matrixWorld).invert()}this.updateCamera=function(ut){if(s===null)return;let gt=ut.near,zt=ut.far;v.texture!==null&&(v.depthNear>0&&(gt=v.depthNear),v.depthFar>0&&(zt=v.depthFar)),H.near=D.near=B.near=gt,H.far=D.far=B.far=zt,(z!==H.near||Y!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),z=H.near,Y=H.far),H.layers.mask=ut.layers.mask|6,B.layers.mask=H.layers.mask&-5,D.layers.mask=H.layers.mask&-3;let jt=ut.parent,Nt=H.cameras;Et(H,jt);for(let oe=0;oe<Nt.length;oe++)Et(Nt[oe],jt);Nt.length===2?lt(H,B,D):H.projectionMatrix.copy(B.projectionMatrix),O===null&&ut.isPerspectiveCamera&&(O={camera:ut,fov:ut.fov,zoom:ut.zoom}),Ft(ut,H,jt)};function Ft(ut,gt,zt){zt===null?ut.matrix.copy(gt.matrixWorld):(ut.matrix.copy(zt.matrixWorld),ut.matrix.invert(),ut.matrix.multiply(gt.matrixWorld)),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.updateMatrixWorld(!0),ut.projectionMatrix.copy(gt.projectionMatrix),ut.projectionMatrixInverse.copy(gt.projectionMatrixInverse),ut.isPerspectiveCamera&&(ut.fov=fr*2*Math.atan(1/ut.projectionMatrix.elements[5]),ut.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(p===null&&x===null))return a},this.setFoveation=function(ut){a=ut,p!==null&&(p.fixedFoveation=ut),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=ut)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(H)},this.getCameraTexture=function(ut){return _[ut]};let kt=null;function ne(ut,gt){if(d=gt.getViewerPose(f||c),y=gt,d!==null){let zt=d.views;x!==null&&(t.setRenderTargetFramebuffer(S,x.framebuffer),t.setRenderTarget(S));let jt=!1;zt.length!==H.cameras.length&&(H.cameras.length=0,jt=!0);for(let le=0;le<zt.length;le++){let de=zt[le],Me=null;if(x!==null)Me=x.getViewport(de);else{let Ce=g.getViewSubImage(p,de);Me=Ce.viewport,le===0&&(t.setRenderTargetTextures(S,Ce.colorTexture,Ce.depthStencilTexture),t.setRenderTarget(S))}let ue=V[le];ue===void 0&&(ue=new hn,ue.layers.enable(le),ue.viewport=new ke,V[le]=ue),ue.matrix.fromArray(de.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(de.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(Me.x,Me.y,Me.width,Me.height),le===0&&(H.matrix.copy(ue.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),jt===!0&&H.cameras.push(ue)}let Nt=s.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){g=i.getBinding();let le=g.getDepthInformation(zt[0]);le&&le.isValid&&le.texture&&v.init(le,s.renderState)}if(Nt&&Nt.includes("camera-access")&&b){t.state.unbindTexture(),g=i.getBinding();for(let le=0;le<zt.length;le++){let de=zt[le].camera;if(de){let Me=_[de];Me||(Me=new To,_[de]=Me);let ue=g.getCameraImage(de);Me.sourceTexture=ue}}}}for(let zt=0;zt<L.length;zt++){let jt=T[zt],Nt=L[zt];jt!==null&&Nt!==void 0&&Nt.update(jt,gt,f||c)}kt&&kt(ut,gt),gt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:gt}),y=null}let ie=new Rp;ie.setAnimationLoop(ne),this.setAnimationLoop=function(ut){kt=ut},this.dispose=function(){}}},bb=new Te,Up=new re;Up.set(-1,0,0,0,1,0,0,0,1);wb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),di=null;yc=class{constructor(t={}){let{canvas:e=jd(),context:i=null,depth:s=!0,stencil:o=!1,alpha:c=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:f=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:p=!1,outputBufferType:x=Mn}=t;this.isWebGLRenderer=!0;let y;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=i.getContextAttributes().alpha}else y=c;let b=x,v=new Set([Dl,Nl,Ll]),_=new Set([Mn,Kn,Er,Tr,Il,Rl]),A=new Uint32Array(4),C=new Int32Array(4),S=new tt,L=null,T=null,P=[],E=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,D=!1,V=null,H=null,z=null,Y=null;this._outputColorSpace=mn;let q=0,Q=0,ht=null,j=-1,rt=null,lt=new ke,Et=new ke,Ft=null,kt=new te(0),ne=0,ie=e.width,ut=e.height,gt=1,zt=null,jt=null,Nt=new ke(0,0,ie,ut),oe=new ke(0,0,ie,ut),ze=!1,le=new xr,de=!1,Me=!1,ue=new Te,Ce=new tt,Ge=new ke,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function Ue(){return ht===null?gt:1}let et=i;function He(w,N){return e.getContext(w,N)}let pe,W,R,st,ct,ft,Tt,Ct,dt,_t,Rt,Vt,Lt,Pt,Ht,Yt,ee,U,It,xt,At,Dt,bt;try{let w={alpha:!0,depth:s,stencil:o,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:f,powerPreference:d,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",Se,!1),e.addEventListener("webglcontextrestored",me,!1),e.addEventListener("webglcontextcreationerror",Je,!1),et===null){let N="webgl2";if(et=He(N,w),et===null)throw He(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Gt()}catch(w){throw e.removeEventListener("webglcontextlost",Se,!1),e.removeEventListener("webglcontextrestored",me,!1),e.removeEventListener("webglcontextcreationerror",Je,!1),Zt("WebGLRenderer: "+w.message),w}function Gt(){pe=new Lv(et),pe.init(),At=new yb(et,pe),W=new Mv(et,pe,t,At),R=new gb(et,pe),W.reversedDepthBuffer&&p&&R.buffers.depth.setReversed(!0),H=et.createFramebuffer(),z=et.createFramebuffer(),Y=et.createFramebuffer(),st=new Ov(et),ct=new nb,ft=new xb(et,pe,R,ct,W,At,st),Tt=new Rv(B),Ct=new Ug(et),Dt=new _v(et,Ct),dt=new Nv(et,Ct,st,Dt),_t=new Uv(et,dt,Ct,Dt,st),U=new Fv(et,W,ft),Ht=new Sv(ct),Rt=new eb(B,Tt,pe,W,Dt,Ht),Vt=new Mb(B,ct),Lt=new sb,Pt=new hb(pe),ee=new vv(B,Tt,R,_t,y,a),Yt=new mb(B,_t,W),bt=new Sb(et,st,W,R),It=new bv(et,pe,st),xt=new Dv(et,pe,st),st.programs=Rt.programs,B.capabilities=W,B.extensions=pe,B.properties=ct,B.renderLists=Lt,B.shadowMap=Yt,B.state=R,B.info=st}b!==Mn&&(O=new Bv(b,e.width,e.height,l,s,o));let Bt=new Mu(B,et);this.xr=Bt,this.getContext=function(){return et},this.getContextAttributes=function(){return et.getContextAttributes()},this.forceContextLoss=function(){let w=pe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=pe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(w){w!==void 0&&(gt=w,this.setSize(ie,ut,!1))},this.getSize=function(w){return w.set(ie,ut)},this.setSize=function(w,N,X=!0){if(Bt.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}ie=w,ut=N,e.width=Math.floor(w*gt),e.height=Math.floor(N*gt),X===!0&&(e.style.width=w+"px",e.style.height=N+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(ie*gt,ut*gt).floor()},this.setDrawingBufferSize=function(w,N,X){ie=w,ut=N,gt=X,e.width=Math.floor(w*X),e.height=Math.floor(N*X),this.setViewport(0,0,w,N)},this.setEffects=function(w){if(b===Mn){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let N=0;N<w.length;N++)if(w[N].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(lt)},this.getViewport=function(w){return w.copy(Nt)},this.setViewport=function(w,N,X,J){w.isVector4?Nt.set(w.x,w.y,w.z,w.w):Nt.set(w,N,X,J),R.viewport(lt.copy(Nt).multiplyScalar(gt).round())},this.getScissor=function(w){return w.copy(oe)},this.setScissor=function(w,N,X,J){w.isVector4?oe.set(w.x,w.y,w.z,w.w):oe.set(w,N,X,J),R.scissor(Et.copy(oe).multiplyScalar(gt).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(w){R.setScissorTest(ze=w)},this.setOpaqueSort=function(w){zt=w},this.setTransparentSort=function(w){jt=w},this.getClearColor=function(w){return w.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor(...arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,X=!0){let J=0;if(w){let K=!1;if(ht!==null){let at=ht.texture.format;K=v.has(at)}if(K){let at=ht.texture.type,it=_.has(at),pt=ee.getClearColor(),vt=ee.getClearAlpha(),wt=pt.r,Mt=pt.g,Xt=pt.b;it?(A[0]=wt,A[1]=Mt,A[2]=Xt,A[3]=vt,et.clearBufferuiv(et.COLOR,0,A)):(C[0]=wt,C[1]=Mt,C[2]=Xt,C[3]=vt,et.clearBufferiv(et.COLOR,0,C))}else J|=et.COLOR_BUFFER_BIT}N&&(J|=et.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(J|=et.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&et.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),V=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Se,!1),e.removeEventListener("webglcontextrestored",me,!1),e.removeEventListener("webglcontextcreationerror",Je,!1),ee.dispose(),Lt.dispose(),Pt.dispose(),ct.dispose(),Tt.dispose(),_t.dispose(),Dt.dispose(),bt.dispose(),Rt.dispose(),Bt.dispose(),Bt.removeEventListener("sessionstart",Ls),Bt.removeEventListener("sessionend",Pi),On.stop()};function Se(w){w.preventDefault(),xo("WebGLRenderer: Context Lost."),D=!0}function me(){xo("WebGLRenderer: Context Restored."),D=!1;let w=st.autoReset,N=Yt.enabled,X=Yt.autoUpdate,J=Yt.needsUpdate,K=Yt.type;Gt(),st.autoReset=w,Yt.enabled=N,Yt.autoUpdate=X,Yt.needsUpdate=J,Yt.type=K}function Je(w){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function dn(w){let N=w.target;N.removeEventListener("dispose",dn),Is(N)}function Is(w){Dn(w),ct.remove(w)}function Dn(w){let N=ct.get(w).programs;N!==void 0&&(N.forEach(function(X){Rt.releaseProgram(X)}),w.isShaderMaterial&&Rt.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,X,J,K,at){N===null&&(N=$e);let it=K.isMesh&&K.matrixWorld.determinantAffine()<0,pt=Gn(w,N,X,J,K);R.setMaterial(J,it);let vt=X.index,wt=1;if(J.wireframe===!0){if(vt=dt.getWireframeAttribute(X),vt===void 0)return;wt=2}let Mt=X.drawRange,Xt=X.attributes.position,Ut=Mt.start*wt,ce=(Mt.start+Mt.count)*wt;at!==null&&(Ut=Math.max(Ut,at.start*wt),ce=Math.min(ce,(at.start+at.count)*wt)),vt!==null?(Ut=Math.max(Ut,0),ce=Math.min(ce,vt.count)):Xt!=null&&(Ut=Math.max(Ut,0),ce=Math.min(ce,Xt.count));let De=ce-Ut;if(De<0||De===1/0)return;Dt.setup(K,J,pt,X,vt);let Ie,r=It;if(vt!==null&&(Ie=Ct.get(vt),r=xt,r.setIndex(Ie)),K.isMesh)J.wireframe===!0?(R.setLineWidth(J.wireframeLinewidth*Ue()),r.setMode(et.LINES)):r.setMode(et.TRIANGLES);else if(K.isLine){let h=J.linewidth;h===void 0&&(h=1),R.setLineWidth(h*Ue()),K.isLineSegments?r.setMode(et.LINES):K.isLineLoop?r.setMode(et.LINE_LOOP):r.setMode(et.LINE_STRIP)}else K.isPoints?r.setMode(et.POINTS):K.isSprite&&r.setMode(et.TRIANGLES);if(K.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))r.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let h=K._multiDrawStarts,u=K._multiDrawCounts,m=K._multiDrawCount,M=vt?Ct.get(vt).bytesPerElement:1,I=ct.get(J).currentProgram.getUniforms();for(let k=0;k<m;k++)I.setValue(et,"_gl_DrawID",k),r.render(h[k]/M,u[k])}else if(K.isInstancedMesh)r.renderInstances(Ut,De,K.count);else if(X.isInstancedBufferGeometry){let h=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,u=Math.min(X.instanceCount,h);r.renderInstances(Ut,De,u)}else r.render(Ut,De)};function is(w,N,X,J){V!==null&&w.isNodeMaterial&&V.setObject(J,w),de===!0&&Ht.setState(w,X,!1),w.transparent===!0&&w.side===un&&w.forceSinglePass===!1?(w.side=yn,w.needsUpdate=!0,Hn(w,N,J),w.side=Zi,w.needsUpdate=!0,Hn(w,N,J),w.side=un):Hn(w,N,J)}this.compile=function(w,N,X=null){X===null&&(X=w),V!==null&&V.renderStart(w,N,X),T=Pt.get(X),T.init(N),E.push(T),X.traverseVisible(function(K){K.isLight&&K.layers.test(N.layers)&&(T.pushLight(K),K.castShadow&&T.pushShadow(K))}),w!==X&&w.traverseVisible(function(K){K.isLight&&K.layers.test(N.layers)&&(T.pushLight(K),K.castShadow&&T.pushShadow(K))}),T.setupLights(),V!==null&&V.updateLights(T.state.lightsArray),Me=this.localClippingEnabled,de=Ht.init(this.clippingPlanes,Me),de===!0&&Ht.setGlobalState(this.clippingPlanes,N),V!==null&&Yt.render(T.state.shadowsArray,X,N);let J=new Set;return w.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let at=K.material;if(at)if(Array.isArray(at))for(let it=0;it<at.length;it++){let pt=at[it];is(pt,X,N,K),J.add(pt)}else is(at,X,N,K),J.add(at)}),T=E.pop(),V!==null&&V.renderEnd(),J},this.compileAsync=function(w,N,X=null){let J=this.compile(w,N,X);return new Promise(K=>{function at(){if(J.forEach(function(it){let vt=ct.get(it).currentProgram;(vt===void 0||vt.isReady())&&J.delete(it)}),J.size===0){K(w);return}setTimeout(at,10)}pe.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let ss=null;function Rs(w){ss&&ss(w)}function Ls(){On.stop()}function Pi(){On.start()}let On=new Rp;On.setAnimationLoop(Rs),typeof self<"u"&&On.setContext(self),this.setAnimationLoop=function(w){ss=w,Bt.setAnimationLoop(w),w===null?On.stop():On.start()},Bt.addEventListener("sessionstart",Ls),Bt.addEventListener("sessionend",Pi),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;V!==null&&V.renderStart(w,N);let X=Bt.enabled===!0&&Bt.isPresenting===!0,J=O!==null&&(ht===null||X)&&O.begin(B,ht);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Bt.enabled===!0&&Bt.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(Bt.cameraAutoUpdate===!0&&Bt.updateCamera(N),N=Bt.getCamera()),w.isScene===!0&&w.onBeforeRender(B,w,N,ht),T=Pt.get(w,E.length),T.init(N),T.state.textureUnits=ft.getTextureUnits(),E.push(T),ue.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),le.setFromProjectionMatrix(ue,qn,N.reversedDepth),Me=this.localClippingEnabled,de=Ht.init(this.clippingPlanes,Me),L=Lt.get(w,P.length),L.init(),P.push(L),Bt.enabled===!0&&Bt.isPresenting===!0){let it=B.xr.getDepthSensingMesh();it!==null&&wn(it,N,-1/0,B.sortObjects)}wn(w,N,0,B.sortObjects),L.finish(),V!==null&&V.updateLights(T.state.lightsArray),B.sortObjects===!0&&L.sort(zt,jt),Pe=Bt.enabled===!1||Bt.isPresenting===!1||Bt.hasDepthSensing()===!1,Pe&&ee.addToRenderList(L,w),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),de===!0&&Ht.beginShadows();let K=T.state.shadowsArray;if(Yt.render(K,w,N),de===!0&&Ht.endShadows(),(J&&O.hasRenderPass())===!1){let it=L.opaque,pt=L.transmissive;if(T.setupLights(),N.isArrayCamera){let vt=N.cameras;if(pt.length>0)for(let wt=0,Mt=vt.length;wt<Mt;wt++){let Xt=vt[wt];ei(it,pt,w,Xt)}Pe&&ee.render(w);for(let wt=0,Mt=vt.length;wt<Mt;wt++){let Xt=vt[wt];Ns(L,w,Xt,Xt.viewport)}}else pt.length>0&&ei(it,pt,w,N),Pe&&ee.render(w),Ns(L,w,N)}ht!==null&&Q===0&&(ft.updateMultisampleRenderTarget(ht),ft.updateRenderTargetMipmap(ht)),J&&O.end(B),w.isScene===!0&&w.onAfterRender(B,w,N),Dt.resetDefaultState(),j=-1,rt=null,E.pop(),E.length>0?(T=E[E.length-1],ft.setTextureUnits(T.state.textureUnits),de===!0&&Ht.setGlobalState(B.clippingPlanes,T.state.camera)):T=null,P.pop(),P.length>0?L=P[P.length-1]:L=null,V!==null&&V.renderEnd()};function wn(w,N,X,J){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLightProbeGrid)T.pushLightProbeGrid(w);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||w.intersectsFrustum(le)){J&&Ge.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ue);let it=_t.update(w),pt=w.material;pt.visible&&L.push(w,it,pt,X,Ge.z,null,N)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||w.intersectsFrustum(le))){let it=_t.update(w),pt=w.material;if(J&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ge.copy(w.boundingSphere.center)):(it.boundingSphere===null&&it.computeBoundingSphere(),Ge.copy(it.boundingSphere.center)),Ge.applyMatrix4(w.matrixWorld).applyMatrix4(ue)),Array.isArray(pt)){let vt=it.groups;for(let wt=0,Mt=vt.length;wt<Mt;wt++){let Xt=vt[wt],Ut=pt[Xt.materialIndex];Ut&&Ut.visible&&L.push(w,it,Ut,X,Ge.z,Xt,N)}}else pt.visible&&L.push(w,it,pt,X,Ge.z,null,N)}}let at=w.children;for(let it=0,pt=at.length;it<pt;it++)wn(at[it],N,X,J)}function Ns(w,N,X,J){let{opaque:K,transmissive:at,transparent:it}=w;T.setupLightsView(X),de===!0&&Ht.setGlobalState(B.clippingPlanes,X),J&&R.viewport(lt.copy(J)),K.length>0&&_e(K,N,X),at.length>0&&_e(at,N,X),it.length>0&&_e(it,N,X),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function ei(w,N,X,J){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[J.id]===void 0){let Ut=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[J.id]=new bn(1,1,{generateMipmaps:!0,type:Ut?ti:Mn,minFilter:ji,samples:Math.max(4,W.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let at=T.state.transmissionRenderTarget[J.id],it=J.viewport||lt;at.setSize(it.z*B.transmissionResolutionScale,it.w*B.transmissionResolutionScale);let pt=B.getRenderTarget(),vt=B.getActiveCubeFace(),wt=B.getActiveMipmapLevel();B.setRenderTarget(at),B.getClearColor(kt),ne=B.getClearAlpha(),ne<1&&B.setClearColor(16777215,.5),B.clear(),Pe&&ee.render(X);let Mt=B.toneMapping;B.toneMapping=jn;let Xt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),T.setupLightsView(J),de===!0&&Ht.setGlobalState(B.clippingPlanes,J),_e(w,X,J),ft.updateMultisampleRenderTarget(at),ft.updateRenderTargetMipmap(at),pe.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let ce=0,De=N.length;ce<De;ce++){let Ie=N[ce],{object:r,geometry:h,material:u,group:m}=Ie;if(u.side===un&&r.layers.test(J.layers)){let M=u.side;u.side=yn,u.needsUpdate=!0,rs(r,X,J,h,u,m),u.side=M,u.needsUpdate=!0,Ut=!0}}Ut===!0&&(ft.updateMultisampleRenderTarget(at),ft.updateRenderTargetMipmap(at))}B.setRenderTarget(pt,vt,wt),B.setClearColor(kt,ne),Xt!==void 0&&(J.viewport=Xt),B.toneMapping=Mt}function _e(w,N,X){let J=N.isScene===!0?N.overrideMaterial:null;for(let K=0,at=w.length;K<at;K++){let it=w[K],{object:pt,geometry:vt,group:wt}=it,Mt=it.material;Mt.allowOverride===!0&&J!==null&&(Mt=J),pt.layers.test(X.layers)&&rs(pt,N,X,vt,Mt,wt)}}function rs(w,N,X,J,K,at){V!==null&&K.isNodeMaterial&&V.setObject(w,K),w.onBeforeRender(B,N,X,J,K,at),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),K.onBeforeRender(B,N,X,J,w,at),K.transparent===!0&&K.side===un&&K.forceSinglePass===!1?(K.side=yn,K.needsUpdate=!0,B.renderBufferDirect(X,N,J,K,w,at),K.side=Zi,K.needsUpdate=!0,B.renderBufferDirect(X,N,J,K,w,at),K.side=un):B.renderBufferDirect(X,N,J,K,w,at),w.onAfterRender(B,N,X,J,K,at)}function Hn(w,N,X){N.isScene!==!0&&(N=$e);let J=ct.get(w),K=T.state.lights,at=T.state.shadowsArray,it=K.state.version,pt=Rt.getParameters(w,K.state,at,N,X,T.state.lightProbeGridArray),vt=Rt.getProgramCacheKey(pt),wt=J.programs;J.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?N.environment:null,J.fog=N.fog;let Mt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;J.envMap=Tt.get(w.envMap||J.environment,Mt),J.envMapRotation=J.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,wt===void 0&&(w.addEventListener("dispose",dn),wt=new Map,J.programs=wt);let Xt=wt.get(vt);if(Xt!==void 0){if(J.currentProgram===Xt&&J.lightsStateVersion===it)return Os(w,pt),Xt}else pt.uniforms=Rt.getUniforms(w),V!==null&&w.isNodeMaterial&&V.build(w,X,pt),w.onBeforeCompile(pt,B),Xt=Rt.acquireProgram(pt,vt),wt.set(vt,Xt),J.uniforms=pt.uniforms;let Ut=J.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ut.clippingPlanes=Ht.uniform),Os(w,pt),J.needsLights=G(w),J.lightsStateVersion=it,J.needsLights&&(Ut.ambientLightColor.value=K.state.ambient,Ut.lightProbe.value=K.state.probe,Ut.sunLights.value=K.state.sun,Ut.sunLightShadows.value=K.state.sunShadow,Ut.directionalLights.value=K.state.directional,Ut.directionalLightShadows.value=K.state.directionalShadow,Ut.spotLights.value=K.state.spot,Ut.spotLightShadows.value=K.state.spotShadow,Ut.rectAreaLights.value=K.state.rectArea,Ut.ltc_1.value=K.state.rectAreaLTC1,Ut.ltc_2.value=K.state.rectAreaLTC2,Ut.pointLights.value=K.state.point,Ut.pointLightShadows.value=K.state.pointShadow,Ut.hemisphereLights.value=K.state.hemi,Ut.sunShadowMatrix.value=K.state.sunShadowMatrix,Ut.sunShadowCascade.value=K.state.sunShadowCascade,Ut.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ut.spotLightMatrix.value=K.state.spotLightMatrix,Ut.spotLightMap.value=K.state.spotLightMap,Ut.pointShadowMatrix.value=K.state.pointShadowMatrix),J.lightProbeGrid=T.state.lightProbeGridArray.length>0,J.currentProgram=Xt,J.uniformsList=null,Xt}function Ds(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=Pr.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function Os(w,N){let X=ct.get(w);X.outputColorSpace=N.outputColorSpace,X.batching=N.batching,X.batchingColor=N.batchingColor,X.instancing=N.instancing,X.instancingColor=N.instancingColor,X.instancingMorph=N.instancingMorph,X.skinning=N.skinning,X.morphTargets=N.morphTargets,X.morphNormals=N.morphNormals,X.morphColors=N.morphColors,X.morphTargetsCount=N.morphTargetsCount,X.numClippingPlanes=N.numClippingPlanes,X.numIntersection=N.numClipIntersection,X.vertexAlphas=N.vertexAlphas,X.vertexTangents=N.vertexTangents,X.toneMapping=N.toneMapping}function Fs(w,N){if(w.length===0)return null;if(w.length===1)return w[0].texture!==null?w[0]:null;S.setFromMatrixPosition(N.matrixWorld);for(let X=0,J=w.length;X<J;X++){let K=w[X];if(K.texture!==null&&K.boundingBox.containsPoint(S))return K}return null}function Gn(w,N,X,J,K){N.isScene!==!0&&(N=$e),ft.resetTextureUnits();let at=N.fog,it=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?N.environment:null,pt=ht===null?B.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:xe.workingColorSpace,vt=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,wt=Tt.get(J.envMap||it,vt),Mt=J.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Xt=!!X.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ut=!!X.morphAttributes.position,ce=!!X.morphAttributes.normal,De=!!X.morphAttributes.color,Ie=jn;J.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(Ie=B.toneMapping);let r=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,h=r!==void 0?r.length:0,u=ct.get(J),m=T.state.lights;if(de===!0&&(Me===!0||w!==rt)){let St=w===rt&&J.id===j;Ht.setState(J,w,St)}let M=!1;J.version===u.__version?(u.needsLights&&u.lightsStateVersion!==m.state.version||u.outputColorSpace!==pt||K.isBatchedMesh&&u.batching===!1||!K.isBatchedMesh&&u.batching===!0||K.isBatchedMesh&&u.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&u.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&u.instancing===!1||!K.isInstancedMesh&&u.instancing===!0||K.isSkinnedMesh&&u.skinning===!1||!K.isSkinnedMesh&&u.skinning===!0||K.isInstancedMesh&&u.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&u.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&u.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&u.instancingMorph===!1&&K.morphTexture!==null||u.envMap!==wt||J.fog===!0&&u.fog!==at||u.numClippingPlanes!==void 0&&(u.numClippingPlanes!==Ht.numPlanes||u.numIntersection!==Ht.numIntersection)||u.vertexAlphas!==Mt||u.vertexTangents!==Xt||u.morphTargets!==Ut||u.morphNormals!==ce||u.morphColors!==De||u.toneMapping!==Ie||u.morphTargetsCount!==h||!!u.lightProbeGrid!=T.state.lightProbeGridArray.length>0)&&(M=!0):(M=!0,u.__version=J.version);let I=u.currentProgram;M===!0&&(I=Hn(J,N,K),V&&J.isNodeMaterial&&V.onUpdateProgram(J,I,u));let k=!1,$=!1,Z=!1,nt=I.getUniforms(),yt=u.uniforms;if(R.useProgram(I.program)&&(k=!0,$=!0,Z=!0),J.id!==j&&(j=J.id,$=!0),u.needsLights){let St=Fs(T.state.lightProbeGridArray,K);u.lightProbeGrid!==St&&(u.lightProbeGrid=St,$=!0)}if(k||rt!==w){R.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),nt.setValue(et,"projectionMatrix",w.projectionMatrix),nt.setValue(et,"viewMatrix",w.matrixWorldInverse);let $t=nt.map.cameraPosition;$t!==void 0&&$t.setValue(et,Ce.setFromMatrixPosition(w.matrixWorld)),W.logarithmicDepthBuffer&&nt.setValue(et,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&nt.setValue(et,"isOrthographic",w.isOrthographicCamera===!0),rt!==w&&(rt=w,$=!0,Z=!0)}if(u.needsLights&&(m.state.sunShadowMap.length>0&&nt.setValue(et,"sunShadowMap",m.state.sunShadowMap,ft),m.state.directionalShadowMap.length>0&&nt.setValue(et,"directionalShadowMap",m.state.directionalShadowMap,ft),m.state.spotShadowMap.length>0&&nt.setValue(et,"spotShadowMap",m.state.spotShadowMap,ft),m.state.pointShadowMap.length>0&&nt.setValue(et,"pointShadowMap",m.state.pointShadowMap,ft)),K.isSkinnedMesh){nt.setOptional(et,K,"bindMatrix"),nt.setOptional(et,K,"bindMatrixInverse");let St=K.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),nt.setValue(et,"boneTexture",St.boneTexture,ft))}K.isBatchedMesh&&(nt.setOptional(et,K,"batchingTexture"),nt.setValue(et,"batchingTexture",K._matricesTexture,ft),nt.setOptional(et,K,"batchingIdTexture"),nt.setValue(et,"batchingIdTexture",K._indirectTexture,ft),nt.setOptional(et,K,"batchingColorTexture"),K._colorsTexture!==null&&nt.setValue(et,"batchingColorTexture",K._colorsTexture,ft));let mt=X.morphAttributes;if((mt.position!==void 0||mt.normal!==void 0||mt.color!==void 0)&&U.update(K,X,I),($||u.receiveShadow!==K.receiveShadow)&&(u.receiveShadow=K.receiveShadow,nt.setValue(et,"receiveShadow",K.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&N.environment!==null&&(yt.envMapIntensity.value=N.environmentIntensity),yt.dfgLUT!==void 0&&(yt.dfgLUT.value=Eb()),$){if(nt.setValue(et,"toneMappingExposure",B.toneMappingExposure),u.needsLights&&F(yt,Z),at&&J.fog===!0&&Vt.refreshFogUniforms(yt,at),Vt.refreshMaterialUniforms(yt,J,gt,ut,T.state.transmissionRenderTarget[w.id]),u.needsLights&&u.lightProbeGrid){let St=u.lightProbeGrid;yt.probesSH.value=St.texture,yt.probesMin.value.copy(St.boundingBox.min),yt.probesMax.value.copy(St.boundingBox.max),yt.probesResolution.value.copy(St.resolution)}Pr.upload(et,Ds(u),yt,ft)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Pr.upload(et,Ds(u),yt,ft),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&nt.setValue(et,"center",K.center),nt.setValue(et,"modelViewMatrix",K.modelViewMatrix),nt.setValue(et,"normalMatrix",K.normalMatrix),nt.setValue(et,"modelMatrix",K.matrixWorld),J.uniformsGroups!==void 0){let St=J.uniformsGroups;for(let $t=0,se=St.length;$t<se;$t++){let he=St[$t];bt.update(he,I),bt.bind(he,I)}}return I}function F(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.sunLights.needsUpdate=N,w.sunLightShadows.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function G(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return ht},this.setRenderTargetTextures=function(w,N,X){let J=ct.get(w);J.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),ct.get(w.texture).__webglTexture=N,ct.get(w.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:X,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){let X=ct.get(w);X.__webglFramebuffer=N,X.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,X=0){ht=w,q=N,Q=X;let J=null,K=!1,at=!1;if(w){let pt=ct.get(w);if(pt.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(et.FRAMEBUFFER,pt.__webglFramebuffer),lt.copy(w.viewport),Et.copy(w.scissor),Ft=w.scissorTest,R.viewport(lt),R.scissor(Et),R.setScissorTest(Ft),j=-1;return}else if(pt.__webglFramebuffer===void 0)ft.setupRenderTarget(w);else if(pt.__hasExternalTextures)ft.rebindTextures(w,ct.get(w.texture).__webglTexture,ct.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Mt=w.depthTexture;if(pt.__boundDepthTexture!==Mt){if(Mt!==null&&ct.has(Mt)&&(w.width!==Mt.image.width||w.height!==Mt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ft.setupDepthRenderbuffer(w)}}let vt=w.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(at=!0);let wt=ct.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(wt[N])?J=wt[N][X]:J=wt[N],K=!0):w.samples>0&&ft.useMultisampledRTT(w)===!1?J=ct.get(w).__webglMultisampledFramebuffer:Array.isArray(wt)?J=wt[X]:J=wt,lt.copy(w.viewport),Et.copy(w.scissor),Ft=w.scissorTest}else lt.copy(Nt).multiplyScalar(gt).floor(),Et.copy(oe).multiplyScalar(gt).floor(),Ft=ze;if(X!==0&&(J=H),R.bindFramebuffer(et.FRAMEBUFFER,J)&&R.drawBuffers(w,J),R.viewport(lt),R.scissor(Et),R.setScissorTest(Ft),K){let pt=ct.get(w.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_CUBE_MAP_POSITIVE_X+N,pt.__webglTexture,X)}else if(at){let pt=N;for(let vt=0;vt<w.textures.length;vt++){let wt=ct.get(w.textures[vt]);et.framebufferTextureLayer(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0+vt,wt.__webglTexture,X,pt)}}else if(w!==null&&X!==0){let pt=ct.get(w.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,pt.__webglTexture,X)}j=-1};function ot(w){let N=ct.get(w);return(N.__readFormat!==w.format||N.__readType!==w.type)&&(N.__readFormat=w.format,N.__readType=w.type,N.__formatReadable=W.textureFormatReadable(w.format),N.__typeReadable=W.textureTypeReadable(w.type)),N}this.readRenderTargetPixels=function(w,N,X,J,K,at,it,pt=0){if(!(w&&w.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=ct.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&it!==void 0&&(vt=vt[it]),vt){R.bindFramebuffer(et.FRAMEBUFFER,vt);try{let wt=w.textures[pt],Mt=wt.format,Xt=wt.type;w.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+pt);let Ut=ot(wt);if(Ut.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ut.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-J&&X>=0&&X<=w.height-K&&et.readPixels(N,X,J,K,At.convert(Mt),At.convert(Xt),at)}finally{let wt=ht!==null?ct.get(ht).__webglFramebuffer:null;R.bindFramebuffer(et.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(w,N,X,J,K,at,it,pt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=ct.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&it!==void 0&&(vt=vt[it]),vt)if(N>=0&&N<=w.width-J&&X>=0&&X<=w.height-K){R.bindFramebuffer(et.FRAMEBUFFER,vt);let wt=w.textures[pt],Mt=wt.format,Xt=wt.type;w.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+pt);let Ut=ot(wt);if(Ut.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ut.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ce=et.createBuffer();et.bindBuffer(et.PIXEL_PACK_BUFFER,ce),et.bufferData(et.PIXEL_PACK_BUFFER,at.byteLength,et.STREAM_READ),et.readPixels(N,X,J,K,At.convert(Mt),At.convert(Xt),0),et.bindBuffer(et.PIXEL_PACK_BUFFER,null);let De=ht!==null?ct.get(ht).__webglFramebuffer:null;R.bindFramebuffer(et.FRAMEBUFFER,De);let Ie=et.fenceSync(et.SYNC_GPU_COMMANDS_COMPLETE,0);return et.flush(),await Qd(et,Ie,4),et.bindBuffer(et.PIXEL_PACK_BUFFER,ce),et.getBufferSubData(et.PIXEL_PACK_BUFFER,0,at),et.bindBuffer(et.PIXEL_PACK_BUFFER,null),et.deleteBuffer(ce),et.deleteSync(Ie),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,X=0){let J=Math.pow(2,-X),K=Math.floor(w.image.width*J),at=Math.floor(w.image.height*J),it=N!==null?N.x:0,pt=N!==null?N.y:0;ft.setTexture2D(w,0),et.copyTexSubImage2D(et.TEXTURE_2D,X,0,0,it,pt,K,at),R.unbindTexture()},this.copyTextureToTexture=function(w,N,X=null,J=null,K=0,at=0){let it,pt,vt,wt,Mt,Xt,Ut,ce,De,Ie=w.isCompressedTexture?w.mipmaps[at]:w.image;if(X!==null)it=X.max.x-X.min.x,pt=X.max.y-X.min.y,vt=X.isBox3?X.max.z-X.min.z:1,wt=X.min.x,Mt=X.min.y,Xt=X.isBox3?X.min.z:0;else{let yt=Math.pow(2,-K);it=Math.floor(Ie.width*yt),pt=Math.floor(Ie.height*yt),w.isDataArrayTexture?vt=Ie.depth:w.isData3DTexture?vt=Math.floor(Ie.depth*yt):vt=1,wt=0,Mt=0,Xt=0}J!==null?(Ut=J.x,ce=J.y,De=J.z):(Ut=0,ce=0,De=0);let r=At.convert(N.format),h=At.convert(N.type),u;N.isData3DTexture?(ft.setTexture3D(N,0),u=et.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(ft.setTexture2DArray(N,0),u=et.TEXTURE_2D_ARRAY):(ft.setTexture2D(N,0),u=et.TEXTURE_2D),R.activeTexture(et.TEXTURE0),R.pixelStorei(et.UNPACK_FLIP_Y_WEBGL,N.flipY),R.pixelStorei(et.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),R.pixelStorei(et.UNPACK_ALIGNMENT,N.unpackAlignment);let m=R.getParameter(et.UNPACK_ROW_LENGTH),M=R.getParameter(et.UNPACK_IMAGE_HEIGHT),I=R.getParameter(et.UNPACK_SKIP_PIXELS),k=R.getParameter(et.UNPACK_SKIP_ROWS),$=R.getParameter(et.UNPACK_SKIP_IMAGES);R.pixelStorei(et.UNPACK_ROW_LENGTH,Ie.width),R.pixelStorei(et.UNPACK_IMAGE_HEIGHT,Ie.height),R.pixelStorei(et.UNPACK_SKIP_PIXELS,wt),R.pixelStorei(et.UNPACK_SKIP_ROWS,Mt),R.pixelStorei(et.UNPACK_SKIP_IMAGES,Xt);let Z=w.isDataArrayTexture||w.isData3DTexture,nt=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){let yt=ct.get(w),mt=ct.get(N),St=ct.get(yt.__renderTarget),$t=ct.get(mt.__renderTarget);R.bindFramebuffer(et.READ_FRAMEBUFFER,St.__webglFramebuffer),R.bindFramebuffer(et.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let se=0;se<vt;se++)Z&&(et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,ct.get(w).__webglTexture,K,Xt+se),et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,ct.get(N).__webglTexture,at,De+se)),et.blitFramebuffer(wt,Mt,it,pt,Ut,ce,it,pt,et.DEPTH_BUFFER_BIT,et.NEAREST);R.bindFramebuffer(et.READ_FRAMEBUFFER,null),R.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else if(K!==0||w.isRenderTargetTexture||ct.has(w)){let yt=ct.get(w),mt=ct.get(N);R.bindFramebuffer(et.READ_FRAMEBUFFER,z),R.bindFramebuffer(et.DRAW_FRAMEBUFFER,Y);for(let St=0;St<vt;St++)Z?et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,yt.__webglTexture,K,Xt+St):et.framebufferTexture2D(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,yt.__webglTexture,K),nt?et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,mt.__webglTexture,at,De+St):et.framebufferTexture2D(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,mt.__webglTexture,at),K!==0?et.blitFramebuffer(wt,Mt,it,pt,Ut,ce,it,pt,et.COLOR_BUFFER_BIT,et.NEAREST):nt?et.copyTexSubImage3D(u,at,Ut,ce,De+St,wt,Mt,it,pt):et.copyTexSubImage2D(u,at,Ut,ce,wt,Mt,it,pt);R.bindFramebuffer(et.READ_FRAMEBUFFER,null),R.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else nt?w.isDataTexture||w.isData3DTexture?et.texSubImage3D(u,at,Ut,ce,De,it,pt,vt,r,h,Ie.data):N.isCompressedArrayTexture?et.compressedTexSubImage3D(u,at,Ut,ce,De,it,pt,vt,r,Ie.data):et.texSubImage3D(u,at,Ut,ce,De,it,pt,vt,r,h,Ie):w.isDataTexture?et.texSubImage2D(et.TEXTURE_2D,at,Ut,ce,it,pt,r,h,Ie.data):w.isCompressedTexture?et.compressedTexSubImage2D(et.TEXTURE_2D,at,Ut,ce,Ie.width,Ie.height,r,Ie.data):et.texSubImage2D(et.TEXTURE_2D,at,Ut,ce,it,pt,r,h,Ie);R.pixelStorei(et.UNPACK_ROW_LENGTH,m),R.pixelStorei(et.UNPACK_IMAGE_HEIGHT,M),R.pixelStorei(et.UNPACK_SKIP_PIXELS,I),R.pixelStorei(et.UNPACK_SKIP_ROWS,k),R.pixelStorei(et.UNPACK_SKIP_IMAGES,$),at===0&&N.generateMipmaps&&et.generateMipmap(u),R.unbindTexture()},this.initRenderTarget=function(w){ct.get(w).__webglFramebuffer===void 0&&ft.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ft.setTextureCube(w,0):w.isData3DTexture?ft.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ft.setTexture2DArray(w,0):ft.setTexture2D(w,0),R.unbindTexture()},this.resetState=function(){q=0,Q=0,ht=null,R.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}}});function bc(n,t){let e=0;for(let i of t)xi(n,i)&&(e+=qe(i)>0?1:-1);return e>0}function Su(n){let t=kp(n);return Ab(t)}function kp(n,t=n.ops.filter(e=>e.kind!=="chamfer")){let e=n.stock.top;t=t.filter(p=>p.enabled!==!1);let i=t.filter(p=>p.kind==="cutout"),s=i.some(p=>!p.inner)?Fn(i.flatMap(p=>p.region)):[[[n.stock.minX,n.stock.minY],[n.stock.maxX,n.stock.minY],[n.stock.maxX,n.stock.maxY],[n.stock.minX,n.stock.maxY]]],o=new Map;for(let p of t){let x=p.kind==="pocket"?p.region:p.kind==="inside"?p.zBottom>0?si(p.loops,ye(p.loops,-p.tool.diameter)):p.loops:null;if(!x?.length)continue;let y=Math.max(0,p.zBottom);o.set(y,[...o.get(y)||[],...x])}let c=[...o.keys()].sort((p,x)=>p-x),l=[],a=[];for(let p of c){let x=Fn(o.get(p)),y=We(ha(si(x,a),s),.01);p>0&&y.length&&l.push({z:p,region:y}),a=Fn([...a,...x])}let f=Fn(i.filter(p=>p.inner).flatMap(p=>p.region)),d=f.length?Fn([...o.values()].flat().filter(p=>bc(p[0],f))):[],g=We(Fn([...si(s,a),...si(f,d)]),.01);return l.push({z:e,region:g}),l}function Ab(n){let t=o=>{for(let c of n)if(bc(o,c.region))return c.z;return 0},e=[],i=[],s=(o,c,l)=>(e.push(o,c,l),e.length/3-1);for(let o of n)for(let[c,...l]of Un(o.region)){let a=y=>y.map(([b,v])=>new Wt(b,v)),f=a(c),d=l.map(a),g=Io.triangulateShape(f,d),p=[...f,...d.flat()],x=e.length/3;for(let y of p)e.push(y.x,y.y,o.z);for(let y of g)i.push(x+y[0],x+y[1],x+y[2]);for(let y of[c,...l])for(let b=0;b<y.length;b++){let v=y[b],_=y[(b+1)%y.length],A=_[0]-v[0],C=_[1]-v[1],S=Math.hypot(A,C);if(S<1e-9)continue;let L=(v[0]+_[0])/2,T=(v[1]+_[1])/2,P=C/S*.05,E=-A/S*.05,O=bc([L+P,T+E],o.region)?[L-P,T-E]:[L+P,T+E],B=t(O);if(B>=o.z-1e-6)continue;let D=s(v[0],v[1],o.z),V=s(_[0],_[1],o.z),H=s(_[0],_[1],B),z=s(v[0],v[1],B);i.push(D,V,H,D,H,z)}}return{positions:Float32Array.from(e),indices:Uint32Array.from(i)}}var wu=Qt(()=>{Qo();Vs()});function Vn(n,t,e){let i=Math.max(1,Math.ceil((n-t)/e-1e-6));return Array.from({length:i},(s,o)=>n-(o+1)*(n-t)/i)}function As(n,t,e,i,s,o,c){let l=[...t.breaks(e,i),i];if(c)for(let f of c.edges(e,i))l.push(f);l.sort((f,d)=>f-d);let a=e;for(let f of l){if(f-a<1e-9)continue;let d=(a+f)/2,g=c&&c.inside(d)?c.top:-1/0,[p,x]=t.at(a),y=Math.max(s(a),g),b=n.at;b&&(Math.abs(b.z-y)>1e-6||Math.abs(b.x-p)>1e-6||Math.abs(b.y-x)>1e-6)&&n.feed(p,x,y,o);let[v,_]=t.at(f);n.feed(v,_,Math.max(s(f),g),o),a=f}}function Rb(n,t){if(!(t>0)||!(n.length>0))return 0;let e=0,i=0,s=0,o=n.p;for(let c=0;c<o.length;c++){let[l,a]=o[c],[f,d]=o[(c+1)%o.length],g=l*d-f*a;e+=g,i+=(l+f)*g,s+=(a+d)*g}if(Math.abs(e)<1e-12)return 0;i/=3*e,s/=3*e;for(let[c,l]of o)if(Math.hypot(c-i,l-s)>=t/2)return 0;return n.length/(2*Math.PI)}function Lb(n,t){let e=Math.tan(t.rampAngle*Math.PI/180);if(t.packsChips||!(t.plunge>0)||!(t.feed>0))return e;let i=Rb(n,t.toolR);if(!i)return e;let s=t.accel>0?Math.min(t.feed,Math.sqrt(t.accel*i)*60):t.feed;return Math.max(e,Math.min(t.plunge,t.feed)/s)}function ta(n,t,e,i,s,o,c){let l=Math.tan(o.rampAngle*Math.PI/180),a=t.length<1?l:Lb(t,o),f=a>l*1.001,d=Math.max(0,(i-s)/a);if(t.length<1||d<1e-6||a>1){let[x,y]=t.at(e),b=f?Vn(i,s,o.stepdown):[s];for(let v of b)n.feed(x,y,c&&c.inside(e)?Math.max(v,c.top):v,f?Math.min(o.plunge,o.feed):o.plunge),As(n,t,e,e+t.length,()=>v,o.feed,c);return e}let g=f?Math.max(1,Math.min(o.feed,Math.round(o.plunge*Math.sqrt(1+a*a)/a))):Math.min(o.feed,o.plunge*2),p=e+d;return As(n,t,e,p,x=>i-(x-e)/d*(i-s),g,c),As(n,t,p,p+t.length,()=>s,o.feed,c),p}function Nb(n,t,e,i){let s=[];for(let o=t,c=0;c<500;o+=e,c++){let l=ri(We(ye(n,-o,i),.001),.005);if(!l.length)break;s.push(l)}return s}function Db(n){let t=n.map((s,o)=>s.map(c=>({loop:c,depth:o,kids:[]})));for(let s=1;s<t.length;s++)for(let o of t[s])(t[s-1].find(l=>xi(o.loop[0],l.loop)&&Math.sign(qe(l.loop))===Math.sign(qe(o.loop)))||t[s-1].find(l=>xi(o.loop[0],l.loop))||t[0][0]).kids.push(o);let e=[],i=s=>{if(!s.kids.length){e.push([s.loop]);return}for(let o of s.kids)i(o);e[e.length-1].push(s.loop)};for(let s of t[0]||[])qe(s.loop)>0&&i(s);for(let s of t[0]||[])qe(s.loop)<=0&&!t[0].some(o=>o.kids.includes(s))&&i(s);return e}function Rr(n,t){let e=0;for(let i of t)xi(n,i)&&(e+=qe(i)>0?1:-1);return e>0}function Ob(n,t,e){let i=Math.max(2,Math.ceil(Math.hypot(t[0]-n[0],t[1]-n[1])/.2));for(let s=1;s<i;s++){let o=s/i;if(!Rr([n[0]+(t[0]-n[0])*o,n[1]+(t[1]-n[1])*o],e))return!1}return!0}function Mc(n,t,e,i,s,o,c,l=null,a=null){let f=Math.min(i.stepover,e*.95),d=Nb(t,e+c,f,c>=.2?.05:void 0);if(!d.length)return;let g=ye(t,-(e+c)+.01),p=Db(d),x=s;for(let y of Vn(s,o,i.stepdown)){for(let b of p){let v=new Nn(b[0]),[_,A]=v.at(0);n.goTo(_,A,Math.max(x,a?a(_,A):x)),n.feed(_,A,x,i.plunge);let C=ta(n,v,0,x,y,i);for(let S=1;S<b.length;S++){let L=v.at(C),T=new Nn(b[S]),P=T.nearest(L);if(!Ob(L,T.at(P),g)){[_,A]=T.at(P);let E=n.travel?Math.max(x+1,Math.min(l??1/0,n.travel({x:L[0],y:L[1]},{x:_,y:A}))):l??x+1;n.rapid(L[0],L[1],E),n.rapid(_,A,E);let O=Math.max(x,a?a(_,A):x)+1;E>O&&n.rapid(_,A,O),n.feed(_,A,y,i.plunge)}As(n,T,P,P+T.length,()=>y,i.feed),v=T,C=P}}x=y}n.retract()}function zp(n,t,e,i,s,o,c){let l=ri(We(ye(t,-e),.001),.005);for(let a of l){let f=new Nn(a),[d,g]=f.at(0);n.goTo(d,g,s);for(let p of Vn(s,o,c))n.feed(d,g,p,i.plunge),As(n,f,0,f.length,()=>p,i.feed*.9);n.retract()}}function Fb(n,t,e,i,s,o,c,l){let a=e?ye(e,-(i-.05)):null,f=e?ye(e,-(i+.05)):null,d=g=>!e||Rr(g,a)&&!Rr(g,f);for(let g of ri(We(ye(t,-(i+.02)),.001),.005)){let p=new Nn(g),x=Math.max(8,Math.ceil(p.length/.5)),y=Array.from({length:x},(_,A)=>d(p.at(A/x*p.length)));if(!y.some(Boolean))continue;let b=y.every(Boolean),v=b?0:y.indexOf(!1);for(let _=0;_<x;_++){let A=(v+_)%x;if(!y[A]||!b&&y[(A-1+x)%x])continue;let C=A;for(;C-A<x-1&&y[(C+1)%x];)C++;let S=A/x*p.length,L=b?S+p.length:(C+1)/x*p.length,[T,P]=p.at(S);if(n.goTo(T,P,Math.max(o,l(T,P))),n.feed(T,P,c,s.plunge),As(n,p,S,L,()=>c,s.feed*.9),n.retract(),b)break}}}function Ub(n,t,e){for(let i of t)for(let s of Ts(i.loops.map(o=>[o]),n.at).map(o=>o[0])){let o=new Nn(s.slice().reverse()),c=Math.max(8,Math.ceil(o.length/.25)),l=Array.from({length:c},(d,g)=>{let p=o.at(g/c*o.length);return!Rr(p,i.bad)&&(!i.keep||Rr(p,i.keep))});if(!l.some(Boolean))continue;let a=l.every(Boolean),f=a?0:l.indexOf(!1);for(let d=0;d<c;d++){let g=(f+d)%c;if(!l[g]||!a&&l[(g-1+c)%c])continue;let p=g;for(;p-g<c-1&&l[(p+1)%c];)p++;let x=g/c*o.length,y=a?x+o.length:p/c*o.length;if(!a&&y-x<.5)continue;let[b,v]=o.at(x);for(let _ of Vn(i.z,i.z-i.depth,Math.max(e.stepdown,i.depth/2)))a?(!n.at||Math.hypot(n.at.x-b,n.at.y-v)>1e-6)&&n.goTo(b,v,i.z):n.goTo(b,v,i.z),n.feed(b,v,_,e.plunge),As(n,o,x,y,()=>_,e.feed),a||n.retract();if(n.retract(),a)break}}}function kb(n,t,e,i,s,o,c){let l=We(si(t,ye(ye(t,-i),i)),.01);if(!l.length)return;let a=ye(l,e+.5);for(let f of ri(We(ye(t,-e),.001),.005)){let d=new Nn(f),g=Math.max(8,Math.ceil(d.length/.25)),p=Array.from({length:g},(y,b)=>a.some(v=>xi(d.at(b/g*d.length),v)));if(p.every(Boolean)){zp(n,t,e,s,o,c,s.stepdown);return}let x=p.indexOf(!1);for(let y=0;y<g;y++){let b=(x+y)%g;if(!p[b]||p[(b-1+g)%g])continue;let v=b;for(;p[(v+1)%g]&&v-b<g;)v++;let _=b/g*d.length,A=(v+1)/g*d.length,[C,S]=d.at(_);n.goTo(C,S,o);let L=!0;for(let T of Vn(o,c,s.stepdown)){let P=[...d.breaks(_,A),A],E=L?P:[...P.slice(0,-1).reverse(),_],[O,B]=d.at(L?_:A);n.feed(O,B,T,s.plunge);for(let D of E){let[V,H]=d.at(D);n.feed(V,H,T,s.feed)}L=!L}n.retract()}}}function Bb(n,t,e,i,s,o){let c=Math.min(i.stepover,e*1.6),l=t.minX-e-2,a=t.maxX+e+2;for(let f of Vn(s,o,i.stepdown)){let d=t.minY+e*.6;n.goTo(l,d,s),n.feed(l,d,f,i.plunge);let g=1;for(;n.feed(g>0?a:l,d,f,i.feed),!(d>=t.maxY-e*.6-1e-6);)d=Math.min(d+c,t.maxY-e*.6),n.feed(g>0?a:l,d,f,i.feed),g=-g}n.retract()}function zb(n,t,e,i){let s=t.thread,o=t.tool.cut??t.tool.diameter,c=Math.max(0,(s.major-o)/2),l=s.pitch,a=s.hand==="left"?-1:1,f=72,d=t.centers.slice();for(;d.length;){let g=n.at||d[0],p=0;d.forEach((y,b)=>{Math.hypot(y.x-g.x,y.y-g.y)<Math.hypot(d[p].x-g.x,d[p].y-g.y)&&(p=b)});let[x]=d.splice(p,1);n.goTo(x.x,x.y,t.zTop);for(let y of Bp[i]||Bp.balanced){let b=c*y;n.feed(x.x,x.y,t.zTop,e.plunge),n.feed(x.x,x.y,s.zLow,e.plunge);let v=s.zLow;for(let P=1;P<=f/2;P++){let E=Math.PI+Math.PI*P/(f/2);v=s.zLow+l/4*(P/(f/2)),n.feed(x.x+b/2+b/2*Math.cos(E),x.y+a*(b/2)*Math.sin(E),v,e.feed)}let _=(s.zHigh-v)/l,A=Math.max(1,Math.ceil(_*f)),C=0;for(let P=1;P<=A;P++)C=2*Math.PI*_*P/A,n.feed(x.x+b*Math.cos(C),x.y+a*b*Math.sin(C),v+l*C/(2*Math.PI),e.feed);let S=v+l*_,L=x.x+b/2*Math.cos(C),T=x.y+a*(b/2)*Math.sin(C);for(let P=1;P<=f/2;P++){let E=C+Math.PI*P/(f/2);n.feed(L+b/2*Math.cos(E),T+a*(b/2)*Math.sin(E),Math.min(t.zTop,S+l/4*(P/(f/2))),e.feed)}}n.feed(x.x,x.y,t.zTop,e.feed),n.retract()}}function Vb(n,t,e,i,s,o){let c=t.slice();for(;c.length;){let l=n.at||c[0],a=0;c.forEach((x,y)=>{Math.hypot(x.x-l.x,x.y-l.y)<Math.hypot(c[a].x-l.x,c[a].y-l.y)&&(a=y)});let[f]=c.splice(a,1),d=Math.max(0,f.d/2-e),g=Math.max(1,Math.ceil((s-o)/i.stepdown-1e-6)),p=Math.max(12,Math.ceil(2*Math.PI*d/.05));n.goTo(f.x,f.y,s),n.feed(f.x,f.y,s,i.plunge),n.feed(f.x+d,f.y,s,i.feed);for(let x=1;x<=(g+1)*p;x++){let y=2*Math.PI*x/p,b=Math.max(o,s-(s-o)*x/(g*p));n.feed(f.x+d*Math.cos(y),f.y+d*Math.sin(y),b,i.feed)}n.feed(f.x,f.y,o,i.feed),n.retract()}}function Hb(n,t,e,i,s,o){let c=Math.max(.5,o*1.5);for(let l of t){n.goTo(l.x,l.y,i);let a=i;for(;a>s+1e-6;){let f=Math.max(s,a-c);a<i&&n.rapid(l.x,l.y,a+.5),n.feed(l.x,l.y,f,e.plunge),n.rapid(l.x,l.y,i+1),a=f}n.retract()}}function Vp(n,t,e,i,s=null){let o=s?s.length:Math.max(0,Math.round(t.tabs.count));if(!t.tabs.enabled||!o)return null;let c=t.tabs.length??yi(t.material).length,l=2*e+c,a=Array.from({length:o},(d,g)=>{let p=s?s[g]:(g+.5)/o*n;return[p-l/2,p+l/2]}),f=n;return{top:i+(t.tabs.height??yi(t.material).height),inside:d=>{let g=(d%f+f)%f;return a.some(([p,x])=>g>p&&g<x)},edges:(d,g)=>{let p=[];for(let x=Math.floor(d/f);x*f<=g;x++)for(let[y,b]of a)for(let v of[y,b]){let _=x*f+v;_>d&&_<g&&p.push(_)}return p}}}function Hp(n,t){let e=[];for(let i of n){let s=new Nn(i);for(let o=0;o<t;o++)e.push(s.at((o+.5)/t*s.length))}return e}function Gp(n,t,e,i){return!t||!t.length?null:t.map(s=>n.project(s)).filter(s=>s.dist<=i).map(s=>s.at).sort((s,o)=>s-o)}function Gb(n,t,e,i,s,o,c,l){let a=[{off:e+l,fd:i}];l>0&&a.push({off:e,fd:{...i,feed:Math.round(i.feed*.9)},finish:!0});let f=Math.max(0,Math.round(c.tabs.count));for(let d of a)for(let g of Un(t).map(p=>p[0])){let p=ri(We(ye([g],d.off),.001),.005).filter(y=>qe(y)>0),x=l>0&&!d.finish&&c.tabs.enabled&&f?Hp(ri(We(ye([g],e),.001),.005).filter(y=>qe(y)>0).map(y=>y.slice().reverse()),f):null;for(let y of p){let b=new Nn(y.slice().reverse()),v=Vp(b.length,c,e,0,Gp(b,x,f,l+.05)),[_,A]=b.at(0);n.goTo(_,A,s),n.feed(_,A,s,i.plunge);let C=0,S=s,L=d.finish?Vn(s,o,Math.max(i.stepdown,Math.min(6*e,s-o))):Vn(s,o,i.stepdown);for(let T of L)C=ta(n,b,C,S,T,d.fd,v),S=T;n.retract()}}}function Xb(n,t,e,i,s,o,c,l,a){let f={...c,tabs:{...c.tabs,enabled:!!a}},d=[{off:e+l,fd:i}];l>0&&d.push({off:e,fd:{...i,feed:Math.round(i.feed*.9)},finish:!0});let g=new Set,p=Math.max(0,Math.round(f.tabs.count));for(let x of d)for(let y of Ts(t.map(b=>[qe(b)<0?b.slice().reverse():b]),n.at).map(b=>b[0])){let b=ri(We(ye([y],-x.off),.001),.005).filter(_=>qe(_)>0);!x.finish&&b.length&&g.add(y);let v=l>0&&!x.finish&&f.tabs.enabled&&p?Hp(ri(We(ye([y],-e),.001),.005).filter(_=>qe(_)>0),p):null;for(let _ of b){let A=new Nn(_),C=Vp(A.length,f,e,0,Gp(A,v,p,l+.05)),[S,L]=A.at(0);n.goTo(S,L,s),n.feed(S,L,s,i.plunge);let T=0,P=s,E=x.finish&&g.has(y)?Vn(s,o,Math.max(i.stepdown,Math.min(6*e,s-o))):Vn(s,o,i.stepdown);for(let O of E)T=ta(n,A,T,P,O,x.fd,C),P=O;n.retract()}}}function Wb(n,t,e,i,s){let o=t.slice();for(;o.length;){let c=n.at||{x:o[0].pts[0][0],y:o[0].pts[0][1]},l=0,a=!1,f=1/0;o.forEach((p,x)=>{let y=p.pts[0],b=p.pts[p.pts.length-1],v=Math.hypot(y[0]-c.x,y[1]-c.y),_=p.closed?1/0:Math.hypot(b[0]-c.x,b[1]-c.y);Math.min(v,_)<f&&(f=Math.min(v,_),l=x,a=_<v)});let[d]=o.splice(l,1),g=a?d.pts.slice().reverse():d.pts;if(d.closed){let p=new Nn(g[0][0]===g.at(-1)[0]&&g[0][1]===g.at(-1)[1]?g.slice(0,-1):g),[x,y]=p.at(0);n.goTo(x,y,i),n.feed(x,y,i,e.plunge);let b=0,v=i;for(let _ of Vn(i,s,e.stepdown))b=ta(n,p,b,v,_,e),v=_}else{let p=g;n.goTo(p[0][0],p[0][1],i);for(let x of Vn(i,s,e.stepdown)){n.feed(p[0][0],p[0][1],x,e.plunge);for(let[y,b]of p.slice(1))n.feed(y,b,x,e.feed);p=p.slice().reverse()}}n.retract()}}function Yb(n,t,e,i,s){for(let o of Ts(t.map(c=>[c]),n.at).map(c=>c[0])){let c=new Nn(o),[l,a]=c.at(0);n.goTo(l,a,i),n.feed(l,a,i,e.plunge),ta(n,c,0,i,s,e),n.retract()}}function $b(n,t,e){let i=t.diameter/2,s=n.cell,o=t.kind==="ball",c=s*Math.SQRT1_2,l=Math.ceil((i+c)/s),a=S=>o?i-Math.sqrt(Math.max(0,i*i-S*S)):0,f=[];for(let S=-l;S<=l;S++)for(let L=-l;L<=l;L++){let T=Math.max(0,Math.hypot(L,S)*s-c);T<=i+1e-9&&f.push(L,S,a(T))}let{nx:d,ny:g,h:p,x0:x,y0:y}=n,b={r:i,c:s,n:l,zFloor:e,x:S=>x+S*s,y:S=>y+S*s};b.drop=(S,L)=>{let T=-1/0;for(let P=0;P<f.length;P+=3){let E=S+f[P],O=L+f[P+1];if(E<0||O<0||E>=d||O>=g)continue;let B=p[O*d+E]-f[P+2];B>T&&(T=B)}return T===-1/0?null:Math.max(T,e)},b.dropAt=(S,L)=>{let T=(S-x)/s,P=(L-y)/s,E=(i+c)/s,O=-1/0;for(let B=Math.max(0,Math.ceil(P-E));B<=Math.min(g-1,Math.floor(P+E));B++)for(let D=Math.max(0,Math.ceil(T-E));D<=Math.min(d-1,Math.floor(T+E));D++){let V=Math.max(0,Math.hypot(D-T,B-P)*s-c);if(V>i)continue;let H=p[B*d+D]-a(V);H>O&&(O=H)}return O===-1/0?null:Math.max(O,e)},b.underAt=(S,L)=>{let T=(S-x)/s,P=(L-y)/s,E=(i+c)/s,O=e;for(let B=Math.max(0,Math.ceil(P-E));B<=Math.min(g-1,Math.floor(P+E));B++)for(let D=Math.max(0,Math.ceil(T-E));D<=Math.min(d-1,Math.floor(T+E));D++)p[B*d+D]>O&&(O=p[B*d+D]);return O};let v=1/0,_=-1,A=1/0,C=-1;for(let S=0;S<g;S++)for(let L=0;L<d;L++)p[S*d+L]!==-1/0&&(L<v&&(v=L),L>_&&(_=L),S<A&&(A=S),S>C&&(C=S));return b.box=_<0?null:{i0:Math.max(0,v-l),i1:Math.min(d-1,_+l),j0:Math.max(0,A-l),j1:Math.min(g-1,C+l)},b}function Xp(n,t,e,i,s,o){let c=e[0],l=n.at;if(l&&!l.r&&Math.hypot(c.x-l.x,c.y-l.y)<=s){let f=Math.max(1,Math.ceil(Math.hypot(c.x-l.x,c.y-l.y)/(t.c/2))),d=Math.max(l.z,c.z),g=!1;for(let p=1;p<f;p++){let x=p/f,y=t.dropAt(l.x+(c.x-l.x)*x,l.y+(c.y-l.y)*x)??t.zFloor;y>l.z+(c.z-l.z)*x+.001&&(g=!0,d=Math.max(d,y))}g&&(n.feed(l.x,l.y,d+.5,i.feed),n.feed(c.x,c.y,d+.5,i.feed)),n.feed(c.x,c.y,c.z,i.plunge)}else n.goTo(c.x,c.y,t.underAt(c.x,c.y)+o),n.feed(c.x,c.y,c.z,i.plunge);let a=c;for(let f of e.slice(1))n.feed(f.x,f.y,f.z,a.z-f.z>qb*Math.hypot(f.x-a.x,f.y-a.y)?i.plunge:i.feed),a=f}function Jb(n,t,e,i,s,o,c,l=!0){let a=$b(t,e,o);if(!a.box)return;let{r:f,c:d}=a,{i0:g,i1:p,j0:x,j1:y}=a.box,b=e.kind==="ball"?2*Math.sqrt(Math.max(0,2*f*s-s*s)):i.stepover*.5,v=Math.max(1,Math.floor(Math.min(b,f)/d+1e-9)),_=3*v*d+1e-6,A=[];for(let C=x;C<=y;C+=v)A.push(C);A[A.length-1]!==y&&A.push(y),A.forEach((C,S)=>{let L=[],T=[];for(let P=g;P<=p;P++){let E=a.drop(P,C);if(E===null){T.length&&L.push(T),T=[];continue}T.push({x:a.x(P),y:a.y(C),z:E})}T.length&&L.push(T),S%2&&(L.reverse(),L.forEach(P=>P.reverse()));for(let P of L)Xp(n,a,Wp(P,.005),i,_,c)}),l&&jb(n,a,i,Math.min(b,f),_,c),n.retract()}function jb(n,t,e,i,s,o){let{i0:l,i1:a,j0:f,j1:d}=t.box,g=Math.floor((a-l)/2)+1,p=Math.floor((d-f)/2)+1,x=new Float32Array(g*p),y=-1/0;for(let S=0;S<p;S++)for(let L=0;L<g;L++){let T=t.drop(l+L*2,f+S*2);x[S*g+L]=T===null?NaN:T,T!==null&&T>y&&(y=T)}let b=2*t.c,v=Zb*b,_=S=>t.x(l+S*2),A=S=>t.y(f+S*2),C=new Uint8Array(g*p);for(let S=0;S+1<p;S++)for(let L=0;L+1<g;L++){let T=x[S*g+L],P=x[S*g+L+1],E=x[(S+1)*g+L],O=x[(S+1)*g+L+1];[T,P,E,O].some(Number.isNaN)||(Math.abs(T-P)>v||Math.abs(E-O)>v||Math.abs(T-E)>v||Math.abs(P-O)>v)&&(C[S*g+L]=1)}for(let S=y-i/2;S>t.zFloor+.05;S-=i){let L=new Map,T=[],P=(D,V,H)=>{let z=H?`h${D},${V}`:`v${D},${V}`;if(!L.has(z)){let Y=x[V*g+D],q=H?x[V*g+D+1]:x[(V+1)*g+D],Q=(S-Y)/(q-Y);L.set(z,{key:z,x:H?_(D)+Q*b:_(D),y:H?A(V):A(V)+Q*b,segs:[]})}return L.get(z)};for(let D=0;D+1<p;D++)for(let V=0;V+1<g;V++){if(!C[D*g+V])continue;let H=x[D*g+V]>S,z=x[D*g+V+1]>S,Y=x[(D+1)*g+V]>S,q=x[(D+1)*g+V+1]>S,Q=[];H!==z&&Q.push(P(V,D,!0)),z!==q&&Q.push(P(V+1,D,!1)),Y!==q&&Q.push(P(V,D+1,!0)),H!==Y&&Q.push(P(V,D,!1));for(let ht=0;ht+1<Q.length;ht+=2){let j=[Q[ht],Q[ht+1]];T.push(j),j[0].segs.push(j),j[1].segs.push(j)}}let E=new Set,O=[];for(let D of T){if(E.has(D))continue;E.add(D);let V=[D[0],D[1]];for(let H of[!1,!0])for(;;){let z=H?V[0]:V[V.length-1],Y=z.segs.find(Q=>!E.has(Q));if(!Y)break;E.add(Y);let q=Y[0]===z?Y[1]:Y[0];H?V.unshift(q):V.push(q)}V.length>=3&&O.push(V)}let B=n.at;for(;O.length;){let D=0,V=1/0,H=!1;O.forEach((q,Q)=>{for(let[ht,j]of[[q[0],!1],[q[q.length-1],!0]]){let rt=B?Math.hypot(ht.x-B.x,ht.y-B.y):0;rt<V&&(V=rt,D=Q,H=j)}});let[z]=O.splice(D,1);H&&z.reverse();let Y=z.map(q=>({x:q.x,y:q.y,z:Math.max(S,t.dropAt(q.x,q.y)??S)}));Xp(n,t,Wp(Y,.005),e,s,o),B=n.at}}}function Wp(n,t){if(n.length<3)return n;let e=new Uint8Array(n.length);e[0]=e[n.length-1]=1;let i=[[0,n.length-1]];for(;i.length;){let[s,o]=i.pop(),c=n[s],l=n[o],a=l.x-c.x,f=l.y-c.y,d=l.z-c.z,g=a*a+f*f+d*d,p=-1,x=t;for(let y=s+1;y<o;y++){let b=n[y],v=g>0?((b.x-c.x)*a+(b.y-c.y)*f+(b.z-c.z)*d)/g:0,_=Math.hypot(c.x+a*v-b.x,c.y+f*v-b.y,c.z+d*v-b.z);_>x&&(x=_,p=y)}p>=0&&(e[p]=1,i.push([s,p],[p,o]))}return n.filter((s,o)=>e[o])}function Kb(n){let t=[],e=[];n.forEach((i,s)=>{let o=[];for(let c of Un(i.region)){let l=ls([c[0]]),a=[...new Set(t.filter(d=>d.b.minX<l.maxX&&l.minX<d.b.maxX&&d.b.minY<l.maxY&&l.minY<d.b.maxY&&gi(ha(d.last,c))>0).map(d=>d.spot))],f=a[0]||{parts:[]};a.length||e.push(f);for(let d of a.slice(1)){f.parts.push(...d.parts),e=e.filter(g=>g!==d);for(let g of[...t,...o])g.spot===d&&(g.spot=f)}f.parts.push({k:s,area:c}),o.push({k:s,b:l,last:c,spot:f})}t.length=0,t.push(...o)});for(let i of e)i.parts.sort((s,o)=>s.k-o.k);return e.map(i=>Object.assign([...i.parts[0].area],{parts:i.parts}))}function Ts(n,t){let e=c=>{let l=ls([c[0]]);return[(l.minX+l.maxX)/2,(l.minY+l.maxY)/2]},i=n.map(c=>({a:c,m:e(c)})),s=[],o=t?[t.x,t.y]:i[0]?.m;for(;i.length;){let c=0;for(let a=1;a<i.length;a++)Math.hypot(i[a].m[0]-o[0],i[a].m[1]-o[1])<Math.hypot(i[c].m[0]-o[0],i[c].m[1]-o[1])&&(c=a);let[l]=i.splice(c,1);s.push(l.a),o=l.m}return s}function Qb(n,t,e,i,s,o){let c=[...new Set(n.map(a=>a.z))].sort((a,f)=>f-a),l=o;for(let a of c){if(a<t-1e-6||!Rr([i,s],tM(n,a,e)))break;l=a}return Math.max(l,t)}function tM(n,t,e){let i=n.filter(l=>Math.abs(l.z-t)<1e-6);n.inner||=new Map;let s=`${t}|${e}`,o=n.inner.get(s);if(o&&o.n===i.length)return o.loops;let c=ye(Fn(i.flatMap(l=>l.area)),-e-Ib);return n.inner.set(s,{n:i.length,loops:c}),c}function Yp(n){let t=n.stock.top+Cb,e=[],i=null,s=(oi[n.job.finish]||oi.balanced).allowance,c=n.ops.some(l=>l.kind==="face"&&l.enabled)?n.analysis.top:n.stock.top;for(let l of n.ops){let a=new Eu(t),f=l.kind!=="face"&&l.zTop>=n.analysis.top-1e-6?Math.max(l.zTop,c):l.zTop,d=l.tool.diameter/2,g={...l.feeds,toolR:d,accel:n.limits?.accel||0,packsChips:!!l.tool.cut},p=Math.min(l.tool.fluteLength||1/0,3*l.tool.diameter);switch(l.kind){case"face":Bb(a,n.stock,d,g,f,l.zBottom);break;case"hole":if(l.bore){Vb(a,l.centers,d,g,f,l.zBottom);break}case"pocket":case"step":for(let x of Ts(Un(l.region),a.at))Mc(a,x,d,g,f,l.zBottom,s),s>0&&zp(a,x,d,g,f,l.zBottom,p);break;case"corners":{let x=n.ops.find(y=>y.id===l.after);kb(a,l.region,d,x?x.tool.diameter/2:d*2,g,f,l.zBottom);break}case"rough3d":case"rest3d":{let x=l.kind==="rough3d"?l.allowance:0,y=b=>(v,_)=>Qb(e,l.layers[b].zFrom,d,v,_,f);if(i||=new Tu(n.stock,c),a.travel=(b,v)=>i.over(b,v,d),l.kind==="rest3d"){for(let b of Ts(Kb(l.layers),a.at))for(let{k:v,area:_}of b.parts){let A=l.layers[v],C=A.zFrom>=n.analysis.top-1e-6?f:A.zFrom;Mc(a,_,d,g,C,A.z,0,f+1,y(v));let S=ye(ye(_,-d),d);S.length&&l.enabled&&(e.push({zFrom:C,z:A.z,area:S}),i.layer(S,C,A.z))}a.travel=null,a.retract();break}l.layers.forEach((b,v)=>{let _=b.zFrom>=n.analysis.top-1e-6?f:b.zFrom;for(let C of Ts(Un(b.region),a.at))Mc(a,C,d,g,_,b.z,x,f+1,y(v));for(let C of Ts(Un(b.fresh||[]),a.at))Mc(a,C,d,g,f,b.z,x,f+1);x>0&&v&&Fb(a,b.exact||b.region,l.layers[v-1].exact||l.layers[v-1].region,d,g,_,b.z,y(v));let A=ye(ye([...b.region,...b.fresh||[]],-(d+x)),d);A.length&&l.enabled&&(e.push({zFrom:_,z:b.z,area:A}),i.layer(A,_,b.z))}),a.travel=null,a.retract();break}case"finish3d":Jb(a,l.surface,l.tool,g,l.ridge,0,l.left??Pb,l.steep!==!1);break;case"drill":Hb(a,l.centers,g,f,l.zBottom,l.tool.diameter);break;case"thread":zb(a,l,g,n.job.finish);break;case"cutout":Gb(a,l.region,d,g,f,l.zBottom,l.tabs===!1?{...n.job,tabs:{...n.job.tabs,enabled:!1}}:n.job,s);break;case"inside":Xb(a,l.loops,d,g,f,l.zBottom,n.job,s,l.tabs);break;case"online":case"vcarve":Wb(a,l.lines,g,f,l.zBottom);break;case"inlayv":Yb(a,l.loops,g,f,l.zBottom);break;case"chamfer":Ub(a,l.levels.map(x=>x.z>=n.analysis.top-1e-6?{...x,z:x.z+c-n.analysis.top}:x),g);break}l.moves=a.moves}return n}var Cb,Pb,Ib,Eu,Nn,Bp,qb,Zb,Tu,Au=Qt(()=>{Vs();Gs();Cb=3,Pb=3.5,Ib=.02;Eu=class{constructor(t){this.moves=[],this.clearZ=t,this.at=null,this.travel=null}rapid(t,e,i){this.push({r:!0,x:t,y:e,z:i})}feed(t,e,i,s){this.push({x:t,y:e,z:i,f:s})}push(t){let e=this.at;e&&Math.abs(e.x-t.x)<1e-6&&Math.abs(e.y-t.y)<1e-6&&Math.abs(e.z-t.z)<1e-6||(this.moves.push(t),this.at=t)}goTo(t,e,i){let s=this.at,o=this.clearZ;s&&this.travel&&(o=Math.min(o,Math.max(this.travel(s,{x:t,y:e}),s.z,i+1))),s&&this.rapid(s.x,s.y,o),this.rapid(t,e,o),this.rapid(t,e,i+1)}retract(){this.at&&!this.travel&&this.rapid(this.at.x,this.at.y,this.clearZ)}},Nn=class{constructor(t){this.p=t,this.s=[0];for(let e=1;e<=t.length;e++){let i=t[e-1],s=t[e%t.length];this.s.push(this.s[e-1]+Math.hypot(s[0]-i[0],s[1]-i[1]))}this.length=this.s[t.length]}at(t){let e=this.length,i=(t%e+e)%e,s=1;for(;s<this.s.length-1&&this.s[s]<i;)s++;let o=this.p[s-1],c=this.p[s%this.p.length],l=this.s[s]-this.s[s-1]||1,a=(i-this.s[s-1])/l;return[o[0]+(c[0]-o[0])*a,o[1]+(c[1]-o[1])*a]}breaks(t,e){let i=[],s=this.length;for(let o=Math.floor(t/s);o*s<=e;o++)for(let c=0;c<this.p.length;c++){let l=o*s+this.s[c];l>t+1e-9&&l<e-1e-9&&i.push(l)}return i}project([t,e]){let i=0,s=1/0;for(let o=0;o<this.p.length;o++){let c=this.p[o],l=this.p[(o+1)%this.p.length],a=l[0]-c[0],f=l[1]-c[1],d=a*a+f*f||1,g=Math.max(0,Math.min(1,((t-c[0])*a+(e-c[1])*f)/d)),p=Math.hypot(t-(c[0]+a*g),e-(c[1]+f*g));p<s&&(s=p,i=this.s[o]+g*Math.sqrt(d))}return{at:i,dist:s}}nearest([t,e]){let i=0,s=1/0;for(let o=0;o<this.p.length;o++){let c=(this.p[o][0]-t)**2+(this.p[o][1]-e)**2;c<s&&(s=c,i=this.s[o])}return i}};Bp={fast:[.6,1],balanced:[.5,.8,1,1],smooth:[.4,.65,.85,1,1]};qb=Math.tan(70*Math.PI/180);Zb=Math.tan(50*Math.PI/180);Tu=class{constructor(t,e){this.c=1,this.x0=t.minX,this.y0=t.minY,this.nx=Math.ceil((t.maxX-t.minX)/this.c)+1,this.ny=Math.ceil((t.maxY-t.minY)/this.c)+1,this.top=new Float32Array(this.nx*this.ny).fill(e)}layer(t,e,i){let{c:s,x0:o,y0:c,nx:l,ny:a,top:f}=this,d=ye(t,-(s*Math.SQRT1_2+.02));for(let g=0;g<a;g++){let p=c+g*s,x=[];for(let y of d)for(let b=0;b<y.length;b++){let[v,_]=y[b],[A,C]=y[(b+1)%y.length];_<=p!=C<=p&&x.push(v+(p-_)/(C-_)*(A-v))}x.sort((y,b)=>y-b);for(let y=0;y+1<x.length;y+=2)for(let b=Math.max(0,Math.ceil((x[y]-o)/s));b<=Math.min(l-1,Math.floor((x[y+1]-o)/s));b++){let v=g*l+b;f[v]<=e+1e-6&&i<f[v]&&(f[v]=i)}}}over(t,e,i){let{c:s,x0:o,y0:c,nx:l,ny:a,top:f}=this,d=(i+1.5*s)/s,g=Math.max(1,Math.ceil(Math.hypot(e.x-t.x,e.y-t.y)/(s/2))),p=-1/0;for(let x=0;x<=g;x++){let y=(t.x+(e.x-t.x)*x/g-o)/s,b=(t.y+(e.y-t.y)*x/g-c)/s;for(let v=Math.max(0,Math.ceil(b-d));v<=Math.min(a-1,Math.floor(b+d));v++)for(let _=Math.max(0,Math.ceil(y-d));_<=Math.min(l-1,Math.floor(y+d));_++)(_-y)**2+(v-b)**2<=d*d&&f[v*l+_]>p&&(p=f[v*l+_])}return p+1}}});function Sc(n){let t=n.flatMap(y=>y.pts);if(!t.length)return{shapes:[],size:[0,0],nest:[]};let e=Math.min(...t.map(y=>y[0])),i=Math.min(...t.map(y=>y[1])),s=Math.max(...t.map(y=>y[0])),o=Math.max(...t.map(y=>y[1])),c=n.map(y=>({...y,pts:y.pts.map(([b,v])=>[b-e,v-i])})),l=c.map(y=>y.closed&&y.pts.length>2&&Math.abs(qe($p(y.pts)))>eM?nM($p(y.pts)):null),a=l.map(y=>y?qe(y):0),f=c.map((y,b)=>{let v=y.pts[0],_=-1,A=0;return l.forEach((C,S)=>{!C||S===b||a[S]<=a[b]||!xi(v,C)||(A++,(_<0||a[S]<a[_])&&(_=S))}),{parent:_,depth:A}}),d=l.map(y=>y?iM(y):null),g=y=>c[y].layer??c[y].color,p=(y,b)=>d[y]&&d[b]&&g(y)===g(b)&&Math.hypot(d[y].x-d[b].x,d[y].y-d[b].y)<.05;f.forEach((y,b)=>{if(y.step=null,!d[b])return;let v=0,_=b;for(let C=y.parent;C>=0&&p(b,C);C=f[C].parent)v++,_=C;let A=f.some((C,S)=>C.parent===b&&p(b,S));(v||A)&&f[_].depth>0&&(y.step=v,y.last=!A,y.top=_)});let x=new Map;return f.forEach(y=>{y.top!==void 0&&y.step!==null&&x.set(y.top,(x.get(y.top)||0)+1)}),f.forEach(y=>{y.top!==void 0&&y.step!==null&&(y.of=x.get(y.top))}),{shapes:c,loops:l,areas:a,nest:f,circles:d,size:[s-e,o-i]}}function iM(n){if(n.length<12)return null;let t=n.reduce((o,c)=>o+c[0],0)/n.length,e=n.reduce((o,c)=>o+c[1],0)/n.length,i=n.map(o=>Math.hypot(o[0]-t,o[1]-e)),s=i.reduce((o,c)=>o+c,0)/i.length;return s>0&&i.every(o=>Math.abs(o-s)<=Math.max(.01*s,.02))&&Math.abs(Math.abs(qe(n))-Math.PI*s*s)<=.03*Math.PI*s*s?{x:t,y:e,r:s}:null}function Zp(n,t){if(!n.loops[t])return"online";let e=n.nest[t];return e.step!==null&&e.step!==void 0?e.last?"inside":"pocket":e.depth%2?"inside":"outside"}function Jp(n,t=6){return{material:"mdf",finish:"balanced",stock:{fit:!0,margin:5,width:n.size[0]+10,depth:n.size[1]+10,thickness:t},zero:{xy:"front-left",z:"top"},tabs:{enabled:!0,count:4,...yi("mdf")},throughDepth:.3,groups:{},layers:{},shapes:{},depths:{pocket:3,online:1,vcarve:1},disabled:{},toolOverride:{}}}function jp(n){let t=new Map,e=o=>Math.round(o*100)/100,i=new Set(n.shapes.map(o=>o.layer??o.color)).size>1;n.shapes.forEach((o,c)=>{let l=Zp(n,c),a=n.nest[c],f=n.circles[c],d=i?`${o.layer??o.color}:`:"",g,p,x;if(!n.loops[c])g=`line:${d}`,p="line",x="line";else if(l==="outside"&&a.depth===0)g=`outline:${d}`,p="outline",x="outline";else if(f&&a.step!==null&&a.step!==void 0){let y=c;for(;n.nest[y].step>0;)y=n.nest[y].parent;let b=[];for(let v=y;v>=0;)b.push(e(2*n.circles[v].r)),v=n.nest.findIndex((A,C)=>A.parent===v&&n.nest[C].step===n.nest[v].step+1);g=`cb:${d}${b.join("/")}:${a.step}`,p="counterbore",x={d:2*f.r,sizes:b,step:a.step,last:a.last}}else if(f)g=`circle:${d}${e(2*f.r)}:${l}`,p="circle",x={d:2*f.r};else{let y=ls([n.loops[c]]),b=y.maxX-y.minX,v=y.maxY-y.minY,_=Math.abs(n.areas[c]-b*v)<.01*b*v;g=`shape:${d}${e(b)}x${e(v)}:${Math.round(n.areas[c])}:${l}`,p=_?"rect":"shape",x={w:b,h:v}}t.has(g)||t.set(g,{key:g,kind:p,label:x,layer:i?o.layer??o.color:null,idx:[],cut:l}),t.get(g).idx.push(c)});let s={outline:0,counterbore:1,circle:2,rect:3,shape:4,line:5};return[...t.values()].sort((o,c)=>s[o.kind]-s[c.kind]||(c.label?.d||0)-(o.label?.d||0)||o.key.localeCompare(c.key))}function wc(n){let t=new Map;for(let e of n)for(let i of e.idx)t.set(i,e.key);return t}function ea(n,t,e,i=null){let s=n.shapes[e],o=t.shapes?.[e]||i&&t.groups?.[i.get(e)],c=t.layers?.[s.layer??s.color],l=o?.cut||c?.cut||Zp(n,e),a=n.nest[e],f=l==="pocket"&&a.step!==null&&a.step!==void 0,d=t.stock?.thickness,g=()=>{let y=t.depths.pocket*(a.step+1);return d>0?Math.min(y,d*(a.step+1)/(a.of||2)):y},p=o?.depth!==void 0?o.depth:c?.depth!==void 0?c.depth:f?g():l==="pocket"||l==="online"||l==="vcarve"?t.depths[l]:null;return{cut:l==="online"||l==="vcarve"||l==="off"||n.loops[e]?l:"online",depth:l==="vcarve"&&p==null?t.depths.vcarve??1:p}}function Ec(n,t){let e=t.xy.split("-"),i=(n.minX+n.maxX)/2,s=(n.minY+n.maxY)/2;return e.includes("left")&&(i=n.minX),e.includes("right")&&(i=n.maxX),e.includes("front")&&(s=n.minY),e.includes("back")&&(s=n.maxY),{x:i,y:s,z:t.z==="bed"?n.bottom:n.top}}function Tc(n){let t=[];for(let e of n.ops)e.enabled&&!t.some(i=>i.id===e.tool.id)&&t.push(e.tool);return t}var Cu,eM,qp,$p,nM,Pu=Qt(()=>{Vs();Gs();da();wu();Au();Cu={outside:"Outer (part)",inside:"Inner (perimeter)",pocket:"Inner (clearing)",online:"On the line",vcarve:"V-carve on the line",off:"Off"},eM=.01,qp=["back-left","back-center","back-right","left-center","center","right-center","front-left","front-center","front-right"],$p=n=>n.length>2&&n[0][0]===n.at(-1)[0]&&n[0][1]===n.at(-1)[1]?n.slice(0,-1):n,nM=n=>qe(n)<0?n.slice().reverse():n});function Ac(n){let t={...n.inlay||{}};return t.female&&!t.pocket&&(t.pocket=t.female),t.male&&!t.plug&&(t.plug=t.male),{...Iu,...t,pocket:{...Iu.pocket,...t.pocket},plug:{...Iu.plug,...t.plug}}}function rM(n,t=!1){let e=n.size[0],i=n.loops.filter(Boolean).map(s=>t?s.map(([o,c])=>[e-o,c]).reverse():s);return We(Pf(i),Cs)}function oM(n,{depth:t,gap:e,extra:i},s){let o=We(ye(n,-t*s),Cs),c=o.length?We(ye(o,e*s),Cs):[],l=t-e,a=l+i,f=o.length?We(ye(o,t*s),Cs):[];return{S:n,F:o,P:c,B:f,db:l,dm:a}}function aM(n,t){let e=t.depth,i=n.filter(a=>(a.kind==="vbit"||a.kind==="chamfer")&&a.angle>0&&a.angle<180),s=a=>a.diameter/2>=e*Math.tan(Qp(a))-1e-6&&Ru(a,e),o=i.filter(s);return{tool:o.find(a=>a.id===t.vbit)||o.sort((a,f)=>Math.abs(a.angle-t.angle)-Math.abs(f.angle-t.angle)||a.diameter-f.diameter)[0]||null,vbits:i,need:e}}function Kp(n,t,e,i){let s=i==="aluminum"?8:12.8,c=n.filter(d=>d.kind==="flat").sort((d,g)=>g.diameter-d.diameter).filter(d=>d.diameter<=s&&Ru(d,e)&&ye(t,-d.diameter/2).length);if(!c.length)return{tool:null,clean:!1,left:0};let l=d=>gi(t)-gi(ye(ye(t,-d.diameter/2),d.diameter/2)),a=d=>l(d)<=cM||d.diameter/2<=lM,f=c.find(a);return f?{tool:f,clean:!0,left:l(f)}:{tool:c[c.length-1],clean:!1,left:l(c[c.length-1])}}function tm(n,t,e,i,s={}){let o=Ac(e),c=o[i],l=Hs(c.material),a=j=>fa(j,e.units),f=[],d=[],g=c.thickness,p=e.finish||"balanced",x={...e,material:l,finish:p,zero:e.zero||{xy:"front-left",z:"top"},inlay:{...o,part:i}},{tool:y,vbits:b,need:v}=aM(t,o),_=Math.tan(y?Qp(y):Math.PI/6),A=rM(n,i==="plug"),C=n.shapes.length-n.loops.filter(Boolean).length;C&&f.push({kind:"open",text:`${C} open line${C>1?"s":""} in the drawing: an inlay needs closed shapes, so they are left out.`}),y||f.push({kind:"notool",text:b.length?`No V-bit in your Tool Library reaches ${a(v)} deep and is wide enough for it.`:"An inlay needs a V-bit in your Tool Library."}),A.length||f.push({kind:"empty",text:"The drawing has no closed shapes to inlay."});let S=oM(A,o,_),L=o.depth,T=S.dm,E=100*(gi(A)-gi(ye(S.F,L*_)))/Math.max(gi(A),Cs);A.length&&y&&!S.F.length?f.push({kind:"thin",text:`Every shape is narrower than ${a(2*L*_)}: nothing is left at ${a(L)} deep with this bit. Use a shallower depth or a sharper bit.`}):E>3&&f.push({kind:"thin",text:`Parts of the drawing narrower than ${a(2*L*_)} (${Math.round(E)} % of its area) are not cut: a V-bit ${a(L)} deep needs room. Use a shallower depth or a sharper bit to keep them.`});let O=Un(S.B).map(j=>j[0]),B=j=>We(si(ye(O,j),S.B),Cs),D=Math.max(o.pad,sM);if(i==="plug"&&S.F.length){let j=Kp(t,B(Math.max(o.pad,6)),S.dm,l).tool;j&&(D=Math.max(D,j.diameter+.2))}let V=i==="pocket"?S.F:B(D),H=i==="pocket"?S.S:ye(O,D),z=H.length?hM(H):{minX:0,minY:0,maxX:n.size[0],maxY:n.size[1]},Y=o.margin,q={minX:z.minX-Y,minY:z.minY-Y,maxX:z.maxX+Y,maxY:z.maxY+Y,bottom:0,top:g,thickness:g};q.width=q.maxX-q.minX,q.depth=q.maxY-q.minY;let Q=i==="pocket"?L:T;if(g<=Q?f.push({kind:"thin",text:`The ${i}'s stock (${a(g)}) is no thicker than its cut (${a(Q)}).`}):i==="plug"&&g-Q<1.5&&f.push({kind:"thin",text:`The plug's stock leaves only ${a(g-Q)} behind the plug: use thicker wood so it holds.`}),y&&S.F.length){let j=Kp(t,V,Q,l);if(j.tool){if(!j.clean){let Ft=j.left>5;f.push({kind:"corners",text:Ft?`${j.tool.name} can't reach ${Math.round(j.left)} mm\xB2 of the ${i==="pocket"?"pocket floor":"cleared area"}: places narrower than ${a(j.tool.diameter)} stay uncut, and the ${i==="pocket"?"plug":"pocket"} won't seat there. Use a smaller end mill, or a shallower depth.`:`${j.tool.name} leaves the tightest corners rounded: the ${i==="pocket"?"plug":"pocket"} may bind there. A smaller end mill clears them.`})}d.push({id:`pocket@${g-Q}`,kind:"pocket",label:i==="pocket"?"Clear the pocket floor":"Clear round the plug",tool:j.tool,zTop:g,zBottom:g-Q,region:V,detail:`${a(Q)} deep`})}else f.push({kind:"notool",text:"No end mill in your Tool Library fits the area to clear."});let rt=i==="pocket"?L:S.db,lt=i==="pocket"?S.F:S.B.map(Ft=>Ft.slice().reverse()),Et=2*rt*_;d.push({id:`inlayv@${g-rt}`,kind:"inlayv",label:i==="pocket"?"V-bit the pocket walls":"V-bit the plug walls",tool:y,zTop:g,zBottom:g-rt,loops:lt,width:Et,detail:`${a(rt)} deep \xB7 ${a(Et)} wide at the top \xB7 ${Math.round(y.angle)}\xB0 bit`})}if(i==="plug"&&o.cutout!=="off"&&y&&S.F.length&&d.length){let j=Un(S.B).map(ut=>ut[0]),rt=We(Fn(ye(j,o.pad)),Cs),lt=e.throughDepth??.3,Et=g+lt,Ft=l==="aluminum"?8:12.8,kt=t.filter(ut=>ut.kind==="flat"&&ut.diameter<=Ft&&Ru(ut,Et)).sort((ut,gt)=>gt.diameter-ut.diameter),ne=d[0].tool,ie=kt.find(ut=>ut.id===ne.id)||kt.slice().sort((ut,gt)=>Math.abs(ut.diameter-6.35)-Math.abs(gt.diameter-6.35))[0];if(!ie)f.push({kind:"notool",text:`No end mill in your Tool Library is long enough to cut the plug out (${a(Et)}).`});else{let ut=o.cutout==="tabs";d.push({id:`cutout@${-lt}`,kind:"cutout",label:"Cut the plug out",tool:ie,zTop:g,zBottom:-lt,region:rt,tabs:ut,detail:`through${ut?` \xB7 ${o.tabs} tabs`:""} \xB7 a ${a(o.pad)} lip round the plug`});let gt=g-T;x.tabs={enabled:ut,count:Math.max(1,Math.round(o.tabs)),...yi(l)},x.tabs.height=Math.max(.4,Math.min(x.tabs.height,gt*.6)),gt<1&&f.push({kind:"thin",text:`Only ${a(gt)} of backing is left under the lip: thicker wood, or a shallower cut, so the lip holds.`})}}for(let j of d){let rt=e.toolOverride?.[j.id];if(rt){let lt=t.find(Et=>Et.id===rt);lt&&(j.tool=lt)}j.enabled=!e.disabled?.[j.id],j.feeds=qc(j.kind==="inlayv"?{...j.tool,diameter:Math.min(j.tool.diameter,j.width)}:j.tool,l,p,s)}return{analysis:{top:g,size:[q.width,q.depth,g]},stock:q,zero:Ec(q,x.zero),ops:d,warnings:f,job:x,limits:s,inlay:{part:i,k:_,d:L,db:S.db,dm:T,vbit:y?.id??null,shapes:S}}}var Iu,Cs,sM,Qp,Ru,lM,cM,hM,em=Qt(()=>{Vs();Gs();da();Pu();Iu={depth:3,gap:.2,extra:1,pad:6,cutout:"off",tabs:4,margin:5,angle:60,pocket:{thickness:6,material:"hardwood"},plug:{thickness:6,material:"hardwood"}},Cs=.01,sM=3,Qp=n=>n.angle*Math.PI/360,Ru=(n,t)=>!n.fluteLength||n.fluteLength+1e-6>=t;lM=.85,cM=.02;hM=n=>ls(n)});function nm(n,t={}){let{name:e="part",numbering:i="slot",safeZHeightMm:s=null,safeZCommand:o=!1,spindleDelay:c=3}=t,l=o?"$SAFEZ":Number.isFinite(s)?`G53 G0 Z${ts(s)}`:"G53 G0 Z0",a=n.zero,f=n.stock,d=[Ps(`Inlays: ${e}`),Ps(`Stock ${ts(f.width)} x ${ts(f.depth)} x ${ts(f.thickness)} mm, ${(Ni[n.job.material]||{}).name||n.job.material}, ${(oi[n.job.finish]||{}).name||n.job.finish}`),Ps(`Zero: X Y at the ${fM[n.job.zero.xy]||n.job.zero.xy}, Z on ${n.job.zero.z==="bed"?"the bed":"top of the stock"}`)],g=n.ops.filter(A=>A.enabled&&A.moves&&A.moves.length);for(let A of[...new Map(g.map(C=>[C.tool.id,C.tool])).values()])d.push(Ps(`T${cs(A,i)}: ${A.name}, ${ts(A.diameter)} mm`));d.push("G21 G90 G94 G17");let p=Number.isFinite(f.top)?f.top:(Number.isFinite(f.bottom)?f.bottom:0)+f.thickness,x=null,y={},b=null,v=null,_=-1/0;for(let A of g){(!x||A.tool.id!==x.id)&&(x&&d.push("M5"),d.push(l,`M6 T${cs(A.tool,i)}`,Ps(A.tool.name)),x=A.tool,_=!eo(A.tool)&&A.tool.fluteLength>0?p-A.tool.fluteLength:-1/0,eo(A.tool)?(d.push(`M3 S${A.feeds.rpm}`),c>0&&d.push(`G4 P${c}`)):d.push(Ps("No spindle: this tool does not spin")),y={},b=null,v=null),d.push(Ps(`${A.label}${A.detail?": "+A.detail:""}`));for(let C of A.moves){let S=ts(C.x-a.x),L=ts(C.y-a.y),T=ts(Math.max(C.z,_)-a.z);if(C.r&&(S!==y.x||L!==y.y)&&T!==y.z){let B=y.z===void 0||+T<+y.z?[`X${S} Y${L}`,`Z${T}`]:[`Z${T}`,`X${S} Y${L}`];for(let D of B)d.push(`${v==="G0"?"":"G0 "}${D}`),v="G0";y={x:S,y:L,z:T};continue}if(S===y.x&&L===y.y&&T===y.z)continue;let P=C.r?"G0":"G1",E=P===v?"":P;S!==y.x&&(E+=` X${S}`),L!==y.y&&(E+=` Y${L}`),T!==y.z&&(E+=` Z${T}`),!C.r&&C.f!==b&&(E+=` F${Math.round(C.f)}`,b=C.f),E=E.trim(),!(!E||E===P)&&(d.push(E),v=P,y={x:S,y:L,z:T})}}return d.push("M5",l,"M30",""),d.join(`
`)}function im(n,{maxRapid:t=5e3,spindleDelay:e=3,toolChange:i=30}={}){let s=0,o=null,c=null;for(let l of n.ops){if(!l.enabled||!l.moves)continue;(!c||l.tool.id!==c.id)&&(s+=(eo(l.tool)?e:0)+(c?i:0),c=l.tool);let a=0;for(let f of l.moves){if(o){let d=Math.hypot(f.x-o.x,f.y-o.y,f.z-o.z);a+=d/(f.r?t:f.f)*60}o=f}l.seconds=a,s+=a}return s}var ts,uM,Ps,fM,sm=Qt(()=>{Gs();ts=n=>{let t=(Math.round(n*1e3)/1e3).toFixed(3).replace(/\.?0+$/,"");return t==="-0"?"0":t},uM={"\xD7":"x","\xB7":"-",\u00D8:"D","\xB0":" deg","\u2019":"'","\u2026":"..."},Ps=n=>`(${String(n).replace(/\(/g,"[").replace(/\)/g,"]").replace(/[^\x20-\x7e]/g,t=>uM[t]??"")})`,fM={"back-left":"back left corner","back-center":"back edge, middle","back-right":"back right corner","left-center":"left edge, middle",center:"center","right-center":"right edge, middle","front-left":"front left corner","front-center":"front edge, middle","front-right":"front right corner"}});function dM(n,t){let e=String(t||"").trim();if(e==="dev"||/-dev\b/.test(e))return!0;let i=/^v?(\d+)\.(\d+)\.(\d+)(-.*)?$/.exec(e);if(!i)return!1;let s=n==="pro"?[2,0,326]:[2,0,228];for(let o=0;o<3;o++){let c=Number(i[o+1])-s[o];if(c)return c>0}return!i[4]}function rm(n="",t=5e3){let e=async o=>{let c=await fetch(n+o);if(!c.ok)throw new Error(`${o}: ${c.status}`);return c.json()},i=Promise.all([e("/api/app-info"),e("/api/updates/check")]).then(([o,c])=>dM(o?.edition,c?.currentVersion)).catch(()=>!1),s=new Promise(o=>setTimeout(()=>o(!1),t));return Promise.race([i,s])}function om({base:n="",win:t=globalThis.window,send:e,wait:i=1500,settle:s=250}={}){if(!t?.addEventListener)return Promise.resolve([]);let o=e||(c=>fetch(n+"/api/send-command",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(c)}));return new Promise(c=>{let l=[],a=null,f=()=>{t.removeEventListener("message",d),clearTimeout(a),clearTimeout(g),c(l)},d=p=>{let x=p?.data;x?.type!=="cnc-data"||typeof x.data!="string"||!x.data.trim().startsWith("[SPINDLE:")||(l.push(x.data.trim()),clearTimeout(a),a=setTimeout(f,s))},g=setTimeout(f,i);t.addEventListener("message",d),Promise.resolve().then(()=>o({command:"$SPINDLESH",meta:{sourceId:"Inlays",quiet:{terminalCommand:!0,terminalResponse:!0,logCommand:!0,logResponse:!0}}})).catch(f)})}var am=Qt(()=>{});function Lu(n,t){let e=(n.kind==="threadmill"?n.neck:n.diameter)/2;(n.kind==="pen"||n.kind==="drag knife")&&(e=Math.max(e,t*1.5));let i=Math.ceil(e/t),s=[];for(let c=-i;c<=i;c++)for(let l=-i;l<=i;l++){let a=Math.hypot(l,c)*t;if(a>e+1e-6)continue;let f=Math.min(a,e),d=0;if(n.kind==="ball")d=e-Math.sqrt(Math.max(0,e*e-f*f));else if(n.kind==="vbit"||n.kind==="chamfer"||n.kind==="drill"){let g=(n.angle||(n.kind==="drill"?118:90))*Math.PI/360;d=f/Math.tan(g)}s.push(l,c,d,a)}let o=Float32Array.from(s);return o.inner=Math.max(0,e-t*Math.SQRT1_2),o}function pM(n,t,e,i,s,o){let c=Math.hypot(i.x-e.x,i.y-e.y),l=Math.max(1,Math.ceil(c/(n.cell*.5))),a=!1;for(let f=s?0:1;f<=l;f++){let d=f/l,g=(e.x+(i.x-e.x)*d-n.x0)/n.cell,p=(e.y+(i.y-e.y)*d-n.y0)/n.cell,x=e.z+(i.z-e.z)*d;if(x>=n.top)continue;let y=Math.round(g),b=Math.round(p);for(let v=0;v<t.length;v+=4){let _=y+t[v],A=b+t[v+1];if(_<0||A<0||_>=n.nx||A>=n.ny)continue;let C=A*n.nx+_,S=x+t[v+2];if(n.h[C]>S+1e-4){if(s){n.h[C]>S+.05&&t[v+3]<=t.inner&&(a=!0);continue}n.h[C]=S,n.op[C]=o+1}}}return a}function lm(n){let t=n.nx*n.ny;return n.sx=new Float32Array(t),n.sy=new Float32Array(t),n.wx=new Float32Array(t),n.wy=new Float32Array(t),n.gap=new Float32Array(t).fill(1/0),n.deep=new Float32Array(t).fill(-1/0),n}function Nu(n,t,e,i,s){let o=(t.kind==="threadmill"?t.neck:t.diameter)/2,c=n.cell,l=o/c,a=t.kind==="ball"?H=>o-Math.sqrt(Math.max(0,o*o-H*H)):t.kind==="vbit"||t.kind==="chamfer"||t.kind==="drill"?(H=>z=>z/H)(Math.tan((t.angle||(t.kind==="drill"?118:90))*Math.PI/360)):()=>0,f=!t.kind||t.kind==="flat"||t.kind==="surfacing"||t.kind==="threadmill",{h:d,sx:g,sy:p,wx:x,wy:y,gap:b,deep:v,nx:_,ny:A}=n,C=1.5*c,S=l+1.5,L=(H,z,Y,q)=>{let Q=!f&&(x[H]||y[H]),ht=Q?z+g[H]/c:z,j=Q?Y+p[H]/c:Y,rt=Math.hypot(ht,j);if(rt>S)return;let lt=rt*c;if(lt<=o){let Et=q+a(lt);if(d[H]>Et+1e-4){if(d[H]=Et,n.op[H]=s+1,Q)return;b[H]=1/0,v[H]=-1/0}else if(d[H]<Et-1e-4)return;o-lt>v[H]&&(v[H]=o-lt,f&&o-lt<C&&rt>1e-6?(g[H]=ht/rt*(o-lt),p[H]=j/rt*(o-lt),x[H]=-ht/rt,y[H]=-j/rt):(g[H]=0,p[H]=0,x[H]=0,y[H]=0))}else f&&d[H]>q+1e-4&&lt-o<b[H]&&(b[H]=lt-o,g[H]=ht/rt*(o-lt),p[H]=j/rt*(o-lt),x[H]=-ht/rt,y[H]=-j/rt)},T=(e.x-n.x0)/c,P=(e.y-n.y0)/c,E=(i.x-n.x0)/c,O=(i.y-n.y0)/c;if(Math.abs(i.z-e.z)<1e-9){if(e.z>=n.top)return;let H=E-T,z=O-P,Y=H*H+z*z,q=Math.max(0,Math.floor(Math.min(T,E)-S)),Q=Math.min(_-1,Math.ceil(Math.max(T,E)+S)),ht=Math.max(0,Math.floor(Math.min(P,O)-S)),j=Math.min(A-1,Math.ceil(Math.max(P,O)+S));for(let rt=ht;rt<=j;rt++)for(let lt=q;lt<=Q;lt++){let Et=Y>0?Math.max(0,Math.min(1,((lt-T)*H+(rt-P)*z)/Y)):0;L(rt*_+lt,lt-(T+H*Et),rt-(P+z*Et),e.z)}return}let B=Math.hypot(i.x-e.x,i.y-e.y),D=Math.max(1,Math.ceil(B/(c*.5))),V=Math.ceil(S);for(let H=1;H<=D;H++){let z=H/D,Y=T+(E-T)*z,q=P+(O-P)*z,Q=e.z+(i.z-e.z)*z;if(Q>=n.top)continue;let ht=Math.max(0,Math.floor(Y-V)),j=Math.min(_-1,Math.ceil(Y+V)),rt=Math.max(0,Math.floor(q-V)),lt=Math.min(A-1,Math.ceil(q+V));for(let Et=rt;Et<=lt;Et++)for(let Ft=ht;Ft<=j;Ft++)L(Et*_+Ft,Ft-Y,Et-q,Q)}}function cm(n,t){let e=new Ci(n.stock,t||Ci.cellFor(n.stock)),i=[];return n.ops.forEach((s,o)=>{if(!s.enabled||!s.moves)return;let c=Lu(s.tool,e.cell),l=null;for(let a of s.moves)l&&pM(e,c,l,a,!!a.r,o)&&i.push({op:s.id,at:a}),l=a}),{hm:e,collisions:i}}var Ci,hm=Qt(()=>{Ci=class{constructor(t,e){this.cell=e,this.x0=t.minX,this.y0=t.minY,this.nx=Math.max(2,Math.ceil((t.maxX-t.minX)/e)+1),this.ny=Math.max(2,Math.ceil((t.maxY-t.minY)/e)+1),this.h=new Float32Array(this.nx*this.ny).fill(t.top),this.op=new Uint8Array(this.nx*this.ny),this.top=t.top,this.bottom=t.bottom}static cellFor(t,e=600*600){let i=(t.maxX-t.minX)*(t.maxY-t.minY);return Math.max(.1,Math.sqrt(i/e))}}});var Cc=Qt(()=>{Dr();Ju();Mf();Ef();Tf();Pu();em();wu();Au();sm();am();hm();Gs();da();Vs()});function gM(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function xM(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function yM(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(pm),this.state=Ae.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function vM(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case $i.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Ae.DOLLY;break;case $i.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ae.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ae.ROTATE}break;case $i.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ae.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ae.PAN}break;default:this.state=Ae.NONE}this.state!==Ae.NONE&&this.dispatchEvent(Fu)}function _M(n){switch(this.state){case Ae.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Ae.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Ae.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function bM(n){this.enabled===!1||this.enableZoom===!1||this.state!==Ae.NONE||(n.preventDefault(),this.dispatchEvent(Fu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(pm))}function MM(n){this.enabled!==!1&&this._handleKeyDown(n)}function SM(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case qi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Ae.TOUCH_ROTATE;break;case qi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Ae.TOUCH_PAN;break;default:this.state=Ae.NONE}break;case 2:switch(this.touches.TWO){case qi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Ae.TOUCH_DOLLY_PAN;break;case qi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Ae.TOUCH_DOLLY_ROTATE;break;default:this.state=Ae.NONE}break;default:this.state=Ae.NONE}this.state!==Ae.NONE&&this.dispatchEvent(Fu)}function wM(n){switch(this._trackPointer(n),this.state){case Ae.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Ae.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Ae.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Ae.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Ae.NONE}}function EM(n){this.enabled!==!1&&n.preventDefault()}function TM(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function AM(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var fm,Fu,pm,Pc,dm,mM,tn,Sn,Ae,Ou,Ic,mm=Qt(()=>{Qo();fm={type:"change"},Fu={type:"start"},pm={type:"end"},Pc=new zi,dm=new An,mM=Math.cos(70*nu.DEG2RAD),tn=new tt,Sn=2*Math.PI,Ae={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ou=1e-6,Ic=class extends zo{constructor(t,e=null){super(t,e),this.state=Ae.NONE,this.target=new tt,this.cursor=new tt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:$i.ROTATE,MIDDLE:$i.DOLLY,RIGHT:$i.PAN},this.touches={ONE:qi.ROTATE,TWO:qi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new tt,this._lastQuaternion=new Pn,this._lastTargetPosition=new tt,this._quat=new Pn().setFromUnitVectors(t.up,new tt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Mr,this._sphericalDelta=new Mr,this._scale=1,this._panOffset=new tt,this._rotateStart=new Wt,this._rotateEnd=new Wt,this._rotateDelta=new Wt,this._panStart=new Wt,this._panEnd=new Wt,this._panDelta=new Wt,this._dollyStart=new Wt,this._dollyEnd=new Wt,this._dollyDelta=new Wt,this._dollyDirection=new tt,this._mouse=new Wt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=xM.bind(this),this._onPointerDown=gM.bind(this),this._onPointerUp=yM.bind(this),this._onContextMenu=EM.bind(this),this._onMouseWheel=bM.bind(this),this._onKeyDown=MM.bind(this),this._onTouchStart=SM.bind(this),this._onTouchMove=wM.bind(this),this._onMouseDown=vM.bind(this),this._onMouseMove=_M.bind(this),this._interceptControlDown=TM.bind(this),this._interceptControlUp=AM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ae.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let t=this.domElement.getRootNode();t.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),t.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(fm),this.update(),this.state=Ae.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;tn.copy(e).sub(this.target),tn.applyQuaternion(this._quat),this._spherical.setFromVector3(tn),this.autoRotate&&this.state===Ae.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Sn:i>Math.PI&&(i-=Sn),s<-Math.PI?s+=Sn:s>Math.PI&&(s-=Sn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let c=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=c!=this._spherical.radius}if(tn.setFromSpherical(this._spherical),tn.applyQuaternion(this._quatInverse),e.copy(this.target).add(tn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let c=null;if(this.object.isPerspectiveCamera){let l=tn.length();c=this._clampDistance(l*this._scale);let a=l-c;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),o=!!a}else if(this.object.isOrthographicCamera){let l=new tt(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=a!==this.object.zoom;let f=new tt(this._mouse.x,this._mouse.y,0);f.unproject(this.object),this.object.position.sub(f).add(l),this.object.updateMatrixWorld(),c=tn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;c!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(c).add(this.object.position):(Pc.origin.copy(this.object.position),Pc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Pc.direction))<mM?this.object.lookAt(this.target):(dm.setFromNormalAndCoplanarPoint(this.object.up,this.target),Pc.intersectPlane(dm,this.target))))}else if(this.object.isOrthographicCamera){let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),c!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>Ou||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ou||this._lastTargetPosition.distanceToSquared(this.target)>Ou?(this.dispatchEvent(fm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Sn/60*this.autoRotateSpeed*t:Sn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){tn.setFromMatrixColumn(e,0),tn.multiplyScalar(-t),this._panOffset.add(tn)}_panUp(t,e){this.screenSpacePanning===!0?tn.setFromMatrixColumn(e,1):(tn.setFromMatrixColumn(e,0),tn.crossVectors(this.object.up,tn)),tn.multiplyScalar(t),this._panOffset.add(tn)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;tn.copy(s).sub(this.target);let o=tn.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/i.clientHeight,this.object.matrix),this._panUp(2*e*o/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,o=e-i.top,c=i.width,l=i.height;this._mouse.x=s/c*2-1,this._mouse.y=-(o/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),o=.5*(t.pageY+i.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let c=(t.pageX+e.x)*.5,l=(t.pageY+e.y)*.5;this._updateZoomParameters(c,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Wt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}});function gm(n,t,e,i){n.onBeforeCompile=s=>{s.uniforms.uCut={value:t-.05},s.uniforms.uBase={value:i||new te(1,1,1)},s.uniforms.uBottom={value:t},s.vertexShader=`varying float vZ;
uniform float uBottom;
`+(e?"":`attribute vec4 wall;
varying vec4 vWall;
`)+s.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+(e?"objectNormal = vec3(0.0, 0.0, -1.0);":"")).replace("#include <begin_vertex>",`#include <begin_vertex>
vZ = transformed.z;
`+(e?"transformed.z = uBottom;":"vWall = wall;")),s.fragmentShader=`varying float vZ;
uniform float uCut;
`+s.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if (vZ < uCut) discard;`),e||(s.fragmentShader=`varying vec4 vWall;
uniform vec3 uBase;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float onWall = dot(vWall.xy, vWall.xy) > 1e-6 ? smoothstep(0.0, 0.03, vZ - vWall.z) * smoothstep(0.0, 0.03, vWall.w - vZ) : 0.0;
diffuseColor.rgb = mix(diffuseColor.rgb, uBase, onWall);`).replace("#include <normal_fragment_begin>",ae.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0")+`
if (onWall > 0.0) normal = normalize(mix(normal, (viewMatrix * vec4(normalize(vWall.xy), 0.0, 0.0)).xyz, onWall));`))},n.customProgramCacheKey=()=>`through-${e}`}function xm(n,t,e){let i=document.createElement("canvas");i.width=256,i.height=128;let s=i.getContext("2d");s.font="600 84px Inter, system-ui, sans-serif",s.fillStyle="#"+new te(t).getHexString(),s.textAlign="center",s.textBaseline="middle",s.fillText(n,128,64);let o=new Eo(i);o.colorSpace=mn;let c=new So(new gr({map:o,depthTest:!1,transparent:!0}));return c.scale.set(e*2,e,1),c.renderOrder=6,c}var vn,Lr,CM,Rc,ym=Qt(()=>{Qo();mm();vn={face:"#93a2b4",pocket:"#1abc9c",hole:"#4ea1ff",drill:"#4ea1ff",step:"#2ecc71",corners:"#48d1b4",cutout:"#a78bfa",rough3d:"#f5a524",rest3d:"#e3c341",finish3d:"#ff7a59",chamfer:"#f472b6",thread:"#c084fc",inside:"#4ea1ff",online:"#f5a524",vcarve:"#e11d74",inlayv:"#e11d74"},Lr={softwood:"#d8b38a",hardwood:"#9c6b45",mdf:"#b59672",hdpe:"#eceee8",acrylic:"#d9e2ea",polycarbonate:"#dce4e0",plastic:"#d9e2ea",aluminum:"#b9c1c9",foam:"#c7b8a5"};CM=(n,t)=>n.some(e=>e.key===t);Rc=class{constructor(){this.el=document.createElement("div"),this.el.className="ncc-viewport",this.renderer=new yc({antialias:!0,alpha:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.el.appendChild(this.renderer.domElement),this.scene=new vo,this.camera=new hn(35,1,.1,1e4),this.camera.up.set(0,0,1),this.controls=new Ic(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.12,this.controls.zoomToCursor=!0,this.controls.addEventListener("start",()=>{this.userMoved=!0}),this.scene.add(new Fo(16777215,4478310,1.6));let t=new br(16777215,1.6);t.position.set(-.6,-1,1.6),this.scene.add(t);let e=new br(16777215,.5);e.position.set(1,.6,.4),this.scene.add(e),this.content=new Cn,this.scene.add(this.content),this.onFrame=null,this.alive=!0,this.resize=new ResizeObserver(()=>this.fit()),this.resize.observe(this.el);let i=s=>{if(this.alive){if(!this.el.isConnected&&this.detachedSince&&s-this.detachedSince>3e3&&!document.querySelector(".ncc-wrapper")){this.dispose();return}this.el.isConnected?this.detachedSince=0:this.detachedSince||=s,this.onFrame&&this.onFrame(s),this.controls.update(),this.el.isConnected&&this.renderer.render(this.scene,this.camera),requestAnimationFrame(i)}};requestAnimationFrame(i),this.setupPicking()}fit(){let t=this.el.clientWidth,e=this.el.clientHeight;!t||!e||(this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.userMoved||this.refit())}clear(){for(let t of[...this.content.children])this.content.remove(t),t.traverse(e=>{e.geometry?.dispose(),e.material&&[].concat(e.material).forEach(i=>i.dispose())});this.pickMesh=null,this.markers=null}frame(t,e,i=.08){this.fitBox=[t,e,i],this.userMoved=!1,this.refit()}refit(){if(!this.fitBox)return;let[t,e,i]=this.fitBox,s=new tt((t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2),o=Math.max(e[0]-t[0],e[1]-t[1],e[2]-t[2],.001),c=new tt(-.45,-.8,.75).normalize(),l=[];for(let g of[t[0],e[0]])for(let p of[t[1],e[1]])for(let x of[t[2],e[2]])l.push(new tt(g,p,x));let a=s.clone(),f=o*2,d=()=>{this.camera.position.copy(a).addScaledVector(c,f),this.camera.near=f/100,this.camera.far=f*100,this.camera.lookAt(a),this.camera.updateMatrixWorld(),this.camera.updateProjectionMatrix()};for(let g=0;g<8;g++){d();let p=1/0,x=-1/0,y=1/0,b=-1/0;for(let L of l){let T=L.clone().project(this.camera);p=Math.min(p,T.x),x=Math.max(x,T.x),y=Math.min(y,T.y),b=Math.max(b,T.y)}let v=Math.max((x-p)/2,(b-y)/2);if(!(v>0))break;let _=f*Math.tan(this.camera.fov*Math.PI/360),A=_*this.camera.aspect,C=new tt().setFromMatrixColumn(this.camera.matrixWorld,0),S=new tt().setFromMatrixColumn(this.camera.matrixWorld,1);a.addScaledVector(C,(p+x)/2*A).addScaledVector(S,(y+b)/2*_),f*=v/(1-i)}d(),this.controls.target.copy(a),this.controls.update()}showPart(t,e=[]){this.clear();let i=new Fe;i.setAttribute("position",new Le(t.positions,3)),i.setIndex(new Le(t.indices,1)),i.computeVertexNormals();let s=new ve(i,new xn({color:9348283,metalness:.15,roughness:.55,side:un,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}));this.content.add(s),this.pickMesh=s;let o=new ys(new yr(i,25),new Jn({color:2832972,transparent:!0,opacity:.55}));this.content.add(o);for(let l of e)this.addLoops(l.loops,l.z,l.color,l.dashed,l.opacity);i.computeBoundingBox();let c=i.boundingBox;this.keepCamera||this.frame(c.min.toArray(),c.max.toArray())}addLoops(t,e,i,s,o=.95){for(let c of t){let l=c.map(([g,p])=>new tt(g,p,e)),a=new Fe().setFromPoints([...l,l[0]]),f=s?new No({color:i,dashSize:2,gapSize:1.5,transparent:!0,opacity:o,depthTest:!1}):new Jn({color:i,transparent:!0,opacity:o,depthTest:!1}),d=new xs(a,f);s&&d.computeLineDistances(),d.renderOrder=2,this.content.add(d)}}setupPicking(){let t=this.renderer.domElement,e=null;t.addEventListener("pointerdown",i=>{e=[i.clientX,i.clientY]}),t.addEventListener("pointerup",i=>{if(!e||Math.hypot(i.clientX-e[0],i.clientY-e[1])>4)return;let s=t.getBoundingClientRect(),o=new ko;if(o.setFromCamera(new Wt((i.clientX-s.left)/s.width*2-1,-((i.clientY-s.top)/s.height)*2+1),this.camera),this.markers?.length&&this.onMarker){let a=o.intersectObjects(this.markers)[0];if(a?.object.userData.axis){this.onAxis?.(a.object.userData.axis);return}if(a){this.onMarker(a.object.userData.key);return}}if(!this.pickMesh||!this.onPick)return;let c=o.intersectObject(this.pickMesh)[0];if(!c||!c.face)return;let l=c.face.normal.clone();l.dot(o.ray.direction)>0&&l.negate(),this.onPick([l.x,l.y,l.z])})}showZero({stock:t,part:e,points:i,selected:s,zFace:o,color:c,accent:l="#4c6ef5"}){this.clear();let a=t.maxX-t.minX,f=t.maxY-t.minY,d=t.top-t.bottom,g=Math.max(a,f,d),p=new Hi(a,f,d);p.translate((t.minX+t.maxX)/2,(t.minY+t.maxY)/2,(t.top+t.bottom)/2);let x=new ve(p,new xn({color:c,transparent:!0,opacity:.45,roughness:.9,depthWrite:!1}));if(x.renderOrder=2,this.content.add(x),this.content.add(new ys(new yr(p),new Jn({color:new te(c).multiplyScalar(.6)}))),e){let _=new Fe;_.setAttribute("position",new Le(e.positions,3)),_.setIndex(new Le(e.indices,1)),_.computeVertexNormals(),this.partMesh=new ve(_,new xn({color:9348283,metalness:.15,roughness:.55})),this.content.add(this.partMesh)}else this.partMesh=null;let y=o==="bed"?t.bottom:t.top,b=g*.014;this.markers=[];for(let _ of i){let A=_.key===s,C=new ve(new Gi(A?b*1.3:b,24,16),new In({color:A?l:16777215}));if(C.position.set(_.x,_.y,y),C.userData.key=_.key,C.renderOrder=4,C.material.depthTest=!1,!A){let L=new ve(new Gi(b*1.25,24,16),new In({color:6187893,depthTest:!1}));L.renderOrder=3,C.add(L)}let S=new ve(new Gi(b*3.5,12,8),new In({visible:!1}));if(S.userData.key=_.key,C.add(S),this.markers.push(S),this.content.add(C),A){let L=new ve(new Lo(b*1.6,b*2,40),new In({color:l,transparent:!0,depthTest:!1,side:un}));L.position.copy(C.position),L.renderOrder=4,this.content.add(L),this.pulse=L;let T=g*.24;for(let[P,E,O]of[[[1,0,0],15158332,"X"],[[0,1,0],3066993,"Y"],[[0,0,1],5147903,"Z"]]){let B=new Bo(new tt(...P),C.position,T,E,T*.15,T*.065);B.line.visible=!1;let D=new ve(new Bn(g*.0028,g*.0028,T*.86,12),new In({color:E,depthTest:!1}));D.position.y=T*.43,D.renderOrder=5,B.add(D),B.cone.material.depthTest=!1,B.renderOrder=5,B.cone.renderOrder=5,this.content.add(B);let V=xm(O,E,g*.05);V.position.copy(C.position).add(new tt(...P).multiplyScalar(T*1.18)),this.content.add(V);let H=new ve(new Bn(T*.1,T*.1,T*1.3,10),new In({visible:!1}));H.quaternion.setFromUnitVectors(new tt(0,1,0),new tt(...P)),H.position.copy(C.position).add(new tt(...P).multiplyScalar(T*.65)),H.userData.axis=O.toLowerCase(),this.content.add(H),this.markers.unshift(H)}}}let v=xm("Front",9675444,g*.04);v.position.set((t.minX+t.maxX)/2,t.minY-g*.08,t.bottom),this.content.add(v),this.keepCamera||this.frame([t.minX,t.minY,t.bottom],[t.maxX,t.maxY,t.top]),CM(i,s)||(this.pulse=null),this.onFrame=_=>{if(!this.pulse)return;let A=_%1600/1600;this.pulse.scale.setScalar(1+A*1.6),this.pulse.material.opacity=.8*(1-A),this.pulse.lookAt(this.camera.position)}}spin(t,e=700){let i=this.partMesh;if(!i)return Promise.resolve();i.geometry.computeBoundingBox();let s=i.geometry.boundingBox.getCenter(new tt),o=t==="x"?new tt(1,0,0):new tt(0,0,1);i.matrixAutoUpdate=!1;let c=performance.now();return new Promise(l=>{let a=f=>{let d=Math.min(1,(f-c)/e),g=d<.5?2*d*d:1-(-2*d+2)**2/2;i.matrix.makeTranslation(s.x,s.y,s.z).multiply(new Te().makeRotationAxis(o,Math.PI*g)).multiply(new Te().makeTranslation(-s.x,-s.y,-s.z)),i.matrixWorldNeedsUpdate=!0,d<1&&i.parent?requestAnimationFrame(a):l()};requestAnimationFrame(a)})}showStock(t,e,i){this.clear(),this.keepCamera=!1;let s=t.nx,o=t.ny,c=s*o,l=new Float32Array(c*3),a=new Float32Array(c*3),f=new te(e);for(let A=0;A<o;A++)for(let C=0;C<s;C++){let S=A*s+C;l[S*3]=t.x0+C*t.cell,l[S*3+1]=t.y0+A*t.cell,l[S*3+2]=t.h[S],a[S*3]=f.r,a[S*3+1]=f.g,a[S*3+2]=f.b}let d=new Uint32Array((s-1)*(o-1)*6),g=0;for(let A=0;A<o-1;A++)for(let C=0;C<s-1;C++){let S=A*s+C,L=S+1,T=S+s,P=T+1;d[g++]=S,d[g++]=L,d[g++]=P,d[g++]=S,d[g++]=P,d[g++]=T}let p=new Fe;p.setAttribute("position",new Le(l,3).setUsage(Ss)),p.setAttribute("color",new Le(a,3).setUsage(Ss));let x=new Float32Array(c*3);for(let A=0;A<c;A++)x[A*3+2]=1;p.setAttribute("normal",new Le(x,3).setUsage(Ss));let y=new Float32Array(c*4);for(let A=0;A<c;A++)y[A*4+2]=t.h[A],y[A*4+3]=t.h[A];p.setAttribute("wall",new Le(y,4).setUsage(Ss)),p.setIndex(new Le(d,1));let b=new xn({vertexColors:!0,flatShading:!1,roughness:.8,metalness:e===Lr.aluminum?.5:.05,side:un});gm(b,t.bottom,!1,f);let v=new ve(p,b);this.content.add(v),this.stock={hm:t,geo:p,base:f,sides:this.makeSides(t,f)};let _=new xn({color:f.clone().multiplyScalar(.7),roughness:.9,side:un});if(gm(_,t.bottom,!0),this.content.add(new ve(p,_)),i){let A=new Fe;A.setAttribute("position",new Le(i.positions,3)),A.setIndex(new Le(i.indices,1)),A.computeVertexNormals(),this.partGhost=new ve(A,new xn({color:5153279,transparent:!0,opacity:.25,depthWrite:!1})),this.partGhost.visible=!1,this.content.add(this.partGhost)}this.tool=new Cn,this.content.add(this.tool),this.frame([t.x0,t.y0,t.bottom],[t.x0+(s-1)*t.cell,t.y0+(o-1)*t.cell,t.top])}makeSides(t,e){let i=[];for(let g=0;g<t.nx;g++)i.push(g);for(let g=1;g<t.ny;g++)i.push(g*t.nx+t.nx-1);for(let g=t.nx-2;g>=0;g--)i.push((t.ny-1)*t.nx+g);for(let g=t.ny-2;g>=0;g--)i.push(g*t.nx);let s=new Float32Array(i.length*6),o=new Float32Array(i.length*6),c=[],l=[[0,-1],[1,0],[0,1],[-1,0]],a=[t.nx,t.nx+t.ny-1,2*t.nx+t.ny-2];for(let g=0;g<i.length;g++){let p=i[g],x=t.x0+p%t.nx*t.cell,y=t.y0+Math.floor(p/t.nx)*t.cell;s.set([x,y,t.h[p],x,y,t.bottom],g*6);let[b,v]=l[g<a[0]?0:g<a[1]?1:g<a[2]?2:3];if(o.set([b,v,0,b,v,0],g*6),g<i.length-1){let _=g*2;c.push(_,_+1,_+3,_,_+3,_+2)}}let f=new Fe;f.setAttribute("position",new Le(s,3).setUsage(Ss)),f.setAttribute("normal",new Le(o,3)),f.setIndex(c);let d=new ve(f,new xn({color:e.clone().multiplyScalar(.85),roughness:.85,side:un}));return this.content.add(d),{g:f,edge:i}}refreshStock(t,e,i){let s=this.stock;if(!s||e<t)return;let{hm:o,geo:c,base:l}=s,a=o.nx,f=o.ny,d=o.h,g=c.attributes.position,p=c.attributes.color,x=c.attributes.normal,y=c.attributes.wall,b=new te,v=Math.max(0,t),_=Math.min(f-1,e),A=o.cell*1.5,C=(E,O,B)=>{let D=d[O*a+E],V=0;for(let H=-1;H<=1;H++)for(let z=-1;z<=1;z++){let Y=E+z,q=O+H;(z||H)&&Y>=0&&q>=0&&Y<a&&q<f&&(V=Math.max(V,B*(d[q*a+Y]-D)))}return V};for(let E=v;E<=_;E++)for(let O=0;O<a;O++){let B=E*a+O;g.array[B*3]=o.x0+O*o.cell+(o.sx?o.sx[B]:0),g.array[B*3+1]=o.y0+E*o.cell+(o.sy?o.sy[B]:0),g.array[B*3+2]=d[B];let D=o.op[B];if(D){let V=i[D-1];V.ink?b.copy(l).lerp(V,.9):(b.copy(l).lerp(V,.28),b.multiplyScalar(.82+.18*Math.max(0,Math.min(1,(d[B]-o.bottom)/Math.max(1,o.top-o.bottom)))))}else b.copy(l);p.array[B*3]=b.r,p.array[B*3+1]=b.g,p.array[B*3+2]=b.b}let S=g.array,L=Math.max(0,v-1),T=Math.min(f-1,_+1);for(let E=L;E<=T;E++)for(let O=0;O<a;O++){let B=E*a+O,D=y.array,V=C(O,E,1),H=C(O,E,-1);if(D[B*4]=0,D[B*4+1]=0,D[B*4+2]=d[B],D[B*4+3]=d[B],o.wx&&(o.wx[B]||o.wy[B])&&(V>A||H>A)){D[B*4]=o.wx[B],D[B*4+1]=o.wy[B],D[B*4+2]=d[B]-H,D[B*4+3]=d[B]+V,x.array[B*3]=0,x.array[B*3+1]=0,x.array[B*3+2]=1;continue}let z=(E*a+Math.max(0,O-1))*3,Y=(E*a+Math.min(a-1,O+1))*3,q=(Math.max(0,E-1)*a+O)*3,Q=(Math.min(f-1,E+1)*a+O)*3,ht=S[Y]-S[z],j=S[Y+1]-S[z+1],rt=S[Y+2]-S[z+2],lt=S[Q]-S[q],Et=S[Q+1]-S[q+1],Ft=S[Q+2]-S[q+2],kt=j*Ft-rt*Et,ne=rt*lt-ht*Ft,ie=ht*Et-j*lt,ut=Math.hypot(kt,ne,ie)||1;ie<0&&(kt=-kt,ne=-ne,ie=-ie),x.array[B*3]=kt/ut,x.array[B*3+1]=ne/ut,x.array[B*3+2]=ie/ut}g.addUpdateRange(v*a*3,(_-v+1)*a*3),p.addUpdateRange(v*a*3,(_-v+1)*a*3),x.addUpdateRange(L*a*3,(T-L+1)*a*3),y.addUpdateRange(L*a*4,(T-L+1)*a*4),g.needsUpdate=!0,p.needsUpdate=!0,x.needsUpdate=!0,y.needsUpdate=!0;let P=s.sides.g.attributes.position;s.sides.edge.forEach((E,O)=>{P.array[O*6+2]=d[E]}),P.needsUpdate=!0}setTool(t,e){for(let g of[...this.tool.children])this.tool.remove(g),g.traverse(p=>{p.geometry?.dispose(),p.material?.dispose()});if(t.kind==="pen"||t.kind==="drag knife"){let g=new xn({color:t.kind==="pen"?2832999:11187132,metalness:.6,roughness:.4}),p=new xn({color:t.kind==="pen"?15026253:14015457,metalness:.85,roughness:.3}),x=6,y=26,b=3.5,v=new ve(new vs(b*.55,x,32),p);v.rotation.x=-Math.PI/2,v.position.z=x/2;let _=new ve(new Bn(b,b,y,32),g);_.rotation.x=Math.PI/2,_.position.z=x+y/2,this.tool.add(v,_);return}let i=t.diameter/2,s=t.kind==="surfacing"||i>6.35,o=s?Math.max(e+1,Math.min(8,i*.5)):Math.max(t.fluteLength||0,Math.min(25,Math.max(e+3,t.diameter*2))),c=new xn({color:14015457,metalness:.85,roughness:.3}),l;if(t.kind==="vbit"||t.kind==="chamfer"||t.kind==="drill"){let g=i/Math.tan((t.angle||(t.kind==="drill"?118:90))*Math.PI/360);l=new Cn;let p=new ve(new vs(i,g,48),c);if(p.rotation.x=-Math.PI/2,p.position.z=g/2,l.add(p),o>g){let x=new ve(new Bn(i,i,o-g,48),c);x.rotation.x=Math.PI/2,x.position.z=g+(o-g)/2,l.add(x)}}else if(t.kind==="ball"){l=new Cn;let g=new ve(new Bn(i,i,o-i,64),c);g.rotation.x=Math.PI/2,g.position.z=i+(o-i)/2;let p=new ve(new Gi(i,48,24,0,Math.PI*2,Math.PI/2,Math.PI/2),c);p.rotation.x=Math.PI/2,p.position.z=i,l.add(g,p)}else l=new ve(new Bn(i,i,o,64),c),l.rotation.x=Math.PI/2,l.position.z=o/2;let a=s?3.175:Math.max(i,Math.min(3.175,i*1.5)),f=20,d=new ve(new Bn(a,a,f,32),new xn({color:11187132,metalness:.8,roughness:.35}));d.rotation.x=Math.PI/2,d.position.z=o+f/2,this.tool.add(l,d)}moveTool(t,e,i){this.tool.position.set(t,e,i)}showPaths(t){this.paths&&(this.content.remove(this.paths),this.paths.traverse(e=>{e.geometry?.dispose(),e.material?.dispose()})),this.paths=new Cn;for(let e of t){let i=e.track;if(!i)continue;let s=[],o=[];for(let l=4;l<i.length;l+=4)(i[l+3]>0?s:o).push(i[l-4],i[l-3],i[l-2]+.02,i[l],i[l+1],i[l+2]+.02);let c=(l,a,f)=>{if(!l.length)return;let d=new Fe;d.setAttribute("position",new Ne(l,3));let g=new ys(d,new Jn({color:a,transparent:!0,opacity:f}));g.renderOrder=3,this.paths.add(g)};c(s,vn[e.kind]||"#1abc9c",.75),c(o,"#93a2b4",.3)}this.content.add(this.paths)}dispose(){this.alive=!1,this.resize.disconnect(),this.clear(),this.controls.dispose(),this.renderer.dispose()}}});function RM(){return new Promise((n,t)=>{let e=indexedDB.open(PM,1);e.onupgradeneeded=()=>e.result.createObjectStore("kv"),e.onsuccess=()=>n(e.result),e.onerror=()=>t(e.error)})}async function Uu(n,t){let e=await RM();return new Promise((i,s)=>{let o=e.transaction("kv",n),c=t(o.objectStore("kv"));o.oncomplete=()=>{e.close(),i(c?.result)},o.onerror=o.onabort=()=>{e.close(),s(o.error)}})}function LM(n){let t=new Uint8Array(n),e=2166136261;for(let i=0;i<t.length;i++)e^=t[i],e=Math.imul(e,16777619);return(e>>>0).toString(36)}async function DM(){}async function bm(){await DM();let n=await ns("recent");if(Array.isArray(n))return n.filter(Nc);let t=await ns("last");if(!t?.bytes)return[];let e=Dc(t.name,t.bytes);await es(`part:${e}`,t);let i=[{key:e,name:t.name,size:t.bytes.byteLength,savedAt:t.savedAt||Date.now()}];return await es("recent",i),await Lc("last"),i}async function Mm(n,t,e=Dc(n.name,n.bytes)){await es(`part:${e}`,n);let i=NM(n.name,n.bytes);t.some(c=>c.key===i)&&await Lc(`part:${i}`);let s=[{key:e,name:n.name,size:n.bytes.byteLength,savedAt:n.savedAt},...t.filter(c=>c.key!==e&&c.key!==i)];for(let c of s.slice(vm))await Lc(`part:${c.key}`);let o=s.slice(0,vm);return await es("recent",[...o,...(await _m()).filter(c=>!Nc(c))]),o}async function ku(n,t){await Lc(`part:${n}`);let e=t.filter(i=>i.key!==n);return await es("recent",[...e,...(await _m()).filter(i=>!Nc(i))]),e}var PM,IM,ns,es,Lc,vm,Nc,_m,Dc,NM,Sm=Qt(()=>{PM="ncinlay",IM="nccam";ns=n=>Uu("readonly",t=>t.get(n)).catch(()=>null),es=(n,t)=>Uu("readwrite",e=>e.put(t,n)).catch(()=>{}),Lc=n=>Uu("readwrite",t=>t.delete(n)).catch(()=>{}),vm=10,Nc=n=>/\.(dxf|svg|pdf|ai)$/i.test(n?.name||""),_m=async()=>{let n=await ns("recent");return Array.isArray(n)?n:[]},Dc=(n,t)=>`${n}|${t.byteLength}|${LM(t)}`;NM=(n,t)=>`${n}|${t.byteLength}`});function wm(n){let t=/^\s*([-+]?[\d.]+(?:e[-+]?\d+)?)\s*([a-z%]*)\s*$/i.exec(n||"");if(!t||t[2]==="%")return null;let e=FM[t[2].toLowerCase()];return e?{mm:+t[1]*e,user:+t[1]}:null}function Em(n){let t=/rgba?\(\s*(\d+)[, ]+(\d+)[, ]+(\d+)(?:[,/ ]+([\d.]+%?))?/.exec(n||"");return!t||t[4]!==void 0&&parseFloat(t[4])===0?null:"#"+[t[1],t[2],t[3]].map(e=>(+e).toString(16).padStart(2,"0")).join("")}function Tm(n){let t=new DOMParser().parseFromString(n,"image/svg+xml");if(t.querySelector("parsererror")||t.documentElement.nodeName.toLowerCase()!=="svg")throw new Error("This SVG could not be read. Save it again as plain SVG.");let e=t.documentElement,i=(e.getAttribute("viewBox")||"").trim().split(/[\s,]+/).map(Number),s=i.length===4&&i.every(Number.isFinite)&&i[2]>0&&i[3]>0,o=wm(e.getAttribute("width")),c=wm(e.getAttribute("height")),l=s?i[2]:o?.user??0,a=s?i[3]:c?.user??0,f=o&&s?o.mm/i[2]:c&&s?c.mm/i[3]:o?o.mm/o.user:25.4/96,d=o&&/[a-z]+$/i.exec(e.getAttribute("width"))?.[0]||"px",g=document.createElement("div");g.style.cssText="position:absolute;left:-100000px;top:0;width:0;height:0;overflow:hidden;opacity:0;pointer-events:none";let p=document.importNode(e,!0);s?(p.setAttribute("width",String(i[2])),p.setAttribute("height",String(i[3])),p.setAttribute("preserveAspectRatio","none")):(l&&p.setAttribute("width",String(l)),a&&p.setAttribute("height",String(a))),g.appendChild(p),document.body.appendChild(g);let x=[],y={},b=v=>{y[v]=(y[v]||0)+1};try{BM(p);let v=s?i[3]:a||p.getBBox().height,_=p.querySelectorAll("path, rect, circle, ellipse, line, polyline, polygon, text, image");for(let A of _){if(A.closest(UM))continue;let C=getComputedStyle(A);if(C.display==="none"||C.visibility==="hidden")continue;let S=A.nodeName.toLowerCase();if(S==="text"){b("text");continue}if(S==="image"){b("image");continue}let L=C.stroke!=="none"&&parseFloat(C.strokeOpacity)!==0?Em(C.stroke):null,T=C.fill!=="none"&&parseFloat(C.fillOpacity)!==0?Em(C.fill):null;if(!L&&!T)continue;let P=A.getCTM();if(!P)continue;let E=kM(A);for(let O of zM(A,S)){let B=O.pts.map(([V,H])=>[(P.a*V+P.c*H+P.e)*f,(v-(P.b*V+P.d*H+P.f))*f]),D=os(B,O.closed);D.length<2||x.push({pts:D,closed:O.closed&&D.length>2,color:L||T,layer:E,filled:!!T})}}}finally{g.remove()}return{shapes:x,units:d,skipped:y}}function kM(n){for(let t=n.parentElement;t&&t.nodeName.toLowerCase()!=="svg";t=t.parentElement)if(t.getAttribute("inkscape:groupmode")==="layer")return t.getAttribute("inkscape:label")||t.id||"";return""}function BM(n){for(let t=0;t<6;t++){let e=n.querySelectorAll("use");if(!e.length)return;for(let i of e){let s=i.getAttribute("href")||i.getAttributeNS("http://www.w3.org/1999/xlink","href")||"",o=s.startsWith("#")?n.querySelector(`[id="${CSS.escape(s.slice(1))}"]`):null,c=document.createElementNS("http://www.w3.org/2000/svg","g");for(let f of i.attributes)["href","xlink:href","x","y","width","height","transform"].includes(f.name)||c.setAttribute(f.name,f.value);let l=parseFloat(i.getAttribute("x"))||0,a=parseFloat(i.getAttribute("y"))||0;if(c.setAttribute("transform",`${i.getAttribute("transform")||""} translate(${l} ${a})`),o&&!o.contains(i)){let f=o.nodeName.toLowerCase()==="symbol"?Object.assign(document.createElementNS("http://www.w3.org/2000/svg","g"),{innerHTML:o.innerHTML}):o.cloneNode(!0);f.removeAttribute("id"),c.appendChild(f)}i.replaceWith(c)}}}function zM(n,t){switch(t){case"path":try{return Vc(n.getAttribute("d"))}catch{return[]}case"line":return[{pts:[[sn(n,"x1"),sn(n,"y1")],[sn(n,"x2"),sn(n,"y2")]],closed:!1}];case"polyline":case"polygon":{let e=(n.getAttribute("points")||"").trim().split(/[\s,]+/).map(Number),i=[];for(let s=0;s+1<e.length;s+=2)i.push([e[s],e[s+1]]);return t==="polygon"&&i.length>2&&i.push(i[0].slice()),i.length>1?[{pts:i,closed:t==="polygon"}]:[]}case"circle":{let e=sn(n,"r");return e>0?[{pts:ia(sn(n,"cx"),sn(n,"cy"),e),closed:!0}]:[]}case"ellipse":{let e=sn(n,"rx"),i=sn(n,"ry");if(!(e>0&&i>0))return[];let s=sa(sn(n,"cx"),sn(n,"cy"),e,0,i/e);return s[s.length-1]=s[0].slice(),[{pts:s,closed:!0}]}case"rect":{let e=sn(n,"x"),i=sn(n,"y"),s=sn(n,"width"),o=sn(n,"height");if(!(s>0&&o>0))return[];let c=n.hasAttribute("rx")?sn(n,"rx"):sn(n,"ry"),l=n.hasAttribute("ry")?sn(n,"ry"):c;if(c=Math.min(c,s/2),l=Math.min(l,o/2),!(c>0))return[{pts:[[e,i],[e+s,i],[e+s,i+o],[e,i+o],[e,i]],closed:!0}];let a=Math.max(c,l),f=(g,p,x)=>Bs(0,0,a,x,x+Math.PI/2,!0).map(([y,b])=>[g+y/a*c,p+b/a*l]),d=[...f(e+s-c,i+o-l,0),...f(e+c,i+o-l,Math.PI/2),...f(e+c,i+l,Math.PI),...f(e+s-c,i+l,Math.PI*1.5)];return d.push(d[0].slice()),[{pts:d,closed:!0}]}}return[]}var FM,UM,sn,Am=Qt(()=>{Cc();FM={mm:1,cm:10,in:25.4,pt:25.4/72,pc:25.4/6,px:25.4/96,"":25.4/96},UM="defs, clipPath, mask, symbol, marker, pattern, metadata, title, desc";sn=(n,t)=>parseFloat(n.getAttribute(t))||0});function Pm(n){return Cm||=(async()=>{let t=async o=>{let c=await fetch(n.file(`lib/${o}`));if(!c.ok)throw new Error(`lib/${o}: ${c.status}`);return URL.createObjectURL(new Blob([await c.text()],{type:"text/javascript"}))},[e,i]=await Promise.all([t("pdf.min.mjs"),t("pdf.worker.min.mjs")]),s=await import(e);return s.GlobalWorkerOptions.workerSrc=i,s})().catch(t=>{throw Cm=null,t})}var Cm,Im=Qt(()=>{Cm=null});function Oc(n,t,e){if(n=String(n??""),VM.test(n))return null;n=n.replace(/,/g,".");var i=GM(n,t,e);return i!==null?i:HM(n,t,e)}function Rm(n){var t={mm:1,cm:10,in:25.4,inch:25.4,inches:25.4,'"':25.4};return n==="feed"&&(t["mm/min"]=1,t["mm/m"]=1,t["in/min"]=25.4,t["in/m"]=25.4,t["inch/min"]=25.4,t.ipm=25.4,t["mm/s"]=60,t["mm/sec"]=60,t["in/s"]=25.4*60,t["in/sec"]=25.4*60,t.ips=25.4*60),t}function HM(n,t,e){var i=String(n??"").trim().toLowerCase().replace(/[”″]/g,'"').replace(/''/g,'"'),s=Rm(e),o=t?25.4:1,c=0,l=function(){for(;i[c]===" ";)c++},a=function(){var x=/^(?:(\d+)\/(\d+)(?![\d.])|(\d+(?:\.\d*)?|\.\d+))\s*([a-z"]+(?:\/[a-z]+)?)?/.exec(i.slice(c));if(!x||+x[2]==0)return null;c+=x[0].length;var y=x[1]!=null?x[1]/x[2]:parseFloat(x[3]);return x[4]?Object.prototype.hasOwnProperty.call(s,x[4])?{v:y*s[x[4]],d:1}:null:{v:y,d:0}},f,d=function(x){if(l(),!x&&(i[c]==="-"||i[c]==="+")){var y=i[c++]==="-",b=d(!0);return b&&{v:y?-b.v:b.v,d:b.d}}if(i[c]!=="(")return a();c++;var v=f();return l(),!v||i[c]!==")"?null:(c++,v)},g=function(){for(var x=d();;){l();var y=i[c];if(y!=="*"&&y!=="/")return x;c++;var b=d();if(!x||!b)return null;if(y==="*"){if(x.d+b.d>1)return null;x={v:x.v*b.v,d:x.d+b.d}}else{if(b.d||b.v===0)return null;x={v:x.v/b.v,d:x.d}}}};f=function(){for(var x=g();;){l();var y=i[c];if(y!=="+"&&y!=="-")return x;c++;var b=g();if(!x||!b)return null;x.d!==b.d&&(x.d?b={v:b.v*o,d:1}:x={v:x.v*o,d:1}),x={v:y==="+"?x.v+b.v:x.v-b.v,d:x.d}}};var p=f();return l(),!p||c<i.length||!isFinite(p.v)?null:parseFloat((p.d?p.v/o:p.v).toFixed(t?4:3))}function GM(n,t,e){var i=String(n??"").trim().toLowerCase().replace(/[”″]/g,'"').replace(/''/g,'"'),s=i.match(/^([+-])?\s*(\d+(?:\.\d*)?|\.\d+)(?:(?:\s+|-)(\d+)\/(\d+)|\/(\d+))?\s*([a-z"/]*)$/);if(!s)return null;var o=parseFloat(s[2]),c;if(s[3]!=null){if(/\./.test(s[2])||+s[4]==0)return null;c=o+ +s[3]/+s[4]}else if(s[5]!=null){if(/\./.test(s[2])||+s[5]==0)return null;c=o/+s[5]}else c=o;s[1]==="-"&&(c=-c);var l=Rm(e),a=s[6];if(!a)return c;if(!Object.prototype.hasOwnProperty.call(l,a))return null;var f=c*l[a],d=t?f/25.4:f;return parseFloat(d.toFixed(t?4:3))}function zu(n,t){return parseFloat(n.toFixed(t?4:3))}function XM(n,t){return t?n/Bu:n}function WM(n,t){if(!t)return n;for(var e=n*Bu,i=zu(n,!0),s=0;s<=4;s++){var o=parseFloat(e.toFixed(s));if(zu(o/Bu,!0)===i)return o}return e}function Lm(n,t){return String(zu(XM(n,t),t))}function Vu(n,t,e){var i=Oc(n,t,e);return i==null?null:WM(i,t)}function Nm(n,t){return n==="length"?t?{step:.0625,fine:.005}:{step:1,fine:.1}:n==="feed"?t?{step:5,fine:.5}:{step:100,fine:10}:{step:1,fine:.1}}function Dm(n,t){t=t||{};function e(){return typeof t.imperial=="function"?!!t.imperial():!!t.imperial}function i(l){return l&&l.getAttribute&&l.tagName==="INPUT"&&l.getAttribute("data-unit")?l:null}function s(l){var a=Oc(l.value,e(),l.getAttribute("data-unit"));a==null||String(a)===l.value.trim()||(l.value=a,l.dispatchEvent(new Event("input",{bubbles:!0})))}function o(l){var a=i(l.target);a&&s(a)}function c(l){var a=i(l.target);if(!(!a||a.disabled||a.readOnly)){if(l.key==="Enter"){s(a);return}if(!(t.arrows===!1||l.key!=="ArrowUp"&&l.key!=="ArrowDown")&&!(a.parentNode&&a.parentNode.classList&&a.parentNode.classList.contains("nc-step"))){var f=e(),d=Oc(a.value,f,a.getAttribute("data-unit"));(d==null||!isFinite(d))&&(d=0);var g=Nm(a.getAttribute("data-unit"),f),p=parseFloat(a.getAttribute("data-step")),x=p>0?p:g.step,y=l.ctrlKey||l.metaKey?.001:l.shiftKey?x*10:l.altKey?g.fine:x;a.hasAttribute("data-integer")&&(y=Math.max(1,y));var b=d+(l.key==="ArrowUp"?y:-y),v=parseFloat(a.getAttribute("data-min")!=null?a.getAttribute("data-min"):a.getAttribute("min"));if(isFinite(v)&&b<v){if(!Number.isInteger(v)){l.preventDefault();return}b=v}b=parseFloat(b.toFixed(f?4:3)),l.preventDefault(),String(b)!==a.value&&(a.value=b,a.dispatchEvent(new Event("input",{bubbles:!0})),t.onStep&&t.onStep(a))}}}return n.addEventListener("blur",o,!0),n.addEventListener("keydown",c,!0),function(){n.removeEventListener("blur",o,!0),n.removeEventListener("keydown",c,!0)}}function Om(n,t){t=t||{};var e=n.ownerDocument||document;function i(){return typeof t.imperial=="function"?!!t.imperial():!!t.imperial}function s(D,V,H){var z=D.getAttribute(V)!=null?D.getAttribute(V):D.getAttribute(H),Y=z==null||z===""?NaN:parseFloat(z);return isFinite(Y)?Y:null}function o(D){var V=i(),H=t.stepOf&&t.stepOf(D,V)||{step:s(D,"data-step","step"),min:s(D,"data-min","min"),max:s(D,"data-max","max")};return{step:H.step>0?H.step:Nm(D.getAttribute("data-unit"),V).step,min:H.min==null?-1/0:H.min,max:H.max==null?1/0:H.max,blankOk:!!H.blankOk||D.hasAttribute("data-blank-ok")}}function c(D){var V=D.value.trim();if(!V)return null;var H=D.getAttribute("data-unit")?Oc(V,i(),D.getAttribute("data-unit")):Number(V.replace(",","."));return H==null||!isFinite(H)?null:H}function l(D){var V=String(D);return V.indexOf(".")<0?0:V.length-V.indexOf(".")-1}function a(D,V){D.dispatchEvent(new Event(V,{bubbles:!0}))}function f(D,V,H){if(D.disabled||D.readOnly)return!1;var z=o(D),Y=z.step*(H||1),q=c(D);if(q==null&&V<0&&z.blankOk)return!1;q==null&&(q=0);var Q=(V>0?Math.floor(q/Y+1e-6)+1:Math.ceil(q/Y-1e-6)-1)*Y;if(!isFinite(Q))return!1;Q=Math.min(z.max,Math.max(z.min,Q));var ht=String(Number(Q.toFixed(l(z.step)+2)));return ht===D.value.trim()?!1:(D.value=ht,a(D,"input"),!0)}function d(D,V){if(D===V||/^(SELECT|BUTTON|TEXTAREA|INPUT)$/.test(D.tagName))return"";if(D.nodeType===3)return D.nodeValue;for(var H="",z=D.firstChild;z;z=z.nextSibling)H+=d(z,V);return H}function g(D){var V=D.input,H="",z=V.labels&&V.labels.length?V.labels[0]:D.el.closest&&D.el.closest("label");z&&(H=d(z,D.el));var Y=!H.trim()&&V.getAttribute("aria-labelledby");return Y&&(H=Y.split(/\s+/).map(function(q){var Q=q&&e.getElementById(q);return Q?d(Q,D.el):""}).join(" ")),H.trim()||(H=V.getAttribute("aria-label")||""),H.replace(/\s+/g," ").trim()||"value"}function p(D,V){D.getAttribute("aria-label")!==V&&D.setAttribute("aria-label",V)}function x(D){var V=D.input,H=o(V),z=c(V),Y=V.disabled||V.readOnly,q=t.nameOf&&t.nameOf(V)||g(D);D.minus.disabled=Y||(z!=null?z<=H.min+1e-9:H.blankOk),D.plus.disabled=Y||z!=null&&z>=H.max-1e-9,D.el.classList.toggle("is-disabled",!!V.disabled),D.el.classList.toggle("is-readonly",!!V.readOnly),p(D.minus,"Decrease "+q),p(D.plus,"Increase "+q)}var y=null,b=null,v=null,_=!1;function A(D){a(D,"change"),t.onCommit&&t.onCommit(D)}function C(){if(y&&(clearTimeout(y),y=null),b){var D=b;b=null,D.value!==v&&A(D)}}function S(){if(b&&!_){var D=b;y&&(clearTimeout(y),y=null),b=null,D.value!==v&&(D.value=v,a(D,"input"));return}C()}function L(D,V,H){var z=e.createElement("button");return z.type="button",z.className="nc-step-btn",z.textContent=D,z.tabIndex=-1,z.addEventListener("pointerdown",function(Y){if(!(Y.button!==0||z.disabled)){Y.preventDefault(),C(),b=H,v=H.value,_=!1,f(H,V);var q=400,Q=function(){if(_=!0,!f(H,V))return C();q=Math.max(50,q*.8),y=setTimeout(Q,q)};y=setTimeout(Q,q)}}),z.addEventListener("pointerup",C),z.addEventListener("pointerleave",C),z.addEventListener("pointercancel",S),z.addEventListener("contextmenu",function(Y){Y.preventDefault()}),z.addEventListener("click",function(Y){Y.detail===0&&!z.disabled&&f(H,V)&&A(H)}),z}function T(D){D.key!=="ArrowUp"&&D.key!=="ArrowDown"||(D.preventDefault(),f(D.target,D.key==="ArrowUp"?1:-1,D.shiftKey?10:1)&&A(D.target))}if(t.css!==!1&&e.head&&!e.getElementById("nc-step-css")){var P=e.createElement("style");P.id="nc-step-css",P.textContent=YM,e.head.appendChild(P)}var E=[];Array.prototype.forEach.call(n.querySelectorAll(t.selector||"input[data-unit], input[data-step]"),function(D){if(!(D.parentNode&&D.parentNode.classList&&D.parentNode.classList.contains("nc-step"))){var V={el:e.createElement("div"),input:D,minus:L("\u2212",-1,D),plus:L("+",1,D)};V.el.className="nc-step",D.parentNode.insertBefore(V.el,D),V.el.appendChild(V.minus),V.el.appendChild(D),V.el.appendChild(V.plus),D.addEventListener("keydown",T),E.push(V)}});function O(){E.forEach(x)}function B(D){for(var V=D&&D.target,H=0;H<E.length;H++)if(E[H].input===V){x(E[H]);return}O()}return n.addEventListener("input",B),n.addEventListener("change",O),O(),{refresh:O,unwire:function(){C(),n.removeEventListener("input",B),n.removeEventListener("change",O),E.forEach(function(D){D.input.removeEventListener("keydown",T),D.el.parentNode.insertBefore(D.input,D.el),D.el.parentNode.removeChild(D.el)}),E=[]}}}var Bu,VM,YM,Fm=Qt(()=>{Bu=25.4;VM=/(^|[^\d])([1-9]\d*),(\d{3})(?!\d)/;YM='.nc-step{display:flex;align-items:stretch;width:100%;height:36px;box-sizing:border-box;border:1px solid var(--color-border,#888);border-radius:var(--radius-small,4px);background:var(--color-surface,#fff);overflow:hidden}.nc-step:focus-within{border-color:var(--color-accent,#1abc9c)}.nc-step:has([aria-invalid="true"]){border-color:#d32f2f}.nc-step.is-disabled{opacity:.55}.nc-step.is-readonly .nc-step-btn{visibility:hidden}.nc-step>input{flex:1 1 0;min-width:0;width:0;height:100%;margin:0;border:0 !important;border-radius:0;background:transparent;padding:0 4px;text-align:center;box-shadow:none !important;outline:none}.nc-step-btn{flex:0 0 34px;border:0 !important;padding:0 !important;margin:0;border-radius:0 !important;min-width:0 !important;background:color-mix(in srgb,var(--color-text-secondary,#888) 20%,var(--color-surface,#fff)) !important;color:var(--color-text-primary,#222) !important;font-family:inherit;font-size:1.25rem !important;font-weight:700;line-height:1;cursor:pointer;touch-action:manipulation;user-select:none;-webkit-user-select:none}.nc-step-btn:active:not(:disabled){background:color-mix(in srgb,var(--color-accent,#1abc9c) 35%,var(--color-surface,#fff)) !important}.nc-step-btn:disabled{opacity:.4;cursor:default}'});var km={};Gu(km,{mountApp:()=>qM});function qM(n,t,e){let i={get:async F=>{let G=await fetch(t.base+F);if(!G.ok)throw new Error(`${F}: ${G.status}`);return G.json()},post:(F,G)=>fetch(t.base+F,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(G)}),put:(F,G)=>fetch(t.base+F,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(G)})},s="/api/plugins/com.tmuka.ncinlay/settings",o={},c=F=>l({tabs:{...o.tabs,[F]:a.job.tabs[F]}}),l=async F=>{let G={...o,...F};try{let ot=await i.put(s,G);if(!ot.ok)throw new Error(`ncSender said ${ot.status}`);return o=G,!0}catch(ot){return console.warn("[Inlays] settings save failed:",ot),!1}},a={step:1,maxStep:1,fileName:"",loading:"",error:"",up:"top",analysis:null,part:null,orient:{turn:0,fx:!1,fy:!1},scale:null,rot:null,lock:!0,fileSize:null,meshKind:null,tools:[],numbering:"slot",safeZ:null,safeZCommand:!1,connected:!1,units:"mm",limits:{},travel:null,job:null,plan:null,planning:!1,result:null,simChecks:null,toast:"",recent:[],partKey:null,raw:null,a:null,groups:[],sel:new Set,info:null},f=new Rc,d=F=>!!F.toolNumber&&(!a.slots||F.toolNumber<=a.slots),g=(F,G)=>hs.num(F,a.units,G),p=(F,G)=>hs.len(F,a.units,G),x=()=>a.units==="in",y=()=>{let F=a.job.inlay[a.job.inlayPart];a.job.material=F.material,a.job.stock.thickness=F.thickness},b=F=>Lm(F,x()),v=F=>{let G=Vu(F.value,x());return G!=null&&Number.isFinite(G)&&G>0?G:null},_=0,A=rm(t.base).then(F=>{a.safeZCommand=F});(async()=>{let[F,G,ot,w,N,X]=await Promise.all([i.get("/api/settings").catch(()=>({})),i.get("/api/tools").catch(()=>[]),i.get("/api/firmware").catch(()=>null),i.get("/api/server-state").catch(()=>null),i.get(s).catch(()=>null),i.get("/api/plugins").catch(()=>null)]);o=N&&typeof N=="object"?N:{};try{let Ut=(Array.isArray(X)?X:X?.plugins||[]).find(ce=>ce.id==="com.tmuka.spoilboard-toolbox");if(Ut&&Ut.enabled!==!1){let ce=await i.get("/api/plugins/com.tmuka.spoilboard-toolbox/settings"),De=parseFloat(ce?.stockT);a.stockT=De>0?De*(ce.units==="imperial"?25.4:1):0}}catch{a.stockT=0}a.saveToFm=!!o.saveToFileManager,a.units=hs.unitsFrom(F?.unitsPreference),a.numbering=F?.tool?.numbering==="toolId"?"toolId":"slot",a.slots=Math.max(0,Number(F?.tool?.count)||0);let J=F?.tool?.probe?Number(F?.tool?.probeToolNumber)||99:null,K=Number(F?.safeZHeight);a.safeZ=Number.isFinite(K)?K:null,a.tools=Df(Array.isArray(G)?G:G?.tools),a.numbering=Nf(a.numbering,a.tools,a.slots,J);let at=ot?.settings||{},it=Ut=>{let ce=parseFloat(at[Ut]?.value);return Number.isFinite(ce)&&ce>0?ce:null},pt=w?.machineState,vt=!!at[395]||/grblhal/i.test(w?.greetingMessage||""),wt=pt?.connected&&pt?.status==="Idle"&&(!w?.senderStatus||w.senderStatus==="idle"),Mt=vt&&wt?Of(await om({base:t.base})):[];a.limits={...Ff(at,Mt),maxFeed:Math.min(it("110")||1/0,it("111")||1/0,1/0),maxPlunge:it("112")||void 0},Number.isFinite(a.limits.maxFeed)||delete a.limits.maxFeed;let Xt=Math.min(it("120")||1/0,it("121")||1/0);Number.isFinite(Xt)&&(a.limits.accel=Xt),a.maxRapid=Math.min(it("110")||5e3,it("111")||5e3),it("130")&&it("131")&&(a.travel={x:it("130"),y:it("131"),z:it("132")}),a.connected=!!w?.machineState?.connected,kt(),a.recent=await bm(),a.recent.length&&!a.a&&!a.loading&&ht(a.recent[0].key)})();let C=0,S=/\.(dxf|svg|pdf|ai)$/i;async function L(F,G=null){if(!F&&!G)return;let ot=++C,w=()=>ot!==C,N=G?G.name:F.name;if(!S.test(N)){a.error=/\.(step|stp|stl|3mf)$/i.test(N)?"That\u2019s a 3D part: open it in ncCAM. Inlays reads drawings: DXF, SVG, PDF or AI.":"Open a DXF, SVG, PDF or AI drawing.",kt();return}a.fileName=N,a.loading=`Reading ${N}\u2026`,a.error="",a.plan=null,a.result=null,a.a=null,a.part=null,a.sel=new Set,a.step=1,a.maxStep=1,kt();try{let X=G?G.bytes:await F.arrayBuffer();if(w())return;let J=Dc(N,X);if(!G&&a.recent.some(vt=>vt.key===J)){let vt=await ns(`part:${J}`);if(w())return;vt?.bytes&&j(vt.bytes,X)&&(G={...vt,bytes:X})}let K=N.split(".").pop().toLowerCase(),at;if(K==="dxf"?at=Xc(new TextDecoder().decode(X)):K==="svg"?at=Tm(new TextDecoder().decode(X)):at=await Wc(new Uint8Array(X.slice(0)),await Pm(t)),w())return;let it=Zu(at.shapes);if(!it.shapes.length)throw new Error("No lines or shapes were found in this drawing. Text must be converted to curves (outlines) first.");let pt=Object.entries(at.skipped||{}).filter(([,vt])=>vt>0).map(([vt,wt])=>`${wt} ${vt}`);if(a.info={units:at.units,notes:pt.length?`Not drawn: ${pt.join(", ")} (convert text and hatches to curves to cut them).`:""},a.raw=it.shapes,a.bytes=X.slice(0),a.partKey=J,a.scale=G?.scale||1,a.orient={turn:0,fx:!1,fy:!1,...G?.orient},await T(G?.job),w())return;Q()}catch(X){if(w())return;a.error=X.message||String(X),a.fileName="",a.a=null}a.loading="",kt()}async function T(F){let G=a.orient,ot=a.scale===1&&!G.turn&&!G.fx&&!G.fy,w=([vt,wt])=>{let Mt=G.fx?-vt:vt,Xt=G.fy?-wt:wt;for(let Ut=0;Ut<G.turn;Ut++)[Mt,Xt]=[-Xt,Mt];return[Mt*a.scale,Xt*a.scale]},[N,X]=w([1,0]),[J,K]=w([0,1]),at=ot?a.raw:qu(a.raw,[N,X,J,K,0,0]),it=a.groups;if(a.a=Sc(at),a.groups=jp(a.a),F?.groups&&it?.length){let vt={};for(let wt of a.groups){let Mt=it.find(Xt=>Xt.idx.includes(wt.idx[0]));Mt&&F.groups[Mt.key]&&(vt[wt.key]=F.groups[Mt.key])}F={...F,groups:vt}}await e("load",{shapes:at});let pt=Jp(a.a,6);if(pt.inlay=Ac({}),pt.inlayPart="pocket",o.tabs)for(let vt of["count","height","length"])o.tabs[vt]>0&&(pt.tabs[vt]=o.tabs[vt]);(o.zeroZ==="top"||o.zeroZ==="bed")&&(pt.zero.z=o.zeroZ),F?.material&&(F={...F,material:Hs(F.material)}),a.job=F?{...pt,...F,stock:{...pt.stock,...F.stock,...F.stock?.fit!==!1?{width:pt.stock.width,depth:pt.stock.depth}:{}},groups:F.groups||{},shapes:F.shapes||{}}:pt,a.job.inlay=Ac(a.job),a.job.inlayPart=a.job.inlayPart==="plug"||a.job.inlayPart==="male"?"plug":"pocket",y();for(let vt of Object.keys(a.job.shapes))+vt>=a.a.shapes.length&&delete a.job.shapes[vt];a.sel=new Set([...a.sel].filter(vt=>vt<a.a.shapes.length)),await O()}let P=Promise.resolve();function E(F){return P=P.then(async()=>{a.loading="Resizing the drawing\u2026",kt();try{a.scale=F,a.result=null,a.maxStep=Math.min(a.maxStep,3),await T(a.job),Q()}catch(G){a.error=G.message||String(G)}a.loading="",kt()}),P}async function O(F=!1){if(!a.a||!(a.job?.stock.thickness>0)){a.plan=null,a.part=null,kt();return}let G=++_;a.planning=!0,F&&(a.result=null),kt(),F&&await A;let ot=performance.now();try{let w=await e("plan",{tools:a.tools,job:{...a.job,units:a.units},limits:a.limits,paths:F,gcodeOptions:{name:a.fileName,numbering:a.numbering,safeZHeightMm:a.safeZ,safeZCommand:a.safeZCommand},timing:{maxRapid:a.maxRapid||5e3}});if(G!==_)return;a.slow=V(performance.now()-ot,F)??(F?null:a.slow),a.plan=w.plan,a.part=w.part,Q(),F&&(a.result=w,a.simChecks=null)}catch(w){G===_&&(a.error=w.message||String(w))}G===_&&(a.planning=!1,kt())}let B={plan:6e3,paths:15e3,tip:5e3},D=()=>{let F=/aarch64|arm64|armv\d|raspberry/i.test(navigator.userAgent||"")||(navigator.hardwareConcurrency||8)<=4,G=/^(localhost|127\.|\[?::1)/.test(location.hostname||"localhost")||!/^https?:$/.test(location.protocol);return F&&G};function V(F,G){return!D()||F<(G?B.paths:B.plan)?null:`${G?"Making the toolpaths":"Planning"} took ${Math.round(F/1e3)} s on this small computer. Inlays runs in the browser that shows it: open ncSender in a browser on a laptop or desktop (this machine's address, port 8090) and it works there, usually several times faster. Programs still save to this machine.`}function H(F,G=""){return`<div class="ncc-busy" ${G?`style="${G}"`:""}><div class="ncc-busy-in"><div class="ncc-busy-row"><span class="ncc-spin"></span>${Jt(F)}<span class="ncc-elapsed" data-elapsed></span></div>
      <div class="ncc-busy-tip" data-slowtip hidden>Slow for your parts? Open ncSender in a browser on a laptop or desktop (this machine's address, port 8090): Inlays works there, usually several times faster.</div></div></div>`}let z=null,Y=setInterval(()=>{if(!n.isConnected){clearInterval(Y);return}if(!(a.loading||a.planning||a.result&&!a.simChecks&&a.step===4)){z=null;return}z??=performance.now();let G=performance.now()-z,ot=Math.floor(G/1e3);n.querySelectorAll("[data-elapsed]").forEach(w=>{w.textContent=ot>=2?` ${ot} s`:""}),G>=B.tip&&D()&&n.querySelectorAll("[data-slowtip]").forEach(w=>{w.hidden=!1})},500),q=null;function Q(){if(!a.bytes||!a.job)return;clearTimeout(q);let F={name:a.fileName,bytes:a.bytes,job:a.job,scale:a.scale,orient:a.orient,savedAt:Date.now()},G=a.partKey,ot=a.recent[0]?.key!==G;q=setTimeout(async()=>{a.recent=await Mm(F,a.recent,G),ot&&kt()},400)}async function ht(F){let G=await ns(`part:${F}`);if(G?.bytes)return L(null,G);a.recent=await ku(F,a.recent),a.error="That drawing is no longer kept in this browser.",kt()}function j(F,G){if(F.byteLength!==G.byteLength)return!1;let ot=new Uint8Array(F),w=new Uint8Array(G);for(let N=0;N<ot.length;N++)if(ot[N]!==w[N])return!1;return!0}function rt(){let F=a.bytes?a.partKey:null;return a.recent.filter(G=>G.key!==F)}function lt(F){let G=(Date.now()-F)/864e5;return G<1?"today":G<2?"yesterday":G<30?`${Math.floor(G)} days ago`:new Date(F).toLocaleDateString()}let Et=null,Ft=(F,G)=>F.dataset.tabcount!==void 0?{step:1,min:1,max:12}:F.dataset.tabsize?G?{step:.02,min:.02,max:.4}:{step:.5,min:.5,max:10}:F.dataset.chamfersize!==void 0?G?{step:.02,min:.02,max:.236}:{step:.5,min:.5,max:6}:{step:G?.0625:1,min:0};function kt(){if(!n.isConnected)return;let F=n.querySelector("[data-keep-scroll]"),G=F?F.scrollTop:0,ot=n.querySelector(".ncc-body"),w=ot&&n.dataset.step===String(a.step)?ot.scrollTop:0;n.dataset.step=a.step;let N=a.step,X=[a.a?"Every closed shape is inlaid: a pocket in one wood and a plug in another. Set how deep, and how snug.":"Drop a drawing of the shapes to inlay: letters, a logo, a pattern.","Pick the wood for the part you are looking at. The pocket and the plug are cut from different boards.","Tools are picked from your Tool Library. Change any of them, or just continue.","Watch the cut play through. When it looks right, load it."][N-1],J=[a.a?"The inlay":"Open your drawing","What are you cutting it from?","Here\u2019s the plan",a.simChecks&&!a.simChecks.ok?"Check the warnings":"Ready to cut"][N-1];n.innerHTML=`
      <nav class="ncc-rail" aria-label="Steps">
        <div class="ncc-rail-head"><div class="ncc-eyebrow">Plugin</div><div class="ncc-rail-title">Inlays<span class="ncc-beta">Beta</span></div><div class="ncc-rail-sub">V-bit inlays: a pocket and its plug</div></div>
        <div class="ncc-steps">${$M.map((pt,vt)=>{let wt=vt+1,Mt=wt===N?"on":wt<a.maxStep||wt<N?"done":"";return`<button class="ncc-step ${Mt}" type="button" data-go="${wt}" ${wt<=a.maxStep?"":"disabled"}><span class="ncc-num">${Mt==="done"?"\u2713":wt}</span>${Jt(pt)}</button>`}).join("")}</div>
        <button class="ncc-close" type="button" data-act="close">${Be.close}Close</button>
      </nav>
      <section class="ncc-main">
        <div class="ncc-top">
          <div><h1>${Jt(J)}</h1><p class="ncc-lede">${Jt(X)}</p></div>
          <div class="ncc-conn"><span class="ncc-dot ${a.connected?"ok":""}"></span>${a.connected?"Connected":"Not connected"}</div>
        </div>
        <div class="ncc-body ${N===3?"fixed":""}">${[gt,W,Rt,Ht][N-1]()}</div>
        <div class="ncc-foot">${ne()}</div>
      </section>
      ${a.toast?`<div class="ncc-toast" role="status">${Jt(a.toast)}</div>`:""}`;let K=n.querySelector("[data-keep-scroll]");K&&(K.scrollTop=G),Et&&Et.unwire(),Et=Om(n,{selector:"input[data-unit], input[data-tabcount]",imperial:x,stepOf:Ft});let at=n.querySelector("[data-viewer]");if(at){at.replaceWith(f.el);let pt=a.loading||N===4&&!a.result?H(a.loading||"Making toolpaths\u2026"):"";f.el.querySelectorAll(".ncc-busy, .ncc-overlay").forEach(vt=>vt.remove()),f.el.insertAdjacentHTML("beforeend",(N===4?xt():"")+pt),f.fit(),N===2&&_t(),N===3&&Vt(),N===4&&a.result&&Dt()}let it=n.querySelector(".ncc-body");it&&w&&(it.scrollTop=w)}function ne(){let F=`<button class="ncc-back" type="button" data-go="${a.step-1}" ${a.step>1?"":"disabled"}>Back</button>`;if(a.step===1){let ot=a.a?a.job?.stock.thickness>0?a.plan&&!a.plan.ops.length?"Nothing is set to be cut.":"":"Give the stock\u2019s thickness first.":"";return`${F}${ot?`<span class="ncc-foot-note">${ot}</span>`:""}<button class="ncc-next" type="button" data-go="2" ${a.plan&&a.plan.ops.length&&!a.loading&&!a.planning?"":"disabled"}>Next: Stock ${Be.next}</button>`}if(a.step===2)return`${F}<button class="ncc-next" type="button" data-go="3">Next: Operations ${Be.next}</button>`;if(a.step===3){let ot=a.plan&&a.plan.ops.some(w=>w.enabled);return`${F}<button class="ncc-next" type="button" data-go="4" ${ot&&!a.planning?"":"disabled"}>Make toolpaths ${Be.next}</button>`}let G=a.simChecks&&!a.simChecks.ok;return`${F}${G?'<span class="ncc-foot-note ncc-bad">Fix the problems above before loading.</span>':""}<button class="ncc-next" type="button" data-act="load" ${a.result&&a.simChecks&&!G?"":"disabled"}>${Be.load}Load into ncSender</button>`}let ie={outside:vn.cutout,inside:vn.inside,pocket:vn.pocket,online:vn.online,vcarve:vn.vcarve,off:"#8a94a3"},ut=".dxf,.svg,.pdf,.ai,.DXF,.SVG,.PDF,.AI";function gt(){if(!a.a&&!a.loading)return`<div class="ncc-drop" data-drop>
        <div class="ncc-drop-icon">${Be.upload}</div>
        <h2>Drop a DXF, SVG, PDF or AI file here</h2>
        <p>A drawing to size, from Fusion, Inkscape, Illustrator, LibreCAD or QCAD. Each shape gets a cut: <strong>Outer (part)</strong>, <strong>Inner (perimeter)</strong>, <strong>Inner (clearing)</strong> or <strong>On the line</strong>.</p>
        <label class="ncc-btn" style="display: inline-flex; align-items: center; gap: 8px">Open file<input type="file" accept="${ut}" data-file hidden></label>
        ${a.error?`<div class="ncc-hint bad" style="max-width: 520px">${Be.warn}<span>${Jt(a.error)}</span></div>`:""}
        ${rt().length?`<div class="ncc-recent"><div class="ncc-recent-h">Recent drawings <span>kept in this browser</span></div>
          ${rt().map(G=>`<div class="ncc-recent-row"><button class="ncc-recent-open" type="button" data-recent-open="${Jt(G.key)}"><span class="ncc-file-name">${Jt(G.name)}</span><span class="ncc-file-sub">${lt(G.savedAt)}</span></button><button class="ncc-recent-x" type="button" data-forget="${Jt(G.key)}" aria-label="Forget ${Jt(G.name)}" title="Forget">${Be.close}</button></div>`).join("")}</div>`:""}
        ${a.tools.length?"":`<div class="ncc-hint" style="max-width: 520px">${Be.info}<span>Your Tool Library is empty. Add your end mills in Settings \u2192 Tool Library so Inlays can pick them.</span></div>`}
      </div>`;let F=a.a;return`
      <div class="ncc-card ncc-viewcard ncc-grow">
        <div class="ncc-file">
          <div style="display: flex; align-items: center; gap: 12px; min-width: 0">
            <div class="ncc-drop-icon" style="width: 38px; height: 38px; border-radius: 10px">${Be.part}</div>
            <div style="min-width: 0"><div class="ncc-file-name">${Jt(a.fileName)}</div>
            <div class="ncc-file-sub ncc-mono">${F?`${g(F.size[0])} \xD7 ${p(F.size[1])} \xB7 ${F.shapes.length} shape${F.shapes.length===1?"":"s"}`:"&nbsp;"}</div></div>
          </div>
          <div style="display: flex; gap: 8px; align-items: center">
          ${rt().length?`<select class="ncc-select ncc-recent-pick" data-recent aria-label="Recent drawings" ${a.loading?"disabled":""}><option value="">Recent drawings\u2026</option>${rt().map(G=>`<option value="${Jt(G.key)}">${Jt(G.name)} \xB7 ${lt(G.savedAt)}</option>`).join("")}</select>`:""}
          <label class="ncc-btn muted" style="white-space: nowrap">Open another file<input type="file" accept="${ut}" data-file hidden></label>
          </div>
        </div>
        <div class="ncc-drawing" data-drawing>${F?jt():H(a.loading||"Reading\u2026","position: static; flex: 1")}</div>
        <div class="ncc-row-sub" style="margin: 0">Closed shapes are inlaid (a hole inside a shape stays wood). Open lines are left out.</div>
      </div>
      <div class="ncc-col ncc-side" data-keep-scroll="cuts">
        ${F?`${et()}${Ue()}${He(!0)}`:""}
      </div>`}let zt=()=>["outside","inside","pocket","online","vcarve","off"].map(F=>`<span style="white-space: nowrap"><span class="ncc-swatch" style="background: ${ie[F]}"></span> ${Jt(Cu[F])}</span>`).join(" ");function jt(){let F=a.a,[G,ot]=F.size,w=Math.max(G,ot)*.03+1,N=Math.max(G,ot)/500,X=(at,it)=>at.map((pt,vt)=>`${vt?"L":"M"}${pt[0].toFixed(3)} ${(ot-pt[1]).toFixed(3)}`).join("")+(it?"Z":""),J=F.shapes.map((at,it)=>F.loops[it]?X(at.pts,!0):"").join(""),K=F.shapes.map((at,it)=>F.loops[it]?"":X(at.pts,!1)).join("");return`<svg viewBox="${-w} ${-w} ${G+2*w} ${ot+2*w}" preserveAspectRatio="xMidYMid meet" style="width: 100%; height: 100%; display: block">
      <path d="${J}" fill="${vn.inlayv}" fill-opacity="0.22" fill-rule="evenodd" stroke="${vn.inlayv}" stroke-width="${1.6*N}" vector-effect="non-scaling-stroke"/>
      ${K?`<path d="${K}" fill="none" stroke="#8a94a3" stroke-width="${1.4*N}" stroke-dasharray="${4*N} ${3*N}" vector-effect="non-scaling-stroke"/>`:""}
    </svg>`}let Nt=F=>F.cut==="off"?"":F.depth===null||F.depth===void 0?" \xB7 through":` \xB7 ${p(F.depth)} deep`;function oe(F){let G=a.a,ot=G.circles[F];if(!G.loops[F])return"Line";if(ot)return`\xD8${p(2*ot.r)} circle`;let w=zc([G.shapes[F]]);return`${g(w.w)} \xD7 ${p(w.h)} shape`}function ze(F){let G=F.idx.length,ot=G>1?`${G} \xD7 `:"";if(F.kind==="outline")return G>1?`Outline (${G} shapes joined)`:"Outline";if(F.kind==="line")return G>1?`${G} lines`:"A line";if(F.kind==="counterbore"){let{sizes:w,step:N,last:X}=F.label;return`${ot}\xD8${p(w[N])} ${X?"hole through the":N?"inner step of the":"outer step of the"} counterbore${G>1?"s":""} (${w.map(J=>g(J)).join(" / ")})`}return F.kind==="circle"?`${ot}\xD8${p(F.label.d)} circle${G>1?"s":""}`:`${ot}${g(F.label.w)} \xD7 ${p(F.label.h)} ${F.kind==="rect"?"rectangle":"shape"}${G>1?"s":""}`}let le={outside:"Outer",inside:"Inner",pocket:"Clear",online:"On line",vcarve:"V-carve",off:"Off"},de=F=>F?["outside","inside","pocket","online","vcarve","off"]:["online","vcarve","off"];function Me(F,G,ot){let w=de(ot).map(J=>`<label class="${G.cut===J?"sel":""}" title="${Jt(Cu[J])}"><input type="radio" name="cut-${Jt(F)}" value="${J}" data-cut="${Jt(F)}" ${G.cut===J?"checked":""}>${Jt(le[J])}</label>`).join(""),N=G.depth===null||G.depth===void 0,X=G.cut==="off"?"":`${G.cut==="vcarve"?"":`<label class="ncc-chk"><input type="checkbox" data-through="${Jt(F)}" ${N?"checked":""}> Through</label>`}
      ${N&&G.cut!=="vcarve"?"":`<input class="ncc-input ncc-mono ncc-depth" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" aria-label="Depth (${a.units})" data-depth="${Jt(F)}" value="${b(G.depth)}"><span class="ncc-unit">${a.units} deep</span>`}`;return`<div class="ncc-choose"><div class="ncc-cutseg" role="radiogroup" aria-label="Cut">${w}</div>${X}</div>`}function ue(){let F=wc(a.groups);return`<div class="ncc-card"><div class="ncc-label">What to cut</div>${a.groups.map(ot=>{let w=ea(a.a,a.job,ot.idx[0],F),N=ot.idx.filter(X=>a.job.shapes[X]).length;return`<div class="ncc-decide" data-hover="${Jt(ot.key)}">
        <div class="ncc-decide-name"><span class="ncc-swatch" style="background: ${ie[w.cut]}"></span>${Jt(ze(ot))}${N?`<small> \xB7 ${N} set on ${N>1?"their":"its"} own</small> <button type="button" class="ncc-link" data-act="group-reset" data-group="${Jt(ot.key)}">Reset</button>`:""}</div>
        ${Me(ot.key,w,ot.kind!=="line")}
      </div>`}).join("")}</div>`}function Ce(){if(!a.sel.size)return"";let F=[...a.sel],G=wc(a.groups),ot=ea(a.a,a.job,F[0],G),w=F.every(X=>a.a.loops[X]),N=F.some(X=>a.job.shapes[X]);return`<div class="ncc-card ncc-sel-card">
        <div class="ncc-row"><div class="ncc-row-title">${F.length>1?`${F.length} shapes selected`:Jt(oe(F[0]))}</div><button type="button" class="ncc-link" data-act="unselect">Clear</button></div>
        ${Me("sel",ot,w)}
        ${N?'<button type="button" class="ncc-link" data-act="sel-reset">Back to its group\u2019s choice</button>':'<div class="ncc-row-sub">A change here applies to the selected shapes only.</div>'}
      </div>`}function Ge(){let F=a.job.stock.thickness,G=F?b(F):"";return`<div class="ncc-card ${F?"":"ncc-need"}">
        <div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title">Stock thickness</div><div class="ncc-row-sub">${F?"\u201CThrough\u201D cuts go this deep and a little into the spoilboard.":"How thick is the board? Measure it: every \u201Cthrough\u201D cut depends on it."}</div></div>
        <div style="display: flex; align-items: center; gap: 6px"><input class="ncc-input ncc-mono ncc-depth" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" aria-label="Stock thickness (${a.units})" data-thick data-blank-ok value="${G}" placeholder="?"><span class="ncc-unit">${a.units}</span>${a.stockT>0?`<button type="button" class="ncc-pill" data-stock-t title="Use ${b(a.stockT)} ${a.units}, the stock thickness in Spoilboard Toolbox. A through cut goes a little deeper." aria-label="Use the stock thickness from Spoilboard Toolbox, ${b(a.stockT)} ${a.units}">Stock</button>`:""}</div></div>
      </div>`}let $e=()=>`<div class="ncc-seg" role="group" aria-label="Part">${Object.entries(Um).map(([F,G])=>`<button type="button" class="${a.job.inlayPart===F?"sel":""}" data-part="${F}">${G}</button>`).join("")}</div>`;function Pe(F){a.job.inlayPart=F,y(),a.result=null,a.simChecks=null,U.playing=!1,a.step===4?(kt(),O(!0)):_e()}function Ue(){let F=a.job.inlay,G=(w,N,X)=>`<div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title" style="font-weight: 500">${N}</div><div class="ncc-row-sub">${X}</div></div><input class="ncc-input ncc-mono ncc-depth" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" aria-label="${N} (${a.units})" data-inlay="${w}" value="${b(w.includes(".")?F[w.split(".")[0]][w.split(".")[1]]:F[w])}"></div>`,ot=w=>`<select class="ncc-select" data-inlay-mat="${w}" aria-label="Wood for the ${w}">${Object.entries(Ni).map(([N,X])=>`<option value="${N}" ${F[w].material===N?"selected":""}>${Jt(X.name)}</option>`).join("")}</select>`;return`<div class="ncc-card">
        <div class="ncc-label">Inlay</div>
        ${G("depth","Pocket depth","How deep the pocket goes. A V-bit this deep must be wide enough.")}
        ${G("gap","Glue gap","The plug sits this far above the pocket floor, for glue.")}
        ${G("extra","Extra plug height","The plug stands this far proud of the pocket: plane or sand it flush.")}
        ${G("pad","Lip round the plug","The cut-out goes this far past the plug\u2019s foot, leaving a lip of backing to hold, saw or flush-trim. 0: right along the foot. The floor beside the plug is always cleared at least 3 mm.")}
        <div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title" style="font-weight: 500">Cut the plug out</div><div class="ncc-row-sub">${{off:"No: the lip stays in the board (saw or trim it yourself).",free:"Through the lip, so the plug comes free.",tabs:"Through the lip, leaving 4 tabs to snap or saw."}[F.cutout]||""}</div></div>
          <div class="ncc-seg" role="group" aria-label="Cut the plug out">${[["off","No"],["free","Cut out"],["tabs","With tabs"]].map(([w,N])=>`<button type="button" class="${F.cutout===w?"sel":""}" data-inlay-cutout="${w}">${N}</button>`).join("")}</div></div>
        <div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title" style="font-weight: 500">V-bit angle</div><div class="ncc-row-sub">The nearest in your Tool Library. Both parts use the same bit.</div></div>
          <div class="ncc-seg" role="group" aria-label="V-bit angle">${[60,90].map(w=>`<button type="button" class="${F.angle===w?"sel":""}" data-inlay-angle="${w}">${w}\xB0</button>`).join("")}</div></div>
      </div>
      <div class="ncc-card">
        <div class="ncc-label">The two boards</div>
        <div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title" style="font-weight: 500">Pocket</div></div>${ot("pocket")}</div>
        ${G("pocket.thickness","Thickness","Measure it: the pocket and the stock depend on it.")}
        <div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title" style="font-weight: 500">Plug</div></div>${ot("plug")}</div>
        ${G("plug.thickness","Thickness","At least the plug\u2019s height plus about 2 mm behind it.")}
      </div>`}function et(){let F=a.a,G=zc(a.raw),ot=a.info?.units==null||a.info?.units==="unitless",w=Math.round(a.scale*1e4)/100;return`<div class="ncc-card">
        <div class="ncc-fields two">${["X","Y"].map((N,X)=>`<div class="ncc-field"><label for="ncc-size${X}">${N} (${a.units})</label><input id="ncc-size${X}" class="ncc-input ncc-mono" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" data-size="${X}" value="${b(F.size[X])}"></div>`).join("")}</div>
        <div class="ncc-seg" style="padding: 3px; margin-top: 8px" role="group" aria-label="Turn or flip the drawing">
          <button type="button" data-orient="turn" title="Turn the drawing a quarter turn counter-clockwise (swaps X and Y)">${a.orient.turn?`Turned ${a.orient.turn*90}\xB0`:"Turn 90\xB0"}</button>
          <button type="button" class="${a.orient.fx?"sel":""}" data-orient="fx" title="Mirror the drawing left to right (X)">Flip X</button>
          <button type="button" class="${a.orient.fy?"sel":""}" data-orient="fy" title="Mirror the drawing front to back (Y)">Flip Y</button>
        </div>
        <div class="ncc-row-sub">${w===100?"As drawn":`Scaled to ${w}%`}${a.info?.units?` \xB7 the file says ${Jt(a.info.units)}`:""}.${w!==100?' <button type="button" class="ncc-link" data-scale="reset">Back to the drawing\u2019s size</button>':""}</div>
        ${ot&&w===100&&Math.max(G.w,G.h)<50?`<div class="ncc-hint">${Be.info}<span>Only ${g(Math.max(G.w,G.h))} across and the file has no unit: it may be in inches. <button type="button" class="ncc-link" data-scale="inch">Make it inches (\xD7 25.4)</button></span></div>`:""}
        ${a.info?.notes?`<div class="ncc-hint">${Be.info}<span>${Jt(a.info.notes)}</span></div>`:""}
      </div>`}function He(){let F=a.slow?`<div class="ncc-hint">${Be.info}<span>${Jt(a.slow)}</span></div>`:"";return a.plan?F+a.plan.warnings.map(G=>`<div class="ncc-hint ${G.kind==="notool"?"bad":""}">${G.kind==="notool"?Be.warn:Be.info}<span>${Jt(G.text)}</span></div>`).join(""):F}let pe=null;function W(){let F=a.job,G=a.plan?.stock||{},ot=Object.entries(Ni).map(([N,X])=>`<button class="ncc-pick ncc-mat ${F.material===N?"sel":""}" type="button" data-material="${N}"><span class="ncc-mat-swatch" style="background: ${Lr[N]}"></span>${Jt(X.name)}<small>${Jt(X.note)}</small></button>`).join(""),w=(N,X,J)=>`<div class="ncc-field"><label for="ncc-${N}">${X}</label><input id="ncc-${N}" class="ncc-input ncc-mono" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" ${N==="thickness"?`data-inlay="${F.inlayPart}.thickness"`:"disabled"} value="${b(J)}"></div>`;return`
      <div class="ncc-col ncc-half">
        <div class="ncc-card">${$e()}<div class="ncc-row-sub">${F.inlayPart==="pocket"?"The pocket is cut in this board, face up.":"The plug is cut in this board from its face, mirrored left to right: turn it over to glue it in."}</div></div>
        <div class="ncc-card ncc-mat-card"><div class="ncc-label">Material</div><div class="ncc-picks ncc-mats">${ot}</div></div>
        <div class="ncc-card">
          <div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title">Stock</div><div class="ncc-row-sub">${Jt(Um[F.inlayPart])}: the cut area and ${p(F.inlay.margin)} on every side.</div></div></div>
          <div class="ncc-fields">${w("width",`Width X (${a.units})`,G.width)}${w("depth",`Depth Y (${a.units})`,G.depth)}${w("thickness",`Thickness Z (${a.units})`,G.thickness??F.stock.thickness)}</div>
        </div>
        ${He(!1)}
      </div>
      <div class="ncc-col ncc-half">
        <div class="ncc-card ncc-zero-card"><div class="ncc-label">Where is zero?</div>${Ct(G)}
          <div style="font-size: 14px">X Y zero: <strong>${Jt(st(F.zero.xy))}</strong> of the stock</div>
          <div class="ncc-seg" role="group" aria-label="Z zero">
            <button type="button" class="${F.zero.z==="top"?"sel":""}" data-z="top">Z0 on top of stock</button>
            <button type="button" class="${F.zero.z==="bed"?"sel":""}" data-z="bed">Z0 on the bed</button>
          </div>
        </div>
      </div>`}let R=(F,G,ot,w)=>`<div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title">${Jt(G)}</div><div class="ncc-row-sub">${Jt(ot)}</div></div><button class="ncc-toggle" type="button" role="switch" aria-checked="${w}" aria-label="${Jt(G)}" data-toggle="${F}"></button></div>`;function st(F){return{"back-left":"back left corner","back-center":"back edge, middle","back-right":"back right corner","left-center":"left edge, middle",center:"center","right-center":"right edge, middle","front-left":"front left corner","front-center":"front edge, middle","front-right":"front right corner"}[F]}let ct=()=>({...yi(a.job.material),...Object.fromEntries(["height","length"].filter(F=>a.job.tabs[F]!=null).map(F=>[F,a.job.tabs[F]]))}),ft=()=>a.units==="in"?{min:.508,max:10.16,step:.508,grid:.254}:{min:.5,max:10,step:.5,grid:.1};function Tt(F,G,ot,w){let N=ct()[F];return`<div class="ncc-row"><span class="ncc-row-title" style="font-weight: 500">${G}</span><input class="ncc-input ncc-mono" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" data-tabsize="${F}" aria-label="${G} (${a.units})" value="${b(N)}"></div>`}function Ct(F){return`<div class="ncc-zero"><div data-viewer></div></div>
      <div class="ncc-row-sub ncc-mono" style="text-align: center; margin: 0">${g(F.width)} \xD7 ${g(F.depth)} \xD7 ${p(F.thickness)} stock \xB7 tap a point for zero, an arrow to turn the part</div>`}let dt=null;function _t(){let F=a.plan?.stock;if(!F)return;let G=qp.map(N=>({key:N,...Ec(F,{xy:N,z:"top"})})),ot=getComputedStyle(n).getPropertyValue("--color-accent").trim()||"#4c6ef5",w=`${a.part?.positions?.length}|${F.width}|${F.depth}|${F.thickness}`;f.keepCamera=dt===w,f.showZero({stock:F,part:a.part,points:G,selected:a.job.zero.xy,zFace:a.job.zero.z,color:Lr[a.job.material],accent:ot}),dt=w,pe=null,At=null,f.onPick=null,f.onMarker=N=>{N!==a.job.zero.xy&&(a.job.zero.xy=N,_e())},f.onAxis=null}function Rt(){let F=a.plan;if(!F)return H("Planning\u2026","position: static; flex: 1");let G=F.ops.map(at=>{let it=Pt(at);return`<div class="ncc-op ${at.enabled?"":"off"} ${a.focusOp===at.id?"focus":""}" data-focus="${at.id}">
        <div class="ncc-op-icon" style="background: color-mix(in srgb, ${vn[at.kind]} 16%, transparent); color: ${vn[at.kind]}">${Be[at.kind]||Be.pocket}</div>
        <div class="ncc-op-text"><div class="ncc-op-title">${Jt(at.label)}</div><div class="ncc-op-sub ncc-mono">${Jt(at.detail)}</div></div>
        <select class="ncc-select" data-tool="${at.id}" aria-label="Tool for ${Jt(at.label)}">${it.map(pt=>`<option value="${pt.id}" ${pt.id===at.tool.id?"selected":""}>T${cs(pt,a.numbering)} \xB7 ${Jt(pt.name)}</option>`).join("")}</select>
        <button class="ncc-toggle" type="button" role="switch" aria-checked="${at.enabled}" aria-label="${Jt(at.label)}" data-op="${at.id}"></button>
      </div>`}).join(""),ot=Tc(F),w=new Map;for(let at of F.ops)at.enabled&&at.kind!=="face"&&w.set(at.tool.id,(w.get(at.tool.id)||0)+1);let N=[...w].sort((at,it)=>it[1]-at[1])[0]?.[0],X=F.ops.find(at=>at.enabled&&at.tool.id===N)||F.ops.find(at=>at.enabled),J=X?.feeds,K=`<div class="ncc-pair">
          <div class="ncc-card"><div class="ncc-label">Finish</div>
            <div class="ncc-seg" role="group" aria-label="Finish">${Object.entries(oi).map(([at,it])=>`<button type="button" class="${a.job.finish===at?"sel":""}" data-finish="${at}">${it.name}</button>`).join("")}</div>
            <div class="ncc-row-sub">${{fast:"Bigger steps, no finishing pass.",balanced:`Leaves ${p(.2,a.units==="in"?3:1)} on the walls, then a clean finishing pass.`,smooth:"Lighter steps and a finishing pass, for the best walls."}[a.job.finish]}</div>
            ${J?`<div class="ncc-mono ncc-row-sub" style="line-height: 1.6">${Jt(X.tool.name)}<br>${Jt(Ni[a.job.material].name)}${J.rpm>0?` \xB7 ${J.rpm.toLocaleString()} RPM`:" \xB7 no spindle"}<br>${a.units==="in"?`${g(J.feed,1)} in/min`:`${J.feed.toLocaleString()} mm/min`} \xB7 ${p(J.stepdown,a.units==="in"?3:2)} per pass</div>`:""}
          </div>
          <div class="ncc-card"><div class="ncc-label">Tools for this job</div>
            ${ot.map(at=>`<div class="ncc-row"><span style="min-width: 0"><span class="ncc-mono" style="color: var(--color-accent)">T${cs(at,a.numbering)}</span> ${Jt(at.name)}</span><span class="ncc-slot ${d(at)?"":"hand"}">${d(at)?`Slot ${at.toolNumber}`:"By hand"}</span></div>`).join("")||'<div class="ncc-row-sub">No operations switched on.</div>'}
            ${ot.some(at=>!at.toolNumber)?'<div class="ncc-row-sub">By hand: not in the magazine, so you\u2019ll be asked to load it.</div>':""}
          </div>
        </div>`;return`<div class="ncc-plan">
        <div class="ncc-plan-list" data-keep-scroll="ops"><div class="ncc-card">${$e()}</div><div class="ncc-ops">${G}</div>${He(!1)}<div class="ncc-plan-pair-in">${K}</div></div>
        <div class="ncc-card ncc-viewcard ncc-plan-view"><div data-viewer></div></div>
        <div class="ncc-plan-pair">${K}</div>
      </div>`}function Vt(){let G=(a.plan?.ops||[]).filter(ot=>ot.enabled&&ot.kind!=="face").flatMap(ot=>{let w=a.focusOp&&a.focusOp!==ot.id;return ot.kind==="chamfer"?ot.show.map(X=>({loops:X.loops,z:X.z+.05,color:vn.chamfer,opacity:w?.2:1,top:X.z})):{loops:ot.region||ot.loops||(ot.lines||[]).map(X=>X.pts)||[],z:ot.kind==="cutout"?ot.zTop+.05:Math.max(ot.zBottom,0)+.05,color:vn[ot.kind],dashed:ot.kind==="cutout",opacity:w?.2:1,top:ot.zTop}});f.keepCamera=pe===a.part?.positions,f.showPart(a.part,G),pe=a.part?.positions,At=null,dt=null,f.onFrame=null,f.onMarker=null,f.onPick=null}function Lt(){let F=a.job.chamfer,G=F?.size>0,ot=G?F.size:Fc.size,w=F?.edges||"all",N=G?a.plan.ops.some(X=>X.kind==="chamfer")?"A V-bit runs along each top edge the cuts made, after the cut-out.":"No edge can be chamfered: see the notes below.":"Off: edges stay sharp.";return`<div class="ncc-card" style="margin-top: 10px">
        <div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title">Add Chamfer to top surfaces</div><div class="ncc-row-sub">${Jt(N)}</div></div><button class="ncc-toggle" type="button" role="switch" aria-checked="${G}" aria-label="Add Chamfer to top surfaces" data-toggle="chamfer"></button></div>
        ${G?`<div class="ncc-row"><span class="ncc-row-title" style="font-weight: 500">Width</span><input class="ncc-input ncc-mono" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" data-chamfersize aria-label="Chamfer width (${a.units})" value="${b(ot)}"></div>
        <div class="ncc-seg" role="group" aria-label="Which edges">${Object.entries({all:"All edges",outside:"Outside",inside:"Pockets & holes"}).map(([X,J])=>`<button type="button" class="${w===X?"sel":""}" data-chamfer-edges="${X}">${J}</button>`).join("")}</div>`:""}
      </div>`}function Pt(F){let G=F.kind==="drill"?["drill"]:F.kind==="face"?["surfacing","flat"]:F.kind==="finish3d"?["ball","flat"]:F.kind==="chamfer"||F.kind==="vcarve"||F.kind==="inlayv"?["vbit","chamfer"]:F.kind==="thread"?["threadmill"]:["online","cutout","inside"].includes(F.kind)?["flat","pen","drag knife"]:["flat"],ot=a.tools.filter(w=>G.includes(w.kind)&&(F.angle==null||Math.abs(w.angle/2-F.angle)<=1.5)).sort((w,N)=>N.diameter-w.diameter);return ot.some(w=>w.id===F.tool.id)?ot:[F.tool,...ot]}function Ht(){let F=a.result,G=F?.plan,ot=G?Tc(G):[],w=G?G.ops.filter(N=>N.enabled).reduce((N,X,J,K)=>N+(J>0&&K[J-1].tool.id!==X.tool.id?1:0),0):0;return`
      <div class="ncc-card ncc-viewcard ncc-grow">
        <div data-viewer></div>
        <div class="ncc-play" data-playbar>${It()}</div>
      </div>
      <div class="ncc-col ncc-side">
        <div class="ncc-card">${$e()}</div>
        <div class="ncc-card ncc-stats">
          <div class="ncc-stat"><b class="ncc-mono">${G?Math.max(1,Math.round(F.seconds/60)):"\u2013"}<span> min</span></b><span>Run time</span></div>
          <div class="ncc-stat"><b class="ncc-mono">${ot.length||"\u2013"}</b><span>Tools</span></div>
          <div class="ncc-stat"><b class="ncc-mono">${G?w:"\u2013"}</b><span>Tool changes</span></div>
        </div>
        ${G?`<div class="ncc-card"><div class="ncc-label">Stock and zero</div>
          <div class="ncc-row-sub" style="margin: 0">Stock <span class="ncc-mono">${p(G.stock.width)} \xD7 ${p(G.stock.depth)} \xD7 ${p(G.stock.thickness)}</span> (X \xD7 Y \xD7 Z)</div>
          <div class="ncc-row-sub" style="margin: 4px 0 0">X Y zero: ${Jt(st(a.job.zero.xy))} of the stock</div>
          <div class="ncc-row-sub" style="margin: 4px 0 0">Z zero: ${a.job.zero.z==="bed"?"on the bed":"on top of the stock"}</div>
        </div>`:""}
        <div class="ncc-card ncc-fill"><div class="ncc-label">Checked</div>${ee()}</div>
        ${a.slow?`<div class="ncc-hint">${Be.info}<span>${Jt(a.slow)}</span></div>`:""}
        <div class="ncc-card">
          <div class="ncc-mono ncc-row-sub" style="margin: 0">${Jt(Yt())}${F?` \xB7 ${(F.gcode.split(`
`).length-1).toLocaleString()} lines`:""}</div>
          <div class="ncc-row" title="Also save each program you load to File Manager \u203A Inlays"><div class="ncc-row-text"><div class="ncc-row-title">Save to File Manager</div><div class="ncc-row-sub">${a.saveToFm?"Load into ncSender also saves it in Inlays.":"Off: only loaded."}</div></div><button class="ncc-toggle" type="button" role="switch" aria-checked="${!!a.saveToFm}" aria-label="Save to File Manager" data-toggle="savefm"></button></div>
          <button class="ncc-btn muted" type="button" data-act="save-both" ${a.result?"":"disabled"}>Save both programs to File Manager</button>
        </div>
      </div>`}let Yt=(F=a.job.inlayPart)=>`${(a.fileName||"drawing").replace(/\.(dxf|svg|pdf|ai)$/i,"")} - ${F}.nc`;function ee(){let F=a.simChecks;return F?F.items.map(G=>`<div class="ncc-check"><span class="ncc-ck ${G.state}">${G.state==="bad"?Be.cross:G.state==="info"?"!":Be.check}</span><span>${Jt(G.text)}</span></div>`).join(""):`<div class="ncc-row-sub">${a.result?"Checking\u2026":"Waiting for the toolpaths\u2026"}<span class="ncc-elapsed" data-elapsed></span></div>`}let U={ops:[],moves:null,opOf:null,cum:null,total:0,t:0,i:1,playing:!1,speed:5,hm:null,stamps:[],colors:[],cursor:null,goal:null};function It(){if(!a.result)return"";let G=a.result.plan.ops.filter(N=>N.enabled&&N.track),ot=U.total||1,w=G[Math.max(0,U.opIndexAt?.(U.t)??0)];return`<button class="ncc-playbtn" type="button" data-act="play" aria-label="${U.playing?"Pause":"Play"}">${U.playing?Be.pause:Be.play}</button>
      <div class="ncc-track">
        <div class="ncc-bar" data-scrub role="slider" aria-label="Position in the program" aria-valuemin="0" aria-valuemax="${Math.round(ot)}" aria-valuenow="${Math.round(U.t)}">
          ${G.map(N=>`<i style="width: ${(N.seconds||0)/ot*100}%; background: ${vn[N.kind]}"></i>`).join("")}
          <b style="width: ${U.t/ot*100}%"></b><em style="left: ${U.t/ot*100}%"></em>
        </div>
        <div class="ncc-row" style="font-size: 12px; color: var(--color-text-secondary)"><span data-pb="step">${On(G,w)}</span><span class="ncc-mono" data-pb="clock">${Uc(U.t)} / ${Uc(ot)}</span></div>
      </div>
      <div class="ncc-seg" style="padding: 3px" role="group" aria-label="Speed">${[[1,"Slow"],[5,"Normal"],[25,"Fast"]].map(([N,X])=>`<button type="button" style="padding: 6px 8px" class="${U.speed===N?"sel":""}" data-speed="${N}">${X}</button>`).join("")}</div>`}function xt(){return`<div class="ncc-overlay tr">
      <button class="ncc-chip ${f.paths?.visible!==!1&&a.showPaths?"on":""}" type="button" data-act="paths">Toolpaths</button>
      <button class="ncc-chip ${a.showPart?"on":""}" type="button" data-act="ghost">Part</button>
    </div>`}let At=null;function Dt(){if(At===a.result){bt();return}At=a.result,pe=null,dt=null,f.onMarker=null,f.onPick=null;let F=a.result.plan,G=F.ops.filter(it=>it.enabled&&it.track),ot=Ci.cellFor(F.stock,D()?380*380:520*520),w=F.ops.find(it=>it.enabled!==!1&&it.kind==="chamfer");w&&w.size>0&&(ot=Math.min(ot,Math.max(w.size/(D()?6:10),Math.max(F.stock.width,F.stock.depth)/(D()?900:1400)))),U.ops=G,U.hm=lm(new Ci(F.stock,ot)),U.colors=F.ops.map(it=>{let pt=new te(it.tool.kind==="pen"?"#1d3fae":it.tool.kind==="drag knife"?"#1a1410":vn[it.kind]);return(it.tool.kind==="pen"||it.tool.kind==="drag knife")&&(pt.ink=!0),pt}),U.stamps=F.ops.map(it=>Lu(it.tool,ot));let N=0;for(let it of G)N+=it.track.length/4;U.moves=new Float32Array(N*4),U.opOf=new Uint16Array(N),U.cum=new Float64Array(N);let X=0,J=0,K=null,at=a.maxRapid||5e3;for(let it of G){let pt=F.ops.indexOf(it);for(let vt=0;vt<it.track.length;vt+=4,X++){if(U.moves.set(it.track.subarray(vt,vt+4),X*4),U.opOf[X]=pt,K){let wt=Math.hypot(it.track[vt]-K[0],it.track[vt+1]-K[1],it.track[vt+2]-K[2]);J+=wt/(it.track[vt+3]>0?it.track[vt+3]:at)*60}K=[it.track[vt],it.track[vt+1],it.track[vt+2]],U.cum[X]=J}}U.total=J,U.opIndexAt=it=>{let pt=Math.min(N-1,Gt(U.cum,it));return G.indexOf(F.ops[U.opOf[pt]])},U.t=0,U.i=1,U.cursor=null,U.toolOp=-1,U.snaps=[],U.goal=null,U.cutT=0,f.showStock(U.hm,Lr[F.job.material]||Lr.mdf,a.part);{let it=U.hm,pt=[it.x0,it.y0,it.bottom],vt=[it.x0+(it.nx-1)*it.cell,it.y0+(it.ny-1)*it.cell,it.top];for(let wt of G){let Mt=wt.tool.diameter/2;for(let Xt=0;Xt<wt.track.length;Xt+=4)wt.track[Xt+3]!==0&&(pt[0]=Math.min(pt[0],wt.track[Xt]-Mt),vt[0]=Math.max(vt[0],wt.track[Xt]+Mt),pt[1]=Math.min(pt[1],wt.track[Xt+1]-Mt),vt[1]=Math.max(vt[1],wt.track[Xt+1]+Mt))}f.frame(pt,vt)}f.showPaths(G),a.showPaths=a.showPaths??!1,bt(),me(0),U.speed=[1,5,25].includes(o.playSpeed)?o.playSpeed:5,U.rate=Math.max(1,U.total/600/5),f.onFrame=ss,Ns(F),U.playing=!1,wn()}function bt(){f.paths&&(f.paths.visible=!!a.showPaths),f.partGhost&&(f.partGhost.visible=!!a.showPart)}function Gt(F,G){let ot=0,w=F.length;for(;ot<w;){let N=ot+w>>1;F[N]<G?ot=N+1:w=N}return ot}let Bt=F=>({x:U.moves[F*4],y:U.moves[F*4+1],z:U.moves[F*4+2],r:U.moves[F*4+3]===0});function Se(F,G=1/0){let ot=U.hm,w=U.cum.length,N=1/0,X=-1,J=(at,it,pt)=>{let vt=a.result.plan.ops[pt].tool.diameter/2/ot.cell+3,wt=Math.floor((Math.min(at.y,it.y)-ot.y0)/ot.cell-vt),Mt=Math.ceil((Math.max(at.y,it.y)-ot.y0)/ot.cell+vt);N=Math.min(N,Math.max(0,wt)),X=Math.max(X,Math.min(ot.ny-1,Mt))},K=0;for(;U.i<w&&U.cum[U.i]<=F;){if((++K&31)===0&&performance.now()>G)return U.cutT=U.cum[U.i-1],[N,X,!1];!U.cursor&&(U.opOf[U.i]!==U.opOf[U.i-1]||Math.floor(U.cum[U.i]/U.total*10)>Math.floor(U.cum[U.i-1]/U.total*10))&&Ls();let at=U.cursor||Bt(U.i-1),it=Bt(U.i),pt=U.opOf[U.i];it.r||(Nu(ot,a.result.plan.ops[pt].tool,at,it,pt),J(at,it,pt)),U.cursor=null,U.i++}if(U.i<w&&F>U.cum[U.i-1]){let at=U.cursor||Bt(U.i-1),it=Bt(U.i),pt=U.opOf[U.i],vt=U.cum[U.i-1],wt=(F-vt)/(U.cum[U.i]-vt||1),Mt=Bt(U.i-1),Xt={x:Mt.x+(it.x-Mt.x)*wt,y:Mt.y+(it.y-Mt.y)*wt,z:Mt.z+(it.z-Mt.z)*wt};it.r||(Nu(ot,a.result.plan.ops[pt].tool,at,Xt,pt),J(at,Xt,pt)),U.cursor=Xt}return U.cutT=F,[N,X,!0]}function me(F){let G=U.cum.length;if(!G)return;let ot=Math.min(G-1,Gt(U.cum,F)),w=U.opOf[ot];if(w!==U.toolOp){let at=a.result.plan.ops[w];f.setTool(at.tool,at.zTop-at.zBottom),U.toolOp=w}let N=Bt(Math.max(0,ot-1)),X=Bt(ot),J=ot>0?U.cum[ot-1]:0,K=ot>0?Math.max(0,Math.min(1,(F-J)/(U.cum[ot]-J||1))):1;f.moveTool(N.x+(X.x-N.x)*K,N.y+(X.y-N.y)*K,N.z+(X.z-N.z)*K)}let Je=0,dn=0,Is=0,Dn=[1/0,-1],is={drag:12,catchUp:250};function ss(F){let G=Je?Math.min(.1,(F-Je)/1e3):0;if(Je=F,!U.cum||(U.playing&&(U.t=Math.min(U.total,U.t+G*U.speed*U.rate),U.goal=U.t),U.goal==null))return;let[ot,w,N]=Se(U.goal,performance.now()+(U.dragging||U.playing?is.drag:is.catchUp));Dn[0]=Math.min(Dn[0],ot),Dn[1]=Math.max(Dn[1],w),(N||U.playing||F-Is>250)&&(f.refreshStock(Dn[0],Dn[1],U.colors),Dn[0]=1/0,Dn[1]=-1,Is=F),N&&(U.goal=null),U.playing&&(me(U.t),U.t>=U.total?(U.playing=!1,wn()):F-dn>200&&(dn=F,wn()))}let Rs=["h","op","sx","sy","wx","wy","gap","deep"];function Ls(){U.snaps.some(F=>F.i===U.i)||U.snaps.push({i:U.i,data:Rs.map(F=>U.hm[F].slice())})}function Pi(F){if(F=Math.max(0,Math.min(U.total,F)),F<(U.cutT??0)){let G=U.snaps.filter(ot=>U.cum[ot.i-1]<=F).sort((ot,w)=>w.i-ot.i)[0];G?(Rs.forEach((ot,w)=>U.hm[ot].set(G.data[w])),U.i=G.i):(U.hm.h.fill(U.hm.top),U.hm.op.fill(0),U.hm.sx.fill(0),U.hm.sy.fill(0),U.hm.wx.fill(0),U.hm.wy.fill(0),U.hm.gap.fill(1/0),U.hm.deep.fill(-1/0),U.i=1),U.cursor=null,U.cutT=U.i>1?U.cum[U.i-1]:0,f.refreshStock(0,U.hm.ny-1,U.colors)}U.goal=F,U.t=F,me(F),wn()}let On=(F,G)=>G?`Step ${F.indexOf(G)+1} of ${F.length} \xB7 ${Jt(G.label)} \xB7 T${cs(G.tool,a.numbering)}`:"";function wn(){let F=n.querySelector("[data-playbar]");if(!F)return;if(F._result!==a.result||F._total!==U.total||!F.querySelector("[data-scrub]")){F.innerHTML=It(),F._result=a.result,F._total=U.total;return}let G=a.result.plan.ops.filter(it=>it.enabled&&it.track),ot=U.total||1,w=`${U.t/ot*100}%`,N=G[Math.max(0,U.opIndexAt?.(U.t)??0)],X=F.querySelector("[data-scrub]");X.querySelector("b").style.width=w,X.querySelector("em").style.left=w,X.setAttribute("aria-valuenow",String(Math.round(U.t)));let J=(it,pt)=>{it&&it.innerHTML!==pt&&(it.innerHTML=pt)};J(F.querySelector('[data-pb="step"]'),On(G,N)),J(F.querySelector('[data-pb="clock"]'),`${Uc(U.t)} / ${Uc(ot)}`);let K=F.querySelector('[data-act="play"]'),at=U.playing?"Pause":"Play";K.getAttribute("aria-label")!==at&&(K.setAttribute("aria-label",at),K.innerHTML=U.playing?Be.pause:Be.play);for(let it of F.querySelectorAll("[data-speed]"))it.classList.toggle("sel",+it.dataset.speed===U.speed)}function Ns(F){setTimeout(()=>{if(a.result?.plan!==F)return;let G=a.result?.collisions||[],ot=[];if(ot.push(G.length?{state:"bad",text:`${G.length} fast move${G.length>1?"s go":" goes"} into the material (${[...new Set(G.map(X=>F.ops.find(J=>J.id===X.op)?.label))].join(", ")}).`}:{state:"ok",text:"No fast moves through the material"}),a.travel){let X=F.stock.width<=a.travel.x&&F.stock.depth<=a.travel.y;ot.push(X?{state:"ok",text:"The stock fits inside your machine\u2019s travel"}:{state:"bad",text:`The stock is bigger than your machine\u2019s travel (${g(a.travel.x)} \xD7 ${p(a.travel.y)}).`})}let w=Tc(F);ot.push(w.every(X=>X.fluteLength)?{state:"ok",text:"Every tool is long enough for its depth"}:{state:"info",text:"Some tools have no cutting length in the Tool Library, so their depth isn\u2019t checked."}),F.ops.find(X=>X.kind==="cutout"&&X.enabled)&&ot.push({state:"ok",text:`The cut-out goes ${p(F.job.throughDepth,a.units==="in"?3:1)} into the spoilboard${F.job.tabs.enabled?`, with ${F.job.tabs.count} tabs`:""}`}),F.warnings.some(X=>X.kind==="undercut")&&ot.push({state:"info",text:"Some features are on the other side. Cut this side, then turn the part over and make a program for that side. Pins (the Spoilboard Toolbox plugin can set them up) put it back in the same place."}),a.simChecks={ok:!ot.some(X=>X.state==="bad"),items:ot},kt()},50)}let ei=F=>{if(!(F<1||F>4||F>a.maxStep+1)){if(F===4&&a.step!==4){U.playing=!1,a.step=4,a.maxStep=4,kt(),O(!0);return}a.step=F,a.maxStep=Math.max(a.maxStep,F),F!==4&&(U.playing=!1),kt()}},_e=()=>{a.maxStep=Math.min(a.maxStep,Math.max(a.step,3)),a.result=null,O(!1)};n.addEventListener("click",F=>{let G=F.target.closest("[data-shape]");if(G||F.target.closest("[data-drawing]")){let X=G?+G.dataset.shape:null;return X===null?a.sel=new Set:F.shiftKey||F.metaKey||F.ctrlKey?a.sel.has(X)?a.sel.delete(X):a.sel.add(X):a.sel=a.sel.size===1&&a.sel.has(X)?new Set:new Set([X]),kt()}let ot=F.target.closest("[data-focus]");if(ot&&!F.target.closest("button, select")){a.focusOp=a.focusOp===ot.dataset.focus?null:ot.dataset.focus,kt();return}let w=F.target.closest("button, [data-scrub]");if(!w||w.disabled)return;let N=w.dataset;if(N.go)return ei(+N.go);if(N.stockT!==void 0)return a.stockT>0&&(a.job.stock.thickness=a.stockT),_e();if(N.material)return a.job.inlay[a.job.inlayPart].material=N.material,y(),_e();if(N.part)return N.part===a.job.inlayPart?void 0:Pe(N.part);if(N.inlayCutout)return a.job.inlay.cutout=N.inlayCutout,_e();if(N.inlayAngle)return a.job.inlay.angle=+N.inlayAngle,_e();if(N.act==="save-both")return Os(w);if(N.zero)return a.job.zero.xy=N.zero,_e();if(N.z)return a.job.zero.z=N.z,l({zeroZ:N.z}),_e();if(N.finish)return a.job.finish=N.finish,_e();if(N.toggle==="fit"){let X=a.plan?.stock;return a.job.stock.fit=!a.job.stock.fit,!a.job.stock.fit&&X&&Object.assign(a.job.stock,{width:X.width,depth:X.depth,thickness:X.thickness}),_e()}if(N.orient){let X=a.orient;return N.orient==="turn"?X.turn=(X.turn+1)%4:X[N.orient]=!X[N.orient],E(a.scale)}if(N.scale==="reset")return E(1);if(N.scale==="inch")return E(hs.INCH);if(N.act==="unselect")return a.sel=new Set,kt();if(N.act==="group-reset"){let X=a.groups.find(J=>J.key===N.group);if(X)for(let J of X.idx)delete a.job.shapes[J];return _e()}if(N.act==="sel-reset"){for(let X of a.sel)delete a.job.shapes[X];return _e()}if(N.toggle==="tabs")return a.job.tabs.enabled=!a.job.tabs.enabled,_e();if(N.toggle==="savefm")return a.saveToFm=!a.saveToFm,kt(),l({saveToFileManager:a.saveToFm}).then(X=>X||Hn("Couldn\u2019t remember Save to File Manager for next time."));if(N.toggle==="chamfer"){let X=a.job.chamfer||{};return a.job.chamfer=X.size>0?{...X,last:X.size,size:0}:{edges:"all",...X,size:X.last||Fc.size},_e()}if(N.chamferEdges)return a.job.chamfer.edges=N.chamferEdges,_e();if(N.op)return a.job.disabled[N.op]=!a.job.disabled[N.op],_e();if(N.speed)return U.speed=+N.speed,l({playSpeed:U.speed}),wn();if(N.act==="play")return U.t>=U.total&&Pi(0),U.playing=!U.playing,Je=0,wn();if(N.act==="paths"){a.showPaths=!a.showPaths,bt(),w.classList.toggle("on",a.showPaths);return}if(N.act==="ghost"){a.showPart=!a.showPart,bt(),w.classList.toggle("on",a.showPart);return}if(N.act==="close")return Gn();if(N.recentOpen)return ht(N.recentOpen);if(N.forget)return ku(N.forget,a.recent).then(X=>{a.recent=X,kt()});if(N.act==="load")return Ds(w)}),n.addEventListener("pointerdown",F=>{if(!F.target.closest("[data-scrub]")||!U.cum)return;let ot=U.playing;U.playing=!1,U.dragging=!0;let w=K=>{let at=n.querySelector("[data-scrub]").getBoundingClientRect();at.width>0&&Pi((K-at.left)/at.width*U.total)};w(F.clientX);let N=null,X=K=>{N===null&&requestAnimationFrame(()=>{let at=N;N=null,w(at)}),N=K.clientX},J=()=>{U.dragging=!1,window.removeEventListener("pointermove",X),window.removeEventListener("pointerup",J),U.playing=ot&&U.t<U.total,Je=0,wn()};window.addEventListener("pointermove",X),window.addEventListener("pointerup",J)}),n.addEventListener("change",F=>{let G=F.target;if(G.matches("input[data-unit]")){if(G.dataset.done===G.value)return;G.dataset.done=G.defaultValue=G.value}if(G.matches("[data-file]"))return L(G.files[0]);if(G.matches("[data-recent]"))return G.value&&ht(G.value);if(G.dataset.tabcount!==void 0){let w=Math.round(parseFloat(G.value.replace(",",".")));return Number.isFinite(w)?(a.job.tabs.count=Math.max(1,Math.min(12,w)),c("count"),_e()):kt()}if(G.dataset.inlay){let w=Vu(G.value,x()),[N,X]=G.dataset.inlay.split(".");return w!=null&&Number.isFinite(w)&&w>=(N==="gap"||N==="extra"||N==="pad"?0:.01)&&(X?a.job.inlay[N][X]=w:a.job.inlay[N]=w),y(),_e()}if(G.dataset.inlayMat)return a.job.inlay[G.dataset.inlayMat].material=G.value,y(),_e();if(G.dataset.tabsize){let w=v(G),N=ft();return w?(a.job.tabs[G.dataset.tabsize]=Math.max(N.min,Math.min(N.max,Math.round(w/N.grid)*N.grid)),c(G.dataset.tabsize),_e()):kt()}if(G.dataset.chamfersize!==void 0){let w=v(G),N=a.job.chamfer;return w?(N.size=Math.max(Fc.min,Math.min(Fc.max,w)),N.last=N.size,_e()):kt()}if(G.dataset.tool)return a.job.toolOverride[G.dataset.tool]=+G.value||G.value,_e();if(G.dataset.size){let w=+G.dataset.size,N=v(G);if(!(N&&a.a?.size[w]>0))return kt();let X=N/a.a.size[w];return Math.abs(X-1)<1e-9?kt():E(a.scale*X)}if(G.matches("[data-thick]")){let w=v(G);return w&&(a.job.stock.thickness=w),_e()}let ot=G.dataset.cut??G.dataset.through??G.dataset.depth;if(ot!==void 0){let w=ot==="sel"?[...a.sel].map(N=>a.job.shapes[N]||={}):[a.job.groups[ot]||={}];if(ot==="sel"){let N=wc(a.groups);[...a.sel].forEach((X,J)=>{let K=ea(a.a,{...a.job,shapes:{}},X,N);w[J].cut===void 0&&Object.assign(w[J],{cut:K.cut,depth:K.depth})})}else{let N=a.groups.find(J=>J.key===ot),X=ea(a.a,{...a.job,groups:{},shapes:{}},N.idx[0],null);w[0].cut===void 0&&Object.assign(w[0],{cut:X.cut,depth:X.depth})}for(let N of w)if(G.dataset.cut!==void 0)N.cut=G.value,N.depth=G.value==="pocket"||G.value==="online"||G.value==="vcarve"?N.depth??a.job.depths[G.value]:G.value==="off"?N.depth:null;else if(G.dataset.through!==void 0)N.depth=G.checked?null:Math.max(.1,Math.min(a.job.depths[N.cut]||a.job.depths.pocket,(a.job.stock.thickness||6)-.5));else{let X=v(G);X&&(N.depth=X)}return _e()}if(G.dataset.stock){let w=v(G);return w&&(a.job.stock[G.dataset.stock]=w),_e()}}),Dm(n,{imperial:x});let rs=F=>{F?.isConnected&&F.matches("input[data-unit]")&&F.value!==F.defaultValue&&F.dispatchEvent(new Event("change",{bubbles:!0}))};n.addEventListener("focusout",F=>rs(F.target)),n.addEventListener("keydown",F=>{F.key==="Enter"&&rs(F.target)}),n.addEventListener("dragover",F=>{let G=F.target.closest("[data-drop]");G&&(F.preventDefault(),G.classList.add("over"))}),n.addEventListener("dragleave",F=>{let G=F.target.closest("[data-drop]");G&&G.classList.remove("over")}),n.addEventListener("drop",F=>{F.target.closest("[data-drop]")&&(F.preventDefault(),L(F.dataTransfer.files[0]))});function Hn(F){a.toast=F,kt(),setTimeout(()=>{a.toast===F&&(a.toast="",kt())},2600)}async function Ds(F){F.disabled=!0;let G=!!a.saveToFm,ot=G?Fs(Yt()).catch(w=>w):null;try{let w=await i.post("/api/gcode-files/load-temp",{filename:Yt(),content:a.result.gcode});if(!w.ok)throw new Error(`ncSender said ${w.status}`);if(G)try{let N=await ot;if(N instanceof Error)throw N;let X=await i.post("/api/gcode-files/file/save",{path:N,content:a.result.gcode});if(!X.ok)throw new Error(`save failed (${X.status})`)}catch(N){alert(`The program was loaded, but saving it to File Manager failed: ${N.message}`)}Gn()}catch(w){F.disabled=!1,Hn(`Couldn\u2019t load the program: ${w.message}`)}}async function Os(F){F.disabled=!0;try{for(let G of["pocket","plug"]){let ot=G===a.job.inlayPart&&a.result?a.result:await e("plan",{tools:a.tools,job:{...a.job,units:a.units,inlayPart:G},limits:a.limits,paths:!0,gcodeOptions:{name:`${a.fileName} - ${G}`,numbering:a.numbering,safeZHeightMm:a.safeZ,safeZCommand:a.safeZCommand},timing:{maxRapid:a.maxRapid||5e3}}),w=await Fs(Yt(G)),N=await i.post("/api/gcode-files/file/save",{path:w,content:ot.gcode});if(!N.ok)throw new Error(`save failed (${N.status})`)}Hn("Saved both programs to File Manager \u203A Inlays.")}catch(G){Hn(`Couldn\u2019t save: ${G.message||G}`)}F.disabled=!a.result}async function Fs(F){let G=F.replace(/\.nc$/,""),ot=new Set,w=N=>{for(let X of N||[])X.type==="folder"?w(X.children):ot.add(X.path)};w((await i.get("/api/gcode-files"))?.tree);for(let N=1;N<1e3;N++){let X=`Inlays/${N<2?F:`${G} (${N}).nc`}`;if(!ot.has(X))return X}throw new Error("too many saved copies")}function Gn(){U.playing=!1,window.postMessage({type:"close-plugin-dialog"},"*")}kt(),window.__ncinlay={S:a,PLAY:U,viewer:f,seek:F=>Pi(F)}}var Fc,$M,Um,Jt,Uc,Ye,Be,Bm=Qt(()=>{Qo();Cc();ym();Sm();Am();Im();Fm();Fc={size:1,min:.5,max:6,step:.5},$M=["Drawing","Stock & Zero","Operations","Preview & Load"],Um={pocket:"Pocket",plug:"Plug"},Jt=n=>String(n??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Uc=n=>{let t=Math.max(0,Math.round(n));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},Ye=(n,t=18,e="")=>`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${e}>${n}</svg>`,Be={close:Ye('<path d="M6 6l12 12M18 6L6 18"/>'),next:Ye('<path d="M9 6l6 6-6 6"/>',16,'stroke-width="2.4"'),part:Ye('<path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M12 22V12M21 7l-9 5-9-5"/>',20),upload:Ye('<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',28),info:Ye('<circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v5h1"/>'),warn:Ye('<path d="M12 3l10 18H2z"/><path d="M12 10v4M12 17h.01"/>'),check:Ye('<path d="M5 12l5 5 9-10"/>',12,'stroke-width="3.2"'),cross:Ye('<path d="M6 6l12 12M18 6L6 18"/>',12,'stroke-width="3.2"'),play:'<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>',pause:'<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>',load:Ye('<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',16,'stroke-width="2.4"'),face:Ye('<path d="M3 9h18M3 15h18"/>'),pocket:Ye('<rect x="4" y="6" width="16" height="12" rx="2"/>'),corners:Ye('<path d="M4 10V6a2 2 0 012-2h4M20 14v4a2 2 0 01-2 2h-4"/>'),hole:Ye('<circle cx="8" cy="12" r="3"/><circle cx="16" cy="12" r="3"/>'),drill:Ye('<path d="M12 3v14M8 13l4 8 4-8"/>'),step:Ye('<path d="M3 18h6v-6h6V6h6"/>'),cutout:Ye('<rect x="3" y="5" width="18" height="14" rx="2" stroke-dasharray="3 2.5"/>'),rough3d:Ye('<path d="M3 19h4v-4h3v-4h4v4h3v4h4"/>'),finish3d:Ye('<path d="M3 18c3 0 4-9 9-9s6 9 9 9"/>'),thread:Ye('<path d="M8 4h8M8 8l8-2M8 12l8-2M8 16l8-2M8 20h8M8 4v16M16 4v16"/>'),chamfer:Ye('<path d="M4 20V9l5-5h11v16z"/><path d="M9 4v5H4" stroke-dasharray="2 2"/>'),rest3d:Ye('<path d="M3 19h4v-4h3v-4h4v4h3v4h4"/><circle cx="12" cy="17" r="1.5"/>')}});Cc();function Du(){let n=null,t={async init(){return!0},async load({shapes:e}){return n=Sc(e),{size:n.size,count:n.shapes.length}},async plan({tools:e,job:i,limits:s,paths:o,gcodeOptions:c,timing:l}){if(!n)throw new Error("No drawing open.");let a=tm(n,e,i,i.inlayPart==="plug"||i.inlayPart==="male"?"plug":"pocket",s),f=Su(a);o&&Yp(a);let d=o?im(a,l):0,g=o?nm(a,c):"",p=o?cm(a,Ci.cellFor(a.stock,300*300)).collisions.map(x=>({op:x.op,at:x.at})):[];for(let x of a.ops){if(!x.moves)continue;let y=new Float32Array(x.moves.length*4);x.moves.forEach((b,v)=>{y[v*4]=b.x,y[v*4+1]=b.y,y[v*4+2]=b.z,y[v*4+3]=b.r?0:b.f}),x.track=y,delete x.moves}return{plan:a,gcode:g,seconds:d,collisions:p,part:f}}};return async function(i){let s=t[i.type];if(!s)throw new Error(`unknown request ${i.type}`);return s(i)}}var zm="0.0.1-mxq5vg8v";if(typeof document>"u"){let n=Du();self.onmessage=async({data:t})=>{try{let e=await n(t),i=e?.part?[e.part.positions.buffer,e.part.indices.buffer]:[];self.postMessage({id:t.id,ok:!0,result:e},i)}catch(e){self.postMessage({id:t.id,ok:!1,error:e.message||String(e)})}}}else{let n=window.NcInlay=window.NcInlay||{};n.build!==zm&&n.engine&&(n.engine.then(i=>i.worker?.terminate(),()=>{}),n.engine=null),n.build=zm,n.mount=async(i,s)=>{let{mountApp:o}=await Promise.resolve().then(()=>(Bm(),km));try{o(i,s,await t(s))}catch(c){i.textContent=`Inlays could not start: ${c.message||c}`}};let t=i=>n.engine||=e(i);async function e(i){let s=null;try{s=new Worker(URL.createObjectURL(new Blob([n.source||""],{type:"text/javascript"})))}catch{s=null}if(s){let c=0,l=new Map;s.onmessage=({data:d})=>{let g=l.get(d.id);g&&(l.delete(d.id),d.ok?g.resolve(d.result):g.reject(new Error(d.error)))};let a=(d,g={},p=[])=>new Promise((x,y)=>{let b=++c;l.set(b,{resolve:x,reject:y}),s.postMessage({...g,id:b,type:d},p)});if(await Promise.race([a("init").then(()=>!0),new Promise(d=>setTimeout(()=>d(!1),5e3))]))return a.worker=s,a;s.terminate()}let o=Du();return await o({type:"init"}),(c,l={})=>o({...l,type:c})}}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
