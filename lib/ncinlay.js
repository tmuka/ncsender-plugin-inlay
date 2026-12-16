(()=>{var Qm=Object.create;var Vc=Object.defineProperty;var t0=Object.getOwnPropertyDescriptor;var e0=Object.getOwnPropertyNames;var n0=Object.getPrototypeOf,i0=Object.prototype.hasOwnProperty;var Qt=(n,t,e)=>()=>{if(e)throw e[0];try{return n&&(t=n(n=0)),t}catch(i){throw e=[i],i}};var $u=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},qu=(n,t)=>{for(var e in t)Vc(n,e,{get:t[e],enumerable:!0})},s0=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of e0(t))!i0.call(n,s)&&s!==e&&Vc(n,s,{get:()=>t[s],enumerable:!(i=t0(t,s))||i.enumerable});return n};var Zu=(n,t,e)=>(e=n!=null?Qm(n0(n)):{},s0(t||!n||!n.__esModule?Vc(e,"default",{value:n,enumerable:!0}):e,n));function ia(n,t,e=.01){if(!(n>e))return 1;let i=2*Math.acos(Math.max(-1,Math.min(1,1-e/n)));return Math.max(2,Math.min(2e3,Math.ceil(Math.abs(t)/i)))}function Bs(n,t,e,i,s,o=!0){let c=s-i;o&&c<=0&&(c+=Math.PI*2),!o&&c>=0&&(c-=Math.PI*2);let l=ia(e,c);return Array.from({length:l+1},(a,f)=>{let d=i+c*f/l;return[n+e*Math.cos(d),t+e*Math.sin(d)]})}function ra(n,t,e,i,s,o=0,c=Math.PI*2){let l=Math.hypot(e,i),a=Math.atan2(i,e),f=l*s,d=c-o;d<=0&&(d+=Math.PI*2);let m=ia(l,d),p=Math.cos(a),x=Math.sin(a);return Array.from({length:m+1},(y,M)=>{let v=o+d*M/m,_=l*Math.cos(v),C=f*Math.sin(v);return[n+_*p-C*x,t+_*x+C*p]})}function Ri(n,t,e,i,s=[n],o=.01,c=0){let l=Ju(t,n,i),a=Ju(e,n,i);if(c>16||Math.max(l,a)<=o)return s.push(i),s;let f=(v,_)=>[(v[0]+_[0])/2,(v[1]+_[1])/2],d=f(n,t),m=f(t,e),p=f(e,i),x=f(d,m),y=f(m,p),M=f(x,y);return Ri(n,d,x,M,s,o,c+1),Ri(M,y,p,i,s,o,c+1),s}function Ju(n,t,e){let i=e[0]-t[0],s=e[1]-t[1],o=Math.hypot(i,s);return o<1e-12?di(n,t):Math.abs((n[0]-t[0])*s-(n[1]-t[1])*i)/o}function ju(n,t,e,i,s,o,c){if(!t||!e||n[0]===c[0]&&n[1]===c[1])return[n,c];t=Math.abs(t),e=Math.abs(e);let l=i*Math.PI/180,a=Math.cos(l),f=Math.sin(l),d=(n[0]-c[0])/2,m=(n[1]-c[1])/2,p=a*d+f*m,x=-f*d+a*m,y=p*p/(t*t)+x*x/(e*e);y>1&&(t*=Math.sqrt(y),e*=Math.sqrt(y));let M=t*t*e*e-t*t*x*x-e*e*p*p,v=Math.sqrt(Math.max(0,M/(t*t*x*x+e*e*p*p)));!!s==!!o&&(v=-v);let _=v*t*x/e,C=-v*e*p/t,P=a*_-f*C+(n[0]+c[0])/2,w=f*_+a*C+(n[1]+c[1])/2,N=(k,D,H,G)=>Math.atan2(k*G-D*H,k*H+D*G),A=N(1,0,(p-_)/t,(x-C)/e),I=N((p-_)/t,(x-C)/e,(-p-_)/t,(-x-C)/e);!o&&I>0&&(I-=Math.PI*2),o&&I<0&&(I+=Math.PI*2);let E=ia(Math.max(t,e),I),O=[];for(let k=0;k<=E;k++){let D=A+I*k/E,H=t*Math.cos(D),G=e*Math.sin(D);O.push([a*H-f*G+P,f*H+a*G+w])}return O[0]=n,O[E]=c,O}function Gc(n){let t=1/0,e=1/0,i=-1/0,s=-1/0;for(let o of n)for(let[c,l]of o.pts)c<t&&(t=c),l<e&&(e=l),c>i&&(i=c),l>s&&(s=l);return Number.isFinite(t)?{x0:t,y0:e,x1:i,y1:s,w:i-t,h:s-e}:{x0:0,y0:0,x1:0,y1:0,w:0,h:0}}function hs(n,t,e=1e-6){let i=[];for(let s of n)(!i.length||di(i[i.length-1],s)>e)&&i.push(s);return t&&i.length>2&&di(i[0],i[i.length-1])>e&&i.push(i[0].slice()),i}function tf(n,t=.05){let e=[],i=[];for(let l of n){if(l.closed||l.pts.length<2){e.push(l);continue}if(di(l.pts[0],l.pts[l.pts.length-1])<=t&&l.pts.length>2){e.push({...l,closed:!0,pts:hs(l.pts.slice(0,-1).concat([l.pts[0]]),!0)});continue}i.push({...l,pts:l.pts.slice()})}let s=0,o=new Map;for(let l of i){let a=l.color+"|"+(l.layer||"");o.has(a)||o.set(a,[]),o.get(a).push(l)}let c=[];for(let l of o.values()){let a=new Array(l.length).fill(!1);for(let f=0;f<l.length;f++){if(a[f])continue;a[f]=!0;let d=l[f],m=!0;for(;m;){m=!1;let p=d.pts[0],x=d.pts[d.pts.length-1];for(let y=0;y<l.length;y++){if(a[y])continue;let M=l[y].pts,v=M[0],_=M[M.length-1];if(di(x,v)<=t)d.pts.push(...M.slice(1));else if(di(x,_)<=t)d.pts.push(...M.slice(0,-1).reverse());else if(di(p,_)<=t)d.pts.unshift(...M.slice(0,-1));else if(di(p,v)<=t)d.pts.unshift(...M.slice(1).reverse());else continue;a[y]=!0,s++,m=!0;break}}d.pts.length>2&&di(d.pts[0],d.pts[d.pts.length-1])<=t&&(d.pts[d.pts.length-1]=d.pts[0].slice(),d.closed=!0),c.push(d)}}return{shapes:e.concat(c),joined:s}}var di,sa,Hc,Ku,Li,Dr,Qu,Or=Qt(()=>{di=(n,t)=>Math.hypot(t[0]-n[0],t[1]-n[1]);sa=(n,t,e)=>{let i=Bs(n,t,e,0,Math.PI*2,!0);return i[i.length-1]=i[0].slice(),i};Hc=(n,t,e,i)=>Ri(n,[n[0]+2/3*(t[0]-n[0]),n[1]+2/3*(t[1]-n[1])],[e[0]+2/3*(t[0]-e[0]),e[1]+2/3*(t[1]-e[1])],e,i);Ku=[1,0,0,1,0,0],Li=(n,t)=>[n[0]*t[0]+n[2]*t[1],n[1]*t[0]+n[3]*t[1],n[0]*t[2]+n[2]*t[3],n[1]*t[2]+n[3]*t[3],n[0]*t[4]+n[2]*t[5]+n[4],n[1]*t[4]+n[3]*t[5]+n[5]],Dr=(n,t)=>[n[0]*t[0]+n[2]*t[1]+n[4],n[1]*t[0]+n[3]*t[1]+n[5]];Qu=(n,t)=>n.map(e=>({...e,pts:e.pts.map(i=>Dr(t,i))}))});function Xc(n){let t=[];for(let x of String(n||"").matchAll(r0))t.push(x[1]||+x[2]);let e=[],i=0,s="",o=[0,0],c=[0,0],l=null,a=null,f="",d=()=>{let x=t[i++];if(typeof x!="number")throw new Error("bad path data");return x},m=()=>{let x=t[i];if(typeof x=="number"&&(x===0||x===1))return i++,x;if(typeof x=="number"){let y=String(x);return t.splice(i,1,+y[0],+y.slice(1)),i++,+y[0]}throw new Error("bad arc flag")},p=x=>{l&&l.length>1&&e.push({pts:l,closed:!1}),l=[x],c=x};for(;i<t.length;){if(typeof t[i]=="string")s=t[i++];else if(!s)throw new Error("path must start with M");let x=s===s.toLowerCase(),y=s.toUpperCase(),M=(v,_)=>x?[o[0]+v,o[1]+_]:[v,_];switch(y){case"M":{let v=M(d(),d());p(v),o=v,s=x?"l":"L",a=null;break}case"L":{let v=M(d(),d());l.push(v),o=v,a=null;break}case"H":{let v=d(),_=[x?o[0]+v:v,o[1]];l.push(_),o=_,a=null;break}case"V":{let v=d(),_=[o[0],x?o[1]+v:v];l.push(_),o=_,a=null;break}case"C":{let v=M(d(),d()),_=M(d(),d()),C=M(d(),d());Ri(o,v,_,C,l),a=_,o=C;break}case"S":{let v=a&&"CS".includes(f)?[2*o[0]-a[0],2*o[1]-a[1]]:o,_=M(d(),d()),C=M(d(),d());Ri(o,v,_,C,l),a=_,o=C;break}case"Q":{let v=M(d(),d()),_=M(d(),d());Hc(o,v,_,l),a=v,o=_;break}case"T":{let v=a&&"QT".includes(f)?[2*o[0]-a[0],2*o[1]-a[1]]:o,_=M(d(),d());Hc(o,v,_,l),a=v,o=_;break}case"A":{let v=d(),_=d(),C=d(),P=m(),w=m(),N=M(d(),d());l.push(...ju(o,v,_,C,P,w,N).slice(1)),o=N,a=null;break}case"Z":{l&&l.length>1&&(l.push(c.slice()),e.push({pts:l,closed:!0})),l=[c],o=c,a=null;break}default:throw new Error(`unknown path command ${s}`)}f=y,y==="Z"&&(s="")}return l&&l.length>1&&e.push({pts:l,closed:!1}),e}var r0,ef=Qt(()=>{Or();r0=/([MmLlHhVvCcSsQqTtAaZz])|(-?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?)/g});function nf(n,t){return n<=9?t:n>=10&&n<=59?parseFloat(t):n>=60&&n<=99?parseInt(t):n>=100&&n<=109?t:n>=110&&n<=149?parseFloat(t):n>=160&&n<=179?parseInt(t):n>=210&&n<=239?parseFloat(t):n>=270&&n<=289?parseInt(t):n>=290&&n<=299?o0(t):n>=300&&n<=369?t:n>=370&&n<=389?parseInt(t):n>=390&&n<=399?t:n>=400&&n<=409?parseInt(t):n>=410&&n<=419?t:n>=420&&n<=429?parseInt(t):n>=430&&n<=439?t:n>=440&&n<=459?parseInt(t):n>=460&&n<=469?parseFloat(t):n>=470&&n<=481||n===999||n>=1e3&&n<=1009?t:n>=1010&&n<=1059?parseFloat(t):n>=1060&&n<=1071?parseInt(t):(console.log("WARNING: Group code does not have a defined type: %j",{code:n,value:t}),t)}function o0(n){if(n==="0")return!1;if(n==="1")return!0;throw TypeError("String '"+n+"' cannot be cast to Boolean type")}var Fr,sf=Qt(()=>{Fr=class{constructor(t){this._pointer=0,this._eof=!1,this._data=t}next(){if(!this.hasNext())throw this._eof?new Error("Cannot call 'next' after EOF group has been read"):new Error("Unexpected end of input: EOF group not read before end of file. Ended on code "+this._data[this._pointer]);let t={code:parseInt(this._data[this._pointer])};return this._pointer++,t.value=nf(t.code,this._data[this._pointer].trim()),this._pointer++,t.code===0&&t.value==="EOF"&&(this._eof=!0),this.lastReadGroup=t,t}peek(){if(!this.hasNext())throw this._eof?new Error("Cannot call 'next' after EOF group has been read"):new Error("Unexpected end of input: EOF group not read before end of file. Ended on code "+this._data[this._pointer]);let t={code:parseInt(this._data[this._pointer])};return t.value=nf(t.code,this._data[this._pointer+1].trim()),t}rewind(t=1){this._pointer=this._pointer-t*2}hasNext(){return!(this._eof||this._pointer>this._data.length-2)}isEOF(){return this._eof}}});var oa,Wc=Qt(()=>{oa=[0,16711680,16776960,65280,65535,255,16711935,16777215,8421504,12632256,16711680,16744319,13369344,13395558,10027008,10046540,8323072,8339263,4980736,4990502,16727808,16752511,13382400,13401958,10036736,10051404,8331008,8343359,4985600,4992806,16744192,16760703,13395456,13408614,10046464,10056268,8339200,8347455,4990464,4995366,16760576,16768895,13408512,13415014,10056192,10061132,8347392,8351551,4995328,4997670,16776960,16777087,13421568,13421670,10000384,10000460,8355584,8355647,5000192,5000230,12582656,14679935,10079232,11717734,7510016,8755276,6258432,7307071,3755008,4344870,8388352,12582783,6736896,10079334,5019648,7510092,4161280,6258495,2509824,3755046,4194048,10485631,3394560,8375398,2529280,6264908,2064128,5209919,1264640,3099686,65280,8388479,52224,6736998,38912,5019724,32512,4161343,19456,2509862,65343,8388511,52275,6737023,38950,5019743,32543,4161359,19475,2509871,65407,8388543,52326,6737049,38988,5019762,32575,4161375,19494,2509881,65471,8388575,52377,6737074,39026,5019781,32607,4161391,19513,2509890,65535,8388607,52428,6737100,39064,5019800,32639,4161407,19532,2509900,49151,8380415,39372,6730444,29336,5014936,24447,4157311,14668,2507340,32767,8372223,26316,6724044,19608,5010072,16255,4153215,9804,2505036,16383,8364031,13260,6717388,9880,5005208,8063,4149119,4940,2502476,255,8355839,204,6710988,152,5000344,127,4145023,76,2500172,4129023,10452991,3342540,8349388,2490520,6245528,2031743,5193599,1245260,3089996,8323327,12550143,6684876,10053324,4980888,7490712,4128895,6242175,2490444,3745356,12517631,14647295,10027212,11691724,7471256,8735896,6226047,7290751,3735628,4335180,16711935,16744447,13369548,13395660,9961624,9981080,8323199,8339327,4980812,4990540,16711871,16744415,13369497,13395634,9961586,9981061,8323167,8339311,4980793,4990530,16711807,16744383,13369446,13395609,9961548,9981042,8323135,8339295,4980774,4990521,16711743,16744351,13369395,13395583,9961510,9981023,8323103,8339279,4980755,4990511,3355443,5987163,8684676,11382189,14079702,16777215]});function a0(n){return oa[n]}function te(n){let t={};n.rewind();let e=n.next(),i=e.code;if(t.x=e.value,i+=10,e=n.next(),e.code!=i)throw new Error("Expected code for point value to be "+i+" but got "+e.code+".");return t.y=e.value,i+=10,e=n.next(),e.code!=i?(n.rewind(),t):(t.z=e.value,t)}function be(n,t,e){switch(t.code){case 0:n.type=t.value;break;case 5:n.handle=t.value;break;case 6:n.lineType=t.value;break;case 8:n.layer=t.value;break;case 48:n.lineTypeScale=t.value;break;case 60:n.visible=t.value===0;break;case 62:n.colorIndex=t.value,n.color=a0(Math.abs(t.value));break;case 67:n.inPaperSpace=t.value!==0;break;case 100:break;case 101:for(;t.code!=0;)t=e.next();e.rewind();break;case 330:n.ownerHandle=t.value;break;case 347:n.materialObjectHandle=t.value;break;case 370:n.lineweight=t.value;break;case 420:n.color=t.value;break;case 1e3:n.extendedData=n.extendedData||{},n.extendedData.customStrings=n.extendedData.customStrings||[],n.extendedData.customStrings.push(t.value);break;case 1001:n.extendedData=n.extendedData||{},n.extendedData.applicationName=t.value;break;default:return!1}return!0}var nn=Qt(()=>{Wc()});function l0(n,t){var e=[],i=!1,s=!1,o=4;for(let l=0;l<=o;l++){for(var c={};!n.isEOF()&&!(t.code===0||s);){switch(t.code){case 10:case 11:case 12:case 13:if(i){s=!0;continue}c.x=t.value,i=!0;break;case 20:case 21:case 22:case 23:c.y=t.value;break;case 30:case 31:case 32:case 33:c.z=t.value;break;default:return e}t=n.next()}e.push(c),i=!1,s=!1}return n.rewind(),e}var Ur,rf=Qt(()=>{nn();Ur=class{constructor(){this.ForEntityName="3DFACE"}parseEntity(t,e){let i={type:e.value,vertices:[]};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 70:i.shape=(e.value&1)===1,i.hasContinuousLinetypePattern=(e.value&128)===128;break;case 10:i.vertices=l0(t,e),e=t.lastReadGroup;break;default:be(i,e,t);break}e=t.next()}return i}}});var kr,of=Qt(()=>{nn();kr=class{constructor(){this.ForEntityName="ARC"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.center=te(t);break;case 40:i.radius=e.value;break;case 50:i.startAngle=Math.PI/180*e.value;break;case 51:i.endAngle=Math.PI/180*e.value,i.angleLength=i.endAngle-i.startAngle;break;case 210:i.extrusionDirectionX=e.value;break;case 220:i.extrusionDirectionY=e.value;break;case 230:i.extrusionDirectionZ=e.value;break;default:be(i,e,t);break}e=t.next()}return i}}});var Br,af=Qt(()=>{nn();Br=class{constructor(){this.ForEntityName="ATTDEF"}parseEntity(t,e){var i={type:e.value,scale:1,textStyle:"STANDARD"};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 1:i.text=e.value;break;case 2:i.tag=e.value;break;case 3:i.prompt=e.value;break;case 7:i.textStyle=e.value;break;case 10:i.startPoint=te(t);break;case 11:i.endPoint=te(t);break;case 39:i.thickness=e.value;break;case 40:i.textHeight=e.value;break;case 41:i.scale=e.value;break;case 50:i.rotation=e.value;break;case 51:i.obliqueAngle=e.value;break;case 70:i.invisible=!!(e.value&1),i.constant=!!(e.value&2),i.verificationRequired=!!(e.value&4),i.preset=!!(e.value&8);break;case 71:i.backwards=!!(e.value&2),i.mirrored=!!(e.value&4);break;case 72:i.horizontalJustification=e.value;break;case 73:i.fieldLength=e.value;break;case 74:i.verticalJustification=e.value;break;case 100:break;case 210:i.extrusionDirectionX=e.value;break;case 220:i.extrusionDirectionY=e.value;break;case 230:i.extrusionDirectionZ=e.value;break;default:be(i,e,t);break}e=t.next()}return i}}});var zr,lf=Qt(()=>{nn();zr=class{constructor(){this.ForEntityName="CIRCLE"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.center=te(t);break;case 40:i.radius=e.value;break;case 50:i.startAngle=Math.PI/180*e.value;break;case 51:let s=Math.PI/180*e.value;s<i.startAngle?i.angleLength=s+2*Math.PI-i.startAngle:i.angleLength=s-i.startAngle,i.endAngle=s;break;default:be(i,e,t);break}e=t.next()}return i}}});var Vr,cf=Qt(()=>{nn();Vr=class{constructor(){this.ForEntityName="DIMENSION"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 2:i.block=e.value;break;case 10:i.anchorPoint=te(t);break;case 11:i.middleOfText=te(t);break;case 12:i.insertionPoint=te(t);break;case 13:i.linearOrAngularPoint1=te(t);break;case 14:i.linearOrAngularPoint2=te(t);break;case 15:i.diameterOrRadiusPoint=te(t);break;case 16:i.arcPoint=te(t);break;case 70:i.dimensionType=e.value;break;case 71:i.attachmentPoint=e.value;break;case 42:i.actualMeasurement=e.value;break;case 1:i.text=e.value;break;case 50:i.angle=e.value;break;default:be(i,e,t);break}e=t.next()}return i}}});var Hr,hf=Qt(()=>{nn();Hr=class{constructor(){this.ForEntityName="ELLIPSE"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.center=te(t);break;case 11:i.majorAxisEndPoint=te(t);break;case 40:i.axisRatio=e.value;break;case 41:i.startAngle=e.value;break;case 42:i.endAngle=e.value;break;case 2:i.name=e.value;break;default:be(i,e,t);break}e=t.next()}return i}}});var Gr,uf=Qt(()=>{nn();Gr=class{constructor(){this.ForEntityName="INSERT"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 2:i.name=e.value;break;case 41:i.xScale=e.value;break;case 42:i.yScale=e.value;break;case 43:i.zScale=e.value;break;case 10:i.position=te(t);break;case 50:i.rotation=e.value;break;case 70:i.columnCount=e.value;break;case 71:i.rowCount=e.value;break;case 44:i.columnSpacing=e.value;break;case 45:i.rowSpacing=e.value;break;case 210:i.extrusionDirection=te(t);break;default:be(i,e,t);break}e=t.next()}return i}}});var Xr,ff=Qt(()=>{nn();Xr=class{constructor(){this.ForEntityName="LINE"}parseEntity(t,e){let i={type:e.value,vertices:[]};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.vertices.unshift(te(t));break;case 11:i.vertices.push(te(t));break;case 210:i.extrusionDirection=te(t);break;case 100:break;default:be(i,e,t);break}e=t.next()}return i}}});function c0(n,t){if(!n||n<=0)throw Error("n must be greater than 0 verticies");let e=[],i=!1,s=!1,o=t.lastReadGroup;for(let c=0;c<n;c++){let l={};for(;!t.isEOF()&&!(o.code===0||s);){switch(o.code){case 10:if(i){s=!0;continue}l.x=o.value,i=!0;break;case 20:l.y=o.value;break;case 30:l.z=o.value;break;case 40:l.startWidth=o.value;break;case 41:l.endWidth=o.value;break;case 42:o.value!=0&&(l.bulge=o.value);break;default:return t.rewind(),i&&e.push(l),t.rewind(),e}o=t.next()}e.push(l),i=!1,s=!1}return t.rewind(),e}var Wr,df=Qt(()=>{nn();Wr=class{constructor(){this.ForEntityName="LWPOLYLINE"}parseEntity(t,e){let i={type:e.value,vertices:[]},s=0;for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 38:i.elevation=e.value;break;case 39:i.depth=e.value;break;case 70:i.shape=(e.value&1)===1,i.hasContinuousLinetypePattern=(e.value&128)===128;break;case 90:s=e.value;break;case 10:i.vertices=c0(s,t);break;case 43:e.value!==0&&(i.width=e.value);break;case 210:i.extrusionDirectionX=e.value;break;case 220:i.extrusionDirectionY=e.value;break;case 230:i.extrusionDirectionZ=e.value;break;default:be(i,e,t);break}e=t.next()}return i}}});var Yr,pf=Qt(()=>{nn();Yr=class{constructor(){this.ForEntityName="MTEXT"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 3:i.text?i.text+=e.value:i.text=e.value;break;case 1:i.text?i.text+=e.value:i.text=e.value;break;case 10:i.position=te(t);break;case 11:i.directionVector=te(t);break;case 40:i.height=e.value;break;case 41:i.width=e.value;break;case 50:i.rotation=e.value;break;case 71:i.attachmentPoint=e.value;break;case 72:i.drawingDirection=e.value;break;default:be(i,e,t);break}e=t.next()}return i}}});var $r,mf=Qt(()=>{nn();$r=class{constructor(){this.ForEntityName="POINT"}parseEntity(t,e){let s={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:s.position=te(t);break;case 39:s.thickness=e.value;break;case 210:s.extrusionDirection=te(t);break;case 100:break;default:be(s,e,t);break}e=t.next()}return s}}});var qr,gf=Qt(()=>{nn();qr=class{constructor(){this.ForEntityName="VERTEX"}parseEntity(t,e){var i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.x=e.value;break;case 20:i.y=e.value;break;case 30:i.z=e.value;break;case 40:break;case 41:break;case 42:e.value!=0&&(i.bulge=e.value);break;case 70:i.curveFittingVertex=(e.value&1)!==0,i.curveFitTangent=(e.value&2)!==0,i.splineVertex=(e.value&8)!==0,i.splineControlPoint=(e.value&16)!==0,i.threeDPolylineVertex=(e.value&32)!==0,i.threeDPolylineMesh=(e.value&64)!==0,i.polyfaceMeshVertex=(e.value&128)!==0;break;case 50:break;case 71:i.faceA=e.value;break;case 72:i.faceB=e.value;break;case 73:i.faceC=e.value;break;case 74:i.faceD=e.value;break;default:be(i,e,t);break}e=t.next()}return i}}});function h0(n,t){let e=new qr,i=[];for(;!n.isEOF();)if(t.code===0){if(t.value==="VERTEX")i.push(e.parseEntity(n,t)),t=n.lastReadGroup;else if(t.value==="SEQEND"){u0(n,t);break}}return i}function u0(n,t){let e={type:t.value};for(t=n.next();!n.isEOF()&&t.code!=0;)be(e,t,n),t=n.next();return e}var Zr,xf=Qt(()=>{nn();gf();Zr=class{constructor(){this.ForEntityName="POLYLINE"}parseEntity(t,e){var i={type:e.value,vertices:[]};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:break;case 20:break;case 30:break;case 39:i.thickness=e.value;break;case 40:break;case 41:break;case 70:i.shape=(e.value&1)!==0,i.includesCurveFitVertices=(e.value&2)!==0,i.includesSplineFitVertices=(e.value&4)!==0,i.is3dPolyline=(e.value&8)!==0,i.is3dPolygonMesh=(e.value&16)!==0,i.is3dPolygonMeshClosed=(e.value&32)!==0,i.isPolyfaceMesh=(e.value&64)!==0,i.hasContinuousLinetypePattern=(e.value&128)!==0;break;case 71:break;case 72:break;case 73:break;case 74:break;case 75:break;case 210:i.extrusionDirection=te(t);break;default:be(i,e,t);break}e=t.next()}return i.vertices=h0(t,e),i}}});var Jr,yf=Qt(()=>{nn();Jr=class{constructor(){this.ForEntityName="SOLID"}parseEntity(t,e){let i={type:e.value,points:[]};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.points[0]=te(t);break;case 11:i.points[1]=te(t);break;case 12:i.points[2]=te(t);break;case 13:i.points[3]=te(t);break;case 210:i.extrusionDirection=te(t);break;default:be(i,e,t);break}e=t.next()}return i}}});var jr,vf=Qt(()=>{nn();jr=class{constructor(){this.ForEntityName="SPLINE"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.controlPoints||(i.controlPoints=[]),i.controlPoints.push(te(t));break;case 11:i.fitPoints||(i.fitPoints=[]),i.fitPoints.push(te(t));break;case 12:i.startTangent=te(t);break;case 13:i.endTangent=te(t);break;case 40:i.knotValues||(i.knotValues=[]),i.knotValues.push(e.value);break;case 70:(e.value&1)!=0&&(i.closed=!0),(e.value&2)!=0&&(i.periodic=!0),(e.value&4)!=0&&(i.rational=!0),(e.value&8)!=0&&(i.planar=!0),(e.value&16)!=0&&(i.planar=!0,i.linear=!0);break;case 71:i.degreeOfSplineCurve=e.value;break;case 72:i.numberOfKnots=e.value;break;case 73:i.numberOfControlPoints=e.value;break;case 74:i.numberOfFitPoints=e.value;break;case 210:i.normalVector=te(t);break;default:be(i,e,t);break}e=t.next()}return i}}});var Kr,_f=Qt(()=>{nn();Kr=class{constructor(){this.ForEntityName="TEXT"}parseEntity(t,e){let i={type:e.value};for(e=t.next();!t.isEOF()&&e.code!==0;){switch(e.code){case 10:i.startPoint=te(t);break;case 11:i.endPoint=te(t);break;case 40:i.textHeight=e.value;break;case 41:i.xScale=e.value;break;case 50:i.rotation=e.value;break;case 1:i.text=e.value;break;case 72:i.halign=e.value;break;case 73:i.valign=e.value;break;default:be(i,e,t);break}e=t.next()}return i}}});var Mf=$u((bf,aa)=>{(function(n,t){"use strict";typeof define=="function"&&define.amd?define(t):typeof aa=="object"&&aa.exports?aa.exports=t():n.log=t()})(bf,function(){"use strict";var n=function(){},t="undefined",e=typeof window!==t&&typeof window.navigator!==t&&/Trident\/|MSIE /.test(window.navigator.userAgent),i=["trace","debug","info","warn","error"],s={},o=null;function c(y,M){var v=y[M];if(typeof v.bind=="function")return v.bind(y);try{return Function.prototype.bind.call(v,y)}catch{return function(){return Function.prototype.apply.apply(v,[y,arguments])}}}function l(){console.log&&(console.log.apply?console.log.apply(console,arguments):Function.prototype.apply.apply(console.log,[console,arguments])),console.trace&&console.trace()}function a(y){return y==="debug"&&(y="log"),typeof console===t?!1:y==="trace"&&e?l:console[y]!==void 0?c(console,y):console.log!==void 0?c(console,"log"):n}function f(){for(var y=this.getLevel(),M=0;M<i.length;M++){var v=i[M];this[v]=M<y?n:this.methodFactory(v,y,this.name)}if(this.log=this.debug,typeof console===t&&y<this.levels.SILENT)return"No console available for logging"}function d(y){return function(){typeof console!==t&&(f.call(this),this[y].apply(this,arguments))}}function m(y,M,v){return a(y)||d.apply(this,arguments)}function p(y,M){var v=this,_,C,P,w="loglevel";typeof y=="string"?w+=":"+y:typeof y=="symbol"&&(w=void 0);function N(k){var D=(i[k]||"silent").toUpperCase();if(!(typeof window===t||!w)){try{window.localStorage[w]=D;return}catch{}try{window.document.cookie=encodeURIComponent(w)+"="+D+";"}catch{}}}function A(){var k;if(!(typeof window===t||!w)){try{k=window.localStorage[w]}catch{}if(typeof k===t)try{var D=window.document.cookie,H=encodeURIComponent(w),G=D.indexOf(H+"=");G!==-1&&(k=/^([^;]+)/.exec(D.slice(G+H.length+1))[1])}catch{}return v.levels[k]===void 0&&(k=void 0),k}}function I(){if(!(typeof window===t||!w)){try{window.localStorage.removeItem(w)}catch{}try{window.document.cookie=encodeURIComponent(w)+"=; expires=Thu, 01 Jan 1970 00:00:00 UTC"}catch{}}}function E(k){var D=k;if(typeof D=="string"&&v.levels[D.toUpperCase()]!==void 0&&(D=v.levels[D.toUpperCase()]),typeof D=="number"&&D>=0&&D<=v.levels.SILENT)return D;throw new TypeError("log.setLevel() called with invalid level: "+k)}v.name=y,v.levels={TRACE:0,DEBUG:1,INFO:2,WARN:3,ERROR:4,SILENT:5},v.methodFactory=M||m,v.getLevel=function(){return P??C??_},v.setLevel=function(k,D){return P=E(k),D!==!1&&N(P),f.call(v)},v.setDefaultLevel=function(k){C=E(k),A()||v.setLevel(k,!1)},v.resetLevel=function(){P=null,I(),f.call(v)},v.enableAll=function(k){v.setLevel(v.levels.TRACE,k)},v.disableAll=function(k){v.setLevel(v.levels.SILENT,k)},v.rebuild=function(){if(o!==v&&(_=E(o.getLevel())),f.call(v),o===v)for(var k in s)s[k].rebuild()},_=E(o?o.getLevel():"WARN");var O=A();O!=null&&(P=E(O)),f.call(v)}o=new p,o.getLogger=function(M){if(typeof M!="symbol"&&typeof M!="string"||M==="")throw new TypeError("You must supply a name when creating a logger.");var v=s[M];return v||(v=s[M]=new p(M,o.methodFactory)),v};var x=typeof window!==t?window.log:void 0;return o.noConflict=function(){return typeof window!==t&&window.log===o&&(window.log=x),o},o.getLoggers=function(){return s},o.default=o,o})});function f0(n){n.registerEntityHandler(Ur),n.registerEntityHandler(kr),n.registerEntityHandler(Br),n.registerEntityHandler(zr),n.registerEntityHandler(Vr),n.registerEntityHandler(Hr),n.registerEntityHandler(Gr),n.registerEntityHandler(Xr),n.registerEntityHandler(Wr),n.registerEntityHandler(Yr),n.registerEntityHandler($r),n.registerEntityHandler(Zr),n.registerEntityHandler(Jr),n.registerEntityHandler(jr),n.registerEntityHandler(Kr)}function ti(n,t,e){return n.code===t&&n.value===e}function us(n){de.default.debug("unhandled group "+Sf(n))}function Sf(n){return n.code+":"+n.value}function d0(n){return oa[n]}var de,zs,Yc=Qt(()=>{sf();Wc();rf();of();af();lf();cf();hf();uf();ff();df();pf();mf();xf();yf();vf();_f();de=Zu(Mf());de.default.setLevel("error");zs=class{constructor(){this._entityHandlers={},f0(this)}parse(t){return typeof t=="string"?this._parse(t):(console.error("Cannot read dxf source of type `"+typeof t),null)}registerEntityHandler(t){let e=new t;this._entityHandlers[e.ForEntityName]=e}parseSync(t){return this.parse(t)}parseStream(t){let e="",i=this;return new Promise((s,o)=>{t.on("data",c=>{e+=c}),t.on("end",()=>{try{s(i._parse(e))}catch(c){o(c)}}),t.on("error",c=>{o(c)})})}_parse(t){let e={},i=0,s=t.split(/\r\n|\r|\n/g),o=new Fr(s);if(!o.hasNext())throw Error("Empty file");let c=this,l;function a(){for(l=o.next();!o.isEOF();)if(l.code===0&&l.value==="SECTION"){if(l=o.next(),l.code!==2){console.error("Unexpected code %s after 0:SECTION",Sf(l)),l=o.next();continue}l.value==="HEADER"?(de.default.debug("> HEADER"),e.header=f(),de.default.debug("<")):l.value==="BLOCKS"?(de.default.debug("> BLOCKS"),e.blocks=d(),de.default.debug("<")):l.value==="ENTITIES"?(de.default.debug("> ENTITIES"),e.entities=P(!1),de.default.debug("<")):l.value==="TABLES"?(de.default.debug("> TABLES"),e.tables=p(),de.default.debug("<")):l.value==="EOF"?de.default.debug("EOF"):de.default.warn("Skipping section '%s'",l.value)}else l=o.next()}function f(){let A=null,I=null,E={};for(l=o.next();;){if(ti(l,0,"ENDSEC")){A&&(E[A]=I);break}else l.code===9?(A&&(E[A]=I),A=l.value):l.code===10?I={x:l.value}:l.code===20?I.y=l.value:l.code===30?I.z=l.value:I=l.value;l=o.next()}return l=o.next(),E}function d(){let A={};for(l=o.next();l.value!=="EOF"&&!ti(l,0,"ENDSEC");)if(ti(l,0,"BLOCK")){de.default.debug("block {");let I=m();de.default.debug("}"),N(I),I.name?A[I.name]=I:de.default.error('block with handle "'+I.handle+'" is missing a name.')}else us(l),l=o.next();return A}function m(){let A={};for(l=o.next();l.value!=="EOF";){switch(l.code){case 1:A.xrefPath=l.value,l=o.next();break;case 2:A.name=l.value,l=o.next();break;case 3:A.name2=l.value,l=o.next();break;case 5:A.handle=l.value,l=o.next();break;case 8:A.layer=l.value,l=o.next();break;case 10:A.position=w(l),l=o.next();break;case 67:A.paperSpace=!!(l.value&&l.value==1),l=o.next();break;case 70:l.value!=0&&(A.type=l.value),l=o.next();break;case 100:l=o.next();break;case 330:A.ownerHandle=l.value,l=o.next();break;case 0:if(l.value=="ENDBLK")break;A.entities=P(!0);break;default:us(l),l=o.next()}if(ti(l,0,"ENDBLK")){l=o.next();break}}return A}function p(){let A={};for(l=o.next();l.value!=="EOF"&&!ti(l,0,"ENDSEC");)ti(l,0,"TABLE")?(l=o.next(),C[l.value]?(de.default.debug(l.value+" Table {"),A[C[l.value].tableName]=y(l),de.default.debug("}")):de.default.debug("Unhandled Table "+l.value)):l=o.next();return l=o.next(),A}let x="ENDTAB";function y(A){let I=C[A.value],E={},O=0;for(l=o.next();!ti(l,0,x);)switch(l.code){case 5:E.handle=l.value,l=o.next();break;case 330:E.ownerHandle=l.value,l=o.next();break;case 100:l.value==="AcDbSymbolTable"||us(l),l=o.next();break;case 70:O=l.value,l=o.next();break;case 0:l.value===I.dxfSymbolName?E[I.tableRecordsProperty]=I.parseTableRecords():(us(l),l=o.next());break;default:us(l),l=o.next()}let k=E[I.tableRecordsProperty];if(k){let D=(()=>{if(k.constructor===Array)return k.length;if(typeof k=="object")return Object.keys(k).length})();O!==D&&de.default.warn("Parsed "+D+" "+I.dxfSymbolName+"'s but expected "+O)}return l=o.next(),E}function M(){let A=[],I={};for(de.default.debug("ViewPort {"),l=o.next();!ti(l,0,x);)switch(l.code){case 2:I.name=l.value,l=o.next();break;case 10:I.lowerLeftCorner=w(l),l=o.next();break;case 11:I.upperRightCorner=w(l),l=o.next();break;case 12:I.center=w(l),l=o.next();break;case 13:I.snapBasePoint=w(l),l=o.next();break;case 14:I.snapSpacing=w(l),l=o.next();break;case 15:I.gridSpacing=w(l),l=o.next();break;case 16:I.viewDirectionFromTarget=w(l),l=o.next();break;case 17:I.viewTarget=w(l),l=o.next();break;case 42:I.lensLength=l.value,l=o.next();break;case 43:I.frontClippingPlane=l.value,l=o.next();break;case 44:I.backClippingPlane=l.value,l=o.next();break;case 45:I.viewHeight=l.value,l=o.next();break;case 50:I.snapRotationAngle=l.value,l=o.next();break;case 51:I.viewTwistAngle=l.value,l=o.next();break;case 79:I.orthographicType=l.value,l=o.next();break;case 110:I.ucsOrigin=w(l),l=o.next();break;case 111:I.ucsXAxis=w(l),l=o.next();break;case 112:I.ucsYAxis=w(l),l=o.next();break;case 110:I.ucsOrigin=w(l),l=o.next();break;case 281:I.renderMode=l.value,l=o.next();break;case 281:I.defaultLightingType=l.value,l=o.next();break;case 292:I.defaultLightingOn=l.value,l=o.next();break;case 330:I.ownerHandle=l.value,l=o.next();break;case 63:case 421:case 431:I.ambientColor=l.value,l=o.next();break;case 0:l.value==="VPORT"&&(de.default.debug("}"),A.push(I),de.default.debug("ViewPort {"),I={},l=o.next());break;default:us(l),l=o.next();break}return de.default.debug("}"),A.push(I),A}function v(){let A={},I={},E=0,O;for(de.default.debug("LType {"),l=o.next();!ti(l,0,"ENDTAB");)switch(l.code){case 2:I.name=l.value,O=l.value,l=o.next();break;case 3:I.description=l.value,l=o.next();break;case 73:E=l.value,E>0&&(I.pattern=[]),l=o.next();break;case 40:I.patternLength=l.value,l=o.next();break;case 49:I.pattern.push(l.value),l=o.next();break;case 0:de.default.debug("}"),E>0&&E!==I.pattern.length&&de.default.warn("lengths do not match on LTYPE pattern"),A[O]=I,I={},de.default.debug("LType {"),l=o.next();break;default:l=o.next()}return de.default.debug("}"),A[O]=I,A}function _(){let A={},I={},E;for(de.default.debug("Layer {"),l=o.next();!ti(l,0,"ENDTAB");)switch(l.code){case 2:I.name=l.value,E=l.value,l=o.next();break;case 62:I.visible=l.value>=0,I.colorIndex=Math.abs(l.value),I.color=d0(I.colorIndex),l=o.next();break;case 70:I.frozen=(l.value&1)!=0||(l.value&2)!=0,l=o.next();break;case 0:l.value==="LAYER"&&(de.default.debug("}"),A[E]=I,de.default.debug("Layer {"),I={},E=void 0,l=o.next());break;default:us(l),l=o.next();break}return de.default.debug("}"),A[E]=I,A}let C={VPORT:{tableRecordsProperty:"viewPorts",tableName:"viewPort",dxfSymbolName:"VPORT",parseTableRecords:M},LTYPE:{tableRecordsProperty:"lineTypes",tableName:"lineType",dxfSymbolName:"LTYPE",parseTableRecords:v},LAYER:{tableRecordsProperty:"layers",tableName:"layer",dxfSymbolName:"LAYER",parseTableRecords:_}};function P(A){let I=[],E=A?"ENDBLK":"ENDSEC";for(A||(l=o.next());;)if(l.code===0){if(l.value===E)break;let O=c._entityHandlers[l.value];if(O!=null){de.default.debug(l.value+" {");let k=O.parseEntity(o,l);l=o.lastReadGroup,de.default.debug("}"),N(k),I.push(k)}else{de.default.warn("Unhandled entity "+l.value),l=o.next();continue}}else l=o.next();return E=="ENDSEC"&&(l=o.next()),I}function w(A){let I={},E=A.code;if(I.x=A.value,E+=10,A=o.next(),A.code!=E)throw new Error("Expected code for point value to be "+E+" but got "+A.code+".");return I.y=A.value,E+=10,A=o.next(),A.code!=E?(o.rewind(),I):(I.z=A.value,I)}function N(A){if(!A)throw new TypeError("entity cannot be undefined or null");A.handle||(A.handle=i++)}return a(),e}}});var wf,Ef=Qt(()=>{Yc();Yc();wf=zs});function $c(n){let t;try{t=new wf().parseSync(n)}catch(M){throw new Error(`This DXF could not be read (${M.message||M}). Save it again as ASCII DXF.`)}if(!t)throw new Error("This DXF could not be read. Save it again as ASCII DXF.");let e=Number(t.header?.$INSUNITS??0),i=p0[e]??1,s=t.tables?.layer?.layers||{},o=[],c={},l=M=>{c[M]=(c[M]||0)+1},a=(M,v)=>{let _=M.colorIndex;if(M.color!==void 0&&_!==0&&_!==256)return Tf(M.color);if(_===0&&v)return v;let C=s[M.layer];return C&&C.color!==void 0?Tf(C.color):v||"#000000"},f=(M,v,_,C,P)=>{if(M.length<2)return;let w=hs(M.map(N=>Dr(C,N)),v);w.length<2||o.push({pts:w,closed:v&&w.length>2,color:P,layer:_.layer||"0"})},d=M=>(M.extrusionDirectionZ??M.extrusionDirection?.z??1)<0?[-1,0,0,1,0,0]:Ku;function m(M,v,_){let C=Math.hypot(v.x-M.x,v.y-M.y);if(C<1e-12)return[];let P=Math.abs(_),w=C*(1+P*P)/(4*P),N=(M.x+v.x)/2,A=(M.y+v.y)/2,I=Math.sign(_)*(w-P*C/2),E=-(v.y-M.y)/C,O=(v.x-M.x)/C,k=N+E*I,D=A+O*I,H=Math.atan2(M.y-D,M.x-k),G=Math.atan2(v.y-D,v.x-k);return Bs(k,D,w,H,G,_>0).slice(1)}function p(M,v,_){let C=(M.vertices||[]).filter(A=>Number.isFinite(A.x)&&Number.isFinite(A.y));if(C.length<2)return;let P=!!M.shape,w=[[C[0].x,C[0].y]],N=P?C.length:C.length-1;for(let A=0;A<N;A++){let I=C[A],E=C[(A+1)%C.length];I.bulge?w.push(...m(I,E,I.bulge)):w.push([E.x,E.y])}f(w,P,M,v,_)}function x(M,v,_){let C=(M.controlPoints||[]).map(A=>[A.x,A.y]),P=M.knotValues||[],w=M.degreeOfSplineCurve||3;if(C.length>w&&P.length===C.length+w+1){let A=P[w],I=P[C.length],E=0;for(let D=1;D<C.length;D++)E+=Math.hypot(C[D][0]-C[D-1][0],C[D][1]-C[D-1][1]);let O=Math.max(C.length*8,Math.min(4e3,Math.ceil(E/.2))),k=[];for(let D=0;D<=O;D++)k.push(g0(w,C,P,A+(I-A)*D/O));return f(k,!!M.closed,M,v,_)}let N=(M.fitPoints||[]).map(A=>[A.x,A.y]);N.length>1&&f(N,!!M.closed,M,v,_)}function y(M,v,_,C){if(!(C>8))for(let P of M||[]){if(P.inPaperSpace||P.visible===!1)continue;let w=s[P.layer];if(w&&(w.visible===!1||w.frozen))continue;let N=a(P,_),A=Li(v,d(P));switch(P.type){case"LINE":P.vertices?.length>=2&&f(P.vertices.map(I=>[I.x,I.y]),!1,P,v,N);break;case"LWPOLYLINE":case"POLYLINE":if(P.is3dPolygonMesh||P.isPolyfaceMesh){l("mesh");break}p(P,A,N);break;case"CIRCLE":f(sa(P.center.x,P.center.y,P.radius),!0,P,A,N);break;case"ARC":f(Bs(P.center.x,P.center.y,P.radius,P.startAngle,P.endAngle,!0),!1,P,A,N);break;case"ELLIPSE":{let I=P.startAngle===void 0||Math.abs((P.endAngle??0)-(P.startAngle??0)-Math.PI*2)<1e-6||P.startAngle===0&&Math.abs(P.endAngle-Math.PI*2)<1e-6,E=ra(P.center.x,P.center.y,P.majorAxisEndPoint.x,P.majorAxisEndPoint.y,P.axisRatio,P.startAngle??0,P.endAngle??Math.PI*2);f(E,I,P,A,N);break}case"SPLINE":x(P,v,N);break;case"SOLID":{let I=(P.points||[]).filter(Boolean);if(I.length>=3){let E=I.length===4?[I[0],I[1],I[3],I[2]]:I;f(E.map(O=>[O.x,O.y]).concat([[E[0].x,E[0].y]]),!0,P,A,N)}break}case"INSERT":{let I=t.blocks?.[P.name];if(!I){l("missing block");break}let E=(P.rotation||0)*Math.PI/180,O=Math.cos(E),k=Math.sin(E),D=P.xScale??1,H=P.yScale??1,G=I.position||{x:0,y:0},z=Math.max(1,P.columnCount||1),W=Math.max(1,P.rowCount||1);for(let $=0;$<W;$++)for(let K=0;K<z;K++){let ot=(P.position?.x||0)+K*(P.columnSpacing||0)*O-$*(P.rowSpacing||0)*k,j=(P.position?.y||0)+K*(P.columnSpacing||0)*k+$*(P.rowSpacing||0)*O,st=Li(Li(v,[O*D,k*D,-k*H,O*H,ot,j]),[1,0,0,1,-G.x,-G.y]);y(I.entities,st,N,C+1)}break}case"TEXT":case"MTEXT":case"ATTDEF":l("text");break;case"DIMENSION":l("dimension");break;case"POINT":break;default:l(P.type.toLowerCase())}}}return y(t.entities,[i,0,0,i,0,0],null,0),{shapes:o,units:m0[e]??"mm",skipped:c}}function g0(n,t,e,i){let s=n;for(;s<t.length-1&&i>=e[s+1];)s++;let o=[];for(let c=0;c<=n;c++)o.push(t[c+s-n].slice());for(let c=1;c<=n;c++)for(let l=n;l>=c;l--){let a=l+s-n,f=e[a+n-c+1]-e[a],d=f===0?0:(i-e[a])/f;o[l]=[(1-d)*o[l-1][0]+d*o[l][0],(1-d)*o[l-1][1]+d*o[l][1]]}return o[n]}var p0,m0,Tf,Af=Qt(()=>{Ef();Or();p0={0:1,1:25.4,2:304.8,4:1,5:10,6:1e3,8:254e-7,9:.0254,10:914.4,13:.001,14:100},m0={0:"mm (no units set)",1:"in",2:"ft",4:"mm",5:"cm",6:"m",8:"\xB5in",9:"mil",10:"yd",13:"\xB5m",14:"dm"},Tf=n=>"#"+(n>>>0&16777215).toString(16).padStart(6,"0")});async function qc(n,t){let e=n instanceof Uint8Array?n:new Uint8Array(n),i=-1;for(let o=0;o<Math.min(e.length-4,1024)&&i<0;o++)_0(e.subarray(o))&&(i=o);if(i<0)throw new Error(x0);e=e.slice();let s=await t.getDocument({data:e,isEvalSupported:!1,disableFontFace:!0,useSystemFonts:!1,verbosity:0}).promise;try{let o=await s.getPage(1),c=await o.getOperatorList({annotationMode:t.AnnotationMode.DISABLE}),l=await s.getOptionalContentConfig().catch(()=>null);return{...b0(o,c,t.OPS,l),units:"pt",pages:s.numPages}}finally{await s.destroy()}}function b0(n,{fnArray:t,argsArray:e},i,s){let o=[];for(let z in i)o[i[z]]=z;let c=n.getViewport({scale:1}),l=Li([Qr,0,0,-Qr,0,c.height*Qr],c.transform),a=c.width*Qr,f=c.height*Qr,d=[],m={},p=z=>{m[z]=(m[z]||0)+1},x={ctm:l,stroke:"#000000",fill:"#000000"},y=[],M=[],v=[],_=null,C=[0,0],P=[0,0],w=!1,N=()=>{for(let z=M.length-1;z>=0;z--)if(M[z]?.layer!==void 0)return M[z].layer;return""},A=()=>M.some(z=>z?.hidden),I=(z,W)=>Dr(x.ctm,[z,W]),E=(z,W)=>{_={pts:[I(z,W)],closed:!1},v.push(_),C=P=[z,W]},O=()=>{_||E(C[0],C[1])},k=()=>{_&&(_.closed=!0,_=null,C=P)};function D(z,W){let $=0;for(let K of z)switch(o[K]){case"moveTo":E(W[$],W[$+1]),$+=2;break;case"lineTo":O(),C=[W[$],W[$+1]],_.pts.push(I(...C)),$+=2;break;case"curveTo":case"curveTo2":case"curveTo3":{O();let ot,j,st;o[K]==="curveTo"?(ot=[W[$],W[$+1]],j=[W[$+2],W[$+3]],st=[W[$+4],W[$+5]],$+=6):o[K]==="curveTo2"?(ot=C,j=[W[$],W[$+1]],st=[W[$+2],W[$+3]],$+=4):(ot=[W[$],W[$+1]],st=[W[$+2],W[$+3]],j=st,$+=4),Ri(_.pts[_.pts.length-1],I(...ot),I(...j),I(...st),_.pts),C=st;break}case"closePath":k();break;case"rectangle":{let[ot,j,st,rt]=W.slice($,$+4);$+=4,E(ot,j),_.pts.push(I(ot+st,j),I(ot+st,j+rt),I(ot,j+rt)),k();break}}}let H=z=>{if(!z.filled||z.stroked||z.color!=="#ffffff"||z.pts.length!==5)return!1;let W=z.pts.map(Tt=>Tt[0]),$=z.pts.map(Tt=>Tt[1]),K=Math.min(...W),ot=Math.max(...W),j=Math.min(...$),st=Math.max(...$),rt=.1;return K>rt||j>rt||ot<a-rt||st<f-rt?!1:z.pts.every(Tt=>(Math.abs(Tt[0]-K)<rt||Math.abs(Tt[0]-ot)<rt)&&(Math.abs(Tt[1]-j)<rt||Math.abs(Tt[1]-st)<rt))};function G([z,W,$]){$&&k();let K=A();for(let ot of v){let j=ot.closed||W,st=hs(ot.pts,j);if(st.length<2)continue;let rt={pts:st,closed:j&&st.length>2,color:z?x.stroke:x.fill,layer:N(),filled:W};if(K){p("hidden");continue}if(H({...rt,stroked:z})){p("background");continue}d.push(rt)}v=[],_=null}for(let z=0;z<t.length;z++){let W=o[t[z]],$=e[z];if(Pf[W]){G(Pf[W]);continue}if(y0.includes(W)){w=!0;continue}if(v0.includes(W)){p("image");continue}switch(W){case"constructPath":D($[0],$[1]);break;case"endPath":v=[],_=null;break;case"save":y.push({...x});break;case"restore":y.length&&(x=y.pop());break;case"transform":x.ctm=Li(x.ctm,$);break;case"paintFormXObjectBegin":y.push({...x}),$[0]&&(x.ctm=Li(x.ctm,$[0]));break;case"paintFormXObjectEnd":y.length&&(x=y.pop());break;case"setStrokeRGBColor":x.stroke=Cf($);break;case"setFillRGBColor":x.fill=Cf($);break;case"setStrokeColorN":case"setFillColorN":break;case"beginText":w=!1;break;case"endText":w&&p("text"),w=!1;break;case"shadingFill":p("gradient");break;case"beginMarkedContentProps":{let K=$[0]==="OC"?$[1]:null;if(!K){M.push(null);break}let ot=K.type==="OCG"?s?.getGroup(K.id):null;M.push({layer:ot?.name??"",hidden:s?!s.isVisible(K):!1});break}case"beginMarkedContent":M.push(null);break;case"endMarkedContent":M.pop();break}}return{shapes:d,skipped:m}}var Qr,Cf,x0,Pf,y0,v0,_0,If=Qt(()=>{Or();Qr=25.4/72,Cf=n=>"#"+(n[0]<<16|n[1]<<8|n[2]).toString(16).padStart(6,"0"),x0='This .ai file was saved without PDF content. In Illustrator, save it again with "Create PDF Compatible File" on, or export a PDF or SVG.',Pf={stroke:[!0,!1,!1],closeStroke:[!0,!1,!0],fill:[!1,!0,!1],eoFill:[!1,!0,!1],fillStroke:[!0,!0,!1],eoFillStroke:[!0,!0,!1],closeFillStroke:[!0,!0,!0],closeEOFillStroke:[!0,!0,!0]},y0=["showText","showSpacedText","nextLineShowText","nextLineSetSpacingShowText"],v0=["paintImageXObject","paintInlineImageXObject","paintInlineImageXObjectGroup","paintImageXObjectRepeat","paintImageMaskXObject","paintImageMaskXObjectGroup","paintImageMaskXObjectRepeat","paintSolidColorImageMask"],_0=n=>n.length>=4&&n[0]===37&&n[1]===80&&n[2]===68&&n[3]===70});var Rf=Qt(()=>{});var Lf=$u((s1,la)=>{(function(){"use strict";var n={};n.version="6.4.2.2",n.use_lines=!0,n.use_xyz=!1;var t=!1;typeof la<"u"&&la.exports?(la.exports=n,t=!0):(typeof define=="function"&&define.amd&&define(n),typeof document<"u"?window.ClipperLib=n:self.ClipperLib=n);var e;if(t){var i="chrome";e="Netscape"}else{var i=navigator.userAgent.toString().toLowerCase();e=navigator.appName}var s={};i.indexOf("chrome")!=-1&&i.indexOf("chromium")==-1?s.chrome=1:s.chrome=0,i.indexOf("chromium")!=-1?s.chromium=1:s.chromium=0,i.indexOf("safari")!=-1&&i.indexOf("chrome")==-1&&i.indexOf("chromium")==-1?s.safari=1:s.safari=0,i.indexOf("firefox")!=-1?s.firefox=1:s.firefox=0,i.indexOf("firefox/17")!=-1?s.firefox17=1:s.firefox17=0,i.indexOf("firefox/15")!=-1?s.firefox15=1:s.firefox15=0,i.indexOf("firefox/3")!=-1?s.firefox3=1:s.firefox3=0,i.indexOf("opera")!=-1?s.opera=1:s.opera=0,i.indexOf("msie 10")!=-1?s.msie10=1:s.msie10=0,i.indexOf("msie 9")!=-1?s.msie9=1:s.msie9=0,i.indexOf("msie 8")!=-1?s.msie8=1:s.msie8=0,i.indexOf("msie 7")!=-1?s.msie7=1:s.msie7=0,i.indexOf("msie ")!=-1?s.msie=1:s.msie=0,n.biginteger_used=null;var o,c=0xdeadbeefcafe,l=(c&16777215)==15715070;function a(r,h,u){n.biginteger_used=1,r!=null&&(typeof r=="number"&&typeof h>"u"?this.fromInt(r):typeof r=="number"?this.fromNumber(r,h,u):h==null&&typeof r!="string"?this.fromString(r,256):this.fromString(r,h))}function f(){return new a(null,void 0,void 0)}function d(r,h,u,g,S,R){for(;--R>=0;){var U=h*this[r++]+u[g]+S;S=Math.floor(U/67108864),u[g++]=U&67108863}return S}function m(r,h,u,g,S,R){for(var U=h&32767,q=h>>15;--R>=0;){var Z=this[r]&32767,nt=this[r++]>>15,yt=q*Z+nt*U;Z=U*Z+((yt&32767)<<15)+u[g]+(S&1073741823),S=(Z>>>30)+(yt>>>15)+q*nt+(S>>>30),u[g++]=Z&1073741823}return S}function p(r,h,u,g,S,R){for(var U=h&16383,q=h>>14;--R>=0;){var Z=this[r]&16383,nt=this[r++]>>14,yt=q*Z+nt*U;Z=U*Z+((yt&16383)<<14)+u[g]+S,S=(Z>>28)+(yt>>14)+q*nt,u[g++]=Z&268435455}return S}l&&e=="Microsoft Internet Explorer"?(a.prototype.am=m,o=30):l&&e!="Netscape"?(a.prototype.am=d,o=26):(a.prototype.am=p,o=28),a.prototype.DB=o,a.prototype.DM=(1<<o)-1,a.prototype.DV=1<<o;var x=52;a.prototype.FV=Math.pow(2,x),a.prototype.F1=x-o,a.prototype.F2=2*o-x;var y="0123456789abcdefghijklmnopqrstuvwxyz",M=new Array,v,_;for(v=48,_=0;_<=9;++_)M[v++]=_;for(v=97,_=10;_<36;++_)M[v++]=_;for(v=65,_=10;_<36;++_)M[v++]=_;function C(r){return y.charAt(r)}function P(r,h){var u=M[r.charCodeAt(h)];return u??-1}function w(r){for(var h=this.t-1;h>=0;--h)r[h]=this[h];r.t=this.t,r.s=this.s}function N(r){this.t=1,this.s=r<0?-1:0,r>0?this[0]=r:r<-1?this[0]=r+this.DV:this.t=0}function A(r){var h=f();return h.fromInt(r),h}function I(r,h){var u;if(h==16)u=4;else if(h==8)u=3;else if(h==256)u=8;else if(h==2)u=1;else if(h==32)u=5;else if(h==4)u=2;else{this.fromRadix(r,h);return}this.t=0,this.s=0;for(var g=r.length,S=!1,R=0;--g>=0;){var U=u==8?r[g]&255:P(r,g);if(U<0){r.charAt(g)=="-"&&(S=!0);continue}S=!1,R==0?this[this.t++]=U:R+u>this.DB?(this[this.t-1]|=(U&(1<<this.DB-R)-1)<<R,this[this.t++]=U>>this.DB-R):this[this.t-1]|=U<<R,R+=u,R>=this.DB&&(R-=this.DB)}u==8&&(r[0]&128)!=0&&(this.s=-1,R>0&&(this[this.t-1]|=(1<<this.DB-R)-1<<R)),this.clamp(),S&&a.ZERO.subTo(this,this)}function E(){for(var r=this.s&this.DM;this.t>0&&this[this.t-1]==r;)--this.t}function O(r){if(this.s<0)return"-"+this.negate().toString(r);var h;if(r==16)h=4;else if(r==8)h=3;else if(r==2)h=1;else if(r==32)h=5;else if(r==4)h=2;else return this.toRadix(r);var u=(1<<h)-1,g,S=!1,R="",U=this.t,q=this.DB-U*this.DB%h;if(U-- >0)for(q<this.DB&&(g=this[U]>>q)>0&&(S=!0,R=C(g));U>=0;)q<h?(g=(this[U]&(1<<q)-1)<<h-q,g|=this[--U]>>(q+=this.DB-h)):(g=this[U]>>(q-=h)&u,q<=0&&(q+=this.DB,--U)),g>0&&(S=!0),S&&(R+=C(g));return S?R:"0"}function k(){var r=f();return a.ZERO.subTo(this,r),r}function D(){return this.s<0?this.negate():this}function H(r){var h=this.s-r.s;if(h!=0)return h;var u=this.t;if(h=u-r.t,h!=0)return this.s<0?-h:h;for(;--u>=0;)if((h=this[u]-r[u])!=0)return h;return 0}function G(r){var h=1,u;return(u=r>>>16)!=0&&(r=u,h+=16),(u=r>>8)!=0&&(r=u,h+=8),(u=r>>4)!=0&&(r=u,h+=4),(u=r>>2)!=0&&(r=u,h+=2),(u=r>>1)!=0&&(r=u,h+=1),h}function z(){return this.t<=0?0:this.DB*(this.t-1)+G(this[this.t-1]^this.s&this.DM)}function W(r,h){var u;for(u=this.t-1;u>=0;--u)h[u+r]=this[u];for(u=r-1;u>=0;--u)h[u]=0;h.t=this.t+r,h.s=this.s}function $(r,h){for(var u=r;u<this.t;++u)h[u-r]=this[u];h.t=Math.max(this.t-r,0),h.s=this.s}function K(r,h){var u=r%this.DB,g=this.DB-u,S=(1<<g)-1,R=Math.floor(r/this.DB),U=this.s<<u&this.DM,q;for(q=this.t-1;q>=0;--q)h[q+R+1]=this[q]>>g|U,U=(this[q]&S)<<u;for(q=R-1;q>=0;--q)h[q]=0;h[R]=U,h.t=this.t+R+1,h.s=this.s,h.clamp()}function ot(r,h){h.s=this.s;var u=Math.floor(r/this.DB);if(u>=this.t){h.t=0;return}var g=r%this.DB,S=this.DB-g,R=(1<<g)-1;h[0]=this[u]>>g;for(var U=u+1;U<this.t;++U)h[U-u-1]|=(this[U]&R)<<S,h[U-u]=this[U]>>g;g>0&&(h[this.t-u-1]|=(this.s&R)<<S),h.t=this.t-u,h.clamp()}function j(r,h){for(var u=0,g=0,S=Math.min(r.t,this.t);u<S;)g+=this[u]-r[u],h[u++]=g&this.DM,g>>=this.DB;if(r.t<this.t){for(g-=r.s;u<this.t;)g+=this[u],h[u++]=g&this.DM,g>>=this.DB;g+=this.s}else{for(g+=this.s;u<r.t;)g-=r[u],h[u++]=g&this.DM,g>>=this.DB;g-=r.s}h.s=g<0?-1:0,g<-1?h[u++]=this.DV+g:g>0&&(h[u++]=g),h.t=u,h.clamp()}function st(r,h){var u=this.abs(),g=r.abs(),S=u.t;for(h.t=S+g.t;--S>=0;)h[S]=0;for(S=0;S<g.t;++S)h[S+u.t]=u.am(0,g[S],h,S,0,u.t);h.s=0,h.clamp(),this.s!=r.s&&a.ZERO.subTo(h,h)}function rt(r){for(var h=this.abs(),u=r.t=2*h.t;--u>=0;)r[u]=0;for(u=0;u<h.t-1;++u){var g=h.am(u,h[u],r,2*u,0,1);(r[u+h.t]+=h.am(u+1,2*h[u],r,2*u+1,g,h.t-u-1))>=h.DV&&(r[u+h.t]-=h.DV,r[u+h.t+1]=1)}r.t>0&&(r[r.t-1]+=h.am(u,h[u],r,2*u,0,1)),r.s=0,r.clamp()}function Tt(r,h,u){var g=r.abs();if(!(g.t<=0)){var S=this.abs();if(S.t<g.t){h?.fromInt(0),u!=null&&this.copyTo(u);return}u==null&&(u=f());var R=f(),U=this.s,q=r.s,Z=this.DB-G(g[g.t-1]);Z>0?(g.lShiftTo(Z,R),S.lShiftTo(Z,u)):(g.copyTo(R),S.copyTo(u));var nt=R.t,yt=R[nt-1];if(yt!=0){var gt=yt*(1<<this.F1)+(nt>1?R[nt-2]>>this.F2:0),Mt=this.FV/gt,Yt=(1<<this.F1)/gt,ie=1<<this.F2,he=u.t,Ie=he-nt,vn=h??f();for(R.dlShiftTo(Ie,vn),u.compareTo(vn)>=0&&(u[u.t++]=1,u.subTo(vn,u)),a.ONE.dlShiftTo(nt,vn),vn.subTo(R,R);R.t<nt;)R[R.t++]=0;for(;--Ie>=0;){var Qn=u[--he]==yt?this.DM:Math.floor(u[he]*Mt+(u[he-1]+ie)*Yt);if((u[he]+=R.am(0,Qn,u,Ie,0,nt))<Qn)for(R.dlShiftTo(Ie,vn),u.subTo(vn,u);u[he]<--Qn;)u.subTo(vn,u)}h!=null&&(u.drShiftTo(nt,h),U!=q&&a.ZERO.subTo(h,h)),u.t=nt,u.clamp(),Z>0&&u.rShiftTo(Z,u),U<0&&a.ZERO.subTo(u,u)}}}function Nt(r){var h=f();return this.abs().divRemTo(r,null,h),this.s<0&&h.compareTo(a.ZERO)>0&&r.subTo(h,h),h}function wt(r){this.m=r}function Vt(r){return r.s<0||r.compareTo(this.m)>=0?r.mod(this.m):r}function Xt(r){return r}function lt(r){r.divRemTo(this.m,null,r)}function mt(r,h,u){r.multiplyTo(h,u),this.reduce(u)}function Ut(r,h){r.squareTo(h),this.reduce(h)}wt.prototype.convert=Vt,wt.prototype.revert=Xt,wt.prototype.reduce=lt,wt.prototype.mulTo=mt,wt.prototype.sqrTo=Ut;function Kt(){if(this.t<1)return 0;var r=this[0];if((r&1)==0)return 0;var h=r&3;return h=h*(2-(r&15)*h)&15,h=h*(2-(r&255)*h)&255,h=h*(2-((r&65535)*h&65535))&65535,h=h*(2-r*h%this.DV)%this.DV,h>0?this.DV-h:-h}function Dt(r){this.m=r,this.mp=r.invDigit(),this.mpl=this.mp&32767,this.mph=this.mp>>15,this.um=(1<<r.DB-15)-1,this.mt2=2*r.t}function ae(r){var h=f();return r.abs().dlShiftTo(this.m.t,h),h.divRemTo(this.m,null,h),r.s<0&&h.compareTo(a.ZERO)>0&&this.m.subTo(h,h),h}function ke(r){var h=f();return r.copyTo(h),this.reduce(h),h}function le(r){for(;r.t<=this.mt2;)r[r.t++]=0;for(var h=0;h<this.m.t;++h){var u=r[h]&32767,g=u*this.mpl+((u*this.mph+(r[h]>>15)*this.mpl&this.um)<<15)&r.DM;for(u=h+this.m.t,r[u]+=this.m.am(0,g,r,h,0,this.m.t);r[u]>=r.DV;)r[u]-=r.DV,r[++u]++}r.clamp(),r.drShiftTo(this.m.t,r),r.compareTo(this.m)>=0&&r.subTo(this.m,r)}function fe(r,h){r.squareTo(h),this.reduce(h)}function Me(r,h,u){r.multiplyTo(h,u),this.reduce(u)}Dt.prototype.convert=ae,Dt.prototype.revert=ke,Dt.prototype.reduce=le,Dt.prototype.mulTo=Me,Dt.prototype.sqrTo=fe;function ce(){return(this.t>0?this[0]&1:this.s)==0}function Pe(r,h){if(r>4294967295||r<1)return a.ONE;var u=f(),g=f(),S=h.convert(this),R=G(r)-1;for(S.copyTo(u);--R>=0;)if(h.sqrTo(u,g),(r&1<<R)>0)h.mulTo(g,S,u);else{var U=u;u=g,g=U}return h.revert(u)}function ze(r,h){var u;return r<256||h.isEven()?u=new wt(h):u=new Dt(h),this.exp(r,u)}a.prototype.copyTo=w,a.prototype.fromInt=N,a.prototype.fromString=I,a.prototype.clamp=E,a.prototype.dlShiftTo=W,a.prototype.drShiftTo=$,a.prototype.lShiftTo=K,a.prototype.rShiftTo=ot,a.prototype.subTo=j,a.prototype.multiplyTo=st,a.prototype.squareTo=rt,a.prototype.divRemTo=Tt,a.prototype.invDigit=Kt,a.prototype.isEven=ce,a.prototype.exp=Pe,a.prototype.toString=O,a.prototype.negate=k,a.prototype.abs=D,a.prototype.compareTo=H,a.prototype.bitLength=z,a.prototype.mod=Nt,a.prototype.modPowInt=ze,a.ZERO=A(0),a.ONE=A(1);function en(){var r=f();return this.copyTo(r),r}function Ce(){if(this.s<0){if(this.t==1)return this[0]-this.DV;if(this.t==0)return-1}else{if(this.t==1)return this[0];if(this.t==0)return 0}return(this[1]&(1<<32-this.DB)-1)<<this.DB|this[0]}function Oe(){return this.t==0?this.s:this[0]<<24>>24}function et(){return this.t==0?this.s:this[0]<<16>>16}function We(r){return Math.floor(Math.LN2*this.DB/Math.log(r))}function ve(){return this.s<0?-1:this.t<=0||this.t==1&&this[0]<=0?0:1}function X(r){if(r==null&&(r=10),this.signum()==0||r<2||r>36)return"0";var h=this.chunkSize(r),u=Math.pow(r,h),g=A(u),S=f(),R=f(),U="";for(this.divRemTo(g,S,R);S.signum()>0;)U=(u+R.intValue()).toString(r).substr(1)+U,S.divRemTo(g,S,R);return R.intValue().toString(r)+U}function L(r,h){this.fromInt(0),h==null&&(h=10);for(var u=this.chunkSize(h),g=Math.pow(h,u),S=!1,R=0,U=0,q=0;q<r.length;++q){var Z=P(r,q);if(Z<0){r.charAt(q)=="-"&&this.signum()==0&&(S=!0);continue}U=h*U+Z,++R>=u&&(this.dMultiply(g),this.dAddOffset(U,0),R=0,U=0)}R>0&&(this.dMultiply(Math.pow(h,R)),this.dAddOffset(U,0)),S&&a.ZERO.subTo(this,this)}function it(r,h,u){if(typeof h=="number")if(r<2)this.fromInt(1);else for(this.fromNumber(r,u),this.testBit(r-1)||this.bitwiseTo(a.ONE.shiftLeft(r-1),kt,this),this.isEven()&&this.dAddOffset(1,0);!this.isProbablePrime(h);)this.dAddOffset(2,0),this.bitLength()>r&&this.subTo(a.ONE.shiftLeft(r-1),this);else{var g=new Array,S=r&7;g.length=(r>>3)+1,h.nextBytes(g),S>0?g[0]&=(1<<S)-1:g[0]=0,this.fromString(g,256)}}function ct(){var r=this.t,h=new Array;h[0]=this.s;var u=this.DB-r*this.DB%8,g,S=0;if(r-- >0)for(u<this.DB&&(g=this[r]>>u)!=(this.s&this.DM)>>u&&(h[S++]=g|this.s<<this.DB-u);r>=0;)u<8?(g=(this[r]&(1<<u)-1)<<8-u,g|=this[--r]>>(u+=this.DB-8)):(g=this[r]>>(u-=8)&255,u<=0&&(u+=this.DB,--r)),(g&128)!=0&&(g|=-256),S==0&&(this.s&128)!=(g&128)&&++S,(S>0||g!=this.s)&&(h[S++]=g);return h}function ft(r){return this.compareTo(r)==0}function At(r){return this.compareTo(r)<0?this:r}function Pt(r){return this.compareTo(r)>0?this:r}function pt(r,h,u){var g,S,R=Math.min(r.t,this.t);for(g=0;g<R;++g)u[g]=h(this[g],r[g]);if(r.t<this.t){for(S=r.s&this.DM,g=R;g<this.t;++g)u[g]=h(this[g],S);u.t=this.t}else{for(S=this.s&this.DM,g=R;g<r.t;++g)u[g]=h(S,r[g]);u.t=r.t}u.s=h(this.s,r.s),u.clamp()}function _t(r,h){return r&h}function Rt(r){var h=f();return this.bitwiseTo(r,_t,h),h}function kt(r,h){return r|h}function Lt(r){var h=f();return this.bitwiseTo(r,kt,h),h}function It(r,h){return r^h}function Ht(r){var h=f();return this.bitwiseTo(r,It,h),h}function $t(r,h){return r&~h}function ne(r){var h=f();return this.bitwiseTo(r,$t,h),h}function tt(){for(var r=f(),h=0;h<this.t;++h)r[h]=this.DM&~this[h];return r.t=this.t,r.s=~this.s,r}function Ct(r){var h=f();return r<0?this.rShiftTo(-r,h):this.lShiftTo(r,h),h}function xt(r){var h=f();return r<0?this.lShiftTo(-r,h):this.rShiftTo(r,h),h}function Y(r){if(r==0)return-1;var h=0;return(r&65535)==0&&(r>>=16,h+=16),(r&255)==0&&(r>>=8,h+=8),(r&15)==0&&(r>>=4,h+=4),(r&3)==0&&(r>>=2,h+=2),(r&1)==0&&++h,h}function Ot(){for(var r=0;r<this.t;++r)if(this[r]!=0)return r*this.DB+Y(this[r]);return this.s<0?this.t*this.DB:-1}function bt(r){for(var h=0;r!=0;)r&=r-1,++h;return h}function zt(){for(var r=0,h=this.s&this.DM,u=0;u<this.t;++u)r+=bt(this[u]^h);return r}function Bt(r){var h=Math.floor(r/this.DB);return h>=this.t?this.s!=0:(this[h]&1<<r%this.DB)!=0}function _e(r,h){var u=a.ONE.shiftLeft(r);return this.bitwiseTo(u,h,u),u}function me(r){return this.changeBit(r,kt)}function Ve(r){return this.changeBit(r,$t)}function yn(r){return this.changeBit(r,It)}function ss(r,h){for(var u=0,g=0,S=Math.min(r.t,this.t);u<S;)g+=this[u]+r[u],h[u++]=g&this.DM,g>>=this.DB;if(r.t<this.t){for(g+=r.s;u<this.t;)g+=this[u],h[u++]=g&this.DM,g>>=this.DB;g+=this.s}else{for(g+=this.s;u<r.t;)g+=r[u],h[u++]=g&this.DM,g>>=this.DB;g+=r.s}h.s=g<0?-1:0,g>0?h[u++]=g:g<-1&&(h[u++]=this.DV+g),h.t=u,h.clamp()}function fi(r){var h=f();return this.addTo(r,h),h}function rs(r){var h=f();return this.subTo(r,h),h}function Ai(r){var h=f();return this.multiplyTo(r,h),h}function Ln(){var r=f();return this.squareTo(r),r}function os(r){var h=f();return this.divRemTo(r,h,null),h}function Ds(r){var h=f();return this.divRemTo(r,null,h),h}function Nn(r){var h=f(),u=f();return this.divRemTo(r,h,u),new Array(h,u)}function as(r){this[this.t]=this.am(0,r-1,this,0,0,this.t),++this.t,this.clamp()}function Ci(r,h){if(r!=0){for(;this.t<=h;)this[this.t++]=0;for(this[h]+=r;this[h]>=this.DV;)this[h]-=this.DV,++h>=this.t&&(this[this.t++]=0),++this[h]}}function zn(){}function un(r){return r}function Os(r,h,u){r.multiplyTo(h,u)}function Pi(r,h){r.squareTo(h)}zn.prototype.convert=un,zn.prototype.revert=un,zn.prototype.mulTo=Os,zn.prototype.sqrTo=Pi;function Se(r){return this.exp(r,new zn)}function ls(r,h,u){var g=Math.min(this.t+r.t,h);for(u.s=0,u.t=g;g>0;)u[--g]=0;var S;for(S=u.t-this.t;g<S;++g)u[g+this.t]=this.am(0,r[g],u,g,0,this.t);for(S=Math.min(r.t,h);g<S;++g)this.am(0,r[g],u,g,0,h-g);u.clamp()}function Ii(r,h,u){--h;var g=u.t=this.t+r.t-h;for(u.s=0;--g>=0;)u[g]=0;for(g=Math.max(h-this.t,0);g<r.t;++g)u[this.t+g-h]=this.am(h-g,r[g],u,0,0,this.t+g-h);u.clamp(),u.drShiftTo(1,u)}function Kn(r){this.r2=f(),this.q3=f(),a.ONE.dlShiftTo(2*r.t,this.r2),this.mu=this.r2.divide(r),this.m=r}function Nr(r){if(r.s<0||r.t>2*this.m.t)return r.mod(this.m);if(r.compareTo(this.m)<0)return r;var h=f();return r.copyTo(h),this.reduce(h),h}function Fs(r){return r}function cs(r){for(r.drShiftTo(this.m.t-1,this.r2),r.t>this.m.t+1&&(r.t=this.m.t+1,r.clamp()),this.mu.multiplyUpperTo(this.r2,this.m.t+1,this.q3),this.m.multiplyLowerTo(this.q3,this.m.t+1,this.r2);r.compareTo(this.r2)<0;)r.dAddOffset(1,this.m.t+1);for(r.subTo(this.r2,r);r.compareTo(this.m)>=0;)r.subTo(this.m,r)}function b(r,h){r.squareTo(h),this.reduce(h)}function T(r,h,u){r.multiplyTo(h,u),this.reduce(u)}Kn.prototype.convert=Nr,Kn.prototype.revert=Fs,Kn.prototype.reduce=cs,Kn.prototype.mulTo=T,Kn.prototype.sqrTo=b;function V(r,h){var u=r.bitLength(),g,S=A(1),R;if(u<=0)return S;u<18?g=1:u<48?g=3:u<144?g=4:u<768?g=5:g=6,u<8?R=new wt(h):h.isEven()?R=new Kn(h):R=new Dt(h);var U=new Array,q=3,Z=g-1,nt=(1<<g)-1;if(U[1]=R.convert(this),g>1){var yt=f();for(R.sqrTo(U[1],yt);q<=nt;)U[q]=f(),R.mulTo(yt,U[q-2],U[q]),q+=2}var gt=r.t-1,Mt,Yt=!0,ie=f(),he;for(u=G(r[gt])-1;gt>=0;){for(u>=Z?Mt=r[gt]>>u-Z&nt:(Mt=(r[gt]&(1<<u+1)-1)<<Z-u,gt>0&&(Mt|=r[gt-1]>>this.DB+u-Z)),q=g;(Mt&1)==0;)Mt>>=1,--q;if((u-=q)<0&&(u+=this.DB,--gt),Yt)U[Mt].copyTo(S),Yt=!1;else{for(;q>1;)R.sqrTo(S,ie),R.sqrTo(ie,S),q-=2;q>0?R.sqrTo(S,ie):(he=S,S=ie,ie=he),R.mulTo(ie,U[Mt],S)}for(;gt>=0&&(r[gt]&1<<u)==0;)R.sqrTo(S,ie),he=S,S=ie,ie=he,--u<0&&(u=this.DB-1,--gt)}return R.revert(S)}function B(r){var h=this.s<0?this.negate():this.clone(),u=r.s<0?r.negate():r.clone();if(h.compareTo(u)<0){var g=h;h=u,u=g}var S=h.getLowestSetBit(),R=u.getLowestSetBit();if(R<0)return h;for(S<R&&(R=S),R>0&&(h.rShiftTo(R,h),u.rShiftTo(R,u));h.signum()>0;)(S=h.getLowestSetBit())>0&&h.rShiftTo(S,h),(S=u.getLowestSetBit())>0&&u.rShiftTo(S,u),h.compareTo(u)>=0?(h.subTo(u,h),h.rShiftTo(1,h)):(u.subTo(h,u),u.rShiftTo(1,u));return R>0&&u.lShiftTo(R,u),u}function F(r){if(r<=0)return 0;var h=this.DV%r,u=this.s<0?r-1:0;if(this.t>0)if(h==0)u=this[0]%r;else for(var g=this.t-1;g>=0;--g)u=(h*u+this[g])%r;return u}function J(r){var h=r.isEven();if(this.isEven()&&h||r.signum()==0)return a.ZERO;for(var u=r.clone(),g=this.clone(),S=A(1),R=A(0),U=A(0),q=A(1);u.signum()!=0;){for(;u.isEven();)u.rShiftTo(1,u),h?((!S.isEven()||!R.isEven())&&(S.addTo(this,S),R.subTo(r,R)),S.rShiftTo(1,S)):R.isEven()||R.subTo(r,R),R.rShiftTo(1,R);for(;g.isEven();)g.rShiftTo(1,g),h?((!U.isEven()||!q.isEven())&&(U.addTo(this,U),q.subTo(r,q)),U.rShiftTo(1,U)):q.isEven()||q.subTo(r,q),q.rShiftTo(1,q);u.compareTo(g)>=0?(u.subTo(g,u),h&&S.subTo(U,S),R.subTo(q,R)):(g.subTo(u,g),h&&U.subTo(S,U),q.subTo(R,q))}if(g.compareTo(a.ONE)!=0)return a.ZERO;if(q.compareTo(r)>=0)return q.subtract(r);if(q.signum()<0)q.addTo(r,q);else return q;return q.signum()<0?q.add(r):q}var ut=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127,131,137,139,149,151,157,163,167,173,179,181,191,193,197,199,211,223,227,229,233,239,241,251,257,263,269,271,277,281,283,293,307,311,313,317,331,337,347,349,353,359,367,373,379,383,389,397,401,409,419,421,431,433,439,443,449,457,461,463,467,479,487,491,499,503,509,521,523,541,547,557,563,569,571,577,587,593,599,601,607,613,617,619,631,641,643,647,653,659,661,673,677,683,691,701,709,719,727,733,739,743,751,757,761,769,773,787,797,809,811,821,823,827,829,839,853,857,859,863,877,881,883,887,907,911,919,929,937,941,947,953,967,971,977,983,991,997],vt=(1<<26)/ut[ut.length-1];function ht(r){var h,u=this.abs();if(u.t==1&&u[0]<=ut[ut.length-1]){for(h=0;h<ut.length;++h)if(u[0]==ut[h])return!0;return!1}if(u.isEven())return!1;for(h=1;h<ut.length;){for(var g=ut[h],S=h+1;S<ut.length&&g<vt;)g*=ut[S++];for(g=u.modInt(g);h<S;)if(g%ut[h++]==0)return!1}return u.millerRabin(r)}function at(r){var h=this.subtract(a.ONE),u=h.getLowestSetBit();if(u<=0)return!1;var g=h.shiftRight(u);r=r+1>>1,r>ut.length&&(r=ut.length);for(var S=f(),R=0;R<r;++R){S.fromInt(ut[Math.floor(Math.random()*ut.length)]);var U=S.modPow(g,this);if(U.compareTo(a.ONE)!=0&&U.compareTo(h)!=0){for(var q=1;q++<u&&U.compareTo(h)!=0;)if(U=U.modPowInt(2,this),U.compareTo(a.ONE)==0)return!1;if(U.compareTo(h)!=0)return!1}}return!0}a.prototype.chunkSize=We,a.prototype.toRadix=X,a.prototype.fromRadix=L,a.prototype.fromNumber=it,a.prototype.bitwiseTo=pt,a.prototype.changeBit=_e,a.prototype.addTo=ss,a.prototype.dMultiply=as,a.prototype.dAddOffset=Ci,a.prototype.multiplyLowerTo=ls,a.prototype.multiplyUpperTo=Ii,a.prototype.modInt=F,a.prototype.millerRabin=at,a.prototype.clone=en,a.prototype.intValue=Ce,a.prototype.byteValue=Oe,a.prototype.shortValue=et,a.prototype.signum=ve,a.prototype.toByteArray=ct,a.prototype.equals=ft,a.prototype.min=At,a.prototype.max=Pt,a.prototype.and=Rt,a.prototype.or=Lt,a.prototype.xor=Ht,a.prototype.andNot=ne,a.prototype.not=tt,a.prototype.shiftLeft=Ct,a.prototype.shiftRight=xt,a.prototype.getLowestSetBit=Ot,a.prototype.bitCount=zt,a.prototype.testBit=Bt,a.prototype.setBit=me,a.prototype.clearBit=Ve,a.prototype.flipBit=yn,a.prototype.add=fi,a.prototype.subtract=rs,a.prototype.multiply=Ai,a.prototype.divide=os,a.prototype.remainder=Ds,a.prototype.divideAndRemainder=Nn,a.prototype.modPow=V,a.prototype.modInverse=J,a.prototype.pow=Se,a.prototype.gcd=B,a.prototype.isProbablePrime=ht,a.prototype.square=Ln;var dt=a;dt.prototype.IsNegative=function(){return this.compareTo(dt.ZERO)==-1},dt.op_Equality=function(r,h){return r.compareTo(h)==0},dt.op_Inequality=function(r,h){return r.compareTo(h)!=0},dt.op_GreaterThan=function(r,h){return r.compareTo(h)>0},dt.op_LessThan=function(r,h){return r.compareTo(h)<0},dt.op_Addition=function(r,h){return new dt(r,void 0,void 0).add(new dt(h,void 0,void 0))},dt.op_Subtraction=function(r,h){return new dt(r,void 0,void 0).subtract(new dt(h,void 0,void 0))},dt.Int128Mul=function(r,h){return new dt(r,void 0,void 0).multiply(new dt(h,void 0,void 0))},dt.op_Division=function(r,h){return r.divide(h)},dt.prototype.ToDouble=function(){return parseFloat(this.toString())};var St=function(r,h){var u;if(typeof Object.getOwnPropertyNames>"u"){for(u in h.prototype)(typeof r.prototype[u]>"u"||r.prototype[u]===Object.prototype[u])&&(r.prototype[u]=h.prototype[u]);for(u in h)typeof r[u]>"u"&&(r[u]=h[u]);r.$baseCtor=h}else{for(var g=Object.getOwnPropertyNames(h.prototype),S=0;S<g.length;S++)typeof Object.getOwnPropertyDescriptor(r.prototype,g[S])>"u"&&Object.defineProperty(r.prototype,g[S],Object.getOwnPropertyDescriptor(h.prototype,g[S]));for(u in h)typeof r[u]>"u"&&(r[u]=h[u]);r.$baseCtor=h}};n.Path=function(){return[]},n.Path.prototype.push=Array.prototype.push,n.Paths=function(){return[]},n.Paths.prototype.push=Array.prototype.push,n.DoublePoint=function(){var r=arguments;this.X=0,this.Y=0,r.length===1?(this.X=r[0].X,this.Y=r[0].Y):r.length===2&&(this.X=r[0],this.Y=r[1])},n.DoublePoint0=function(){this.X=0,this.Y=0},n.DoublePoint0.prototype=n.DoublePoint.prototype,n.DoublePoint1=function(r){this.X=r.X,this.Y=r.Y},n.DoublePoint1.prototype=n.DoublePoint.prototype,n.DoublePoint2=function(r,h){this.X=r,this.Y=h},n.DoublePoint2.prototype=n.DoublePoint.prototype,n.PolyNode=function(){this.m_Parent=null,this.m_polygon=new n.Path,this.m_Index=0,this.m_jointype=0,this.m_endtype=0,this.m_Childs=[],this.IsOpen=!1},n.PolyNode.prototype.IsHoleNode=function(){for(var r=!0,h=this.m_Parent;h!==null;)r=!r,h=h.m_Parent;return r},n.PolyNode.prototype.ChildCount=function(){return this.m_Childs.length},n.PolyNode.prototype.Contour=function(){return this.m_polygon},n.PolyNode.prototype.AddChild=function(r){var h=this.m_Childs.length;this.m_Childs.push(r),r.m_Parent=this,r.m_Index=h},n.PolyNode.prototype.GetNext=function(){return this.m_Childs.length>0?this.m_Childs[0]:this.GetNextSiblingUp()},n.PolyNode.prototype.GetNextSiblingUp=function(){return this.m_Parent===null?null:this.m_Index===this.m_Parent.m_Childs.length-1?this.m_Parent.GetNextSiblingUp():this.m_Parent.m_Childs[this.m_Index+1]},n.PolyNode.prototype.Childs=function(){return this.m_Childs},n.PolyNode.prototype.Parent=function(){return this.m_Parent},n.PolyNode.prototype.IsHole=function(){return this.IsHoleNode()},n.PolyTree=function(){this.m_AllPolys=[],n.PolyNode.call(this)},n.PolyTree.prototype.Clear=function(){for(var r=0,h=this.m_AllPolys.length;r<h;r++)this.m_AllPolys[r]=null;this.m_AllPolys.length=0,this.m_Childs.length=0},n.PolyTree.prototype.GetFirst=function(){return this.m_Childs.length>0?this.m_Childs[0]:null},n.PolyTree.prototype.Total=function(){var r=this.m_AllPolys.length;return r>0&&this.m_Childs[0]!==this.m_AllPolys[0]&&r--,r},St(n.PolyTree,n.PolyNode),n.Math_Abs_Int64=n.Math_Abs_Int32=n.Math_Abs_Double=function(r){return Math.abs(r)},n.Math_Max_Int32_Int32=function(r,h){return Math.max(r,h)},s.msie||s.opera||s.safari?n.Cast_Int32=function(r){return r|0}:n.Cast_Int32=function(r){return~~r},typeof Number.toInteger>"u"&&(Number.toInteger=null),s.chrome?n.Cast_Int64=function(r){return r<-2147483648||r>2147483647?r<0?Math.ceil(r):Math.floor(r):~~r}:s.firefox&&typeof Number.toInteger=="function"?n.Cast_Int64=function(r){return Number.toInteger(r)}:s.msie7||s.msie8?n.Cast_Int64=function(r){return parseInt(r,10)}:s.msie?n.Cast_Int64=function(r){return r<-2147483648||r>2147483647?r<0?Math.ceil(r):Math.floor(r):r|0}:n.Cast_Int64=function(r){return r<0?Math.ceil(r):Math.floor(r)},n.Clear=function(r){r.length=0},n.PI=3.141592653589793,n.PI2=2*3.141592653589793,n.IntPoint=function(){var r=arguments,h=r.length;if(this.X=0,this.Y=0,n.use_xyz)if(this.Z=0,h===3)this.X=r[0],this.Y=r[1],this.Z=r[2];else if(h===2)this.X=r[0],this.Y=r[1],this.Z=0;else if(h===1)if(r[0]instanceof n.DoublePoint){var u=r[0];this.X=n.Clipper.Round(u.X),this.Y=n.Clipper.Round(u.Y),this.Z=0}else{var g=r[0];typeof g.Z>"u"&&(g.Z=0),this.X=g.X,this.Y=g.Y,this.Z=g.Z}else this.X=0,this.Y=0,this.Z=0;else if(h===2)this.X=r[0],this.Y=r[1];else if(h===1)if(r[0]instanceof n.DoublePoint){var u=r[0];this.X=n.Clipper.Round(u.X),this.Y=n.Clipper.Round(u.Y)}else{var g=r[0];this.X=g.X,this.Y=g.Y}else this.X=0,this.Y=0},n.IntPoint.op_Equality=function(r,h){return r.X===h.X&&r.Y===h.Y},n.IntPoint.op_Inequality=function(r,h){return r.X!==h.X||r.Y!==h.Y},n.IntPoint0=function(){this.X=0,this.Y=0,n.use_xyz&&(this.Z=0)},n.IntPoint0.prototype=n.IntPoint.prototype,n.IntPoint1=function(r){this.X=r.X,this.Y=r.Y,n.use_xyz&&(typeof r.Z>"u"?this.Z=0:this.Z=r.Z)},n.IntPoint1.prototype=n.IntPoint.prototype,n.IntPoint1dp=function(r){this.X=n.Clipper.Round(r.X),this.Y=n.Clipper.Round(r.Y),n.use_xyz&&(this.Z=0)},n.IntPoint1dp.prototype=n.IntPoint.prototype,n.IntPoint2=function(r,h,u){this.X=r,this.Y=h,n.use_xyz&&(typeof u>"u"?this.Z=0:this.Z=u)},n.IntPoint2.prototype=n.IntPoint.prototype,n.IntRect=function(){var r=arguments,h=r.length;if(h===4)this.left=r[0],this.top=r[1],this.right=r[2],this.bottom=r[3];else if(h===1){var u=r[0];this.left=u.left,this.top=u.top,this.right=u.right,this.bottom=u.bottom}else this.left=0,this.top=0,this.right=0,this.bottom=0},n.IntRect0=function(){this.left=0,this.top=0,this.right=0,this.bottom=0},n.IntRect0.prototype=n.IntRect.prototype,n.IntRect1=function(r){this.left=r.left,this.top=r.top,this.right=r.right,this.bottom=r.bottom},n.IntRect1.prototype=n.IntRect.prototype,n.IntRect4=function(r,h,u,g){this.left=r,this.top=h,this.right=u,this.bottom=g},n.IntRect4.prototype=n.IntRect.prototype,n.ClipType={ctIntersection:0,ctUnion:1,ctDifference:2,ctXor:3},n.PolyType={ptSubject:0,ptClip:1},n.PolyFillType={pftEvenOdd:0,pftNonZero:1,pftPositive:2,pftNegative:3},n.JoinType={jtSquare:0,jtRound:1,jtMiter:2},n.EndType={etOpenSquare:0,etOpenRound:1,etOpenButt:2,etClosedLine:3,etClosedPolygon:4},n.EdgeSide={esLeft:0,esRight:1},n.Direction={dRightToLeft:0,dLeftToRight:1},n.TEdge=function(){this.Bot=new n.IntPoint0,this.Curr=new n.IntPoint0,this.Top=new n.IntPoint0,this.Delta=new n.IntPoint0,this.Dx=0,this.PolyTyp=n.PolyType.ptSubject,this.Side=n.EdgeSide.esLeft,this.WindDelta=0,this.WindCnt=0,this.WindCnt2=0,this.OutIdx=0,this.Next=null,this.Prev=null,this.NextInLML=null,this.NextInAEL=null,this.PrevInAEL=null,this.NextInSEL=null,this.PrevInSEL=null},n.IntersectNode=function(){this.Edge1=null,this.Edge2=null,this.Pt=new n.IntPoint0},n.MyIntersectNodeSort=function(){},n.MyIntersectNodeSort.Compare=function(r,h){var u=h.Pt.Y-r.Pt.Y;return u>0?1:u<0?-1:0},n.LocalMinima=function(){this.Y=0,this.LeftBound=null,this.RightBound=null,this.Next=null},n.Scanbeam=function(){this.Y=0,this.Next=null},n.Maxima=function(){this.X=0,this.Next=null,this.Prev=null},n.OutRec=function(){this.Idx=0,this.IsHole=!1,this.IsOpen=!1,this.FirstLeft=null,this.Pts=null,this.BottomPt=null,this.PolyNode=null},n.OutPt=function(){this.Idx=0,this.Pt=new n.IntPoint0,this.Next=null,this.Prev=null},n.Join=function(){this.OutPt1=null,this.OutPt2=null,this.OffPt=new n.IntPoint0},n.ClipperBase=function(){this.m_MinimaList=null,this.m_CurrentLM=null,this.m_edges=new Array,this.m_UseFullRange=!1,this.m_HasOpenPaths=!1,this.PreserveCollinear=!1,this.m_Scanbeam=null,this.m_PolyOuts=null,this.m_ActiveEdges=null},n.ClipperBase.horizontal=-9007199254740992,n.ClipperBase.Skip=-2,n.ClipperBase.Unassigned=-1,n.ClipperBase.tolerance=1e-20,n.ClipperBase.loRange=47453132,n.ClipperBase.hiRange=0xfffffffffffff,n.ClipperBase.near_zero=function(r){return r>-n.ClipperBase.tolerance&&r<n.ClipperBase.tolerance},n.ClipperBase.IsHorizontal=function(r){return r.Delta.Y===0},n.ClipperBase.prototype.PointIsVertex=function(r,h){var u=h;do{if(n.IntPoint.op_Equality(u.Pt,r))return!0;u=u.Next}while(u!==h);return!1},n.ClipperBase.prototype.PointOnLineSegment=function(r,h,u,g){return g?r.X===h.X&&r.Y===h.Y||r.X===u.X&&r.Y===u.Y||r.X>h.X==r.X<u.X&&r.Y>h.Y==r.Y<u.Y&&dt.op_Equality(dt.Int128Mul(r.X-h.X,u.Y-h.Y),dt.Int128Mul(u.X-h.X,r.Y-h.Y)):r.X===h.X&&r.Y===h.Y||r.X===u.X&&r.Y===u.Y||r.X>h.X==r.X<u.X&&r.Y>h.Y==r.Y<u.Y&&(r.X-h.X)*(u.Y-h.Y)===(u.X-h.X)*(r.Y-h.Y)},n.ClipperBase.prototype.PointOnPolygon=function(r,h,u){for(var g=h;;){if(this.PointOnLineSegment(r,g.Pt,g.Next.Pt,u))return!0;if(g=g.Next,g===h)break}return!1},n.ClipperBase.prototype.SlopesEqual=n.ClipperBase.SlopesEqual=function(){var r=arguments,h=r.length,u,g,S,R,U,q,Z;return h===3?(u=r[0],g=r[1],Z=r[2],Z?dt.op_Equality(dt.Int128Mul(u.Delta.Y,g.Delta.X),dt.Int128Mul(u.Delta.X,g.Delta.Y)):n.Cast_Int64(u.Delta.Y*g.Delta.X)===n.Cast_Int64(u.Delta.X*g.Delta.Y)):h===4?(S=r[0],R=r[1],U=r[2],Z=r[3],Z?dt.op_Equality(dt.Int128Mul(S.Y-R.Y,R.X-U.X),dt.Int128Mul(S.X-R.X,R.Y-U.Y)):n.Cast_Int64((S.Y-R.Y)*(R.X-U.X))-n.Cast_Int64((S.X-R.X)*(R.Y-U.Y))===0):(S=r[0],R=r[1],U=r[2],q=r[3],Z=r[4],Z?dt.op_Equality(dt.Int128Mul(S.Y-R.Y,U.X-q.X),dt.Int128Mul(S.X-R.X,U.Y-q.Y)):n.Cast_Int64((S.Y-R.Y)*(U.X-q.X))-n.Cast_Int64((S.X-R.X)*(U.Y-q.Y))===0)},n.ClipperBase.SlopesEqual3=function(r,h,u){return u?dt.op_Equality(dt.Int128Mul(r.Delta.Y,h.Delta.X),dt.Int128Mul(r.Delta.X,h.Delta.Y)):n.Cast_Int64(r.Delta.Y*h.Delta.X)===n.Cast_Int64(r.Delta.X*h.Delta.Y)},n.ClipperBase.SlopesEqual4=function(r,h,u,g){return g?dt.op_Equality(dt.Int128Mul(r.Y-h.Y,h.X-u.X),dt.Int128Mul(r.X-h.X,h.Y-u.Y)):n.Cast_Int64((r.Y-h.Y)*(h.X-u.X))-n.Cast_Int64((r.X-h.X)*(h.Y-u.Y))===0},n.ClipperBase.SlopesEqual5=function(r,h,u,g,S){return S?dt.op_Equality(dt.Int128Mul(r.Y-h.Y,u.X-g.X),dt.Int128Mul(r.X-h.X,u.Y-g.Y)):n.Cast_Int64((r.Y-h.Y)*(u.X-g.X))-n.Cast_Int64((r.X-h.X)*(u.Y-g.Y))===0},n.ClipperBase.prototype.Clear=function(){this.DisposeLocalMinimaList();for(var r=0,h=this.m_edges.length;r<h;++r){for(var u=0,g=this.m_edges[r].length;u<g;++u)this.m_edges[r][u]=null;n.Clear(this.m_edges[r])}n.Clear(this.m_edges),this.m_UseFullRange=!1,this.m_HasOpenPaths=!1},n.ClipperBase.prototype.DisposeLocalMinimaList=function(){for(;this.m_MinimaList!==null;){var r=this.m_MinimaList.Next;this.m_MinimaList=null,this.m_MinimaList=r}this.m_CurrentLM=null},n.ClipperBase.prototype.RangeTest=function(r,h){h.Value?(r.X>n.ClipperBase.hiRange||r.Y>n.ClipperBase.hiRange||-r.X>n.ClipperBase.hiRange||-r.Y>n.ClipperBase.hiRange)&&n.Error("Coordinate outside allowed range in RangeTest()."):(r.X>n.ClipperBase.loRange||r.Y>n.ClipperBase.loRange||-r.X>n.ClipperBase.loRange||-r.Y>n.ClipperBase.loRange)&&(h.Value=!0,this.RangeTest(r,h))},n.ClipperBase.prototype.InitEdge=function(r,h,u,g){r.Next=h,r.Prev=u,r.Curr.X=g.X,r.Curr.Y=g.Y,n.use_xyz&&(r.Curr.Z=g.Z),r.OutIdx=-1},n.ClipperBase.prototype.InitEdge2=function(r,h){r.Curr.Y>=r.Next.Curr.Y?(r.Bot.X=r.Curr.X,r.Bot.Y=r.Curr.Y,n.use_xyz&&(r.Bot.Z=r.Curr.Z),r.Top.X=r.Next.Curr.X,r.Top.Y=r.Next.Curr.Y,n.use_xyz&&(r.Top.Z=r.Next.Curr.Z)):(r.Top.X=r.Curr.X,r.Top.Y=r.Curr.Y,n.use_xyz&&(r.Top.Z=r.Curr.Z),r.Bot.X=r.Next.Curr.X,r.Bot.Y=r.Next.Curr.Y,n.use_xyz&&(r.Bot.Z=r.Next.Curr.Z)),this.SetDx(r),r.PolyTyp=h},n.ClipperBase.prototype.FindNextLocMin=function(r){for(var h;;){for(;n.IntPoint.op_Inequality(r.Bot,r.Prev.Bot)||n.IntPoint.op_Equality(r.Curr,r.Top);)r=r.Next;if(r.Dx!==n.ClipperBase.horizontal&&r.Prev.Dx!==n.ClipperBase.horizontal)break;for(;r.Prev.Dx===n.ClipperBase.horizontal;)r=r.Prev;for(h=r;r.Dx===n.ClipperBase.horizontal;)r=r.Next;if(r.Top.Y!==r.Prev.Bot.Y){h.Prev.Bot.X<r.Bot.X&&(r=h);break}}return r},n.ClipperBase.prototype.ProcessBound=function(r,h){var u,g=r,S;if(g.OutIdx===n.ClipperBase.Skip){if(r=g,h){for(;r.Top.Y===r.Next.Bot.Y;)r=r.Next;for(;r!==g&&r.Dx===n.ClipperBase.horizontal;)r=r.Prev}else{for(;r.Top.Y===r.Prev.Bot.Y;)r=r.Prev;for(;r!==g&&r.Dx===n.ClipperBase.horizontal;)r=r.Next}if(r===g)h?g=r.Next:g=r.Prev;else{h?r=g.Next:r=g.Prev;var R=new n.LocalMinima;R.Next=null,R.Y=r.Bot.Y,R.LeftBound=null,R.RightBound=r,r.WindDelta=0,g=this.ProcessBound(r,h),this.InsertLocalMinima(R)}return g}if(r.Dx===n.ClipperBase.horizontal&&(h?u=r.Prev:u=r.Next,u.Dx===n.ClipperBase.horizontal?u.Bot.X!==r.Bot.X&&u.Top.X!==r.Bot.X&&this.ReverseHorizontal(r):u.Bot.X!==r.Bot.X&&this.ReverseHorizontal(r)),u=r,h){for(;g.Top.Y===g.Next.Bot.Y&&g.Next.OutIdx!==n.ClipperBase.Skip;)g=g.Next;if(g.Dx===n.ClipperBase.horizontal&&g.Next.OutIdx!==n.ClipperBase.Skip){for(S=g;S.Prev.Dx===n.ClipperBase.horizontal;)S=S.Prev;S.Prev.Top.X>g.Next.Top.X&&(g=S.Prev)}for(;r!==g;)r.NextInLML=r.Next,r.Dx===n.ClipperBase.horizontal&&r!==u&&r.Bot.X!==r.Prev.Top.X&&this.ReverseHorizontal(r),r=r.Next;r.Dx===n.ClipperBase.horizontal&&r!==u&&r.Bot.X!==r.Prev.Top.X&&this.ReverseHorizontal(r),g=g.Next}else{for(;g.Top.Y===g.Prev.Bot.Y&&g.Prev.OutIdx!==n.ClipperBase.Skip;)g=g.Prev;if(g.Dx===n.ClipperBase.horizontal&&g.Prev.OutIdx!==n.ClipperBase.Skip){for(S=g;S.Next.Dx===n.ClipperBase.horizontal;)S=S.Next;(S.Next.Top.X===g.Prev.Top.X||S.Next.Top.X>g.Prev.Top.X)&&(g=S.Next)}for(;r!==g;)r.NextInLML=r.Prev,r.Dx===n.ClipperBase.horizontal&&r!==u&&r.Bot.X!==r.Next.Top.X&&this.ReverseHorizontal(r),r=r.Prev;r.Dx===n.ClipperBase.horizontal&&r!==u&&r.Bot.X!==r.Next.Top.X&&this.ReverseHorizontal(r),g=g.Prev}return g},n.ClipperBase.prototype.AddPath=function(r,h,u){n.use_lines?!u&&h===n.PolyType.ptClip&&n.Error("AddPath: Open paths must be subject."):u||n.Error("AddPath: Open paths have been disabled.");var g=r.length-1;if(u)for(;g>0&&n.IntPoint.op_Equality(r[g],r[0]);)--g;for(;g>0&&n.IntPoint.op_Equality(r[g],r[g-1]);)--g;if(u&&g<2||!u&&g<1)return!1;for(var S=new Array,R=0;R<=g;R++)S.push(new n.TEdge);var U=!0;S[1].Curr.X=r[1].X,S[1].Curr.Y=r[1].Y,n.use_xyz&&(S[1].Curr.Z=r[1].Z);var q={Value:this.m_UseFullRange};this.RangeTest(r[0],q),this.m_UseFullRange=q.Value,q.Value=this.m_UseFullRange,this.RangeTest(r[g],q),this.m_UseFullRange=q.Value,this.InitEdge(S[0],S[1],S[g],r[0]),this.InitEdge(S[g],S[0],S[g-1],r[g]);for(var R=g-1;R>=1;--R)q.Value=this.m_UseFullRange,this.RangeTest(r[R],q),this.m_UseFullRange=q.Value,this.InitEdge(S[R],S[R+1],S[R-1],r[R]);for(var Z=S[0],nt=Z,yt=Z;;){if(nt.Curr===nt.Next.Curr&&(u||nt.Next!==Z)){if(nt===nt.Next)break;nt===Z&&(Z=nt.Next),nt=this.RemoveEdge(nt),yt=nt;continue}if(nt.Prev===nt.Next)break;if(u&&n.ClipperBase.SlopesEqual4(nt.Prev.Curr,nt.Curr,nt.Next.Curr,this.m_UseFullRange)&&(!this.PreserveCollinear||!this.Pt2IsBetweenPt1AndPt3(nt.Prev.Curr,nt.Curr,nt.Next.Curr))){nt===Z&&(Z=nt.Next),nt=this.RemoveEdge(nt),nt=nt.Prev,yt=nt;continue}if(nt=nt.Next,nt===yt||!u&&nt.Next===Z)break}if(!u&&nt===nt.Next||u&&nt.Prev===nt.Next)return!1;u||(this.m_HasOpenPaths=!0,Z.Prev.OutIdx=n.ClipperBase.Skip),nt=Z;do this.InitEdge2(nt,h),nt=nt.Next,U&&nt.Curr.Y!==Z.Curr.Y&&(U=!1);while(nt!==Z);if(U){if(u)return!1;nt.Prev.OutIdx=n.ClipperBase.Skip;var gt=new n.LocalMinima;for(gt.Next=null,gt.Y=nt.Bot.Y,gt.LeftBound=null,gt.RightBound=nt,gt.RightBound.Side=n.EdgeSide.esRight,gt.RightBound.WindDelta=0;nt.Bot.X!==nt.Prev.Top.X&&this.ReverseHorizontal(nt),nt.Next.OutIdx!==n.ClipperBase.Skip;)nt.NextInLML=nt.Next,nt=nt.Next;return this.InsertLocalMinima(gt),this.m_edges.push(S),!0}this.m_edges.push(S);var Mt,Yt=null;for(n.IntPoint.op_Equality(nt.Prev.Bot,nt.Prev.Top)&&(nt=nt.Next);nt=this.FindNextLocMin(nt),nt!==Yt;){Yt===null&&(Yt=nt);var gt=new n.LocalMinima;gt.Next=null,gt.Y=nt.Bot.Y,nt.Dx<nt.Prev.Dx?(gt.LeftBound=nt.Prev,gt.RightBound=nt,Mt=!1):(gt.LeftBound=nt,gt.RightBound=nt.Prev,Mt=!0),gt.LeftBound.Side=n.EdgeSide.esLeft,gt.RightBound.Side=n.EdgeSide.esRight,u?gt.LeftBound.Next===gt.RightBound?gt.LeftBound.WindDelta=-1:gt.LeftBound.WindDelta=1:gt.LeftBound.WindDelta=0,gt.RightBound.WindDelta=-gt.LeftBound.WindDelta,nt=this.ProcessBound(gt.LeftBound,Mt),nt.OutIdx===n.ClipperBase.Skip&&(nt=this.ProcessBound(nt,Mt));var ie=this.ProcessBound(gt.RightBound,!Mt);ie.OutIdx===n.ClipperBase.Skip&&(ie=this.ProcessBound(ie,!Mt)),gt.LeftBound.OutIdx===n.ClipperBase.Skip?gt.LeftBound=null:gt.RightBound.OutIdx===n.ClipperBase.Skip&&(gt.RightBound=null),this.InsertLocalMinima(gt),Mt||(nt=ie)}return!0},n.ClipperBase.prototype.AddPaths=function(r,h,u){for(var g=!1,S=0,R=r.length;S<R;++S)this.AddPath(r[S],h,u)&&(g=!0);return g},n.ClipperBase.prototype.Pt2IsBetweenPt1AndPt3=function(r,h,u){return n.IntPoint.op_Equality(r,u)||n.IntPoint.op_Equality(r,h)||n.IntPoint.op_Equality(u,h)?!1:r.X!==u.X?h.X>r.X==h.X<u.X:h.Y>r.Y==h.Y<u.Y},n.ClipperBase.prototype.RemoveEdge=function(r){r.Prev.Next=r.Next,r.Next.Prev=r.Prev;var h=r.Next;return r.Prev=null,h},n.ClipperBase.prototype.SetDx=function(r){r.Delta.X=r.Top.X-r.Bot.X,r.Delta.Y=r.Top.Y-r.Bot.Y,r.Delta.Y===0?r.Dx=n.ClipperBase.horizontal:r.Dx=r.Delta.X/r.Delta.Y},n.ClipperBase.prototype.InsertLocalMinima=function(r){if(this.m_MinimaList===null)this.m_MinimaList=r;else if(r.Y>=this.m_MinimaList.Y)r.Next=this.m_MinimaList,this.m_MinimaList=r;else{for(var h=this.m_MinimaList;h.Next!==null&&r.Y<h.Next.Y;)h=h.Next;r.Next=h.Next,h.Next=r}},n.ClipperBase.prototype.PopLocalMinima=function(r,h){return h.v=this.m_CurrentLM,this.m_CurrentLM!==null&&this.m_CurrentLM.Y===r?(this.m_CurrentLM=this.m_CurrentLM.Next,!0):!1},n.ClipperBase.prototype.ReverseHorizontal=function(r){var h=r.Top.X;r.Top.X=r.Bot.X,r.Bot.X=h,n.use_xyz&&(h=r.Top.Z,r.Top.Z=r.Bot.Z,r.Bot.Z=h)},n.ClipperBase.prototype.Reset=function(){if(this.m_CurrentLM=this.m_MinimaList,this.m_CurrentLM!==null){this.m_Scanbeam=null;for(var r=this.m_MinimaList;r!==null;){this.InsertScanbeam(r.Y);var h=r.LeftBound;h!==null&&(h.Curr.X=h.Bot.X,h.Curr.Y=h.Bot.Y,n.use_xyz&&(h.Curr.Z=h.Bot.Z),h.OutIdx=n.ClipperBase.Unassigned),h=r.RightBound,h!==null&&(h.Curr.X=h.Bot.X,h.Curr.Y=h.Bot.Y,n.use_xyz&&(h.Curr.Z=h.Bot.Z),h.OutIdx=n.ClipperBase.Unassigned),r=r.Next}this.m_ActiveEdges=null}},n.ClipperBase.prototype.InsertScanbeam=function(r){if(this.m_Scanbeam===null)this.m_Scanbeam=new n.Scanbeam,this.m_Scanbeam.Next=null,this.m_Scanbeam.Y=r;else if(r>this.m_Scanbeam.Y){var h=new n.Scanbeam;h.Y=r,h.Next=this.m_Scanbeam,this.m_Scanbeam=h}else{for(var u=this.m_Scanbeam;u.Next!==null&&r<=u.Next.Y;)u=u.Next;if(r===u.Y)return;var g=new n.Scanbeam;g.Y=r,g.Next=u.Next,u.Next=g}},n.ClipperBase.prototype.PopScanbeam=function(r){return this.m_Scanbeam===null?(r.v=0,!1):(r.v=this.m_Scanbeam.Y,this.m_Scanbeam=this.m_Scanbeam.Next,!0)},n.ClipperBase.prototype.LocalMinimaPending=function(){return this.m_CurrentLM!==null},n.ClipperBase.prototype.CreateOutRec=function(){var r=new n.OutRec;return r.Idx=n.ClipperBase.Unassigned,r.IsHole=!1,r.IsOpen=!1,r.FirstLeft=null,r.Pts=null,r.BottomPt=null,r.PolyNode=null,this.m_PolyOuts.push(r),r.Idx=this.m_PolyOuts.length-1,r},n.ClipperBase.prototype.DisposeOutRec=function(r){var h=this.m_PolyOuts[r];h.Pts=null,h=null,this.m_PolyOuts[r]=null},n.ClipperBase.prototype.UpdateEdgeIntoAEL=function(r){r.NextInLML===null&&n.Error("UpdateEdgeIntoAEL: invalid call");var h=r.PrevInAEL,u=r.NextInAEL;return r.NextInLML.OutIdx=r.OutIdx,h!==null?h.NextInAEL=r.NextInLML:this.m_ActiveEdges=r.NextInLML,u!==null&&(u.PrevInAEL=r.NextInLML),r.NextInLML.Side=r.Side,r.NextInLML.WindDelta=r.WindDelta,r.NextInLML.WindCnt=r.WindCnt,r.NextInLML.WindCnt2=r.WindCnt2,r=r.NextInLML,r.Curr.X=r.Bot.X,r.Curr.Y=r.Bot.Y,r.PrevInAEL=h,r.NextInAEL=u,n.ClipperBase.IsHorizontal(r)||this.InsertScanbeam(r.Top.Y),r},n.ClipperBase.prototype.SwapPositionsInAEL=function(r,h){if(!(r.NextInAEL===r.PrevInAEL||h.NextInAEL===h.PrevInAEL)){if(r.NextInAEL===h){var u=h.NextInAEL;u!==null&&(u.PrevInAEL=r);var g=r.PrevInAEL;g!==null&&(g.NextInAEL=h),h.PrevInAEL=g,h.NextInAEL=r,r.PrevInAEL=h,r.NextInAEL=u}else if(h.NextInAEL===r){var S=r.NextInAEL;S!==null&&(S.PrevInAEL=h);var R=h.PrevInAEL;R!==null&&(R.NextInAEL=r),r.PrevInAEL=R,r.NextInAEL=h,h.PrevInAEL=r,h.NextInAEL=S}else{var U=r.NextInAEL,q=r.PrevInAEL;r.NextInAEL=h.NextInAEL,r.NextInAEL!==null&&(r.NextInAEL.PrevInAEL=r),r.PrevInAEL=h.PrevInAEL,r.PrevInAEL!==null&&(r.PrevInAEL.NextInAEL=r),h.NextInAEL=U,h.NextInAEL!==null&&(h.NextInAEL.PrevInAEL=h),h.PrevInAEL=q,h.PrevInAEL!==null&&(h.PrevInAEL.NextInAEL=h)}r.PrevInAEL===null?this.m_ActiveEdges=r:h.PrevInAEL===null&&(this.m_ActiveEdges=h)}},n.ClipperBase.prototype.DeleteFromAEL=function(r){var h=r.PrevInAEL,u=r.NextInAEL;h===null&&u===null&&r!==this.m_ActiveEdges||(h!==null?h.NextInAEL=u:this.m_ActiveEdges=u,u!==null&&(u.PrevInAEL=h),r.NextInAEL=null,r.PrevInAEL=null)},n.Clipper=function(r){typeof r>"u"&&(r=0),this.m_PolyOuts=null,this.m_ClipType=n.ClipType.ctIntersection,this.m_Scanbeam=null,this.m_Maxima=null,this.m_ActiveEdges=null,this.m_SortedEdges=null,this.m_IntersectList=null,this.m_IntersectNodeComparer=null,this.m_ExecuteLocked=!1,this.m_ClipFillType=n.PolyFillType.pftEvenOdd,this.m_SubjFillType=n.PolyFillType.pftEvenOdd,this.m_Joins=null,this.m_GhostJoins=null,this.m_UsingPolyTree=!1,this.ReverseSolution=!1,this.StrictlySimple=!1,n.ClipperBase.call(this),this.m_Scanbeam=null,this.m_Maxima=null,this.m_ActiveEdges=null,this.m_SortedEdges=null,this.m_IntersectList=new Array,this.m_IntersectNodeComparer=n.MyIntersectNodeSort.Compare,this.m_ExecuteLocked=!1,this.m_UsingPolyTree=!1,this.m_PolyOuts=new Array,this.m_Joins=new Array,this.m_GhostJoins=new Array,this.ReverseSolution=(1&r)!==0,this.StrictlySimple=(2&r)!==0,this.PreserveCollinear=(4&r)!==0,n.use_xyz&&(this.ZFillFunction=null)},n.Clipper.ioReverseSolution=1,n.Clipper.ioStrictlySimple=2,n.Clipper.ioPreserveCollinear=4,n.Clipper.prototype.Clear=function(){this.m_edges.length!==0&&(this.DisposeAllPolyPts(),n.ClipperBase.prototype.Clear.call(this))},n.Clipper.prototype.InsertMaxima=function(r){var h=new n.Maxima;if(h.X=r,this.m_Maxima===null)this.m_Maxima=h,this.m_Maxima.Next=null,this.m_Maxima.Prev=null;else if(r<this.m_Maxima.X)h.Next=this.m_Maxima,h.Prev=null,this.m_Maxima=h;else{for(var u=this.m_Maxima;u.Next!==null&&r>=u.Next.X;)u=u.Next;if(r===u.X)return;h.Next=u.Next,h.Prev=u,u.Next!==null&&(u.Next.Prev=h),u.Next=h}},n.Clipper.prototype.Execute=function(){var r=arguments,h=r.length,u=r[1]instanceof n.PolyTree;if(h===4&&!u){var g=r[0],S=r[1],R=r[2],U=r[3];if(this.m_ExecuteLocked)return!1;this.m_HasOpenPaths&&n.Error("Error: PolyTree struct is needed for open path clipping."),this.m_ExecuteLocked=!0,n.Clear(S),this.m_SubjFillType=R,this.m_ClipFillType=U,this.m_ClipType=g,this.m_UsingPolyTree=!1;try{var q=this.ExecuteInternal();q&&this.BuildResult(S)}finally{this.DisposeAllPolyPts(),this.m_ExecuteLocked=!1}return q}else if(h===4&&u){var g=r[0],Z=r[1],R=r[2],U=r[3];if(this.m_ExecuteLocked)return!1;this.m_ExecuteLocked=!0,this.m_SubjFillType=R,this.m_ClipFillType=U,this.m_ClipType=g,this.m_UsingPolyTree=!0;try{var q=this.ExecuteInternal();q&&this.BuildResult2(Z)}finally{this.DisposeAllPolyPts(),this.m_ExecuteLocked=!1}return q}else if(h===2&&!u){var g=r[0],S=r[1];return this.Execute(g,S,n.PolyFillType.pftEvenOdd,n.PolyFillType.pftEvenOdd)}else if(h===2&&u){var g=r[0],Z=r[1];return this.Execute(g,Z,n.PolyFillType.pftEvenOdd,n.PolyFillType.pftEvenOdd)}},n.Clipper.prototype.FixHoleLinkage=function(r){if(!(r.FirstLeft===null||r.IsHole!==r.FirstLeft.IsHole&&r.FirstLeft.Pts!==null)){for(var h=r.FirstLeft;h!==null&&(h.IsHole===r.IsHole||h.Pts===null);)h=h.FirstLeft;r.FirstLeft=h}},n.Clipper.prototype.ExecuteInternal=function(){try{this.Reset(),this.m_SortedEdges=null,this.m_Maxima=null;var r={},h={};if(!this.PopScanbeam(r))return!1;for(this.InsertLocalMinimaIntoAEL(r.v);this.PopScanbeam(h)||this.LocalMinimaPending();){if(this.ProcessHorizontals(),this.m_GhostJoins.length=0,!this.ProcessIntersections(h.v))return!1;this.ProcessEdgesAtTopOfScanbeam(h.v),r.v=h.v,this.InsertLocalMinimaIntoAEL(r.v)}var u,g,S;for(g=0,S=this.m_PolyOuts.length;g<S;g++)u=this.m_PolyOuts[g],!(u.Pts===null||u.IsOpen)&&(u.IsHole^this.ReverseSolution)==this.Area$1(u)>0&&this.ReversePolyPtLinks(u.Pts);for(this.JoinCommonEdges(),g=0,S=this.m_PolyOuts.length;g<S;g++)u=this.m_PolyOuts[g],u.Pts!==null&&(u.IsOpen?this.FixupOutPolyline(u):this.FixupOutPolygon(u));return this.StrictlySimple&&this.DoSimplePolygons(),!0}finally{this.m_Joins.length=0,this.m_GhostJoins.length=0}},n.Clipper.prototype.DisposeAllPolyPts=function(){for(var r=0,h=this.m_PolyOuts.length;r<h;++r)this.DisposeOutRec(r);n.Clear(this.m_PolyOuts)},n.Clipper.prototype.AddJoin=function(r,h,u){var g=new n.Join;g.OutPt1=r,g.OutPt2=h,g.OffPt.X=u.X,g.OffPt.Y=u.Y,n.use_xyz&&(g.OffPt.Z=u.Z),this.m_Joins.push(g)},n.Clipper.prototype.AddGhostJoin=function(r,h){var u=new n.Join;u.OutPt1=r,u.OffPt.X=h.X,u.OffPt.Y=h.Y,n.use_xyz&&(u.OffPt.Z=h.Z),this.m_GhostJoins.push(u)},n.Clipper.prototype.SetZ=function(r,h,u){if(this.ZFillFunction!==null){if(r.Z!==0||this.ZFillFunction===null)return;n.IntPoint.op_Equality(r,h.Bot)?r.Z=h.Bot.Z:n.IntPoint.op_Equality(r,h.Top)?r.Z=h.Top.Z:n.IntPoint.op_Equality(r,u.Bot)?r.Z=u.Bot.Z:n.IntPoint.op_Equality(r,u.Top)?r.Z=u.Top.Z:this.ZFillFunction(h.Bot,h.Top,u.Bot,u.Top,r)}},n.Clipper.prototype.InsertLocalMinimaIntoAEL=function(r){for(var h={},u,g;this.PopLocalMinima(r,h);){u=h.v.LeftBound,g=h.v.RightBound;var S=null;if(u===null?(this.InsertEdgeIntoAEL(g,null),this.SetWindingCount(g),this.IsContributing(g)&&(S=this.AddOutPt(g,g.Bot))):g===null?(this.InsertEdgeIntoAEL(u,null),this.SetWindingCount(u),this.IsContributing(u)&&(S=this.AddOutPt(u,u.Bot)),this.InsertScanbeam(u.Top.Y)):(this.InsertEdgeIntoAEL(u,null),this.InsertEdgeIntoAEL(g,u),this.SetWindingCount(u),g.WindCnt=u.WindCnt,g.WindCnt2=u.WindCnt2,this.IsContributing(u)&&(S=this.AddLocalMinPoly(u,g,u.Bot)),this.InsertScanbeam(u.Top.Y)),g!==null&&(n.ClipperBase.IsHorizontal(g)?(g.NextInLML!==null&&this.InsertScanbeam(g.NextInLML.Top.Y),this.AddEdgeToSEL(g)):this.InsertScanbeam(g.Top.Y)),!(u===null||g===null)){if(S!==null&&n.ClipperBase.IsHorizontal(g)&&this.m_GhostJoins.length>0&&g.WindDelta!==0)for(var R=0,U=this.m_GhostJoins.length;R<U;R++){var q=this.m_GhostJoins[R];this.HorzSegmentsOverlap(q.OutPt1.Pt.X,q.OffPt.X,g.Bot.X,g.Top.X)&&this.AddJoin(q.OutPt1,S,q.OffPt)}if(u.OutIdx>=0&&u.PrevInAEL!==null&&u.PrevInAEL.Curr.X===u.Bot.X&&u.PrevInAEL.OutIdx>=0&&n.ClipperBase.SlopesEqual5(u.PrevInAEL.Curr,u.PrevInAEL.Top,u.Curr,u.Top,this.m_UseFullRange)&&u.WindDelta!==0&&u.PrevInAEL.WindDelta!==0){var Z=this.AddOutPt(u.PrevInAEL,u.Bot);this.AddJoin(S,Z,u.Top)}if(u.NextInAEL!==g){if(g.OutIdx>=0&&g.PrevInAEL.OutIdx>=0&&n.ClipperBase.SlopesEqual5(g.PrevInAEL.Curr,g.PrevInAEL.Top,g.Curr,g.Top,this.m_UseFullRange)&&g.WindDelta!==0&&g.PrevInAEL.WindDelta!==0){var Z=this.AddOutPt(g.PrevInAEL,g.Bot);this.AddJoin(S,Z,g.Top)}var nt=u.NextInAEL;if(nt!==null)for(;nt!==g;)this.IntersectEdges(g,nt,u.Curr),nt=nt.NextInAEL}}}},n.Clipper.prototype.InsertEdgeIntoAEL=function(r,h){if(this.m_ActiveEdges===null)r.PrevInAEL=null,r.NextInAEL=null,this.m_ActiveEdges=r;else if(h===null&&this.E2InsertsBeforeE1(this.m_ActiveEdges,r))r.PrevInAEL=null,r.NextInAEL=this.m_ActiveEdges,this.m_ActiveEdges.PrevInAEL=r,this.m_ActiveEdges=r;else{for(h===null&&(h=this.m_ActiveEdges);h.NextInAEL!==null&&!this.E2InsertsBeforeE1(h.NextInAEL,r);)h=h.NextInAEL;r.NextInAEL=h.NextInAEL,h.NextInAEL!==null&&(h.NextInAEL.PrevInAEL=r),r.PrevInAEL=h,h.NextInAEL=r}},n.Clipper.prototype.E2InsertsBeforeE1=function(r,h){return h.Curr.X===r.Curr.X?h.Top.Y>r.Top.Y?h.Top.X<n.Clipper.TopX(r,h.Top.Y):r.Top.X>n.Clipper.TopX(h,r.Top.Y):h.Curr.X<r.Curr.X},n.Clipper.prototype.IsEvenOddFillType=function(r){return r.PolyTyp===n.PolyType.ptSubject?this.m_SubjFillType===n.PolyFillType.pftEvenOdd:this.m_ClipFillType===n.PolyFillType.pftEvenOdd},n.Clipper.prototype.IsEvenOddAltFillType=function(r){return r.PolyTyp===n.PolyType.ptSubject?this.m_ClipFillType===n.PolyFillType.pftEvenOdd:this.m_SubjFillType===n.PolyFillType.pftEvenOdd},n.Clipper.prototype.IsContributing=function(r){var h,u;switch(r.PolyTyp===n.PolyType.ptSubject?(h=this.m_SubjFillType,u=this.m_ClipFillType):(h=this.m_ClipFillType,u=this.m_SubjFillType),h){case n.PolyFillType.pftEvenOdd:if(r.WindDelta===0&&r.WindCnt!==1)return!1;break;case n.PolyFillType.pftNonZero:if(Math.abs(r.WindCnt)!==1)return!1;break;case n.PolyFillType.pftPositive:if(r.WindCnt!==1)return!1;break;default:if(r.WindCnt!==-1)return!1;break}switch(this.m_ClipType){case n.ClipType.ctIntersection:switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2!==0;case n.PolyFillType.pftPositive:return r.WindCnt2>0;default:return r.WindCnt2<0}case n.ClipType.ctUnion:switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2===0;case n.PolyFillType.pftPositive:return r.WindCnt2<=0;default:return r.WindCnt2>=0}case n.ClipType.ctDifference:if(r.PolyTyp===n.PolyType.ptSubject)switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2===0;case n.PolyFillType.pftPositive:return r.WindCnt2<=0;default:return r.WindCnt2>=0}else switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2!==0;case n.PolyFillType.pftPositive:return r.WindCnt2>0;default:return r.WindCnt2<0}case n.ClipType.ctXor:if(r.WindDelta===0)switch(u){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2===0;case n.PolyFillType.pftPositive:return r.WindCnt2<=0;default:return r.WindCnt2>=0}else return!0}return!0},n.Clipper.prototype.SetWindingCount=function(r){for(var h=r.PrevInAEL;h!==null&&(h.PolyTyp!==r.PolyTyp||h.WindDelta===0);)h=h.PrevInAEL;if(h===null){var u=r.PolyTyp===n.PolyType.ptSubject?this.m_SubjFillType:this.m_ClipFillType;r.WindDelta===0?r.WindCnt=u===n.PolyFillType.pftNegative?-1:1:r.WindCnt=r.WindDelta,r.WindCnt2=0,h=this.m_ActiveEdges}else if(r.WindDelta===0&&this.m_ClipType!==n.ClipType.ctUnion)r.WindCnt=1,r.WindCnt2=h.WindCnt2,h=h.NextInAEL;else if(this.IsEvenOddFillType(r)){if(r.WindDelta===0){for(var g=!0,S=h.PrevInAEL;S!==null;)S.PolyTyp===h.PolyTyp&&S.WindDelta!==0&&(g=!g),S=S.PrevInAEL;r.WindCnt=g?0:1}else r.WindCnt=r.WindDelta;r.WindCnt2=h.WindCnt2,h=h.NextInAEL}else h.WindCnt*h.WindDelta<0?Math.abs(h.WindCnt)>1?h.WindDelta*r.WindDelta<0?r.WindCnt=h.WindCnt:r.WindCnt=h.WindCnt+r.WindDelta:r.WindCnt=r.WindDelta===0?1:r.WindDelta:r.WindDelta===0?r.WindCnt=h.WindCnt<0?h.WindCnt-1:h.WindCnt+1:h.WindDelta*r.WindDelta<0?r.WindCnt=h.WindCnt:r.WindCnt=h.WindCnt+r.WindDelta,r.WindCnt2=h.WindCnt2,h=h.NextInAEL;if(this.IsEvenOddAltFillType(r))for(;h!==r;)h.WindDelta!==0&&(r.WindCnt2=r.WindCnt2===0?1:0),h=h.NextInAEL;else for(;h!==r;)r.WindCnt2+=h.WindDelta,h=h.NextInAEL},n.Clipper.prototype.AddEdgeToSEL=function(r){this.m_SortedEdges===null?(this.m_SortedEdges=r,r.PrevInSEL=null,r.NextInSEL=null):(r.NextInSEL=this.m_SortedEdges,r.PrevInSEL=null,this.m_SortedEdges.PrevInSEL=r,this.m_SortedEdges=r)},n.Clipper.prototype.PopEdgeFromSEL=function(r){if(r.v=this.m_SortedEdges,r.v===null)return!1;var h=r.v;return this.m_SortedEdges=r.v.NextInSEL,this.m_SortedEdges!==null&&(this.m_SortedEdges.PrevInSEL=null),h.NextInSEL=null,h.PrevInSEL=null,!0},n.Clipper.prototype.CopyAELToSEL=function(){var r=this.m_ActiveEdges;for(this.m_SortedEdges=r;r!==null;)r.PrevInSEL=r.PrevInAEL,r.NextInSEL=r.NextInAEL,r=r.NextInAEL},n.Clipper.prototype.SwapPositionsInSEL=function(r,h){if(!(r.NextInSEL===null&&r.PrevInSEL===null)&&!(h.NextInSEL===null&&h.PrevInSEL===null)){if(r.NextInSEL===h){var u=h.NextInSEL;u!==null&&(u.PrevInSEL=r);var g=r.PrevInSEL;g!==null&&(g.NextInSEL=h),h.PrevInSEL=g,h.NextInSEL=r,r.PrevInSEL=h,r.NextInSEL=u}else if(h.NextInSEL===r){var u=r.NextInSEL;u!==null&&(u.PrevInSEL=h);var g=h.PrevInSEL;g!==null&&(g.NextInSEL=r),r.PrevInSEL=g,r.NextInSEL=h,h.PrevInSEL=r,h.NextInSEL=u}else{var u=r.NextInSEL,g=r.PrevInSEL;r.NextInSEL=h.NextInSEL,r.NextInSEL!==null&&(r.NextInSEL.PrevInSEL=r),r.PrevInSEL=h.PrevInSEL,r.PrevInSEL!==null&&(r.PrevInSEL.NextInSEL=r),h.NextInSEL=u,h.NextInSEL!==null&&(h.NextInSEL.PrevInSEL=h),h.PrevInSEL=g,h.PrevInSEL!==null&&(h.PrevInSEL.NextInSEL=h)}r.PrevInSEL===null?this.m_SortedEdges=r:h.PrevInSEL===null&&(this.m_SortedEdges=h)}},n.Clipper.prototype.AddLocalMaxPoly=function(r,h,u){this.AddOutPt(r,u),h.WindDelta===0&&this.AddOutPt(h,u),r.OutIdx===h.OutIdx?(r.OutIdx=-1,h.OutIdx=-1):r.OutIdx<h.OutIdx?this.AppendPolygon(r,h):this.AppendPolygon(h,r)},n.Clipper.prototype.AddLocalMinPoly=function(r,h,u){var g,S,R;if(n.ClipperBase.IsHorizontal(h)||r.Dx>h.Dx?(g=this.AddOutPt(r,u),h.OutIdx=r.OutIdx,r.Side=n.EdgeSide.esLeft,h.Side=n.EdgeSide.esRight,S=r,S.PrevInAEL===h?R=h.PrevInAEL:R=S.PrevInAEL):(g=this.AddOutPt(h,u),r.OutIdx=h.OutIdx,r.Side=n.EdgeSide.esRight,h.Side=n.EdgeSide.esLeft,S=h,S.PrevInAEL===r?R=r.PrevInAEL:R=S.PrevInAEL),R!==null&&R.OutIdx>=0&&R.Top.Y<u.Y&&S.Top.Y<u.Y){var U=n.Clipper.TopX(R,u.Y),q=n.Clipper.TopX(S,u.Y);if(U===q&&S.WindDelta!==0&&R.WindDelta!==0&&n.ClipperBase.SlopesEqual5(new n.IntPoint2(U,u.Y),R.Top,new n.IntPoint2(q,u.Y),S.Top,this.m_UseFullRange)){var Z=this.AddOutPt(R,u);this.AddJoin(g,Z,S.Top)}}return g},n.Clipper.prototype.AddOutPt=function(r,h){if(r.OutIdx<0){var u=this.CreateOutRec();u.IsOpen=r.WindDelta===0;var g=new n.OutPt;return u.Pts=g,g.Idx=u.Idx,g.Pt.X=h.X,g.Pt.Y=h.Y,n.use_xyz&&(g.Pt.Z=h.Z),g.Next=g,g.Prev=g,u.IsOpen||this.SetHoleState(r,u),r.OutIdx=u.Idx,g}else{var u=this.m_PolyOuts[r.OutIdx],S=u.Pts,R=r.Side===n.EdgeSide.esLeft;if(R&&n.IntPoint.op_Equality(h,S.Pt))return S;if(!R&&n.IntPoint.op_Equality(h,S.Prev.Pt))return S.Prev;var g=new n.OutPt;return g.Idx=u.Idx,g.Pt.X=h.X,g.Pt.Y=h.Y,n.use_xyz&&(g.Pt.Z=h.Z),g.Next=S,g.Prev=S.Prev,g.Prev.Next=g,S.Prev=g,R&&(u.Pts=g),g}},n.Clipper.prototype.GetLastOutPt=function(r){var h=this.m_PolyOuts[r.OutIdx];return r.Side===n.EdgeSide.esLeft?h.Pts:h.Pts.Prev},n.Clipper.prototype.SwapPoints=function(r,h){var u=new n.IntPoint1(r.Value);r.Value.X=h.Value.X,r.Value.Y=h.Value.Y,n.use_xyz&&(r.Value.Z=h.Value.Z),h.Value.X=u.X,h.Value.Y=u.Y,n.use_xyz&&(h.Value.Z=u.Z)},n.Clipper.prototype.HorzSegmentsOverlap=function(r,h,u,g){var S;return r>h&&(S=r,r=h,h=S),u>g&&(S=u,u=g,g=S),r<g&&u<h},n.Clipper.prototype.SetHoleState=function(r,h){for(var u=r.PrevInAEL,g=null;u!==null;)u.OutIdx>=0&&u.WindDelta!==0&&(g===null?g=u:g.OutIdx===u.OutIdx&&(g=null)),u=u.PrevInAEL;g===null?(h.FirstLeft=null,h.IsHole=!1):(h.FirstLeft=this.m_PolyOuts[g.OutIdx],h.IsHole=!h.FirstLeft.IsHole)},n.Clipper.prototype.GetDx=function(r,h){return r.Y===h.Y?n.ClipperBase.horizontal:(h.X-r.X)/(h.Y-r.Y)},n.Clipper.prototype.FirstIsBottomPt=function(r,h){for(var u=r.Prev;n.IntPoint.op_Equality(u.Pt,r.Pt)&&u!==r;)u=u.Prev;var g=Math.abs(this.GetDx(r.Pt,u.Pt));for(u=r.Next;n.IntPoint.op_Equality(u.Pt,r.Pt)&&u!==r;)u=u.Next;var S=Math.abs(this.GetDx(r.Pt,u.Pt));for(u=h.Prev;n.IntPoint.op_Equality(u.Pt,h.Pt)&&u!==h;)u=u.Prev;var R=Math.abs(this.GetDx(h.Pt,u.Pt));for(u=h.Next;n.IntPoint.op_Equality(u.Pt,h.Pt)&&u!==h;)u=u.Next;var U=Math.abs(this.GetDx(h.Pt,u.Pt));return Math.max(g,S)===Math.max(R,U)&&Math.min(g,S)===Math.min(R,U)?this.Area(r)>0:g>=R&&g>=U||S>=R&&S>=U},n.Clipper.prototype.GetBottomPt=function(r){for(var h=null,u=r.Next;u!==r;)u.Pt.Y>r.Pt.Y?(r=u,h=null):u.Pt.Y===r.Pt.Y&&u.Pt.X<=r.Pt.X&&(u.Pt.X<r.Pt.X?(h=null,r=u):u.Next!==r&&u.Prev!==r&&(h=u)),u=u.Next;if(h!==null)for(;h!==u;)for(this.FirstIsBottomPt(u,h)||(r=h),h=h.Next;n.IntPoint.op_Inequality(h.Pt,r.Pt);)h=h.Next;return r},n.Clipper.prototype.GetLowermostRec=function(r,h){r.BottomPt===null&&(r.BottomPt=this.GetBottomPt(r.Pts)),h.BottomPt===null&&(h.BottomPt=this.GetBottomPt(h.Pts));var u=r.BottomPt,g=h.BottomPt;return u.Pt.Y>g.Pt.Y?r:u.Pt.Y<g.Pt.Y?h:u.Pt.X<g.Pt.X?r:u.Pt.X>g.Pt.X||u.Next===u?h:g.Next===g||this.FirstIsBottomPt(u,g)?r:h},n.Clipper.prototype.OutRec1RightOfOutRec2=function(r,h){do if(r=r.FirstLeft,r===h)return!0;while(r!==null);return!1},n.Clipper.prototype.GetOutRec=function(r){for(var h=this.m_PolyOuts[r];h!==this.m_PolyOuts[h.Idx];)h=this.m_PolyOuts[h.Idx];return h},n.Clipper.prototype.AppendPolygon=function(r,h){var u=this.m_PolyOuts[r.OutIdx],g=this.m_PolyOuts[h.OutIdx],S;this.OutRec1RightOfOutRec2(u,g)?S=g:this.OutRec1RightOfOutRec2(g,u)?S=u:S=this.GetLowermostRec(u,g);var R=u.Pts,U=R.Prev,q=g.Pts,Z=q.Prev;r.Side===n.EdgeSide.esLeft?h.Side===n.EdgeSide.esLeft?(this.ReversePolyPtLinks(q),q.Next=R,R.Prev=q,U.Next=Z,Z.Prev=U,u.Pts=Z):(Z.Next=R,R.Prev=Z,q.Prev=U,U.Next=q,u.Pts=q):h.Side===n.EdgeSide.esRight?(this.ReversePolyPtLinks(q),U.Next=Z,Z.Prev=U,q.Next=R,R.Prev=q):(U.Next=q,q.Prev=U,R.Prev=Z,Z.Next=R),u.BottomPt=null,S===g&&(g.FirstLeft!==u&&(u.FirstLeft=g.FirstLeft),u.IsHole=g.IsHole),g.Pts=null,g.BottomPt=null,g.FirstLeft=u;var nt=r.OutIdx,yt=h.OutIdx;r.OutIdx=-1,h.OutIdx=-1;for(var gt=this.m_ActiveEdges;gt!==null;){if(gt.OutIdx===yt){gt.OutIdx=nt,gt.Side=r.Side;break}gt=gt.NextInAEL}g.Idx=u.Idx},n.Clipper.prototype.ReversePolyPtLinks=function(r){if(r!==null){var h,u;h=r;do u=h.Next,h.Next=h.Prev,h.Prev=u,h=u;while(h!==r)}},n.Clipper.SwapSides=function(r,h){var u=r.Side;r.Side=h.Side,h.Side=u},n.Clipper.SwapPolyIndexes=function(r,h){var u=r.OutIdx;r.OutIdx=h.OutIdx,h.OutIdx=u},n.Clipper.prototype.IntersectEdges=function(r,h,u){var g=r.OutIdx>=0,S=h.OutIdx>=0;if(n.use_xyz&&this.SetZ(u,r,h),n.use_lines&&(r.WindDelta===0||h.WindDelta===0)){if(r.WindDelta===0&&h.WindDelta===0)return;r.PolyTyp===h.PolyTyp&&r.WindDelta!==h.WindDelta&&this.m_ClipType===n.ClipType.ctUnion?r.WindDelta===0?S&&(this.AddOutPt(r,u),g&&(r.OutIdx=-1)):g&&(this.AddOutPt(h,u),S&&(h.OutIdx=-1)):r.PolyTyp!==h.PolyTyp&&(r.WindDelta===0&&Math.abs(h.WindCnt)===1&&(this.m_ClipType!==n.ClipType.ctUnion||h.WindCnt2===0)?(this.AddOutPt(r,u),g&&(r.OutIdx=-1)):h.WindDelta===0&&Math.abs(r.WindCnt)===1&&(this.m_ClipType!==n.ClipType.ctUnion||r.WindCnt2===0)&&(this.AddOutPt(h,u),S&&(h.OutIdx=-1)));return}if(r.PolyTyp===h.PolyTyp)if(this.IsEvenOddFillType(r)){var R=r.WindCnt;r.WindCnt=h.WindCnt,h.WindCnt=R}else r.WindCnt+h.WindDelta===0?r.WindCnt=-r.WindCnt:r.WindCnt+=h.WindDelta,h.WindCnt-r.WindDelta===0?h.WindCnt=-h.WindCnt:h.WindCnt-=r.WindDelta;else this.IsEvenOddFillType(h)?r.WindCnt2=r.WindCnt2===0?1:0:r.WindCnt2+=h.WindDelta,this.IsEvenOddFillType(r)?h.WindCnt2=h.WindCnt2===0?1:0:h.WindCnt2-=r.WindDelta;var U,q,Z,nt;r.PolyTyp===n.PolyType.ptSubject?(U=this.m_SubjFillType,Z=this.m_ClipFillType):(U=this.m_ClipFillType,Z=this.m_SubjFillType),h.PolyTyp===n.PolyType.ptSubject?(q=this.m_SubjFillType,nt=this.m_ClipFillType):(q=this.m_ClipFillType,nt=this.m_SubjFillType);var yt,gt;switch(U){case n.PolyFillType.pftPositive:yt=r.WindCnt;break;case n.PolyFillType.pftNegative:yt=-r.WindCnt;break;default:yt=Math.abs(r.WindCnt);break}switch(q){case n.PolyFillType.pftPositive:gt=h.WindCnt;break;case n.PolyFillType.pftNegative:gt=-h.WindCnt;break;default:gt=Math.abs(h.WindCnt);break}if(g&&S)yt!==0&&yt!==1||gt!==0&&gt!==1||r.PolyTyp!==h.PolyTyp&&this.m_ClipType!==n.ClipType.ctXor?this.AddLocalMaxPoly(r,h,u):(this.AddOutPt(r,u),this.AddOutPt(h,u),n.Clipper.SwapSides(r,h),n.Clipper.SwapPolyIndexes(r,h));else if(g)(gt===0||gt===1)&&(this.AddOutPt(r,u),n.Clipper.SwapSides(r,h),n.Clipper.SwapPolyIndexes(r,h));else if(S)(yt===0||yt===1)&&(this.AddOutPt(h,u),n.Clipper.SwapSides(r,h),n.Clipper.SwapPolyIndexes(r,h));else if((yt===0||yt===1)&&(gt===0||gt===1)){var Mt,Yt;switch(Z){case n.PolyFillType.pftPositive:Mt=r.WindCnt2;break;case n.PolyFillType.pftNegative:Mt=-r.WindCnt2;break;default:Mt=Math.abs(r.WindCnt2);break}switch(nt){case n.PolyFillType.pftPositive:Yt=h.WindCnt2;break;case n.PolyFillType.pftNegative:Yt=-h.WindCnt2;break;default:Yt=Math.abs(h.WindCnt2);break}if(r.PolyTyp!==h.PolyTyp)this.AddLocalMinPoly(r,h,u);else if(yt===1&&gt===1)switch(this.m_ClipType){case n.ClipType.ctIntersection:Mt>0&&Yt>0&&this.AddLocalMinPoly(r,h,u);break;case n.ClipType.ctUnion:Mt<=0&&Yt<=0&&this.AddLocalMinPoly(r,h,u);break;case n.ClipType.ctDifference:(r.PolyTyp===n.PolyType.ptClip&&Mt>0&&Yt>0||r.PolyTyp===n.PolyType.ptSubject&&Mt<=0&&Yt<=0)&&this.AddLocalMinPoly(r,h,u);break;case n.ClipType.ctXor:this.AddLocalMinPoly(r,h,u);break}else n.Clipper.SwapSides(r,h)}},n.Clipper.prototype.DeleteFromSEL=function(r){var h=r.PrevInSEL,u=r.NextInSEL;h===null&&u===null&&r!==this.m_SortedEdges||(h!==null?h.NextInSEL=u:this.m_SortedEdges=u,u!==null&&(u.PrevInSEL=h),r.NextInSEL=null,r.PrevInSEL=null)},n.Clipper.prototype.ProcessHorizontals=function(){for(var r={};this.PopEdgeFromSEL(r);)this.ProcessHorizontal(r.v)},n.Clipper.prototype.GetHorzDirection=function(r,h){r.Bot.X<r.Top.X?(h.Left=r.Bot.X,h.Right=r.Top.X,h.Dir=n.Direction.dLeftToRight):(h.Left=r.Top.X,h.Right=r.Bot.X,h.Dir=n.Direction.dRightToLeft)},n.Clipper.prototype.ProcessHorizontal=function(r){var h={Dir:null,Left:null,Right:null};this.GetHorzDirection(r,h);for(var u=h.Dir,g=h.Left,S=h.Right,R=r.WindDelta===0,U=r,q=null;U.NextInLML!==null&&n.ClipperBase.IsHorizontal(U.NextInLML);)U=U.NextInLML;U.NextInLML===null&&(q=this.GetMaximaPair(U));var Z=this.m_Maxima;if(Z!==null)if(u===n.Direction.dLeftToRight){for(;Z!==null&&Z.X<=r.Bot.X;)Z=Z.Next;Z!==null&&Z.X>=U.Top.X&&(Z=null)}else{for(;Z.Next!==null&&Z.Next.X<r.Bot.X;)Z=Z.Next;Z.X<=U.Top.X&&(Z=null)}for(var nt=null;;){for(var yt=r===U,gt=this.GetNextInAEL(r,u);gt!==null;){if(Z!==null)if(u===n.Direction.dLeftToRight)for(;Z!==null&&Z.X<gt.Curr.X;)r.OutIdx>=0&&!R&&this.AddOutPt(r,new n.IntPoint2(Z.X,r.Bot.Y)),Z=Z.Next;else for(;Z!==null&&Z.X>gt.Curr.X;)r.OutIdx>=0&&!R&&this.AddOutPt(r,new n.IntPoint2(Z.X,r.Bot.Y)),Z=Z.Prev;if(u===n.Direction.dLeftToRight&&gt.Curr.X>S||u===n.Direction.dRightToLeft&&gt.Curr.X<g||gt.Curr.X===r.Top.X&&r.NextInLML!==null&&gt.Dx<r.NextInLML.Dx)break;if(r.OutIdx>=0&&!R){n.use_xyz&&(u===n.Direction.dLeftToRight?this.SetZ(gt.Curr,r,gt):this.SetZ(gt.Curr,gt,r)),nt=this.AddOutPt(r,gt.Curr);for(var Mt=this.m_SortedEdges;Mt!==null;){if(Mt.OutIdx>=0&&this.HorzSegmentsOverlap(r.Bot.X,r.Top.X,Mt.Bot.X,Mt.Top.X)){var Yt=this.GetLastOutPt(Mt);this.AddJoin(Yt,nt,Mt.Top)}Mt=Mt.NextInSEL}this.AddGhostJoin(nt,r.Bot)}if(gt===q&&yt){r.OutIdx>=0&&this.AddLocalMaxPoly(r,q,r.Top),this.DeleteFromAEL(r),this.DeleteFromAEL(q);return}if(u===n.Direction.dLeftToRight){var ie=new n.IntPoint2(gt.Curr.X,r.Curr.Y);this.IntersectEdges(r,gt,ie)}else{var ie=new n.IntPoint2(gt.Curr.X,r.Curr.Y);this.IntersectEdges(gt,r,ie)}var he=this.GetNextInAEL(gt,u);this.SwapPositionsInAEL(r,gt),gt=he}if(r.NextInLML===null||!n.ClipperBase.IsHorizontal(r.NextInLML))break;r=this.UpdateEdgeIntoAEL(r),r.OutIdx>=0&&this.AddOutPt(r,r.Bot),h={Dir:u,Left:g,Right:S},this.GetHorzDirection(r,h),u=h.Dir,g=h.Left,S=h.Right}if(r.OutIdx>=0&&nt===null){nt=this.GetLastOutPt(r);for(var Mt=this.m_SortedEdges;Mt!==null;){if(Mt.OutIdx>=0&&this.HorzSegmentsOverlap(r.Bot.X,r.Top.X,Mt.Bot.X,Mt.Top.X)){var Yt=this.GetLastOutPt(Mt);this.AddJoin(Yt,nt,Mt.Top)}Mt=Mt.NextInSEL}this.AddGhostJoin(nt,r.Top)}if(r.NextInLML!==null)if(r.OutIdx>=0){if(nt=this.AddOutPt(r,r.Top),r=this.UpdateEdgeIntoAEL(r),r.WindDelta===0)return;var Ie=r.PrevInAEL,he=r.NextInAEL;if(Ie!==null&&Ie.Curr.X===r.Bot.X&&Ie.Curr.Y===r.Bot.Y&&Ie.WindDelta===0&&Ie.OutIdx>=0&&Ie.Curr.Y>Ie.Top.Y&&n.ClipperBase.SlopesEqual3(r,Ie,this.m_UseFullRange)){var Yt=this.AddOutPt(Ie,r.Bot);this.AddJoin(nt,Yt,r.Top)}else if(he!==null&&he.Curr.X===r.Bot.X&&he.Curr.Y===r.Bot.Y&&he.WindDelta!==0&&he.OutIdx>=0&&he.Curr.Y>he.Top.Y&&n.ClipperBase.SlopesEqual3(r,he,this.m_UseFullRange)){var Yt=this.AddOutPt(he,r.Bot);this.AddJoin(nt,Yt,r.Top)}}else r=this.UpdateEdgeIntoAEL(r);else r.OutIdx>=0&&this.AddOutPt(r,r.Top),this.DeleteFromAEL(r)},n.Clipper.prototype.GetNextInAEL=function(r,h){return h===n.Direction.dLeftToRight?r.NextInAEL:r.PrevInAEL},n.Clipper.prototype.IsMinima=function(r){return r!==null&&r.Prev.NextInLML!==r&&r.Next.NextInLML!==r},n.Clipper.prototype.IsMaxima=function(r,h){return r!==null&&r.Top.Y===h&&r.NextInLML===null},n.Clipper.prototype.IsIntermediate=function(r,h){return r.Top.Y===h&&r.NextInLML!==null},n.Clipper.prototype.GetMaximaPair=function(r){return n.IntPoint.op_Equality(r.Next.Top,r.Top)&&r.Next.NextInLML===null?r.Next:n.IntPoint.op_Equality(r.Prev.Top,r.Top)&&r.Prev.NextInLML===null?r.Prev:null},n.Clipper.prototype.GetMaximaPairEx=function(r){var h=this.GetMaximaPair(r);return h===null||h.OutIdx===n.ClipperBase.Skip||h.NextInAEL===h.PrevInAEL&&!n.ClipperBase.IsHorizontal(h)?null:h},n.Clipper.prototype.ProcessIntersections=function(r){if(this.m_ActiveEdges===null)return!0;try{if(this.BuildIntersectList(r),this.m_IntersectList.length===0)return!0;if(this.m_IntersectList.length===1||this.FixupIntersectionOrder())this.ProcessIntersectList();else return!1}catch{this.m_SortedEdges=null,this.m_IntersectList.length=0,n.Error("ProcessIntersections error")}return this.m_SortedEdges=null,!0},n.Clipper.prototype.BuildIntersectList=function(r){if(this.m_ActiveEdges!==null){var h=this.m_ActiveEdges;for(this.m_SortedEdges=h;h!==null;)h.PrevInSEL=h.PrevInAEL,h.NextInSEL=h.NextInAEL,h.Curr.X=n.Clipper.TopX(h,r),h=h.NextInAEL;for(var u=!0;u&&this.m_SortedEdges!==null;){for(u=!1,h=this.m_SortedEdges;h.NextInSEL!==null;){var g=h.NextInSEL,S=new n.IntPoint0;if(h.Curr.X>g.Curr.X){this.IntersectPoint(h,g,S),S.Y<r&&(S=new n.IntPoint2(n.Clipper.TopX(h,r),r));var R=new n.IntersectNode;R.Edge1=h,R.Edge2=g,R.Pt.X=S.X,R.Pt.Y=S.Y,n.use_xyz&&(R.Pt.Z=S.Z),this.m_IntersectList.push(R),this.SwapPositionsInSEL(h,g),u=!0}else h=g}if(h.PrevInSEL!==null)h.PrevInSEL.NextInSEL=null;else break}this.m_SortedEdges=null}},n.Clipper.prototype.EdgesAdjacent=function(r){return r.Edge1.NextInSEL===r.Edge2||r.Edge1.PrevInSEL===r.Edge2},n.Clipper.IntersectNodeSort=function(r,h){return h.Pt.Y-r.Pt.Y},n.Clipper.prototype.FixupIntersectionOrder=function(){this.m_IntersectList.sort(this.m_IntersectNodeComparer),this.CopyAELToSEL();for(var r=this.m_IntersectList.length,h=0;h<r;h++){if(!this.EdgesAdjacent(this.m_IntersectList[h])){for(var u=h+1;u<r&&!this.EdgesAdjacent(this.m_IntersectList[u]);)u++;if(u===r)return!1;var g=this.m_IntersectList[h];this.m_IntersectList[h]=this.m_IntersectList[u],this.m_IntersectList[u]=g}this.SwapPositionsInSEL(this.m_IntersectList[h].Edge1,this.m_IntersectList[h].Edge2)}return!0},n.Clipper.prototype.ProcessIntersectList=function(){for(var r=0,h=this.m_IntersectList.length;r<h;r++){var u=this.m_IntersectList[r];this.IntersectEdges(u.Edge1,u.Edge2,u.Pt),this.SwapPositionsInAEL(u.Edge1,u.Edge2)}this.m_IntersectList.length=0};var Et=function(r){return r<0?Math.ceil(r-.5):Math.round(r)},Wt=function(r){return r<0?Math.ceil(r-.5):Math.floor(r+.5)},re=function(r){return r<0?-Math.round(Math.abs(r)):Math.round(r)},ge=function(r){return r<0?(r-=.5,r<-2147483648?Math.ceil(r):r|0):(r+=.5,r>2147483647?Math.floor(r):r|0)};s.msie?n.Clipper.Round=Et:s.chromium?n.Clipper.Round=re:s.safari?n.Clipper.Round=ge:n.Clipper.Round=Wt,n.Clipper.TopX=function(r,h){return h===r.Top.Y?r.Top.X:r.Bot.X+n.Clipper.Round(r.Dx*(h-r.Bot.Y))},n.Clipper.prototype.IntersectPoint=function(r,h,u){u.X=0,u.Y=0;var g,S;if(r.Dx===h.Dx){u.Y=r.Curr.Y,u.X=n.Clipper.TopX(r,u.Y);return}if(r.Delta.X===0)u.X=r.Bot.X,n.ClipperBase.IsHorizontal(h)?u.Y=h.Bot.Y:(S=h.Bot.Y-h.Bot.X/h.Dx,u.Y=n.Clipper.Round(u.X/h.Dx+S));else if(h.Delta.X===0)u.X=h.Bot.X,n.ClipperBase.IsHorizontal(r)?u.Y=r.Bot.Y:(g=r.Bot.Y-r.Bot.X/r.Dx,u.Y=n.Clipper.Round(u.X/r.Dx+g));else{g=r.Bot.X-r.Bot.Y*r.Dx,S=h.Bot.X-h.Bot.Y*h.Dx;var R=(S-g)/(r.Dx-h.Dx);u.Y=n.Clipper.Round(R),Math.abs(r.Dx)<Math.abs(h.Dx)?u.X=n.Clipper.Round(r.Dx*R+g):u.X=n.Clipper.Round(h.Dx*R+S)}if(u.Y<r.Top.Y||u.Y<h.Top.Y){if(r.Top.Y>h.Top.Y)return u.Y=r.Top.Y,u.X=n.Clipper.TopX(h,r.Top.Y),u.X<r.Top.X;u.Y=h.Top.Y,Math.abs(r.Dx)<Math.abs(h.Dx)?u.X=n.Clipper.TopX(r,u.Y):u.X=n.Clipper.TopX(h,u.Y)}u.Y>r.Curr.Y&&(u.Y=r.Curr.Y,Math.abs(r.Dx)>Math.abs(h.Dx)?u.X=n.Clipper.TopX(h,u.Y):u.X=n.Clipper.TopX(r,u.Y))},n.Clipper.prototype.ProcessEdgesAtTopOfScanbeam=function(r){for(var h=this.m_ActiveEdges;h!==null;){var u=this.IsMaxima(h,r);if(u){var g=this.GetMaximaPairEx(h);u=g===null||!n.ClipperBase.IsHorizontal(g)}if(u){this.StrictlySimple&&this.InsertMaxima(h.Top.X);var S=h.PrevInAEL;this.DoMaxima(h),S===null?h=this.m_ActiveEdges:h=S.NextInAEL}else{if(this.IsIntermediate(h,r)&&n.ClipperBase.IsHorizontal(h.NextInLML)?(h=this.UpdateEdgeIntoAEL(h),h.OutIdx>=0&&this.AddOutPt(h,h.Bot),this.AddEdgeToSEL(h)):(h.Curr.X=n.Clipper.TopX(h,r),h.Curr.Y=r),n.use_xyz&&(h.Top.Y===r?h.Curr.Z=h.Top.Z:h.Bot.Y===r?h.Curr.Z=h.Bot.Z:h.Curr.Z=0),this.StrictlySimple){var S=h.PrevInAEL;if(h.OutIdx>=0&&h.WindDelta!==0&&S!==null&&S.OutIdx>=0&&S.Curr.X===h.Curr.X&&S.WindDelta!==0){var R=new n.IntPoint1(h.Curr);n.use_xyz&&this.SetZ(R,S,h);var U=this.AddOutPt(S,R),q=this.AddOutPt(h,R);this.AddJoin(U,q,R)}}h=h.NextInAEL}}for(this.ProcessHorizontals(),this.m_Maxima=null,h=this.m_ActiveEdges;h!==null;){if(this.IsIntermediate(h,r)){var U=null;h.OutIdx>=0&&(U=this.AddOutPt(h,h.Top)),h=this.UpdateEdgeIntoAEL(h);var S=h.PrevInAEL,Z=h.NextInAEL;if(S!==null&&S.Curr.X===h.Bot.X&&S.Curr.Y===h.Bot.Y&&U!==null&&S.OutIdx>=0&&S.Curr.Y===S.Top.Y&&n.ClipperBase.SlopesEqual5(h.Curr,h.Top,S.Curr,S.Top,this.m_UseFullRange)&&h.WindDelta!==0&&S.WindDelta!==0){var q=this.AddOutPt(ePrev2,h.Bot);this.AddJoin(U,q,h.Top)}else if(Z!==null&&Z.Curr.X===h.Bot.X&&Z.Curr.Y===h.Bot.Y&&U!==null&&Z.OutIdx>=0&&Z.Curr.Y===Z.Top.Y&&n.ClipperBase.SlopesEqual5(h.Curr,h.Top,Z.Curr,Z.Top,this.m_UseFullRange)&&h.WindDelta!==0&&Z.WindDelta!==0){var q=this.AddOutPt(Z,h.Bot);this.AddJoin(U,q,h.Top)}}h=h.NextInAEL}},n.Clipper.prototype.DoMaxima=function(r){var h=this.GetMaximaPairEx(r);if(h===null){r.OutIdx>=0&&this.AddOutPt(r,r.Top),this.DeleteFromAEL(r);return}for(var u=r.NextInAEL;u!==null&&u!==h;)this.IntersectEdges(r,u,r.Top),this.SwapPositionsInAEL(r,u),u=r.NextInAEL;r.OutIdx===-1&&h.OutIdx===-1?(this.DeleteFromAEL(r),this.DeleteFromAEL(h)):r.OutIdx>=0&&h.OutIdx>=0?(r.OutIdx>=0&&this.AddLocalMaxPoly(r,h,r.Top),this.DeleteFromAEL(r),this.DeleteFromAEL(h)):n.use_lines&&r.WindDelta===0?(r.OutIdx>=0&&(this.AddOutPt(r,r.Top),r.OutIdx=n.ClipperBase.Unassigned),this.DeleteFromAEL(r),h.OutIdx>=0&&(this.AddOutPt(h,r.Top),h.OutIdx=n.ClipperBase.Unassigned),this.DeleteFromAEL(h)):n.Error("DoMaxima error")},n.Clipper.ReversePaths=function(r){for(var h=0,u=r.length;h<u;h++)r[h].reverse()},n.Clipper.Orientation=function(r){return n.Clipper.Area(r)>=0},n.Clipper.prototype.PointCount=function(r){if(r===null)return 0;var h=0,u=r;do h++,u=u.Next;while(u!==r);return h},n.Clipper.prototype.BuildResult=function(r){n.Clear(r);for(var h=0,u=this.m_PolyOuts.length;h<u;h++){var g=this.m_PolyOuts[h];if(g.Pts!==null){var S=g.Pts.Prev,R=this.PointCount(S);if(!(R<2)){for(var U=new Array(R),q=0;q<R;q++)U[q]=S.Pt,S=S.Prev;r.push(U)}}}},n.Clipper.prototype.BuildResult2=function(r){r.Clear();for(var h=0,u=this.m_PolyOuts.length;h<u;h++){var g=this.m_PolyOuts[h],S=this.PointCount(g.Pts);if(!(g.IsOpen&&S<2||!g.IsOpen&&S<3)){this.FixHoleLinkage(g);var R=new n.PolyNode;r.m_AllPolys.push(R),g.PolyNode=R,R.m_polygon.length=S;for(var U=g.Pts.Prev,q=0;q<S;q++)R.m_polygon[q]=U.Pt,U=U.Prev}}for(var h=0,u=this.m_PolyOuts.length;h<u;h++){var g=this.m_PolyOuts[h];g.PolyNode!==null&&(g.IsOpen?(g.PolyNode.IsOpen=!0,r.AddChild(g.PolyNode)):g.FirstLeft!==null&&g.FirstLeft.PolyNode!==null?g.FirstLeft.PolyNode.AddChild(g.PolyNode):r.AddChild(g.PolyNode))}},n.Clipper.prototype.FixupOutPolyline=function(r){for(var h=r.Pts,u=h.Prev;h!==u;)if(h=h.Next,n.IntPoint.op_Equality(h.Pt,h.Prev.Pt)){h===u&&(u=h.Prev);var g=h.Prev;g.Next=h.Next,h.Next.Prev=g,h=g}h===h.Prev&&(r.Pts=null)},n.Clipper.prototype.FixupOutPolygon=function(r){var h=null;r.BottomPt=null;for(var u=r.Pts,g=this.PreserveCollinear||this.StrictlySimple;;){if(u.Prev===u||u.Prev===u.Next){r.Pts=null;return}if(n.IntPoint.op_Equality(u.Pt,u.Next.Pt)||n.IntPoint.op_Equality(u.Pt,u.Prev.Pt)||n.ClipperBase.SlopesEqual4(u.Prev.Pt,u.Pt,u.Next.Pt,this.m_UseFullRange)&&(!g||!this.Pt2IsBetweenPt1AndPt3(u.Prev.Pt,u.Pt,u.Next.Pt)))h=null,u.Prev.Next=u.Next,u.Next.Prev=u.Prev,u=u.Prev;else{if(u===h)break;h===null&&(h=u),u=u.Next}}r.Pts=u},n.Clipper.prototype.DupOutPt=function(r,h){var u=new n.OutPt;return u.Pt.X=r.Pt.X,u.Pt.Y=r.Pt.Y,n.use_xyz&&(u.Pt.Z=r.Pt.Z),u.Idx=r.Idx,h?(u.Next=r.Next,u.Prev=r,r.Next.Prev=u,r.Next=u):(u.Prev=r.Prev,u.Next=r,r.Prev.Next=u,r.Prev=u),u},n.Clipper.prototype.GetOverlap=function(r,h,u,g,S){return r<h?u<g?(S.Left=Math.max(r,u),S.Right=Math.min(h,g)):(S.Left=Math.max(r,g),S.Right=Math.min(h,u)):u<g?(S.Left=Math.max(h,u),S.Right=Math.min(r,g)):(S.Left=Math.max(h,g),S.Right=Math.min(r,u)),S.Left<S.Right},n.Clipper.prototype.JoinHorz=function(r,h,u,g,S,R){var U=r.Pt.X>h.Pt.X?n.Direction.dRightToLeft:n.Direction.dLeftToRight,q=u.Pt.X>g.Pt.X?n.Direction.dRightToLeft:n.Direction.dLeftToRight;if(U===q)return!1;if(U===n.Direction.dLeftToRight){for(;r.Next.Pt.X<=S.X&&r.Next.Pt.X>=r.Pt.X&&r.Next.Pt.Y===S.Y;)r=r.Next;R&&r.Pt.X!==S.X&&(r=r.Next),h=this.DupOutPt(r,!R),n.IntPoint.op_Inequality(h.Pt,S)&&(r=h,r.Pt.X=S.X,r.Pt.Y=S.Y,n.use_xyz&&(r.Pt.Z=S.Z),h=this.DupOutPt(r,!R))}else{for(;r.Next.Pt.X>=S.X&&r.Next.Pt.X<=r.Pt.X&&r.Next.Pt.Y===S.Y;)r=r.Next;!R&&r.Pt.X!==S.X&&(r=r.Next),h=this.DupOutPt(r,R),n.IntPoint.op_Inequality(h.Pt,S)&&(r=h,r.Pt.X=S.X,r.Pt.Y=S.Y,n.use_xyz&&(r.Pt.Z=S.Z),h=this.DupOutPt(r,R))}if(q===n.Direction.dLeftToRight){for(;u.Next.Pt.X<=S.X&&u.Next.Pt.X>=u.Pt.X&&u.Next.Pt.Y===S.Y;)u=u.Next;R&&u.Pt.X!==S.X&&(u=u.Next),g=this.DupOutPt(u,!R),n.IntPoint.op_Inequality(g.Pt,S)&&(u=g,u.Pt.X=S.X,u.Pt.Y=S.Y,n.use_xyz&&(u.Pt.Z=S.Z),g=this.DupOutPt(u,!R))}else{for(;u.Next.Pt.X>=S.X&&u.Next.Pt.X<=u.Pt.X&&u.Next.Pt.Y===S.Y;)u=u.Next;!R&&u.Pt.X!==S.X&&(u=u.Next),g=this.DupOutPt(u,R),n.IntPoint.op_Inequality(g.Pt,S)&&(u=g,u.Pt.X=S.X,u.Pt.Y=S.Y,n.use_xyz&&(u.Pt.Z=S.Z),g=this.DupOutPt(u,R))}return U===n.Direction.dLeftToRight===R?(r.Prev=u,u.Next=r,h.Next=g,g.Prev=h):(r.Next=u,u.Prev=r,h.Prev=g,g.Next=h),!0},n.Clipper.prototype.JoinPoints=function(r,h,u){var g=r.OutPt1,S=new n.OutPt,R=r.OutPt2,U=new n.OutPt,q=r.OutPt1.Pt.Y===r.OffPt.Y;if(q&&n.IntPoint.op_Equality(r.OffPt,r.OutPt1.Pt)&&n.IntPoint.op_Equality(r.OffPt,r.OutPt2.Pt)){if(h!==u)return!1;for(S=r.OutPt1.Next;S!==g&&n.IntPoint.op_Equality(S.Pt,r.OffPt);)S=S.Next;var Z=S.Pt.Y>r.OffPt.Y;for(U=r.OutPt2.Next;U!==R&&n.IntPoint.op_Equality(U.Pt,r.OffPt);)U=U.Next;var nt=U.Pt.Y>r.OffPt.Y;return Z===nt?!1:Z?(S=this.DupOutPt(g,!1),U=this.DupOutPt(R,!0),g.Prev=R,R.Next=g,S.Next=U,U.Prev=S,r.OutPt1=g,r.OutPt2=S,!0):(S=this.DupOutPt(g,!0),U=this.DupOutPt(R,!1),g.Next=R,R.Prev=g,S.Prev=U,U.Next=S,r.OutPt1=g,r.OutPt2=S,!0)}else if(q){for(S=g;g.Prev.Pt.Y===g.Pt.Y&&g.Prev!==S&&g.Prev!==R;)g=g.Prev;for(;S.Next.Pt.Y===S.Pt.Y&&S.Next!==g&&S.Next!==R;)S=S.Next;if(S.Next===g||S.Next===R)return!1;for(U=R;R.Prev.Pt.Y===R.Pt.Y&&R.Prev!==U&&R.Prev!==S;)R=R.Prev;for(;U.Next.Pt.Y===U.Pt.Y&&U.Next!==R&&U.Next!==g;)U=U.Next;if(U.Next===R||U.Next===g)return!1;var yt={Left:null,Right:null};if(!this.GetOverlap(g.Pt.X,S.Pt.X,R.Pt.X,U.Pt.X,yt))return!1;var gt=yt.Left,Mt=yt.Right,Yt=new n.IntPoint0,ie;return g.Pt.X>=gt&&g.Pt.X<=Mt?(Yt.X=g.Pt.X,Yt.Y=g.Pt.Y,n.use_xyz&&(Yt.Z=g.Pt.Z),ie=g.Pt.X>S.Pt.X):R.Pt.X>=gt&&R.Pt.X<=Mt?(Yt.X=R.Pt.X,Yt.Y=R.Pt.Y,n.use_xyz&&(Yt.Z=R.Pt.Z),ie=R.Pt.X>U.Pt.X):S.Pt.X>=gt&&S.Pt.X<=Mt?(Yt.X=S.Pt.X,Yt.Y=S.Pt.Y,n.use_xyz&&(Yt.Z=S.Pt.Z),ie=S.Pt.X>g.Pt.X):(Yt.X=U.Pt.X,Yt.Y=U.Pt.Y,n.use_xyz&&(Yt.Z=U.Pt.Z),ie=U.Pt.X>R.Pt.X),r.OutPt1=g,r.OutPt2=R,this.JoinHorz(g,S,R,U,Yt,ie)}else{for(S=g.Next;n.IntPoint.op_Equality(S.Pt,g.Pt)&&S!==g;)S=S.Next;var he=S.Pt.Y>g.Pt.Y||!n.ClipperBase.SlopesEqual4(g.Pt,S.Pt,r.OffPt,this.m_UseFullRange);if(he){for(S=g.Prev;n.IntPoint.op_Equality(S.Pt,g.Pt)&&S!==g;)S=S.Prev;if(S.Pt.Y>g.Pt.Y||!n.ClipperBase.SlopesEqual4(g.Pt,S.Pt,r.OffPt,this.m_UseFullRange))return!1}for(U=R.Next;n.IntPoint.op_Equality(U.Pt,R.Pt)&&U!==R;)U=U.Next;var Ie=U.Pt.Y>R.Pt.Y||!n.ClipperBase.SlopesEqual4(R.Pt,U.Pt,r.OffPt,this.m_UseFullRange);if(Ie){for(U=R.Prev;n.IntPoint.op_Equality(U.Pt,R.Pt)&&U!==R;)U=U.Prev;if(U.Pt.Y>R.Pt.Y||!n.ClipperBase.SlopesEqual4(R.Pt,U.Pt,r.OffPt,this.m_UseFullRange))return!1}return S===g||U===R||S===U||h===u&&he===Ie?!1:he?(S=this.DupOutPt(g,!1),U=this.DupOutPt(R,!0),g.Prev=R,R.Next=g,S.Next=U,U.Prev=S,r.OutPt1=g,r.OutPt2=S,!0):(S=this.DupOutPt(g,!0),U=this.DupOutPt(R,!1),g.Next=R,R.Prev=g,S.Prev=U,U.Next=S,r.OutPt1=g,r.OutPt2=S,!0)}},n.Clipper.GetBounds=function(r){for(var h=0,u=r.length;h<u&&r[h].length===0;)h++;if(h===u)return new n.IntRect(0,0,0,0);var g=new n.IntRect;for(g.left=r[h][0].X,g.right=g.left,g.top=r[h][0].Y,g.bottom=g.top;h<u;h++)for(var S=0,R=r[h].length;S<R;S++)r[h][S].X<g.left?g.left=r[h][S].X:r[h][S].X>g.right&&(g.right=r[h][S].X),r[h][S].Y<g.top?g.top=r[h][S].Y:r[h][S].Y>g.bottom&&(g.bottom=r[h][S].Y);return g},n.Clipper.prototype.GetBounds2=function(r){var h=r,u=new n.IntRect;for(u.left=r.Pt.X,u.right=r.Pt.X,u.top=r.Pt.Y,u.bottom=r.Pt.Y,r=r.Next;r!==h;)r.Pt.X<u.left&&(u.left=r.Pt.X),r.Pt.X>u.right&&(u.right=r.Pt.X),r.Pt.Y<u.top&&(u.top=r.Pt.Y),r.Pt.Y>u.bottom&&(u.bottom=r.Pt.Y),r=r.Next;return u},n.Clipper.PointInPolygon=function(r,h){var u=0,g=h.length;if(g<3)return 0;for(var S=h[0],R=1;R<=g;++R){var U=R===g?h[0]:h[R];if(U.Y===r.Y&&(U.X===r.X||S.Y===r.Y&&U.X>r.X==S.X<r.X))return-1;if(S.Y<r.Y!=U.Y<r.Y){if(S.X>=r.X)if(U.X>r.X)u=1-u;else{var q=(S.X-r.X)*(U.Y-r.Y)-(U.X-r.X)*(S.Y-r.Y);if(q===0)return-1;q>0==U.Y>S.Y&&(u=1-u)}else if(U.X>r.X){var q=(S.X-r.X)*(U.Y-r.Y)-(U.X-r.X)*(S.Y-r.Y);if(q===0)return-1;q>0==U.Y>S.Y&&(u=1-u)}}S=U}return u},n.Clipper.prototype.PointInPolygon=function(r,h){var u=0,g=h,S=r.X,R=r.Y,U=h.Pt.X,q=h.Pt.Y;do{h=h.Next;var Z=h.Pt.X,nt=h.Pt.Y;if(nt===R&&(Z===S||q===R&&Z>S==U<S))return-1;if(q<R!=nt<R){if(U>=S)if(Z>S)u=1-u;else{var yt=(U-S)*(nt-R)-(Z-S)*(q-R);if(yt===0)return-1;yt>0==nt>q&&(u=1-u)}else if(Z>S){var yt=(U-S)*(nt-R)-(Z-S)*(q-R);if(yt===0)return-1;yt>0==nt>q&&(u=1-u)}}U=Z,q=nt}while(g!==h);return u},n.Clipper.prototype.Poly2ContainsPoly1=function(r,h){var u=r;do{var g=this.PointInPolygon(u.Pt,h);if(g>=0)return g>0;u=u.Next}while(u!==r);return!0},n.Clipper.prototype.FixupFirstLefts1=function(r,h){for(var u,g,S=0,R=this.m_PolyOuts.length;S<R;S++)u=this.m_PolyOuts[S],g=n.Clipper.ParseFirstLeft(u.FirstLeft),u.Pts!==null&&g===r&&this.Poly2ContainsPoly1(u.Pts,h.Pts)&&(u.FirstLeft=h)},n.Clipper.prototype.FixupFirstLefts2=function(r,h){for(var u=h.FirstLeft,g,S,R=0,U=this.m_PolyOuts.length;R<U;R++)g=this.m_PolyOuts[R],!(g.Pts===null||g===h||g===r)&&(S=n.Clipper.ParseFirstLeft(g.FirstLeft),!(S!==u&&S!==r&&S!==h)&&(this.Poly2ContainsPoly1(g.Pts,r.Pts)?g.FirstLeft=r:this.Poly2ContainsPoly1(g.Pts,h.Pts)?g.FirstLeft=h:(g.FirstLeft===r||g.FirstLeft===h)&&(g.FirstLeft=u)))},n.Clipper.prototype.FixupFirstLefts3=function(r,h){for(var u,g,S=0,R=this.m_PolyOuts.length;S<R;S++)u=this.m_PolyOuts[S],g=n.Clipper.ParseFirstLeft(u.FirstLeft),u.Pts!==null&&g===r&&(u.FirstLeft=h)},n.Clipper.ParseFirstLeft=function(r){for(;r!==null&&r.Pts===null;)r=r.FirstLeft;return r},n.Clipper.prototype.JoinCommonEdges=function(){for(var r=0,h=this.m_Joins.length;r<h;r++){var u=this.m_Joins[r],g=this.GetOutRec(u.OutPt1.Idx),S=this.GetOutRec(u.OutPt2.Idx);if(!(g.Pts===null||S.Pts===null)&&!(g.IsOpen||S.IsOpen)){var R;g===S?R=g:this.OutRec1RightOfOutRec2(g,S)?R=S:this.OutRec1RightOfOutRec2(S,g)?R=g:R=this.GetLowermostRec(g,S),this.JoinPoints(u,g,S)&&(g===S?(g.Pts=u.OutPt1,g.BottomPt=null,S=this.CreateOutRec(),S.Pts=u.OutPt2,this.UpdateOutPtIdxs(S),this.Poly2ContainsPoly1(S.Pts,g.Pts)?(S.IsHole=!g.IsHole,S.FirstLeft=g,this.m_UsingPolyTree&&this.FixupFirstLefts2(S,g),(S.IsHole^this.ReverseSolution)==this.Area$1(S)>0&&this.ReversePolyPtLinks(S.Pts)):this.Poly2ContainsPoly1(g.Pts,S.Pts)?(S.IsHole=g.IsHole,g.IsHole=!S.IsHole,S.FirstLeft=g.FirstLeft,g.FirstLeft=S,this.m_UsingPolyTree&&this.FixupFirstLefts2(g,S),(g.IsHole^this.ReverseSolution)==this.Area$1(g)>0&&this.ReversePolyPtLinks(g.Pts)):(S.IsHole=g.IsHole,S.FirstLeft=g.FirstLeft,this.m_UsingPolyTree&&this.FixupFirstLefts1(g,S))):(S.Pts=null,S.BottomPt=null,S.Idx=g.Idx,g.IsHole=R.IsHole,R===S&&(g.FirstLeft=S.FirstLeft),S.FirstLeft=g,this.m_UsingPolyTree&&this.FixupFirstLefts3(S,g)))}}},n.Clipper.prototype.UpdateOutPtIdxs=function(r){var h=r.Pts;do h.Idx=r.Idx,h=h.Prev;while(h!==r.Pts)},n.Clipper.prototype.DoSimplePolygons=function(){for(var r=0;r<this.m_PolyOuts.length;){var h=this.m_PolyOuts[r++],u=h.Pts;if(!(u===null||h.IsOpen))do{for(var g=u.Next;g!==h.Pts;){if(n.IntPoint.op_Equality(u.Pt,g.Pt)&&g.Next!==u&&g.Prev!==u){var S=u.Prev,R=g.Prev;u.Prev=R,R.Next=u,g.Prev=S,S.Next=g,h.Pts=u;var U=this.CreateOutRec();U.Pts=g,this.UpdateOutPtIdxs(U),this.Poly2ContainsPoly1(U.Pts,h.Pts)?(U.IsHole=!h.IsHole,U.FirstLeft=h,this.m_UsingPolyTree&&this.FixupFirstLefts2(U,h)):this.Poly2ContainsPoly1(h.Pts,U.Pts)?(U.IsHole=h.IsHole,h.IsHole=!U.IsHole,U.FirstLeft=h.FirstLeft,h.FirstLeft=U,this.m_UsingPolyTree&&this.FixupFirstLefts2(h,U)):(U.IsHole=h.IsHole,U.FirstLeft=h.FirstLeft,this.m_UsingPolyTree&&this.FixupFirstLefts1(h,U)),g=u}g=g.Next}u=u.Next}while(u!==h.Pts)}},n.Clipper.Area=function(r){if(!Array.isArray(r))return 0;var h=r.length;if(h<3)return 0;for(var u=0,g=0,S=h-1;g<h;++g)u+=(r[S].X+r[g].X)*(r[S].Y-r[g].Y),S=g;return-u*.5},n.Clipper.prototype.Area=function(r){var h=r;if(r===null)return 0;var u=0;do u=u+(r.Prev.Pt.X+r.Pt.X)*(r.Prev.Pt.Y-r.Pt.Y),r=r.Next;while(r!==h);return u*.5},n.Clipper.prototype.Area$1=function(r){return this.Area(r.Pts)},n.Clipper.SimplifyPolygon=function(r,h){var u=new Array,g=new n.Clipper(0);return g.StrictlySimple=!0,g.AddPath(r,n.PolyType.ptSubject,!0),g.Execute(n.ClipType.ctUnion,u,h,h),u},n.Clipper.SimplifyPolygons=function(r,h){typeof h>"u"&&(h=n.PolyFillType.pftEvenOdd);var u=new Array,g=new n.Clipper(0);return g.StrictlySimple=!0,g.AddPaths(r,n.PolyType.ptSubject,!0),g.Execute(n.ClipType.ctUnion,u,h,h),u},n.Clipper.DistanceSqrd=function(r,h){var u=r.X-h.X,g=r.Y-h.Y;return u*u+g*g},n.Clipper.DistanceFromLineSqrd=function(r,h,u){var g=h.Y-u.Y,S=u.X-h.X,R=g*h.X+S*h.Y;return R=g*r.X+S*r.Y-R,R*R/(g*g+S*S)},n.Clipper.SlopesNearCollinear=function(r,h,u,g){return Math.abs(r.X-h.X)>Math.abs(r.Y-h.Y)?r.X>h.X==r.X<u.X?n.Clipper.DistanceFromLineSqrd(r,h,u)<g:h.X>r.X==h.X<u.X?n.Clipper.DistanceFromLineSqrd(h,r,u)<g:n.Clipper.DistanceFromLineSqrd(u,r,h)<g:r.Y>h.Y==r.Y<u.Y?n.Clipper.DistanceFromLineSqrd(r,h,u)<g:h.Y>r.Y==h.Y<u.Y?n.Clipper.DistanceFromLineSqrd(h,r,u)<g:n.Clipper.DistanceFromLineSqrd(u,r,h)<g},n.Clipper.PointsAreClose=function(r,h,u){var g=r.X-h.X,S=r.Y-h.Y;return g*g+S*S<=u},n.Clipper.ExcludeOp=function(r){var h=r.Prev;return h.Next=r.Next,r.Next.Prev=h,h.Idx=0,h},n.Clipper.CleanPolygon=function(r,h){typeof h>"u"&&(h=1.415);var u=r.length;if(u===0)return new Array;for(var g=new Array(u),S=0;S<u;++S)g[S]=new n.OutPt;for(var S=0;S<u;++S)g[S].Pt=r[S],g[S].Next=g[(S+1)%u],g[S].Next.Prev=g[S],g[S].Idx=0;for(var R=h*h,U=g[0];U.Idx===0&&U.Next!==U.Prev;)n.Clipper.PointsAreClose(U.Pt,U.Prev.Pt,R)?(U=n.Clipper.ExcludeOp(U),u--):n.Clipper.PointsAreClose(U.Prev.Pt,U.Next.Pt,R)?(n.Clipper.ExcludeOp(U.Next),U=n.Clipper.ExcludeOp(U),u-=2):n.Clipper.SlopesNearCollinear(U.Prev.Pt,U.Pt,U.Next.Pt,R)?(U=n.Clipper.ExcludeOp(U),u--):(U.Idx=1,U=U.Next);u<3&&(u=0);for(var q=new Array(u),S=0;S<u;++S)q[S]=new n.IntPoint1(U.Pt),U=U.Next;return g=null,q},n.Clipper.CleanPolygons=function(r,h){for(var u=new Array(r.length),g=0,S=r.length;g<S;g++)u[g]=n.Clipper.CleanPolygon(r[g],h);return u},n.Clipper.Minkowski=function(r,h,u,g){var S=g?1:0,R=r.length,U=h.length,q=new Array;if(u)for(var Z=0;Z<U;Z++){for(var nt=new Array(R),yt=0,gt=r.length,Mt=r[yt];yt<gt;yt++,Mt=r[yt])nt[yt]=new n.IntPoint2(h[Z].X+Mt.X,h[Z].Y+Mt.Y);q.push(nt)}else for(var Z=0;Z<U;Z++){for(var nt=new Array(R),yt=0,gt=r.length,Mt=r[yt];yt<gt;yt++,Mt=r[yt])nt[yt]=new n.IntPoint2(h[Z].X-Mt.X,h[Z].Y-Mt.Y);q.push(nt)}for(var Yt=new Array,Z=0;Z<U-1+S;Z++)for(var yt=0;yt<R;yt++){var ie=new Array;ie.push(q[Z%U][yt%R]),ie.push(q[(Z+1)%U][yt%R]),ie.push(q[(Z+1)%U][(yt+1)%R]),ie.push(q[Z%U][(yt+1)%R]),n.Clipper.Orientation(ie)||ie.reverse(),Yt.push(ie)}return Yt},n.Clipper.MinkowskiSum=function(r,h,u){if(h[0]instanceof Array){for(var S=h,U=new n.Paths,R=new n.Clipper,q=0;q<S.length;++q){var Z=n.Clipper.Minkowski(r,S[q],!0,u);if(R.AddPaths(Z,n.PolyType.ptSubject,!0),u){var g=n.Clipper.TranslatePath(S[q],r[0]);R.AddPath(g,n.PolyType.ptClip,!0)}}return R.Execute(n.ClipType.ctUnion,U,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),U}else{var g=h,S=n.Clipper.Minkowski(r,g,!0,u),R=new n.Clipper;return R.AddPaths(S,n.PolyType.ptSubject,!0),R.Execute(n.ClipType.ctUnion,S,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),S}},n.Clipper.TranslatePath=function(r,h){for(var u=new n.Path,g=0;g<r.length;g++)u.push(new n.IntPoint2(r[g].X+h.X,r[g].Y+h.Y));return u},n.Clipper.MinkowskiDiff=function(r,h){var u=n.Clipper.Minkowski(r,h,!1,!0),g=new n.Clipper;return g.AddPaths(u,n.PolyType.ptSubject,!0),g.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),u},n.Clipper.PolyTreeToPaths=function(r){var h=new Array;return n.Clipper.AddPolyNodeToPaths(r,n.Clipper.NodeType.ntAny,h),h},n.Clipper.AddPolyNodeToPaths=function(r,h,u){var g=!0;switch(h){case n.Clipper.NodeType.ntOpen:return;case n.Clipper.NodeType.ntClosed:g=!r.IsOpen;break;default:break}r.m_polygon.length>0&&g&&u.push(r.m_polygon);for(var S=0,R=r.Childs(),U=R.length,q=R[S];S<U;S++,q=R[S])n.Clipper.AddPolyNodeToPaths(q,h,u)},n.Clipper.OpenPathsFromPolyTree=function(r){for(var h=new n.Paths,u=0,g=r.ChildCount();u<g;u++)r.Childs()[u].IsOpen&&h.push(r.Childs()[u].m_polygon);return h},n.Clipper.ClosedPathsFromPolyTree=function(r){var h=new n.Paths;return n.Clipper.AddPolyNodeToPaths(r,n.Clipper.NodeType.ntClosed,h),h},St(n.Clipper,n.ClipperBase),n.Clipper.NodeType={ntAny:0,ntOpen:1,ntClosed:2},n.ClipperOffset=function(r,h){typeof r>"u"&&(r=2),typeof h>"u"&&(h=n.ClipperOffset.def_arc_tolerance),this.m_destPolys=new n.Paths,this.m_srcPoly=new n.Path,this.m_destPoly=new n.Path,this.m_normals=new Array,this.m_delta=0,this.m_sinA=0,this.m_sin=0,this.m_cos=0,this.m_miterLim=0,this.m_StepsPerRad=0,this.m_lowest=new n.IntPoint0,this.m_polyNodes=new n.PolyNode,this.MiterLimit=r,this.ArcTolerance=h,this.m_lowest.X=-1},n.ClipperOffset.two_pi=6.28318530717959,n.ClipperOffset.def_arc_tolerance=.25,n.ClipperOffset.prototype.Clear=function(){n.Clear(this.m_polyNodes.Childs()),this.m_lowest.X=-1},n.ClipperOffset.Round=n.Clipper.Round,n.ClipperOffset.prototype.AddPath=function(r,h,u){var g=r.length-1;if(!(g<0)){var S=new n.PolyNode;if(S.m_jointype=h,S.m_endtype=u,u===n.EndType.etClosedLine||u===n.EndType.etClosedPolygon)for(;g>0&&n.IntPoint.op_Equality(r[0],r[g]);)g--;S.m_polygon.push(r[0]);for(var R=0,U=0,q=1;q<=g;q++)n.IntPoint.op_Inequality(S.m_polygon[R],r[q])&&(R++,S.m_polygon.push(r[q]),(r[q].Y>S.m_polygon[U].Y||r[q].Y===S.m_polygon[U].Y&&r[q].X<S.m_polygon[U].X)&&(U=R));if(!(u===n.EndType.etClosedPolygon&&R<2)&&(this.m_polyNodes.AddChild(S),u===n.EndType.etClosedPolygon))if(this.m_lowest.X<0)this.m_lowest=new n.IntPoint2(this.m_polyNodes.ChildCount()-1,U);else{var Z=this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon[this.m_lowest.Y];(S.m_polygon[U].Y>Z.Y||S.m_polygon[U].Y===Z.Y&&S.m_polygon[U].X<Z.X)&&(this.m_lowest=new n.IntPoint2(this.m_polyNodes.ChildCount()-1,U))}}},n.ClipperOffset.prototype.AddPaths=function(r,h,u){for(var g=0,S=r.length;g<S;g++)this.AddPath(r[g],h,u)},n.ClipperOffset.prototype.FixOrientations=function(){if(this.m_lowest.X>=0&&!n.Clipper.Orientation(this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon))for(var r=0;r<this.m_polyNodes.ChildCount();r++){var h=this.m_polyNodes.Childs()[r];(h.m_endtype===n.EndType.etClosedPolygon||h.m_endtype===n.EndType.etClosedLine&&n.Clipper.Orientation(h.m_polygon))&&h.m_polygon.reverse()}else for(var r=0;r<this.m_polyNodes.ChildCount();r++){var h=this.m_polyNodes.Childs()[r];h.m_endtype===n.EndType.etClosedLine&&!n.Clipper.Orientation(h.m_polygon)&&h.m_polygon.reverse()}},n.ClipperOffset.GetUnitNormal=function(r,h){var u=h.X-r.X,g=h.Y-r.Y;if(u===0&&g===0)return new n.DoublePoint2(0,0);var S=1/Math.sqrt(u*u+g*g);return u*=S,g*=S,new n.DoublePoint2(g,-u)},n.ClipperOffset.prototype.DoOffset=function(r){if(this.m_destPolys=new Array,this.m_delta=r,n.ClipperBase.near_zero(r)){for(var h=0;h<this.m_polyNodes.ChildCount();h++){var u=this.m_polyNodes.Childs()[h];u.m_endtype===n.EndType.etClosedPolygon&&this.m_destPolys.push(u.m_polygon)}return}this.MiterLimit>2?this.m_miterLim=2/(this.MiterLimit*this.MiterLimit):this.m_miterLim=.5;var g;this.ArcTolerance<=0?g=n.ClipperOffset.def_arc_tolerance:this.ArcTolerance>Math.abs(r)*n.ClipperOffset.def_arc_tolerance?g=Math.abs(r)*n.ClipperOffset.def_arc_tolerance:g=this.ArcTolerance;var S=3.14159265358979/Math.acos(1-g/Math.abs(r));this.m_sin=Math.sin(n.ClipperOffset.two_pi/S),this.m_cos=Math.cos(n.ClipperOffset.two_pi/S),this.m_StepsPerRad=S/n.ClipperOffset.two_pi,r<0&&(this.m_sin=-this.m_sin);for(var h=0;h<this.m_polyNodes.ChildCount();h++){var u=this.m_polyNodes.Childs()[h];this.m_srcPoly=u.m_polygon;var R=this.m_srcPoly.length;if(!(R===0||r<=0&&(R<3||u.m_endtype!==n.EndType.etClosedPolygon))){if(this.m_destPoly=new Array,R===1){if(u.m_jointype===n.JoinType.jtRound)for(var U=1,q=0,Z=1;Z<=S;Z++){this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+U*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y+q*r)));var nt=U;U=U*this.m_cos-this.m_sin*q,q=nt*this.m_sin+q*this.m_cos}else for(var U=-1,q=-1,Z=0;Z<4;++Z)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+U*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y+q*r))),U<0?U=1:q<0?q=1:U=-1;this.m_destPolys.push(this.m_destPoly);continue}this.m_normals.length=0;for(var Z=0;Z<R-1;Z++)this.m_normals.push(n.ClipperOffset.GetUnitNormal(this.m_srcPoly[Z],this.m_srcPoly[Z+1]));if(u.m_endtype===n.EndType.etClosedLine||u.m_endtype===n.EndType.etClosedPolygon?this.m_normals.push(n.ClipperOffset.GetUnitNormal(this.m_srcPoly[R-1],this.m_srcPoly[0])):this.m_normals.push(new n.DoublePoint1(this.m_normals[R-2])),u.m_endtype===n.EndType.etClosedPolygon){for(var yt=R-1,Z=0;Z<R;Z++)yt=this.OffsetPoint(Z,yt,u.m_jointype);this.m_destPolys.push(this.m_destPoly)}else if(u.m_endtype===n.EndType.etClosedLine){for(var yt=R-1,Z=0;Z<R;Z++)yt=this.OffsetPoint(Z,yt,u.m_jointype);this.m_destPolys.push(this.m_destPoly),this.m_destPoly=new Array;for(var gt=this.m_normals[R-1],Z=R-1;Z>0;Z--)this.m_normals[Z]=new n.DoublePoint2(-this.m_normals[Z-1].X,-this.m_normals[Z-1].Y);this.m_normals[0]=new n.DoublePoint2(-gt.X,-gt.Y),yt=0;for(var Z=R-1;Z>=0;Z--)yt=this.OffsetPoint(Z,yt,u.m_jointype);this.m_destPolys.push(this.m_destPoly)}else{for(var yt=0,Z=1;Z<R-1;++Z)yt=this.OffsetPoint(Z,yt,u.m_jointype);var Mt;if(u.m_endtype===n.EndType.etOpenButt){var Z=R-1;Mt=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[Z].X+this.m_normals[Z].X*r),n.ClipperOffset.Round(this.m_srcPoly[Z].Y+this.m_normals[Z].Y*r)),this.m_destPoly.push(Mt),Mt=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[Z].X-this.m_normals[Z].X*r),n.ClipperOffset.Round(this.m_srcPoly[Z].Y-this.m_normals[Z].Y*r)),this.m_destPoly.push(Mt)}else{var Z=R-1;yt=R-2,this.m_sinA=0,this.m_normals[Z]=new n.DoublePoint2(-this.m_normals[Z].X,-this.m_normals[Z].Y),u.m_endtype===n.EndType.etOpenSquare?this.DoSquare(Z,yt):this.DoRound(Z,yt)}for(var Z=R-1;Z>0;Z--)this.m_normals[Z]=new n.DoublePoint2(-this.m_normals[Z-1].X,-this.m_normals[Z-1].Y);this.m_normals[0]=new n.DoublePoint2(-this.m_normals[1].X,-this.m_normals[1].Y),yt=R-1;for(var Z=yt-1;Z>0;--Z)yt=this.OffsetPoint(Z,yt,u.m_jointype);u.m_endtype===n.EndType.etOpenButt?(Mt=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X-this.m_normals[0].X*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y-this.m_normals[0].Y*r)),this.m_destPoly.push(Mt),Mt=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+this.m_normals[0].X*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y+this.m_normals[0].Y*r)),this.m_destPoly.push(Mt)):(yt=1,this.m_sinA=0,u.m_endtype===n.EndType.etOpenSquare?this.DoSquare(0,1):this.DoRound(0,1)),this.m_destPolys.push(this.m_destPoly)}}}},n.ClipperOffset.prototype.Execute=function(){var r=arguments,h=r[0]instanceof n.PolyTree;if(h){var u=r[0],g=r[1];u.Clear(),this.FixOrientations(),this.DoOffset(g);var S=new n.Clipper(0);if(S.AddPaths(this.m_destPolys,n.PolyType.ptSubject,!0),g>0)S.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftPositive,n.PolyFillType.pftPositive);else{var R=n.Clipper.GetBounds(this.m_destPolys),U=new n.Path;if(U.push(new n.IntPoint2(R.left-10,R.bottom+10)),U.push(new n.IntPoint2(R.right+10,R.bottom+10)),U.push(new n.IntPoint2(R.right+10,R.top-10)),U.push(new n.IntPoint2(R.left-10,R.top-10)),S.AddPath(U,n.PolyType.ptSubject,!0),S.ReverseSolution=!0,S.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftNegative,n.PolyFillType.pftNegative),u.ChildCount()===1&&u.Childs()[0].ChildCount()>0){var q=u.Childs()[0];u.Childs()[0]=q.Childs()[0],u.Childs()[0].m_Parent=u;for(var Z=1;Z<q.ChildCount();Z++)u.AddChild(q.Childs()[Z])}else u.Clear()}}else{var u=r[0],g=r[1];n.Clear(u),this.FixOrientations(),this.DoOffset(g);var S=new n.Clipper(0);if(S.AddPaths(this.m_destPolys,n.PolyType.ptSubject,!0),g>0)S.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftPositive,n.PolyFillType.pftPositive);else{var R=n.Clipper.GetBounds(this.m_destPolys),U=new n.Path;U.push(new n.IntPoint2(R.left-10,R.bottom+10)),U.push(new n.IntPoint2(R.right+10,R.bottom+10)),U.push(new n.IntPoint2(R.right+10,R.top-10)),U.push(new n.IntPoint2(R.left-10,R.top-10)),S.AddPath(U,n.PolyType.ptSubject,!0),S.ReverseSolution=!0,S.Execute(n.ClipType.ctUnion,u,n.PolyFillType.pftNegative,n.PolyFillType.pftNegative),u.length>0&&u.splice(0,1)}}},n.ClipperOffset.prototype.OffsetPoint=function(r,h,u){if(this.m_sinA=this.m_normals[h].X*this.m_normals[r].Y-this.m_normals[r].X*this.m_normals[h].Y,Math.abs(this.m_sinA*this.m_delta)<1){var g=this.m_normals[h].X*this.m_normals[r].X+this.m_normals[r].Y*this.m_normals[h].Y;if(g>0)return this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[h].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[h].Y*this.m_delta))),h}else this.m_sinA>1?this.m_sinA=1:this.m_sinA<-1&&(this.m_sinA=-1);if(this.m_sinA*this.m_delta<0)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[h].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[h].Y*this.m_delta))),this.m_destPoly.push(new n.IntPoint1(this.m_srcPoly[r])),this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[r].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[r].Y*this.m_delta)));else switch(u){case n.JoinType.jtMiter:{var S=1+(this.m_normals[r].X*this.m_normals[h].X+this.m_normals[r].Y*this.m_normals[h].Y);S>=this.m_miterLim?this.DoMiter(r,h,S):this.DoSquare(r,h);break}case n.JoinType.jtSquare:this.DoSquare(r,h);break;case n.JoinType.jtRound:this.DoRound(r,h);break}return h=r,h},n.ClipperOffset.prototype.DoSquare=function(r,h){var u=Math.tan(Math.atan2(this.m_sinA,this.m_normals[h].X*this.m_normals[r].X+this.m_normals[h].Y*this.m_normals[r].Y)/4);this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_delta*(this.m_normals[h].X-this.m_normals[h].Y*u)),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_delta*(this.m_normals[h].Y+this.m_normals[h].X*u)))),this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_delta*(this.m_normals[r].X+this.m_normals[r].Y*u)),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_delta*(this.m_normals[r].Y-this.m_normals[r].X*u))))},n.ClipperOffset.prototype.DoMiter=function(r,h,u){var g=this.m_delta/u;this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+(this.m_normals[h].X+this.m_normals[r].X)*g),n.ClipperOffset.Round(this.m_srcPoly[r].Y+(this.m_normals[h].Y+this.m_normals[r].Y)*g)))},n.ClipperOffset.prototype.DoRound=function(r,h){for(var u=Math.atan2(this.m_sinA,this.m_normals[h].X*this.m_normals[r].X+this.m_normals[h].Y*this.m_normals[r].Y),g=Math.max(n.Cast_Int32(n.ClipperOffset.Round(this.m_StepsPerRad*Math.abs(u))),1),S=this.m_normals[h].X,R=this.m_normals[h].Y,U,q=0;q<g;++q)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+S*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+R*this.m_delta))),U=S,S=S*this.m_cos-this.m_sin*R,R=U*this.m_sin+R*this.m_cos;this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[r].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[r].Y*this.m_delta)))},n.Error=function(r){try{throw new Error(r)}catch(h){alert(h.message)}},n.JS={},n.JS.AreaOfPolygon=function(r,h){return h||(h=1),n.Clipper.Area(r)/(h*h)},n.JS.AreaOfPolygons=function(r,h){h||(h=1);for(var u=0,g=0;g<r.length;g++)u+=n.Clipper.Area(r[g]);return u/(h*h)},n.JS.BoundsOfPath=function(r,h){return n.JS.BoundsOfPaths([r],h)},n.JS.BoundsOfPaths=function(r,h){h||(h=1);var u=n.Clipper.GetBounds(r);return u.left/=h,u.bottom/=h,u.right/=h,u.top/=h,u},n.JS.Clean=function(g,h){if(!(g instanceof Array))return[];var u=g[0]instanceof Array,g=n.JS.Clone(g);if(typeof h!="number"||h===null)return n.Error("Delta is not a number in Clean()."),g;if(g.length===0||g.length===1&&g[0].length===0||h<0)return g;u||(g=[g]);for(var S=g.length,R,U,q,Z,nt,yt,gt,Mt=[],Yt=0;Yt<S;Yt++)if(U=g[Yt],R=U.length,R!==0){if(R<3){q=U,Mt.push(q);continue}for(q=U,Z=h*h,nt=U[0],yt=1,gt=1;gt<R;gt++)(U[gt].X-nt.X)*(U[gt].X-nt.X)+(U[gt].Y-nt.Y)*(U[gt].Y-nt.Y)<=Z||(q[yt]=U[gt],nt=U[gt],yt++);nt=U[yt-1],(U[0].X-nt.X)*(U[0].X-nt.X)+(U[0].Y-nt.Y)*(U[0].Y-nt.Y)<=Z&&yt--,yt<R&&q.splice(yt,R-yt),q.length&&Mt.push(q)}return!u&&Mt.length?Mt=Mt[0]:!u&&Mt.length===0?Mt=[]:u&&Mt.length===0&&(Mt=[[]]),Mt},n.JS.Clone=function(r){if(!(r instanceof Array))return[];if(r.length===0)return[];if(r.length===1&&r[0].length===0)return[[]];var h=r[0]instanceof Array;h||(r=[r]);var u=r.length,g,S,R,U,q=new Array(u);for(S=0;S<u;S++){for(g=r[S].length,U=new Array(g),R=0;R<g;R++)U[R]={X:r[S][R].X,Y:r[S][R].Y};q[S]=U}return h||(q=q[0]),q},n.JS.Lighten=function(r,h){if(!(r instanceof Array))return[];if(typeof h!="number"||h===null)return n.Error("Tolerance is not a number in Lighten()."),n.JS.Clone(r);if(r.length===0||r.length===1&&r[0].length===0||h<0)return n.JS.Clone(r);var u=r[0]instanceof Array;u||(r=[r]);var g,S,R,U,q,Z,nt,yt,gt,Mt,Yt,ie,he,Ie,vn,Qn,Us,jm=r.length,Km=h*h,ks=[];for(g=0;g<jm;g++)if(R=r[g],Z=R.length,Z!==0){for(U=0;U<1e6;U++){for(q=[],Z=R.length,R[Z-1].X!==R[0].X||R[Z-1].Y!==R[0].Y?(ie=1,R.push({X:R[0].X,Y:R[0].Y}),Z=R.length):ie=0,Yt=[],S=0;S<Z-2;S++)nt=R[S],gt=R[S+1],yt=R[S+2],Qn=nt.X,Us=nt.Y,he=yt.X-Qn,Ie=yt.Y-Us,(he!==0||Ie!==0)&&(vn=((gt.X-Qn)*he+(gt.Y-Us)*Ie)/(he*he+Ie*Ie),vn>1?(Qn=yt.X,Us=yt.Y):vn>0&&(Qn+=he*vn,Us+=Ie*vn)),he=gt.X-Qn,Ie=gt.Y-Us,Mt=he*he+Ie*Ie,Mt<=Km&&(Yt[S+1]=1,S++);for(q.push({X:R[0].X,Y:R[0].Y}),S=1;S<Z-1;S++)Yt[S]||q.push({X:R[S].X,Y:R[S].Y});if(q.push({X:R[Z-1].X,Y:R[Z-1].Y}),ie&&R.pop(),Yt.length)R=q;else break}Z=q.length,q[Z-1].X===q[0].X&&q[Z-1].Y===q[0].Y&&q.pop(),q.length>2&&ks.push(q)}return u||(ks=ks[0]),typeof ks>"u"&&(ks=[]),ks},n.JS.PerimeterOfPath=function(r,h,u){if(typeof r>"u")return 0;var g=Math.sqrt,S=0,R,U,q=0,Z=0,nt=0,yt=0,gt=r.length;if(gt<2)return 0;for(h&&(r[gt]=r[0],gt++);--gt;)R=r[gt],q=R.X,Z=R.Y,U=r[gt-1],nt=U.X,yt=U.Y,S+=g((q-nt)*(q-nt)+(Z-yt)*(Z-yt));return h&&r.pop(),S/u},n.JS.PerimeterOfPaths=function(r,h,u){u||(u=1);for(var g=0,S=0;S<r.length;S++)g+=n.JS.PerimeterOfPath(r[S],h,u);return g},n.JS.ScaleDownPath=function(r,h){var u,g;for(h||(h=1),u=r.length;u--;)g=r[u],g.X=g.X/h,g.Y=g.Y/h},n.JS.ScaleDownPaths=function(r,h){var u,g,S;for(h||(h=1),u=r.length;u--;)for(g=r[u].length;g--;)S=r[u][g],S.X=S.X/h,S.Y=S.Y/h},n.JS.ScaleUpPath=function(r,h){var u,g,S=Math.round;for(h||(h=1),u=r.length;u--;)g=r[u],g.X=S(g.X*h),g.Y=S(g.Y*h)},n.JS.ScaleUpPaths=function(r,h){var u,g,S,R=Math.round;for(h||(h=1),u=r.length;u--;)for(g=r[u].length;g--;)S=r[u][g],S.X=R(S.X*h),S.Y=R(S.Y*h)},n.ExPolygons=function(){return[]},n.ExPolygon=function(){this.outer=null,this.holes=null},n.JS.AddOuterPolyNodeToExPolygons=function(r,h){var u=new n.ExPolygon;u.outer=r.Contour();var g=r.Childs(),S=g.length;u.holes=new Array(S);var R,U,q,Z,nt,yt;for(q=0;q<S;q++)for(R=g[q],u.holes[q]=R.Contour(),Z=0,nt=R.Childs(),yt=nt.length;Z<yt;Z++)U=nt[Z],n.JS.AddOuterPolyNodeToExPolygons(U,h);h.push(u)},n.JS.ExPolygonsToPaths=function(r){var h,u,g,S,R=new n.Paths;for(h=0,g=r.length;h<g;h++)for(R.push(r[h].outer),u=0,S=r[h].holes.length;u<S;u++)R.push(r[h].holes[u]);return R},n.JS.PolyTreeToExPolygons=function(r){var h=new n.ExPolygons,u,g,S,R;for(g=0,S=r.Childs(),R=S.length;g<R;g++)u=S[g],n.JS.AddOuterPolyNodeToExPolygons(u,h);return h}})()});function ha(n,t,e,i=He.default.PolyFillType.pftNonZero){let s=new He.default.Clipper;s.AddPaths(ca(t),He.default.PolyType.ptSubject,!0),e&&s.AddPaths(ca(e),He.default.PolyType.ptClip,!0);let o=new He.default.Paths;return s.Execute(n,o,i,i),Jc(o)}function xe(n,t,e=M0/Ni){return n.length?(t<-2*Zc&&(n=Nf(n,-Zc,e),t+=Zc),Nf(n,t,e)):[]}function Nf(n,t,e){if(!n.length)return[];let i=new He.default.ClipperOffset(2,e*Ni);i.AddPaths(ca(n),He.default.JoinType.jtRound,He.default.EndType.etClosedPolygon);let s=new He.default.Paths;return i.Execute(s,t*Ni),Jc(s)}function Ye(n){let t=0;for(let e=0,i=n.length-1;e<n.length;i=e++)t+=(n[i][0]+n[e][0])*(n[i][1]-n[e][1]);return-t/2}function fs(n){let t=1/0,e=1/0,i=-1/0,s=-1/0;for(let o of n)for(let[c,l]of o)c<t&&(t=c),c>i&&(i=c),l<e&&(e=l),l>s&&(s=l);return{minX:t,minY:e,maxX:i,maxY:s}}function On(n){if(!n.length)return[];let t=new He.default.Clipper;t.AddPaths(ca(n),He.default.PolyType.ptSubject,!0);let e=new He.default.PolyTree;t.Execute(He.default.ClipType.ctUnion,e,He.default.PolyFillType.pftNonZero,He.default.PolyFillType.pftNonZero);let i=[],s=o=>{for(let c of o.Childs()){if(c.IsHole()){s(c);continue}let l=c.Childs().map(a=>a.Contour());i.push(Jc([c.Contour(),...l]));for(let a of c.Childs())s(a)}};return s(e),i}function mi([n,t],e){let i=!1;for(let s=0,o=e.length-1;s<e.length;o=s++){let[c,l]=e[s],[a,f]=e[o];l>t!=f>t&&n<(a-c)*(t-l)/(f-l)+c&&(i=!i)}return i}function Ge(n,t=1e-4){return n.filter(e=>e.length>=3&&Math.abs(Ye(e))>t)}function S0(n,t=.005){if(n.length<8)return n;let e=0,i=-1;for(let l=1;l<n.length;l++){let a=(n[l][0]-n[0][0])**2+(n[l][1]-n[0][1])**2;a>i&&(i=a,e=l)}let s=l=>{let a=new Uint8Array(l.length);a[0]=a[l.length-1]=1;let f=[[0,l.length-1]];for(;f.length;){let[d,m]=f.pop(),[p,x]=l[d],[y,M]=l[m],v=Math.hypot(y-p,M-x)||1e-12,_=-1,C=t;for(let P=d+1;P<m;P++){let w=Math.abs((y-p)*(x-l[P][1])-(p-l[P][0])*(M-x))/v;w>C&&(C=w,_=P)}_>0&&(a[_]=1,f.push([d,_],[_,m]))}return l.filter((d,m)=>a[m])},o=s(n.slice(0,e+1)),c=s([...n.slice(e),n[0]]);return[...o,...c.slice(1,-1)]}var He,Ni,M0,ca,Jc,Df,Dn,ei,ua,Zc,pi,ni,Vs=Qt(()=>{He=Zu(Lf(),1),Ni=1e3,M0=.01*Ni,ca=n=>n.map(t=>t.map(([e,i])=>({X:Math.round(e*Ni),Y:Math.round(i*Ni)}))),Jc=n=>n.map(t=>t.map(e=>[e.X/Ni,e.Y/Ni]));Df=n=>ha(He.default.ClipType.ctUnion,n,null,He.default.PolyFillType.pftEvenOdd),Dn=n=>ha(He.default.ClipType.ctUnion,n,null),ei=(n,t)=>ha(He.default.ClipType.ctDifference,n,t),ua=(n,t)=>ha(He.default.ClipType.ctIntersection,n,t);Zc=.005;pi=n=>n.reduce((t,e)=>t+Ye(e),0);ni=(n,t)=>n.map(e=>S0(e,t)).filter(e=>e.length>=3)});function Of(n,t,e,i,s,o){var c=fa[e]||fa.mdf,l=i||{},a={conservative:{chip:.75,cut:.75},aggressive:{chip:1.25,cut:1.2}}[s]||{chip:1,cut:1},f=Math.round(Math.min(l.maxRpm||24e3,Math.max(l.minRpm||0,c.rpm))),d=n>0?n:0,m=Math.min(c.maxChip,c.chip*d),p=t>=1?t:2,x=Math.min(l.maxFeed||4e3,4e3),y=Math.min(f,Math.max(l.minRpm||0,12e3)),M=f*p*m>x&&f>y;M&&(f=Math.max(y,Math.round(x/(p*m)/100)*100));var v=f<=y&&f*p*m>x?Math.max(x,l.maxFeed||0):x,_=Math.floor(l.maxRpm||24e3),C=Math.min(150,x),P=!M&&m>0&&f*p*m<C&&f<_;P&&(f=Math.min(_,Math.ceil(C/(p*m)/100)*100));var w=f*p,N=Math.min(v,w*m),A=a.chip<1?N*(c.keepChip?1:a.chip):w*Math.min(c.maxChip,c.chip*d*a.chip),I=o||{},E=Math.max(.05,n*c.stepdown*a.cut),O=0;if(I.compression&&c.wood&&I.depthMm>0&&n>0){var k=n>=9.5&&s!=="aggressive"?1:n>=6?3:n>=3?2:1,D=Math.min(I.fluteMm>0?I.fluteMm:1/0,k*n);O=Math.max(1,Math.ceil(I.depthMm/D-1e-9)),E=I.depthMm/O}I.fluteMm>0&&(E=Math.min(E,I.fluteMm));var H=I.stepMm>0?I.stepMm:E,G=n>0?H/n:0,z=Math.min(v,A);if(!c.keepChip&&G>1&&A>0){var W=A*Math.max(.75,1-.125*(G-1)),$=Math.min(A,w*(c.minChip||0)*a.chip);A=Math.max(W,$)}var K=Math.min(v,A),ot=Math.round(K),j=z>0?K/z:1;return{rpm:f,chipMm:K/w,feedMm:ot,capped:A>v,maxFeedMm:v,rpmLowered:M,rpmRaised:P,deepChip:j,passes:O,plungeMm:Math.round(Math.min(l.maxPlunge||1/0,x*.3,Math.max(ot*.3,Math.min(60,ot*.5)))),stepMm:E,stepoverPct:Math.round(Math.min(.9,c.stepover*a.cut)*100)}}var fa,Ff=Qt(()=>{fa={softwood:{name:"Softwood",note:"Pine, cedar",rpm:18e3,chip:.012,maxChip:.25,minChip:.05,stepdown:.5,stepover:.45,ramp:5,wood:!0},hardwood:{name:"Hardwood",note:"Oak, maple, walnut",rpm:18e3,chip:.009,maxChip:.2,minChip:.05,stepdown:.35,stepover:.4,ramp:4,wood:!0},mdf:{name:"MDF / Plywood",note:"Sheet goods",rpm:18e3,chip:.012,maxChip:.25,minChip:.05,stepdown:.5,stepover:.45,ramp:5,wood:!0},hdpe:{name:"HDPE",note:"Cutting boards, UHMW",rpm:15e3,chip:.02,maxChip:.25,stepdown:.3,stepover:.4,ramp:3,keepChip:!0},acrylic:{name:"Acrylic",note:"Cast or extruded",rpm:16e3,chip:.015,maxChip:.2,stepdown:.3,stepover:.4,ramp:3,keepChip:!0},polycarbonate:{name:"Polycarbonate",note:"Lexan",rpm:16e3,chip:.018,maxChip:.22,stepdown:.3,stepover:.4,ramp:3,keepChip:!0},aluminum:{name:"Aluminum",note:"6061",rpm:18e3,chip:.0045,maxChip:.06,stepdown:.1,stepover:.25,ramp:2,keepChip:!0},foam:{name:"Foam",note:"Tooling board",rpm:12e3,chip:.02,maxChip:.4,minChip:.05,stepdown:1,stepover:.6,ramp:10}}});function eo(n){let t=String(n.type||"").toLowerCase().replace(/[-_]/g," ");return Uf.has(t)?t:/keyhole|round ?over|\bcove\b|bowl|ogee|dovetail/i.test(n.name||"")?"profile":E0.has(t)||t.startsWith("flat")?"flat":t.startsWith("surfac")?"surfacing":t.startsWith("drill")?"drill":t.startsWith("ball")?"ball":t.startsWith("v")?"vbit":t.startsWith("chamfer")?"chamfer":t.startsWith("thread")?"threadmill":t||"flat"}function ds(n,t){return(typeof t=="string"?t:t?.mode)==="toolId"?n.toolId??n.id:n.toolNumber?n.toolNumber:t?.manual?.get(n.id)??n.toolId??n.id}function kf(n,t,e=0,i=null){if(n==="toolId")return{mode:n};let s=new Set(t.filter(a=>a.toolNumber).map(a=>a.toolNumber));for(let a=1;a<=e;a++)s.add(a);i&&s.add(i);let o=new Map,c=t.filter(a=>!a.toolNumber);for(let a of c){let f=a.toolId??a.id;f>e&&!s.has(f)&&(o.set(a.id,f),s.add(f))}let l=e+1;for(let a of c)if(!o.has(a.id)){for(;s.has(l);)l++;o.set(a.id,l),s.add(l)}return{mode:n,manual:o}}function Bf(n){return(n||[]).filter(t=>t&&t.diameter>0).map(t=>({id:t.id,toolId:t.toolId??t.id,toolNumber:t.toolNumber??null,name:t.name||`${t.diameter} mm ${eo(t)}`,kind:eo(t),diameter:Number(t.diameter),fluteLength:Number(t.dimensions?.flute_length)||null,flutes:Number(t.metadata?.flutes)||2,cut:T0(t),.../^(vbit|chamfer)$/.test(eo(t))?{angle:C0(t)}:{},...eo(t)==="threadmill"?A0(t):{}}))}function T0(n){let t=String(n.type||""),e=String(n.name||"");return/^compression$/i.test(t)||/\bcompression\b/i.test(e)?"compression":/^down[-_ ]?cut$/i.test(t)||/\bdown[-_ ]?(cut|shear|spiral)\b/i.test(e)?"down":""}function A0(n){let t=n.metadata||{},i=[t.sku,n.name,t.notes].filter(Boolean).join(" ").match(/D\s*(\d+(?:\.\d+)?)\s*[×xX*]\s*P(?:itch)?\s*(\d+(?:\.\d+)?)\s*-\s*(\d+(?:\.\d+)?)/),s=Number(t.cut_diameter)||Number(i?i[1]:n.diameter),o=Number(t.reach)||Number(n.dimensions?.neck_length)||0;return{cut:s,pitchMin:Number(t.pitch_min)||(i?Number(i[2]):0),pitchMax:Number(t.pitch_max)||(i?Number(i[3]):1/0),reach:o||3*s,reachAssumed:!o,neck:Number(t.neck_diameter)||.7*s}}function C0(n){let t=Number(n.dimensions?.taper_angle);if(t>0&&t<90)return t*2;let e=String(n.name||"").match(/(\d{2,3}(?:\.\d+)?)\s*(?:°|º|deg\b|degrees?\b)/i),i=e?Number(e[1]):0;return i>0&&i<180?i:90}function zf(n=[]){let t=[];for(let e of n){let i=String(e).trim().match(/^\[SPINDLE:([^\]]*)\]$/);if(!i)continue;let[s,o,c,l="",a="",f=""]=i[1].split("|"),[d,m]=f.split(",").map(Number);t.push({id:Number(s),num:o==="-"||o===""?null:Number(o),type:Number(c),current:l.includes("*"),name:a.trim(),minRpm:Number.isFinite(d)&&d>0?d:void 0,maxRpm:Number.isFinite(m)&&m>0?m:void 0})}return t}function Vf(n={},t=[]){let e=t.find(c=>c.current);if(e?.maxRpm>0)return{maxRpm:e.maxRpm,minRpm:e.minRpm,source:`the ${e.name||"active"} spindle's range`};let i=c=>{let l=parseFloat(n[c]?.value);return Number.isFinite(l)&&l>0?l:void 0},s=n[395];return(s?.format?String(s.format).split(",").map(c=>c.trim())[parseInt(s.value,10)]:void 0)==="PWM2"?{maxRpm:i("730"),minRpm:i("731"),source:"$730"}:{maxRpm:i("30"),minRpm:i("31"),source:"$30"}}function jc(n,t,e,i={}){let s=Hs(t),o=Di[s],c=ii[e]||ii.balanced;if(!no(n)){let m=Math.round(Math.min(i.maxFeed||1/0,P0*c.feed)),p=Math.round(Math.min(i.maxPlunge||1/0,Math.max(60,m*.3)));return{rpm:0,feed:m,plunge:p,stepdown:n.fluteLength>0?n.fluteLength:1e3,stepover:Math.max(.05,n.diameter),rampAngle:60}}let l=n.fluteLength>0?n.fluteLength:0,a=Of(n.diameter,n.flutes,s,i,"average",{fluteMm:l}),f=Math.round(Math.min(a.maxFeedMm,Math.max(Math.min(150,a.feedMm),a.feedMm*c.feed))),d=Math.max(.05,a.stepMm*c.stepdown);return{rpm:a.rpm,feed:f,plunge:Math.round(Math.min(i.maxPlunge||1/0,Math.min(i.maxFeed||4e3,4e3)*.3,Math.max(f*.3,Math.min(60,f*.5)))),stepdown:l?Math.min(d,l):d,stepover:Math.max(.05,n.diameter*Math.min(.9,o.stepover*c.stepover)),rampAngle:o.ramp}}var Di,w0,Hs,ii,E0,Uf,no,P0,gi,Gs=Qt(()=>{Ff();Di=fa,w0={plastic:"acrylic"},Hs=n=>w0[n]||(Di[n]?n:"mdf"),ii={fast:{name:"Fast",feed:1.15,stepdown:1.2,stepover:1.1,allowance:0},balanced:{name:"Balanced",feed:1,stepdown:1,stepover:1,allowance:.2},smooth:{name:"Smooth",feed:.85,stepdown:.8,stepover:.7,allowance:.25}},E0=new Set(["flat","flat end mill","endmill","end mill","flat_end_mill"]),Uf=new Set(["pen","drag knife"]),no=n=>!Uf.has(n.kind??eo(n));P0=1905;gi=n=>n==="aluminum"?{height:1,length:1}:{height:3,length:2}});var ps={};qu(ps,{INCH:()=>I0,len:()=>da,num:()=>Hf,toMm:()=>L0,unitsFrom:()=>R0});function Hf(n,t="mm",e=t==="in"?3:1){let i=t==="in"?n/25.4:n;return(Math.round(i*10**e)/10**e).toLocaleString("en-US",{maximumFractionDigits:e})}var I0,R0,da,L0,pa=Qt(()=>{I0=25.4,R0=n=>n==="imperial"?"in":"mm";da=(n,t="mm",e)=>`${Hf(n,t,e)} ${t}`,L0=(n,t="mm")=>t==="in"?n*25.4:n});function N0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function D0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function xo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function np(){let n=xo("canvas");return n.style.display="block",n}function yo(...n){let t="THREE."+n.shift();ur?ur("log",t,...n):console.log(t,...n)}function ip(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Zt(...n){n=ip(n);let t="THREE."+n.shift();if(ur)ur("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function jt(...n){n=ip(n);let t="THREE."+n.shift();if(ur)ur("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function vs(...n){let t=n.join(" ");t in Gf||(Gf[t]=!0,Zt(...n))}function sp(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}function Mi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]).toLowerCase()}function ue(n,t,e){return Math.max(t,Math.min(e,n))}function su(n,t){return(n%t+t)%t}function O0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function F0(n,t,e){return n!==t?(e-n)/(t-n):0}function fo(n,t,e){return(1-e)*n+e*t}function U0(n,t,e,i){return fo(n,t,1-Math.exp(-e*i))}function k0(n,t=1){return t-Math.abs(su(n,t*2)-t)}function B0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function z0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function V0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function H0(n,t){return n+Math.random()*(t-n)}function G0(n){return n*(.5-Math.random())}function X0(n){n!==void 0&&(Xf=n);let t=Xf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function W0(n){return n*ar}function Y0(n){return n*fr}function $0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function q0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Z0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function J0(n,t,e,i,s){let o=Math.cos,c=Math.sin,l=o(e/2),a=c(e/2),f=o((t+i)/2),d=c((t+i)/2),m=o((t-i)/2),p=c((t-i)/2),x=o((i-t)/2),y=c((i-t)/2);switch(s){case"XYX":n.set(l*d,a*m,a*p,l*f);break;case"YZY":n.set(a*p,l*d,a*m,l*f);break;case"ZXZ":n.set(a*m,a*p,l*d,l*f);break;case"XZX":n.set(l*d,a*y,a*x,l*f);break;case"YXY":n.set(a*x,l*d,a*y,l*f);break;case"ZYZ":n.set(a*y,a*x,l*d,l*f);break;default:Zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Xn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Ee(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function j0(){let n={enabled:!0,workingColorSpace:mo,spaces:{},convert:function(s,o,c){return this.enabled===!1||o===c||!o||!c||(this.spaces[o].transfer===we&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b)),this.spaces[o].primaries!==this.spaces[c].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===we&&(s.r=lr(s.r),s.g=lr(s.g),s.b=lr(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ei?go:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,c){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[c].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return vs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return vs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,o)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[mo]:{primaries:t,whitePoint:i,transfer:go,toXYZ:Yf,fromXYZ:$f,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:t,whitePoint:i,transfer:we,toXYZ:Yf,fromXYZ:$f,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),n}function Si(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function lr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function th(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?il.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}function ih(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}function uh(n,t,e,i,s){for(let o=0,c=n.length-3;o<=c;o+=3){gs.fromArray(n,o);let l=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),a=t.dot(gs),f=e.dot(gs),d=i.dot(gs);if(Math.max(-Math.max(a,f,d),Math.min(a,f,d))>l)return!1}return!0}function wa(n,t,e,i,s,o){ir.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(lo.x=o*ir.x-s*ir.y,lo.y=s*ir.x+o*ir.y):lo.copy(ir),n.copy(t),n.x+=lo.x,n.y+=lo.y,n.applyMatrix4(ap)}function dg(n,t,e,i,s,o,c,l){let a;if(t.side===gn?a=i.intersectTriangle(c,o,s,!0,l):a=i.intersectTriangle(s,o,c,t.side===Ji,l),a===null)return null;La.copy(l),La.applyMatrix4(n.matrixWorld);let f=e.ray.origin.distanceTo(La);return f<e.near||f>e.far?null:{distance:f,point:La.clone(),object:n}}function Na(n,t,e,i,s,o,c,l,a,f){n.getVertexPosition(l,Ca),n.getVertexPosition(a,Pa),n.getVertexPosition(f,Ia);let d=dg(n,t,e,i,Ca,Pa,Ia,od);if(d){let m=new Q;ri.getBarycoord(od,Ca,Pa,Ia,m),s&&(d.uv=ri.getInterpolatedAttribute(s,l,a,f,m,new Gt)),o&&(d.uv1=ri.getInterpolatedAttribute(o,l,a,f,m,new Gt)),c&&(d.normal=ri.getInterpolatedAttribute(c,l,a,f,m,new Q),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let p={a:l,b:a,c:f,normal:new Q,materialIndex:0};ri.getNormal(Ca,Pa,Ia,p.normal),d.face=p,d.barycoord=m}return d}function Fa(n,t,e,i,s,o,c){let l=n.geometry.attributes.position;if(ll.fromBufferAttribute(l,s),cl.fromBufferAttribute(l,o),e.distanceSqToSegment(ll,cl,yh,ld)>i)return;yh.applyMatrix4(n.matrixWorld);let f=t.ray.origin.distanceTo(yh);if(!(f<t.near||f>t.far))return{distance:f,point:ld.clone().applyMatrix4(n.matrixWorld),index:c,face:null,faceIndex:null,barycoord:null,object:n}}function mg(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,o=lp(n,0,s,e,!0),c=[];if(!o||o.next===o.prev)return c;let l,a,f;if(i&&(o=_g(n,t,o,e)),n.length>80*e){l=n[0],a=n[1];let d=l,m=a;for(let p=e;p<s;p+=e){let x=n[p],y=n[p+1];x<l&&(l=x),y<a&&(a=y),x>d&&(d=x),y>m&&(m=y)}f=Math.max(d-l,m-a),f=f!==0?32767/f:0}return Co(o,c,e,l,a,f,0),c}function lp(n,t,e,i,s){let o;if(s===Rg(n,t,e,i)>0)for(let c=t;c<e;c+=i)o=ud(c/i|0,n[c],n[c+1],o);else for(let c=e-i;c>=t;c-=i)o=ud(c/i|0,n[c],n[c+1],o);return o&&vr(o,o.next)&&(Io(o),o=o.next),o}function ws(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(vr(e,e.next)||Be(e.prev,e,e.next)===0)){if(Io(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Co(n,t,e,i,s,o,c){if(!n)return;!c&&o&&Eg(n,i,s,o);let l=n;for(;n.prev!==n.next;){let a=n.prev,f=n.next;if(o?xg(n,i,s,o):gg(n)){t.push(a.i,n.i,f.i),Io(n),n=f.next,l=f.next;continue}if(n=f,n===l){c?c===1?(n=yg(ws(n),t),Co(n,t,e,i,s,o,2)):c===2&&vg(n,t,e,i,s,o):Co(ws(n),t,e,i,s,o,1);break}}}function gg(n){let t=n.prev,e=n,i=n.next;if(Be(t,e,i)>=0)return!1;let s=t.x,o=e.x,c=i.x,l=t.y,a=e.y,f=i.y,d=Math.min(s,o,c),m=Math.min(l,a,f),p=Math.max(s,o,c),x=Math.max(l,a,f),y=i.next;for(;y!==t;){if(y.x>=d&&y.x<=p&&y.y>=m&&y.y<=x&&uo(s,l,o,a,c,f,y.x,y.y)&&Be(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function xg(n,t,e,i){let s=n.prev,o=n,c=n.next;if(Be(s,o,c)>=0)return!1;let l=s.x,a=o.x,f=c.x,d=s.y,m=o.y,p=c.y,x=Math.min(l,a,f),y=Math.min(d,m,p),M=Math.max(l,a,f),v=Math.max(d,m,p),_=Ah(x,y,t,e,i),C=Ah(M,v,t,e,i),P=n.prevZ,w=n.nextZ;for(;P&&P.z>=_&&w&&w.z<=C;){if(P.x>=x&&P.x<=M&&P.y>=y&&P.y<=v&&P!==s&&P!==c&&uo(l,d,a,m,f,p,P.x,P.y)&&Be(P.prev,P,P.next)>=0||(P=P.prevZ,w.x>=x&&w.x<=M&&w.y>=y&&w.y<=v&&w!==s&&w!==c&&uo(l,d,a,m,f,p,w.x,w.y)&&Be(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;P&&P.z>=_;){if(P.x>=x&&P.x<=M&&P.y>=y&&P.y<=v&&P!==s&&P!==c&&uo(l,d,a,m,f,p,P.x,P.y)&&Be(P.prev,P,P.next)>=0)return!1;P=P.prevZ}for(;w&&w.z<=C;){if(w.x>=x&&w.x<=M&&w.y>=y&&w.y<=v&&w!==s&&w!==c&&uo(l,d,a,m,f,p,w.x,w.y)&&Be(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function yg(n,t){let e=n;do{let i=e.prev,s=e.next.next;!vr(i,s)&&hp(i,e,e.next,s)&&Po(i,s)&&Po(s,i)&&(t.push(i.i,e.i,s.i),Io(e),Io(e.next),e=n=s),e=e.next}while(e!==n);return ws(e)}function vg(n,t,e,i,s,o){let c=n;do{let l=c.next.next;for(;l!==c.prev;){if(c.i!==l.i&&Cg(c,l)){let a=up(c,l);c=ws(c,c.next),a=ws(a,a.next),Co(c,t,e,i,s,o,0),Co(a,t,e,i,s,o,0);return}l=l.next}c=c.next}while(c!==n)}function _g(n,t,e,i){let s=[];for(let o=0,c=t.length;o<c;o++){let l=t[o]*i,a=o<c-1?t[o+1]*i:n.length,f=lp(n,l,a,i,!1);f===f.next&&(f.steiner=!0),s.push(Ag(f))}s.sort(bg);for(let o=0;o<s.length;o++)e=Mg(s[o],e);return e}function bg(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Mg(n,t){let e=Sg(n,t);if(!e)return t;let i=up(e,n);return ws(i,i.next),ws(e,e.next)}function Sg(n,t){let e=t,i=n.x,s=n.y,o=-1/0,c;if(vr(n,e))return e;do{if(vr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let m=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=i&&m>o&&(o=m,c=e.x<e.next.x?e:e.next,m===i))return c}e=e.next}while(e!==t);if(!c)return null;let l=c,a=c.x,f=c.y,d=1/0;e=c;do{if(i>=e.x&&e.x>=a&&i!==e.x&&cp(s<f?i:o,s,a,f,s<f?o:i,s,e.x,e.y)){let m=Math.abs(s-e.y)/(i-e.x);Po(e,n)&&(m<d||m===d&&(e.x>c.x||e.x===c.x&&wg(c,e)))&&(c=e,d=m)}e=e.next}while(e!==l);return c}function wg(n,t){return Be(n.prev,n,t.prev)<0&&Be(t.next,n,n.next)<0}function Eg(n,t,e,i){let s=n;do s.z===0&&(s.z=Ah(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Tg(s)}function Tg(n){let t,e=1;do{let i=n,s;n=null;let o=null;for(t=0;i;){t++;let c=i,l=0;for(let f=0;f<e&&(l++,c=c.nextZ,!!c);f++);let a=e;for(;l>0||a>0&&c;)l!==0&&(a===0||!c||i.z<=c.z)?(s=i,i=i.nextZ,l--):(s=c,c=c.nextZ,a--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;i=c}o.nextZ=null,e*=2}while(t>1);return n}function Ah(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Ag(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function cp(n,t,e,i,s,o,c,l){return(s-c)*(t-l)>=(n-c)*(o-l)&&(n-c)*(i-l)>=(e-c)*(t-l)&&(e-c)*(o-l)>=(s-c)*(i-l)}function uo(n,t,e,i,s,o,c,l){return!(n===c&&t===l)&&cp(n,t,e,i,s,o,c,l)}function Cg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Pg(n,t)&&(Po(n,t)&&Po(t,n)&&Ig(n,t)&&(Be(n.prev,n,t.prev)||Be(n,t.prev,t))||vr(n,t)&&Be(n.prev,n,n.next)>0&&Be(t.prev,t,t.next)>0)}function Be(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function vr(n,t){return n.x===t.x&&n.y===t.y}function hp(n,t,e,i){let s=Va(Be(n,t,e)),o=Va(Be(n,t,i)),c=Va(Be(e,i,n)),l=Va(Be(e,i,t));return!!(s!==o&&c!==l||s===0&&za(n,e,t)||o===0&&za(n,i,t)||c===0&&za(e,n,i)||l===0&&za(e,t,i))}function za(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Va(n){return n>0?1:n<0?-1:0}function Pg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&hp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Po(n,t){return Be(n.prev,n,n.next)<0?Be(n,t,n.next)>=0&&Be(n,n.prev,t)>=0:Be(n,t,n.prev)<0||Be(n,n.next,t)<0}function Ig(n,t){let e=n,i=!1,s=(n.x+t.x)/2,o=(n.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function up(n,t){let e=Ch(n.i,n.x,n.y),i=Ch(t.i,t.x,t.y),s=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,o.next=i,i.prev=o,i}function ud(n,t,e,i){let s=Ch(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Io(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ch(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Rg(n,t,e,i){let s=0;for(let o=t,c=e-i;o<e;o+=i)s+=(n[c]-n[o])*(n[o+1]+n[c+1]),c=o;return s}function fd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function dd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}function Cs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(pd(s))s.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(pd(s[0])){let o=[];for(let c=0,l=s.length;c<l;c++)o[c]=s[c].clone();t[e][i]=o}else t[e][i]=s.slice();else t[e][i]=s}}return t}function hn(n){let t={};for(let e=0;e<n.length;e++){let i=Cs(n[e]);for(let s in i)t[s]=i[s]}return t}function pd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Lg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ou(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}function sr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function _h(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function dp(n,t,e,i,s){let o=1-n;return o*o*o*t+3*o*o*n*e+3*o*n*n*i+n*n*n*s}function Og(n,t,e,i,s){let o=1-n;return 3*o*o*(e-t)+6*o*n*(i-e)+3*n*n*(s-i)}function Fg(n,t,e,i,s){let o=(n-t)/(s-t);for(let c=0;c<8;c++){let l=dp(o,t,e,i,s)-n;if(Math.abs(l)<1e-10)break;let a=Og(o,t,e,i,s);if(Math.abs(a)<1e-10)break;o=Math.max(0,Math.min(1,o-l/a))}return o}function md(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}function bd(n,t){return n.distance-t.distance}function Lh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let o=n.children;for(let c=0,l=o.length;c<l;c++)Lh(o[c],t,e,!0)}}function cu(n,t,e,i){let s=Wg(i);switch(e){case Qh:return n*t;case eu:return n*t/s.components*s.byteLength;case Nl:return n*t/s.components*s.byteLength;case ts:return n*t*2/s.components*s.byteLength;case Dl:return n*t*2/s.components*s.byteLength;case tu:return n*t*3/s.components*s.byteLength;case kn:return n*t*4/s.components*s.byteLength;case Ol:return n*t*4/s.components*s.byteLength;case Wo:case Yo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case $o:case qo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ul:case Bl:return Math.max(n,16)*Math.max(t,8)/4;case Fl:case kl:return Math.max(n,8)*Math.max(t,8)/2;case zl:case Vl:case Gl:case Xl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Hl:case Zo:case Wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $l:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ql:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case jl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case tc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ec:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case nc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ic:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case sc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case rc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case oc:case ac:case lc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case cc:case hc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Jo:case uc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Wg(n){switch(n){case bn:case Zh:return{byteLength:1,components:1};case Er:case Jh:case jn:return{byteLength:2,components:1};case Rl:case Ll:return{byteLength:2,components:4};case Zn:case Il:case Jn:return{byteLength:4,components:1};case jh:case Kh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var qi,Zi,Sd,Dh,wd,Ho,Ed,Sr,Ji,gn,cn,ci,wr,Oh,Fh,Uh,Td,Es,Ad,Cd,Pd,Id,Rd,Ld,Nd,Dd,kh,Bh,Od,Fd,Ud,kd,Bd,zd,Vd,Hd,Gd,$a,qa,Za,cr,Ja,ja,Ka,Qa,zh,Xd,Wd,qn,Vh,Hh,Gh,Xh,Wh,Yh,$h,qh,ji,Ts,Al,Cl,Go,tl,oi,el,Qe,Yd,Xo,sn,Pl,Ki,bn,Zh,Jh,Er,Il,Zn,Jn,jn,Rl,Ll,Tr,jh,Kh,Qh,tu,kn,ai,Qi,eu,Nl,ts,Dl,Ol,Wo,Yo,$o,qo,Fl,Ul,kl,Bl,zl,Vl,Hl,Gl,Xl,Zo,Wl,Yl,$l,ql,Zl,Jl,jl,Kl,Ql,tc,ec,nc,ic,sc,rc,oc,ac,lc,cc,hc,Jo,uc,po,nl,Wa,Sh,wh,Eh,Th,$d,fc,qd,Ei,dn,mo,go,we,Ya,Zd,Jd,jd,Kd,dc,Qd,tp,pc,ep,nu,As,iu,Wn,hr,Gf,ur,rp,Yn,on,Xf,ar,fr,ru,Gt,An,Q,Kc,Wf,se,Qc,Yf,$f,pe,Xs,il,K0,dr,Q0,eh,pn,Fe,sl,_n,vo,rl,Te,Ws,Vn,tg,eg,Oi,ma,Sn,qf,Zf,wi,pr,ng,Jf,Ys,xi,ga,io,ig,sg,jf,Kf,Qf,td,rg,$s,nh,qe,Tn,og,mr,op,Fi,xa,ee,an,_o,Hn,yi,sh,vi,qs,Zs,ed,rh,oh,ah,lh,ch,hh,ri,zi,_i,Gn,ya,Js,js,Ks,Ui,ki,ms,so,va,_a,gs,$e,ba,ag,Re,bo,Mo,Le,lg,ro,fh,_s,cg,Fn,dh,Qs,wn,oo,Ke,De,ol,fn,So,ph,hg,ug,En,fg,li,gr,tr,ao,er,nr,ir,lo,ap,Ma,co,Sa,nd,mh,id,wo,bi,gh,Ea,Ta,Vi,Cn,sd,xs,Aa,rd,Ca,Pa,Ia,xh,Ra,od,La,ye,al,ys,pg,Da,xr,$n,ll,cl,ad,ho,Oa,yh,ld,bs,cd,hd,Ms,Eo,To,Hi,hl,Ao,Gi,Un,Ss,Ua,ka,vh,Ba,yr,Ph,Ro,Lo,No,Xi,fp,Ng,Dg,Pn,ul,mn,fl,dl,Do,Wi,pl,ml,gl,xl,In,Yi,yl,vl,_l,Oo,$i,bl,Ml,pp,Sl,Fo,Uo,bh,gd,xd,wl,Ha,Ga,si,ko,Bi,yd,vd,ln,_r,Ih,br,rr,or,El,Tl,au,Ug,lu,kg,Bg,zg,Vg,Hg,Gg,Xg,Rh,Ne,l1,_d,Bo,Mr,Nh,Md,Xa,Mh,zo,Vo,hu=Qt(()=>{qi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Zi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Sd=0,Dh=1,wd=2,Ho=1,Ed=2,Sr=3,Ji=0,gn=1,cn=2,ci=0,wr=1,Oh=2,Fh=3,Uh=4,Td=5,Es=100,Ad=101,Cd=102,Pd=103,Id=104,Rd=200,Ld=201,Nd=202,Dd=203,kh=204,Bh=205,Od=206,Fd=207,Ud=208,kd=209,Bd=210,zd=211,Vd=212,Hd=213,Gd=214,$a=0,qa=1,Za=2,cr=3,Ja=4,ja=5,Ka=6,Qa=7,zh=0,Xd=1,Wd=2,qn=0,Vh=1,Hh=2,Gh=3,Xh=4,Wh=5,Yh=6,$h=7,qh=300,ji=301,Ts=302,Al=303,Cl=304,Go=306,tl=1e3,oi=1001,el=1002,Qe=1003,Yd=1004,Xo=1005,sn=1006,Pl=1007,Ki=1008,bn=1009,Zh=1010,Jh=1011,Er=1012,Il=1013,Zn=1014,Jn=1015,jn=1016,Rl=1017,Ll=1018,Tr=1020,jh=35902,Kh=35899,Qh=1021,tu=1022,kn=1023,ai=1026,Qi=1027,eu=1028,Nl=1029,ts=1030,Dl=1031,Ol=1033,Wo=33776,Yo=33777,$o=33778,qo=33779,Fl=35840,Ul=35841,kl=35842,Bl=35843,zl=36196,Vl=37492,Hl=37496,Gl=37488,Xl=37489,Zo=37490,Wl=37491,Yl=37808,$l=37809,ql=37810,Zl=37811,Jl=37812,jl=37813,Kl=37814,Ql=37815,tc=37816,ec=37817,nc=37818,ic=37819,sc=37820,rc=37821,oc=36492,ac=36494,lc=36495,cc=36283,hc=36284,Jo=36285,uc=36286,po=2300,nl=2301,Wa=2302,Sh=2303,wh=2400,Eh=2401,Th=2402,$d=3200,fc=0,qd=1,Ei="",dn="srgb",mo="srgb-linear",go="linear",we="srgb",Ya=7680,Zd=519,Jd=512,jd=513,Kd=514,dc=515,Qd=516,tp=517,pc=518,ep=519,nu=35044,As=35048,iu="300 es",Wn=2e3,hr=2001;Gf={},ur=null;rp={[$a]:qa,[Za]:Ka,[Ja]:Qa,[cr]:ja,[qa]:$a,[Ka]:Za,[Qa]:Ja,[ja]:cr},Yn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let o=0,c=s.length;o<c;o++)s[o].call(this,t);t.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xf=1234567,ar=Math.PI/180,fr=180/Math.PI;ru={DEG2RAD:ar,RAD2DEG:fr,generateUUID:Mi,clamp:ue,euclideanModulo:su,mapLinear:O0,inverseLerp:F0,lerp:fo,damp:U0,pingpong:k0,smoothstep:B0,smootherstep:z0,randInt:V0,randFloat:H0,randFloatSpread:G0,seededRandom:X0,degToRad:W0,radToDeg:Y0,isPowerOfTwo:$0,ceilPowerOfTwo:q0,floorPowerOfTwo:Z0,setQuaternionFromProperEuler:J0,normalize:Ee,denormalize:Xn},Gt=class n{static{n.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,c=this.y-t.y;return this.x=o*i-c*s+t.x,this.y=o*s+c*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},An=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,c,l){let a=i[s+0],f=i[s+1],d=i[s+2],m=i[s+3],p=o[c+0],x=o[c+1],y=o[c+2],M=o[c+3];if(m!==M||a!==p||f!==x||d!==y){let v=a*p+f*x+d*y+m*M;v<0&&(p=-p,x=-x,y=-y,M=-M,v=-v);let _=1-l;if(v<.9995){let C=Math.acos(v),P=Math.sin(C);_=Math.sin(_*C)/P,l=Math.sin(l*C)/P,a=a*_+p*l,f=f*_+x*l,d=d*_+y*l,m=m*_+M*l}else{a=a*_+p*l,f=f*_+x*l,d=d*_+y*l,m=m*_+M*l;let C=1/Math.sqrt(a*a+f*f+d*d+m*m);a*=C,f*=C,d*=C,m*=C}}t[e]=a,t[e+1]=f,t[e+2]=d,t[e+3]=m}static multiplyQuaternionsFlat(t,e,i,s,o,c){let l=i[s],a=i[s+1],f=i[s+2],d=i[s+3],m=o[c],p=o[c+1],x=o[c+2],y=o[c+3];return t[e]=l*y+d*m+a*x-f*p,t[e+1]=a*y+d*p+f*m-l*x,t[e+2]=f*y+d*x+l*p-a*m,t[e+3]=d*y-l*m-a*p-f*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,o=t._z,c=t._order,l=Math.cos,a=Math.sin,f=l(i/2),d=l(s/2),m=l(o/2),p=a(i/2),x=a(s/2),y=a(o/2);switch(c){case"XYZ":this._x=p*d*m+f*x*y,this._y=f*x*m-p*d*y,this._z=f*d*y+p*x*m,this._w=f*d*m-p*x*y;break;case"YXZ":this._x=p*d*m+f*x*y,this._y=f*x*m-p*d*y,this._z=f*d*y-p*x*m,this._w=f*d*m+p*x*y;break;case"ZXY":this._x=p*d*m-f*x*y,this._y=f*x*m+p*d*y,this._z=f*d*y+p*x*m,this._w=f*d*m-p*x*y;break;case"ZYX":this._x=p*d*m-f*x*y,this._y=f*x*m+p*d*y,this._z=f*d*y-p*x*m,this._w=f*d*m+p*x*y;break;case"YZX":this._x=p*d*m+f*x*y,this._y=f*x*m+p*d*y,this._z=f*d*y-p*x*m,this._w=f*d*m-p*x*y;break;case"XZY":this._x=p*d*m-f*x*y,this._y=f*x*m-p*d*y,this._z=f*d*y+p*x*m,this._w=f*d*m+p*x*y;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+c)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],o=e[8],c=e[1],l=e[5],a=e[9],f=e[2],d=e[6],m=e[10],p=i+l+m;if(p>0){let x=.5/Math.sqrt(p+1);this._w=.25/x,this._x=(d-a)*x,this._y=(o-f)*x,this._z=(c-s)*x}else if(i>l&&i>m){let x=2*Math.sqrt(1+i-l-m);this._w=(d-a)/x,this._x=.25*x,this._y=(s+c)/x,this._z=(o+f)/x}else if(l>m){let x=2*Math.sqrt(1+l-i-m);this._w=(o-f)/x,this._x=(s+c)/x,this._y=.25*x,this._z=(a+d)/x}else{let x=2*Math.sqrt(1+m-i-l);this._w=(c-s)/x,this._x=(o+f)/x,this._y=(a+d)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,o=t._z,c=t._w,l=e._x,a=e._y,f=e._z,d=e._w;return this._x=i*d+c*l+s*f-o*a,this._y=s*d+c*a+o*l-i*f,this._z=o*d+c*f+i*a-s*l,this._w=c*d-i*l-s*a-o*f,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,o=t._z,c=t._w,l=this.dot(t);l<0&&(i=-i,s=-s,o=-o,c=-c,l=-l);let a=1-e;if(l<.9995){let f=Math.acos(l),d=Math.sin(f);a=Math.sin(a*f)/d,e=Math.sin(e*f)/d,this._x=this._x*a+i*e,this._y=this._y*a+s*e,this._z=this._z*a+o*e,this._w=this._w*a+c*e,this._onChangeCallback()}else this._x=this._x*a+i*e,this._y=this._y*a+s*e,this._z=this._z*a+o*e,this._w=this._w*a+c*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class n{static{n.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,o=t.elements,c=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*c,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*c,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*c,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,o=t.x,c=t.y,l=t.z,a=t.w,f=2*(c*s-l*i),d=2*(l*e-o*s),m=2*(o*i-c*e);return this.x=e+a*f+c*m-l*d,this.y=i+a*d+l*f-o*m,this.z=s+a*m+o*d-c*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,o=t.z,c=e.x,l=e.y,a=e.z;return this.x=s*a-o*l,this.y=o*c-i*a,this.z=i*l-s*c,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Kc.copy(this).projectOnVector(t),this.sub(Kc)}reflect(t){return this.sub(Kc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kc=new Q,Wf=new An,se=class n{static{n.prototype.isMatrix3=!0}constructor(t,e,i,s,o,c,l,a,f){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,c,l,a,f)}set(t,e,i,s,o,c,l,a,f){let d=this.elements;return d[0]=t,d[1]=s,d[2]=l,d[3]=e,d[4]=o,d[5]=a,d[6]=i,d[7]=c,d[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,o=this.elements,c=i[0],l=i[3],a=i[6],f=i[1],d=i[4],m=i[7],p=i[2],x=i[5],y=i[8],M=s[0],v=s[3],_=s[6],C=s[1],P=s[4],w=s[7],N=s[2],A=s[5],I=s[8];return o[0]=c*M+l*C+a*N,o[3]=c*v+l*P+a*A,o[6]=c*_+l*w+a*I,o[1]=f*M+d*C+m*N,o[4]=f*v+d*P+m*A,o[7]=f*_+d*w+m*I,o[2]=p*M+x*C+y*N,o[5]=p*v+x*P+y*A,o[8]=p*_+x*w+y*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],c=t[4],l=t[5],a=t[6],f=t[7],d=t[8];return e*c*d-e*l*f-i*o*d+i*l*a+s*o*f-s*c*a}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],c=t[4],l=t[5],a=t[6],f=t[7],d=t[8],m=d*c-l*f,p=l*a-d*o,x=f*o-c*a,y=e*m+i*p+s*x;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/y;return t[0]=m*M,t[1]=(s*f-d*i)*M,t[2]=(l*i-s*c)*M,t[3]=p*M,t[4]=(d*e-s*a)*M,t[5]=(s*o-l*e)*M,t[6]=x*M,t[7]=(i*a-f*e)*M,t[8]=(c*e-i*o)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,c,l){let a=Math.cos(o),f=Math.sin(o);return this.set(i*a,i*f,-i*(a*c+f*l)+c+t,-s*f,s*a,-s*(-f*c+a*l)+l+e,0,0,1),this}scale(t,e){return vs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qc.makeScale(t,e)),this}rotate(t){return vs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qc.makeRotation(-t)),this}translate(t,e){return vs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Qc=new se,Yf=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$f=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);pe=j0();il=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Xs===void 0&&(Xs=xo("canvas")),Xs.width=t.width,Xs.height=t.height;let s=Xs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Xs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=xo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let c=0;c<o.length;c++)o[c]=Si(o[c]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Si(e[i]/255)*255):e[i]=Si(e[i]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},K0=0,dr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=Mi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let c=0,l=s.length;c<l;c++)s[c].isDataTexture?o.push(th(s[c].image)):o.push(th(s[c]))}else o=th(s);i.url=o}return e||(t.images[this.uuid]=i),i}};Q0=0,eh=new Q,pn=class n extends Yn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=oi,s=oi,o=sn,c=Ki,l=kn,a=bn,f=n.DEFAULT_ANISOTROPY,d=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=Mi(),this.name="",this.source=new dr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=c,this.anisotropy=f,this.format=l,this.internalFormat=null,this.type=a,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(eh).x}get height(){return this.source.getSize(eh).y}get depth(){return this.source.getSize(eh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case tl:t.x=t.x-Math.floor(t.x);break;case oi:t.x=t.x<0?0:1;break;case el:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case tl:t.y=t.y-Math.floor(t.y);break;case oi:t.y=t.y<0?0:1;break;case el:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=qh;pn.DEFAULT_ANISOTROPY=1;Fe=class n{static{n.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,o=this.w,c=t.elements;return this.x=c[0]*e+c[4]*i+c[8]*s+c[12]*o,this.y=c[1]*e+c[5]*i+c[9]*s+c[13]*o,this.z=c[2]*e+c[6]*i+c[10]*s+c[14]*o,this.w=c[3]*e+c[7]*i+c[11]*s+c[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o,a=t.elements,f=a[0],d=a[4],m=a[8],p=a[1],x=a[5],y=a[9],M=a[2],v=a[6],_=a[10];if(Math.abs(d-p)<.01&&Math.abs(m-M)<.01&&Math.abs(y-v)<.01){if(Math.abs(d+p)<.1&&Math.abs(m+M)<.1&&Math.abs(y+v)<.1&&Math.abs(f+x+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let P=(f+1)/2,w=(x+1)/2,N=(_+1)/2,A=(d+p)/4,I=(m+M)/4,E=(y+v)/4;return P>w&&P>N?P<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(P),s=A/i,o=I/i):w>N?w<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(w),i=A/s,o=E/s):N<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(N),i=I/o,s=E/o),this.set(i,s,o,e),this}let C=Math.sqrt((v-y)*(v-y)+(m-M)*(m-M)+(p-d)*(p-d));return Math.abs(C)<.001&&(C=1),this.x=(v-y)/C,this.y=(m-M)/C,this.z=(p-d)/C,this.w=Math.acos((f+x+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sl=class extends Yn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:i.depth},o=new pn(s),c=i.count;for(let l=0;l<c;l++)this.textures[l]=o.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new dr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends sl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},vo=class extends pn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},rl=class extends pn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Te=class n{static{n.prototype.isMatrix4=!0}constructor(t,e,i,s,o,c,l,a,f,d,m,p,x,y,M,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,c,l,a,f,d,m,p,x,y,M,v)}set(t,e,i,s,o,c,l,a,f,d,m,p,x,y,M,v){let _=this.elements;return _[0]=t,_[4]=e,_[8]=i,_[12]=s,_[1]=o,_[5]=c,_[9]=l,_[13]=a,_[2]=f,_[6]=d,_[10]=m,_[14]=p,_[3]=x,_[7]=y,_[11]=M,_[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Ws.setFromMatrixColumn(t,0).length(),o=1/Ws.setFromMatrixColumn(t,1).length(),c=1/Ws.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*c,e[9]=i[9]*c,e[10]=i[10]*c,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,o=t.z,c=Math.cos(i),l=Math.sin(i),a=Math.cos(s),f=Math.sin(s),d=Math.cos(o),m=Math.sin(o);if(t.order==="XYZ"){let p=c*d,x=c*m,y=l*d,M=l*m;e[0]=a*d,e[4]=-a*m,e[8]=f,e[1]=x+y*f,e[5]=p-M*f,e[9]=-l*a,e[2]=M-p*f,e[6]=y+x*f,e[10]=c*a}else if(t.order==="YXZ"){let p=a*d,x=a*m,y=f*d,M=f*m;e[0]=p+M*l,e[4]=y*l-x,e[8]=c*f,e[1]=c*m,e[5]=c*d,e[9]=-l,e[2]=x*l-y,e[6]=M+p*l,e[10]=c*a}else if(t.order==="ZXY"){let p=a*d,x=a*m,y=f*d,M=f*m;e[0]=p-M*l,e[4]=-c*m,e[8]=y+x*l,e[1]=x+y*l,e[5]=c*d,e[9]=M-p*l,e[2]=-c*f,e[6]=l,e[10]=c*a}else if(t.order==="ZYX"){let p=c*d,x=c*m,y=l*d,M=l*m;e[0]=a*d,e[4]=y*f-x,e[8]=p*f+M,e[1]=a*m,e[5]=M*f+p,e[9]=x*f-y,e[2]=-f,e[6]=l*a,e[10]=c*a}else if(t.order==="YZX"){let p=c*a,x=c*f,y=l*a,M=l*f;e[0]=a*d,e[4]=M-p*m,e[8]=y*m+x,e[1]=m,e[5]=c*d,e[9]=-l*d,e[2]=-f*d,e[6]=x*m+y,e[10]=p-M*m}else if(t.order==="XZY"){let p=c*a,x=c*f,y=l*a,M=l*f;e[0]=a*d,e[4]=-m,e[8]=f*d,e[1]=p*m+M,e[5]=c*d,e[9]=x*m-y,e[2]=y*m-x,e[6]=l*d,e[10]=M*m+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tg,t,eg)}lookAt(t,e,i){let s=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Oi.crossVectors(i,Sn),Oi.lengthSq()===0&&(Math.abs(i.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Oi.crossVectors(i,Sn)),Oi.normalize(),ma.crossVectors(Sn,Oi),s[0]=Oi.x,s[4]=ma.x,s[8]=Sn.x,s[1]=Oi.y,s[5]=ma.y,s[9]=Sn.y,s[2]=Oi.z,s[6]=ma.z,s[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,o=this.elements,c=i[0],l=i[4],a=i[8],f=i[12],d=i[1],m=i[5],p=i[9],x=i[13],y=i[2],M=i[6],v=i[10],_=i[14],C=i[3],P=i[7],w=i[11],N=i[15],A=s[0],I=s[4],E=s[8],O=s[12],k=s[1],D=s[5],H=s[9],G=s[13],z=s[2],W=s[6],$=s[10],K=s[14],ot=s[3],j=s[7],st=s[11],rt=s[15];return o[0]=c*A+l*k+a*z+f*ot,o[4]=c*I+l*D+a*W+f*j,o[8]=c*E+l*H+a*$+f*st,o[12]=c*O+l*G+a*K+f*rt,o[1]=d*A+m*k+p*z+x*ot,o[5]=d*I+m*D+p*W+x*j,o[9]=d*E+m*H+p*$+x*st,o[13]=d*O+m*G+p*K+x*rt,o[2]=y*A+M*k+v*z+_*ot,o[6]=y*I+M*D+v*W+_*j,o[10]=y*E+M*H+v*$+_*st,o[14]=y*O+M*G+v*K+_*rt,o[3]=C*A+P*k+w*z+N*ot,o[7]=C*I+P*D+w*W+N*j,o[11]=C*E+P*H+w*$+N*st,o[15]=C*O+P*G+w*K+N*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],c=t[1],l=t[5],a=t[9],f=t[13],d=t[2],m=t[6],p=t[10],x=t[14],y=t[3],M=t[7],v=t[11],_=t[15],C=a*x-f*p,P=l*x-f*m,w=l*p-a*m,N=c*x-f*d,A=c*p-a*d,I=c*m-l*d;return e*(M*C-v*P+_*w)-i*(y*C-v*N+_*A)+s*(y*P-M*N+_*I)-o*(y*w-M*A+v*I)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],o=t[1],c=t[5],l=t[9],a=t[2],f=t[6],d=t[10];return e*(c*d-l*f)-i*(o*d-l*a)+s*(o*f-c*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],c=t[4],l=t[5],a=t[6],f=t[7],d=t[8],m=t[9],p=t[10],x=t[11],y=t[12],M=t[13],v=t[14],_=t[15],C=e*l-i*c,P=e*a-s*c,w=e*f-o*c,N=i*a-s*l,A=i*f-o*l,I=s*f-o*a,E=d*M-m*y,O=d*v-p*y,k=d*_-x*y,D=m*v-p*M,H=m*_-x*M,G=p*_-x*v,z=C*G-P*H+w*D+N*k-A*O+I*E;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/z;return t[0]=(l*G-a*H+f*D)*W,t[1]=(s*H-i*G-o*D)*W,t[2]=(M*I-v*A+_*N)*W,t[3]=(p*A-m*I-x*N)*W,t[4]=(a*k-c*G-f*O)*W,t[5]=(e*G-s*k+o*O)*W,t[6]=(v*w-y*I-_*P)*W,t[7]=(d*I-p*w+x*P)*W,t[8]=(c*H-l*k+f*E)*W,t[9]=(i*k-e*H-o*E)*W,t[10]=(y*A-M*w+_*C)*W,t[11]=(m*w-d*A-x*C)*W,t[12]=(l*O-c*D-a*E)*W,t[13]=(e*D-i*O+s*E)*W,t[14]=(M*P-y*N-v*C)*W,t[15]=(d*N-m*P+p*C)*W,this}scale(t){let e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),o=1-i,c=t.x,l=t.y,a=t.z,f=o*c,d=o*l;return this.set(f*c+i,f*l-s*a,f*a+s*l,0,f*l+s*a,d*l+i,d*a-s*c,0,f*a-s*l,d*a+s*c,o*a*a+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,c){return this.set(1,i,o,0,t,1,c,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,o=e._x,c=e._y,l=e._z,a=e._w,f=o+o,d=c+c,m=l+l,p=o*f,x=o*d,y=o*m,M=c*d,v=c*m,_=l*m,C=a*f,P=a*d,w=a*m,N=i.x,A=i.y,I=i.z;return s[0]=(1-(M+_))*N,s[1]=(x+w)*N,s[2]=(y-P)*N,s[3]=0,s[4]=(x-w)*A,s[5]=(1-(p+_))*A,s[6]=(v+C)*A,s[7]=0,s[8]=(y+P)*I,s[9]=(v-C)*I,s[10]=(1-(p+M))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let o=this.determinantAffine();if(o===0)return i.set(1,1,1),e.identity(),this;let c=Ws.set(s[0],s[1],s[2]).length(),l=Ws.set(s[4],s[5],s[6]).length(),a=Ws.set(s[8],s[9],s[10]).length();o<0&&(c=-c),Vn.copy(this);let f=1/c,d=1/l,m=1/a;return Vn.elements[0]*=f,Vn.elements[1]*=f,Vn.elements[2]*=f,Vn.elements[4]*=d,Vn.elements[5]*=d,Vn.elements[6]*=d,Vn.elements[8]*=m,Vn.elements[9]*=m,Vn.elements[10]*=m,e.setFromRotationMatrix(Vn),i.x=c,i.y=l,i.z=a,this}makePerspective(t,e,i,s,o,c,l=Wn,a=!1){let f=this.elements,d=2*o/(e-t),m=2*o/(i-s),p=(e+t)/(e-t),x=(i+s)/(i-s),y,M;if(a)y=o/(c-o),M=c*o/(c-o);else if(l===Wn)y=-(c+o)/(c-o),M=-2*c*o/(c-o);else if(l===hr)y=-c/(c-o),M=-c*o/(c-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return f[0]=d,f[4]=0,f[8]=p,f[12]=0,f[1]=0,f[5]=m,f[9]=x,f[13]=0,f[2]=0,f[6]=0,f[10]=y,f[14]=M,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(t,e,i,s,o,c,l=Wn,a=!1){let f=this.elements,d=2/(e-t),m=2/(i-s),p=-(e+t)/(e-t),x=-(i+s)/(i-s),y,M;if(a)y=1/(c-o),M=c/(c-o);else if(l===Wn)y=-2/(c-o),M=-(c+o)/(c-o);else if(l===hr)y=-1/(c-o),M=-o/(c-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return f[0]=d,f[4]=0,f[8]=0,f[12]=p,f[1]=0,f[5]=m,f[9]=0,f[13]=x,f[2]=0,f[6]=0,f[10]=y,f[14]=M,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ws=new Q,Vn=new Te,tg=new Q(0,0,0),eg=new Q(1,1,1),Oi=new Q,ma=new Q,Sn=new Q,qf=new Te,Zf=new An,wi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,o=s[0],c=s[4],l=s[8],a=s[1],f=s[5],d=s[9],m=s[2],p=s[6],x=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,x),this._z=Math.atan2(-c,o)):(this._x=Math.atan2(p,f),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,x),this._z=Math.atan2(a,f)):(this._y=Math.atan2(-m,o),this._z=0);break;case"ZXY":this._x=Math.asin(ue(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-m,x),this._z=Math.atan2(-c,f)):(this._y=0,this._z=Math.atan2(a,o));break;case"ZYX":this._y=Math.asin(-ue(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(p,x),this._z=Math.atan2(a,o)):(this._x=0,this._z=Math.atan2(-c,f));break;case"YZX":this._z=Math.asin(ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._y=Math.atan2(-m,o)):(this._x=0,this._y=Math.atan2(l,x));break;case"XZY":this._z=Math.asin(-ue(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(p,f),this._y=Math.atan2(l,o)):(this._x=Math.atan2(-d,x),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return qf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zf.setFromEuler(this),this.setFromQuaternion(Zf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wi.DEFAULT_ORDER="XYZ";pr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ng=0,Jf=new Q,Ys=new An,xi=new Te,ga=new Q,io=new Q,ig=new Q,sg=new An,jf=new Q(1,0,0),Kf=new Q(0,1,0),Qf=new Q(0,0,1),td={type:"added"},rg={type:"removed"},$s={type:"childadded",child:null},nh={type:"childremoved",child:null},qe=class n extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=Mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new Q,e=new wi,i=new An,s=new Q(1,1,1);function o(){i.setFromEuler(e,!1)}function c(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Te},normalMatrix:{value:new se}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.premultiply(Ys),this}rotateX(t){return this.rotateOnAxis(jf,t)}rotateY(t){return this.rotateOnAxis(Kf,t)}rotateZ(t){return this.rotateOnAxis(Qf,t)}translateOnAxis(t,e){return Jf.copy(t).applyQuaternion(this.quaternion),this.position.add(Jf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jf,t)}translateY(t){return this.translateOnAxis(Kf,t)}translateZ(t){return this.translateOnAxis(Qf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ga.copy(t):ga.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(io,ga,this.up):xi.lookAt(ga,io,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),Ys.setFromRotationMatrix(xi),this.quaternion.premultiply(Ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(td),$s.child=t,this.dispatchEvent($s),$s.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rg),nh.child=t,this.dispatchEvent(nh),nh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(td),$s.child=t,this.dispatchEvent($s),$s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let c=this.children[i].getObjectByProperty(t,e);if(c!==void 0)return c}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let o=0,c=s.length;o<c;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,t,ig),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,sg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*i-o[8]*s,o[13]+=i-o[1]*e-o[5]*i-o[9]*s,o[14]+=s-o[2]*e-o[6]*i-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let o=this.children;for(let c=0,l=o.length;c<l;c++)o[c].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let f=0,d=a.length;f<d;f++){let m=a[f];o(t.shapes,m)}else o(t.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,f=this.material.length;a<f;a++)l.push(o(t.materials,this.material[a]));s.material=l}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(o(t.animations,a))}}if(e){let l=c(t.geometries),a=c(t.materials),f=c(t.textures),d=c(t.images),m=c(t.shapes),p=c(t.skeletons),x=c(t.animations),y=c(t.nodes);l.length>0&&(i.geometries=l),a.length>0&&(i.materials=a),f.length>0&&(i.textures=f),d.length>0&&(i.images=d),m.length>0&&(i.shapes=m),p.length>0&&(i.skeletons=p),x.length>0&&(i.animations=x),y.length>0&&(i.nodes=y)}return i.object=s,i;function c(l){let a=[];for(let f in l){let d=l[f];delete d.metadata,a.push(d)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};qe.DEFAULT_UP=new Q(0,1,0);qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Tn=class extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},og={type:"move"},mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,c=null,l=this._targetRay,a=this._grip,f=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(f&&t.hand){c=!0;for(let M of t.hand.values()){let v=e.getJointPose(M,i),_=this._getHandJoint(f,M);v!==null&&(_.matrix.fromArray(v.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=v.radius),_.visible=v!==null}let d=f.joints["index-finger-tip"],m=f.joints["thumb-tip"],p=d.position.distanceTo(m.position),x=.02,y=.005;f.inputState.pinching&&p>x+y?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!f.inputState.pinching&&p<=x-y&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(og)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=o!==null),f!==null&&(f.visible=c!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Tn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},op={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},xa={h:0,s:0,l:0};ee=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=i,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=pe.workingColorSpace){if(t=su(t,1),e=ue(e,0,1),i=ue(i,0,1),e===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+e):i+e-i*e,c=2*i-o;this.r=ih(c,o,t+1/3),this.g=ih(c,o,t),this.b=ih(c,o,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=dn){function i(o){o!==void 0&&parseFloat(o)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,c=s[1],l=s[2];switch(c){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=s[1],c=o.length;if(c===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(c===6)return this.setHex(parseInt(o,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){let i=op[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}copyLinearToSRGB(t){return this.r=lr(t.r),this.g=lr(t.g),this.b=lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return pe.workingToColorSpace(an.copy(this),t),Math.round(ue(an.r*255,0,255))*65536+Math.round(ue(an.g*255,0,255))*256+Math.round(ue(an.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(an.copy(this),e);let i=an.r,s=an.g,o=an.b,c=Math.max(i,s,o),l=Math.min(i,s,o),a,f,d=(l+c)/2;if(l===c)a=0,f=0;else{let m=c-l;switch(f=d<=.5?m/(c+l):m/(2-c-l),c){case i:a=(s-o)/m+(s<o?6:0);break;case s:a=(o-i)/m+2;break;case o:a=(i-s)/m+4;break}a/=6}return t.h=a,t.s=f,t.l=d,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=dn){pe.workingToColorSpace(an.copy(this),t);let e=an.r,i=an.g,s=an.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Fi),this.setHSL(Fi.h+t,Fi.s+e,Fi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Fi),t.getHSL(xa);let i=fo(Fi.h,xa.h,e),s=fo(Fi.s,xa.s,e),o=fo(Fi.l,xa.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new ee;ee.NAMES=op;_o=class extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wi,this.environmentIntensity=1,this.environmentRotation=new wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Hn=new Q,yi=new Q,sh=new Q,vi=new Q,qs=new Q,Zs=new Q,ed=new Q,rh=new Q,oh=new Q,ah=new Q,lh=new Fe,ch=new Fe,hh=new Fe,ri=class n{constructor(t=new Q,e=new Q,i=new Q){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Hn.subVectors(t,e),s.cross(Hn);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){Hn.subVectors(s,e),yi.subVectors(i,e),sh.subVectors(t,e);let c=Hn.dot(Hn),l=Hn.dot(yi),a=Hn.dot(sh),f=yi.dot(yi),d=yi.dot(sh),m=c*f-l*l;if(m===0)return o.set(0,0,0),null;let p=1/m,x=(f*a-l*d)*p,y=(c*d-l*a)*p;return o.set(1-x-y,y,x)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(t,e,i,s,o,c,l,a){return this.getBarycoord(t,e,i,s,vi)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(o,vi.x),a.addScaledVector(c,vi.y),a.addScaledVector(l,vi.z),a)}static getInterpolatedAttribute(t,e,i,s,o,c){return lh.setScalar(0),ch.setScalar(0),hh.setScalar(0),lh.fromBufferAttribute(t,e),ch.fromBufferAttribute(t,i),hh.fromBufferAttribute(t,s),c.setScalar(0),c.addScaledVector(lh,o.x),c.addScaledVector(ch,o.y),c.addScaledVector(hh,o.z),c}static isFrontFacing(t,e,i,s){return Hn.subVectors(i,e),yi.subVectors(t,e),Hn.cross(yi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),Hn.cross(yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,o=this.c,c,l;qs.subVectors(s,i),Zs.subVectors(o,i),rh.subVectors(t,i);let a=qs.dot(rh),f=Zs.dot(rh);if(a<=0&&f<=0)return e.copy(i);oh.subVectors(t,s);let d=qs.dot(oh),m=Zs.dot(oh);if(d>=0&&m<=d)return e.copy(s);let p=a*m-d*f;if(p<=0&&a>=0&&d<=0)return c=a/(a-d),e.copy(i).addScaledVector(qs,c);ah.subVectors(t,o);let x=qs.dot(ah),y=Zs.dot(ah);if(y>=0&&x<=y)return e.copy(o);let M=x*f-a*y;if(M<=0&&f>=0&&y<=0)return l=f/(f-y),e.copy(i).addScaledVector(Zs,l);let v=d*y-x*m;if(v<=0&&m-d>=0&&x-y>=0)return ed.subVectors(o,s),l=(m-d)/(m-d+(x-y)),e.copy(s).addScaledVector(ed,l);let _=1/(v+M+p);return c=M*_,l=p*_,e.copy(i).addScaledVector(qs,c).addScaledVector(Zs,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zi=class{constructor(t=new Q(1/0,1/0,1/0),e=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let c=0,l=o.count;c<l;c++)t.isMesh===!0?t.getVertexPosition(c,Gn):Gn.fromBufferAttribute(o,c),Gn.applyMatrix4(t.matrixWorld),this.expandByPoint(Gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ya.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ya.copy(i.boundingBox)),ya.applyMatrix4(t.matrixWorld),this.union(ya)}let s=t.children;for(let o=0,c=s.length;o<c;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Gn),Gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(so),va.subVectors(this.max,so),Js.subVectors(t.a,so),js.subVectors(t.b,so),Ks.subVectors(t.c,so),Ui.subVectors(js,Js),ki.subVectors(Ks,js),ms.subVectors(Js,Ks);let e=[0,-Ui.z,Ui.y,0,-ki.z,ki.y,0,-ms.z,ms.y,Ui.z,0,-Ui.x,ki.z,0,-ki.x,ms.z,0,-ms.x,-Ui.y,Ui.x,0,-ki.y,ki.x,0,-ms.y,ms.x,0];return!uh(e,Js,js,Ks,va)||(e=[1,0,0,0,1,0,0,0,1],!uh(e,Js,js,Ks,va))?!1:(_a.crossVectors(Ui,ki),e=[_a.x,_a.y,_a.z],uh(e,Js,js,Ks,va))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},_i=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],Gn=new Q,ya=new zi,Js=new Q,js=new Q,Ks=new Q,Ui=new Q,ki=new Q,ms=new Q,so=new Q,va=new Q,_a=new Q,gs=new Q;$e=new Q,ba=new Gt,ag=0,Re=class extends Yn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ag++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=nu,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ba.fromBufferAttribute(this,e),ba.applyMatrix3(t),this.setXY(e,ba.x,ba.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Xn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ee(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Xn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Xn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Xn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Xn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),s=Ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),s=Ee(s,this.array),o=Ee(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}},bo=class extends Re{constructor(t,e,i){super(new Uint16Array(t),e,i)}},Mo=class extends Re{constructor(t,e,i){super(new Uint32Array(t),e,i)}},Le=class extends Re{constructor(t,e,i){super(new Float32Array(t),e,i)}},lg=new zi,ro=new Q,fh=new Q,_s=class{constructor(t=new Q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):lg.setFromPoints(t).getCenter(i);let s=0;for(let o=0,c=t.length;o<c;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ro.subVectors(t,this.center);let e=ro.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ro,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ro.copy(t.center).add(fh)),this.expandByPoint(ro.copy(t.center).sub(fh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},cg=0,Fn=new Te,dh=new qe,Qs=new Q,wn=new zi,oo=new zi,Ke=new Q,De=class n extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=Mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(N0(t)?Mo:bo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new se().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,i){return Fn.makeTranslation(t,e,i),this.applyMatrix4(Fn),this}scale(t,e,i){return Fn.makeScale(t,e,i),this.applyMatrix4(Fn),this}lookAt(t){return dh.lookAt(t),dh.updateMatrix(),this.applyMatrix4(dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,o=t.length;s<o;s++){let c=t[s];i.push(c.x,c.y,c.z||0)}this.setAttribute("position",new Le(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let o=e[i];wn.setFromBufferAttribute(o),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _s);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(t){let i=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let o=0,c=e.length;o<c;o++){let l=e[o];oo.setFromBufferAttribute(l),this.morphTargetsRelative?(Ke.addVectors(wn.min,oo.min),wn.expandByPoint(Ke),Ke.addVectors(wn.max,oo.max),wn.expandByPoint(Ke)):(wn.expandByPoint(oo.min),wn.expandByPoint(oo.max))}wn.getCenter(i);let s=0;for(let o=0,c=t.count;o<c;o++)Ke.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(Ke));if(e)for(let o=0,c=e.length;o<c;o++){let l=e[o],a=this.morphTargetsRelative;for(let f=0,d=l.count;f<d;f++)Ke.fromBufferAttribute(l,f),a&&(Qs.fromBufferAttribute(t,f),Ke.add(Qs)),s=Math.max(s,i.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,o=e.uv,c=this.getAttribute("tangent");(c===void 0||c.count!==i.count)&&(c=new Re(new Float32Array(4*i.count),4),this.setAttribute("tangent",c));let l=[],a=[];for(let E=0;E<i.count;E++)l[E]=new Q,a[E]=new Q;let f=new Q,d=new Q,m=new Q,p=new Gt,x=new Gt,y=new Gt,M=new Q,v=new Q;function _(E,O,k){f.fromBufferAttribute(i,E),d.fromBufferAttribute(i,O),m.fromBufferAttribute(i,k),p.fromBufferAttribute(o,E),x.fromBufferAttribute(o,O),y.fromBufferAttribute(o,k),d.sub(f),m.sub(f),x.sub(p),y.sub(p);let D=1/(x.x*y.y-y.x*x.y);isFinite(D)&&(M.copy(d).multiplyScalar(y.y).addScaledVector(m,-x.y).multiplyScalar(D),v.copy(m).multiplyScalar(x.x).addScaledVector(d,-y.x).multiplyScalar(D),l[E].add(M),l[O].add(M),l[k].add(M),a[E].add(v),a[O].add(v),a[k].add(v))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let E=0,O=C.length;E<O;++E){let k=C[E],D=k.start,H=k.count;for(let G=D,z=D+H;G<z;G+=3)_(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let P=new Q,w=new Q,N=new Q,A=new Q;function I(E){N.fromBufferAttribute(s,E),A.copy(N);let O=l[E];P.copy(O),P.sub(N.multiplyScalar(N.dot(O))).normalize(),w.crossVectors(A,O);let D=w.dot(a[E])<0?-1:1;c.setXYZW(E,P.x,P.y,P.z,D)}for(let E=0,O=C.length;E<O;++E){let k=C[E],D=k.start,H=k.count;for(let G=D,z=D+H;G<z;G+=3)I(t.getX(G+0)),I(t.getX(G+1)),I(t.getX(G+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,x=i.count;p<x;p++)i.setXYZ(p,0,0,0);let s=new Q,o=new Q,c=new Q,l=new Q,a=new Q,f=new Q,d=new Q,m=new Q;if(t)for(let p=0,x=t.count;p<x;p+=3){let y=t.getX(p+0),M=t.getX(p+1),v=t.getX(p+2);s.fromBufferAttribute(e,y),o.fromBufferAttribute(e,M),c.fromBufferAttribute(e,v),d.subVectors(c,o),m.subVectors(s,o),d.cross(m),l.fromBufferAttribute(i,y),a.fromBufferAttribute(i,M),f.fromBufferAttribute(i,v),l.add(d),a.add(d),f.add(d),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(M,a.x,a.y,a.z),i.setXYZ(v,f.x,f.y,f.z)}else for(let p=0,x=e.count;p<x;p+=3)s.fromBufferAttribute(e,p+0),o.fromBufferAttribute(e,p+1),c.fromBufferAttribute(e,p+2),d.subVectors(c,o),m.subVectors(s,o),d.cross(m),i.setXYZ(p+0,d.x,d.y,d.z),i.setXYZ(p+1,d.x,d.y,d.z),i.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(l,a){let f=l.array,d=l.itemSize,m=l.normalized,p=new f.constructor(a.length*d),x=0,y=0;for(let M=0,v=a.length;M<v;M++){l.isInterleavedBufferAttribute?x=a[M]*l.data.stride+l.offset:x=a[M]*d;for(let _=0;_<d;_++)p[y++]=f[x++]}return new Re(p,d,m)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let l in s){let a=s[l],f=t(a,i);e.setAttribute(l,f)}let o=this.morphAttributes;for(let l in o){let a=[],f=o[l];for(let d=0,m=f.length;d<m;d++){let p=f[d],x=t(p,i);a.push(x)}e.morphAttributes[l]=a}e.morphTargetsRelative=this.morphTargetsRelative;let c=this.groups;for(let l=0,a=c.length;l<a;l++){let f=c[l];e.addGroup(f.start,f.count,f.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let f in a)a[f]!==void 0&&(t[f]=a[f]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let a in i){let f=i[a];t.data.attributes[a]=f.toJSON(t.data)}let s={},o=!1;for(let a in this.morphAttributes){let f=this.morphAttributes[a],d=[];for(let m=0,p=f.length;m<p;m++){let x=f[m];d.push(x.toJSON(t.data))}d.length>0&&(s[a]=d,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let c=this.groups;c.length>0&&(t.data.groups=JSON.parse(JSON.stringify(c)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let f in s){let d=s[f];this.setAttribute(f,d.clone(e))}let o=t.morphAttributes;for(let f in o){let d=[],m=o[f];for(let p=0,x=m.length;p<x;p++)d.push(m[p].clone(e));this.morphAttributes[f]=d}this.morphTargetsRelative=t.morphTargetsRelative;let c=t.groups;for(let f=0,d=c.length;f<d;f++){let m=c[f];this.addGroup(m.start,m.count,m.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ol=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=nu,this.updateRanges=[],this.version=0,this.uuid=Mi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},fn=new Q,So=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Xn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ee(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Xn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Xn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Xn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Xn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),s=Ee(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),s=Ee(s,this.array),o=Ee(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){yo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new Re(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){yo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ph=new Q,hg=new Q,ug=new se,En=class{constructor(t=new Q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=ph.subVectors(i,e).cross(hg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(ph),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let c=-(t.start.dot(this.normal)+this.constant)/o;return i===!0&&(c<0||c>1)?null:e.copy(t.start).addScaledVector(s,c)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||ug.getNormalMatrix(t),s=this.coplanarPoint(ph).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},fg=0,li=class extends Yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=Mi(),this.name="",this.type="Material",this.blending=wr,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kh,this.blendDst=Bh,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ya,this.stencilZFail=Ya,this.stencilZPass=Ya,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){let c=[];for(let l in o){let a=o[l];delete a.metadata,c.push(a)}return c}if(e){let o=s(t.textures),c=s(t.images);o.length>0&&(i.textures=o),c.length>0&&(i.images=c)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ee().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new En().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Gt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Gt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},gr=class extends li{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ao=new Q,er=new Q,nr=new Q,ir=new Gt,lo=new Gt,ap=new Te,Ma=new Q,co=new Q,Sa=new Q,nd=new Gt,mh=new Gt,id=new Gt,wo=class extends qe{constructor(t=new gr){if(super(),this.isSprite=!0,this.type="Sprite",tr===void 0){tr=new De;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ol(e,5);tr.setIndex([0,1,2,0,2,3]),tr.setAttribute("position",new So(i,3,0,!1)),tr.setAttribute("uv",new So(i,2,3,!1))}this.geometry=tr,this.material=t,this.center=new Gt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&jt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),er.setFromMatrixScale(this.matrixWorld),ap.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),nr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&er.multiplyScalar(-nr.z);let i=this.material.rotation,s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));let c=this.center;wa(Ma.set(-.5,-.5,0),nr,c,er,s,o),wa(co.set(.5,-.5,0),nr,c,er,s,o),wa(Sa.set(.5,.5,0),nr,c,er,s,o),nd.set(0,0),mh.set(1,0),id.set(1,1);let l=t.ray.intersectTriangle(Ma,co,Sa,!1,ao);if(l===null&&(wa(co.set(-.5,.5,0),nr,c,er,s,o),mh.set(0,1),l=t.ray.intersectTriangle(Ma,Sa,co,!1,ao),l===null))return;let a=t.ray.origin.distanceTo(ao);a<t.near||a>t.far||e.push({distance:a,point:ao.clone(),uv:ri.getInterpolation(ao,Ma,co,Sa,nd,mh,id,new Gt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};bi=new Q,gh=new Q,Ea=new Q,Ta=new Q,Vi=class{constructor(t=new Q,e=new Q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){gh.copy(t).add(e).multiplyScalar(.5),Ea.copy(e).sub(t).normalize(),Ta.copy(this.origin).sub(gh);let o=t.distanceTo(e)*.5,c=-this.direction.dot(Ea),l=Ta.dot(this.direction),a=-Ta.dot(Ea),f=Ta.lengthSq(),d=Math.abs(1-c*c),m,p,x,y;if(d>0)if(m=c*a-l,p=c*l-a,y=o*d,m>=0)if(p>=-y)if(p<=y){let M=1/d;m*=M,p*=M,x=m*(m+c*p+2*l)+p*(c*m+p+2*a)+f}else p=o,m=Math.max(0,-(c*p+l)),x=-m*m+p*(p+2*a)+f;else p=-o,m=Math.max(0,-(c*p+l)),x=-m*m+p*(p+2*a)+f;else p<=-y?(m=Math.max(0,-(-c*o+l)),p=m>0?-o:Math.min(Math.max(-o,-a),o),x=-m*m+p*(p+2*a)+f):p<=y?(m=0,p=Math.min(Math.max(-o,-a),o),x=p*(p+2*a)+f):(m=Math.max(0,-(c*o+l)),p=m>0?o:Math.min(Math.max(-o,-a),o),x=-m*m+p*(p+2*a)+f);else p=c>0?-o:o,m=Math.max(0,-(c*p+l)),x=-m*m+p*(p+2*a)+f;return i&&i.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(gh).addScaledVector(Ea,p),x}intersectSphere(t,e){if(t.radius<0)return null;bi.subVectors(t.center,this.origin);let i=bi.dot(this.direction),s=bi.dot(bi)-i*i,o=t.radius*t.radius;if(s>o)return null;let c=Math.sqrt(o-s),l=i-c,a=i+c;return a<0?null:l<0?this.at(a,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,c,l,a,f=1/this.direction.x,d=1/this.direction.y,m=1/this.direction.z,p=this.origin;return f>=0?(i=(t.min.x-p.x)*f,s=(t.max.x-p.x)*f):(i=(t.max.x-p.x)*f,s=(t.min.x-p.x)*f),d>=0?(o=(t.min.y-p.y)*d,c=(t.max.y-p.y)*d):(o=(t.max.y-p.y)*d,c=(t.min.y-p.y)*d),i>c||o>s||((o>i||isNaN(i))&&(i=o),(c<s||isNaN(s))&&(s=c),m>=0?(l=(t.min.z-p.z)*m,a=(t.max.z-p.z)*m):(l=(t.max.z-p.z)*m,a=(t.min.z-p.z)*m),i>a||l>s)||((l>i||i!==i)&&(i=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,i,s,o){let c=this.origin,l=this.direction,a=l.x,f=l.y,d=l.z,m=t.x-c.x,p=t.y-c.y,x=t.z-c.z,y=e.x-c.x,M=e.y-c.y,v=e.z-c.z,_=i.x-c.x,C=i.y-c.y,P=i.z-c.z,w=Math.abs(a),N=Math.abs(f),A=Math.abs(d),I,E,O,k,D,H,G,z,W,$,K,ot;if(w>=N&&w>=A?(O=a,H=m,W=y,ot=_,a>=0?(I=f,E=d,k=p,D=x,G=M,z=v,$=C,K=P):(I=d,E=f,k=x,D=p,G=v,z=M,$=P,K=C)):N>=A?(O=f,H=p,W=M,ot=C,f>=0?(I=d,E=a,k=x,D=m,G=v,z=y,$=P,K=_):(I=a,E=d,k=m,D=x,G=y,z=v,$=_,K=P)):(O=d,H=x,W=v,ot=P,d>=0?(I=a,E=f,k=m,D=p,G=y,z=M,$=_,K=C):(I=f,E=a,k=p,D=m,G=M,z=y,$=C,K=_)),O===0)return null;let j=I/O,st=E/O,rt=1/O,Tt=k-j*H,Nt=D-st*H,wt=G-j*W,Vt=z-st*W,Xt=$-j*ot,lt=K-st*ot,mt=Xt*Vt-lt*wt,Ut=Tt*lt-Nt*Xt,Kt=wt*Nt-Vt*Tt;if(s){if(mt<0||Ut<0||Kt<0)return null}else if((mt<0||Ut<0||Kt<0)&&(mt>0||Ut>0||Kt>0))return null;let Dt=mt+Ut+Kt;if(Dt===0)return null;let ae=rt*(mt*H+Ut*W+Kt*ot);return(Dt>0?ae<0:ae>0)?null:this.at(ae/Dt,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Cn=class extends li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=zh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},sd=new Te,xs=new Vi,Aa=new _s,rd=new Q,Ca=new Q,Pa=new Q,Ia=new Q,xh=new Q,Ra=new Q,od=new Q,La=new Q,ye=class extends qe{constructor(t=new De,e=new Cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,c=s.length;o<c;o++){let l=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=o}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,c=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(o&&l){Ra.set(0,0,0);for(let a=0,f=o.length;a<f;a++){let d=l[a],m=o[a];d!==0&&(xh.fromBufferAttribute(m,t),c?Ra.addScaledVector(xh,d):Ra.addScaledVector(xh.sub(e),d))}e.add(Ra)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Aa.copy(i.boundingSphere),Aa.applyMatrix4(o),xs.copy(t.ray).recast(t.near),!(Aa.containsPoint(xs.origin)===!1&&(xs.intersectSphere(Aa,rd)===null||xs.origin.distanceToSquared(rd)>(t.far-t.near)**2))&&(sd.copy(o).invert(),xs.copy(t.ray).applyMatrix4(sd),!(i.boundingBox!==null&&xs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,xs)))}_computeIntersections(t,e,i){let s,o=this.geometry,c=this.material,l=o.index,a=o.attributes.position,f=o.attributes.uv,d=o.attributes.uv1,m=o.attributes.normal,p=o.groups,x=o.drawRange;if(l!==null)if(Array.isArray(c))for(let y=0,M=p.length;y<M;y++){let v=p[y],_=c[v.materialIndex],C=Math.max(v.start,x.start),P=Math.min(l.count,Math.min(v.start+v.count,x.start+x.count));for(let w=C,N=P;w<N;w+=3){let A=l.getX(w),I=l.getX(w+1),E=l.getX(w+2);s=Na(this,_,t,i,f,d,m,A,I,E),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let y=Math.max(0,x.start),M=Math.min(l.count,x.start+x.count);for(let v=y,_=M;v<_;v+=3){let C=l.getX(v),P=l.getX(v+1),w=l.getX(v+2);s=Na(this,c,t,i,f,d,m,C,P,w),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}else if(a!==void 0)if(Array.isArray(c))for(let y=0,M=p.length;y<M;y++){let v=p[y],_=c[v.materialIndex],C=Math.max(v.start,x.start),P=Math.min(a.count,Math.min(v.start+v.count,x.start+x.count));for(let w=C,N=P;w<N;w+=3){let A=w,I=w+1,E=w+2;s=Na(this,_,t,i,f,d,m,A,I,E),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let y=Math.max(0,x.start),M=Math.min(a.count,x.start+x.count);for(let v=y,_=M;v<_;v+=3){let C=v,P=v+1,w=v+2;s=Na(this,c,t,i,f,d,m,C,P,w),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}}};al=class extends pn{constructor(t=null,e=1,i=1,s,o,c,l,a,f=Qe,d=Qe,m,p){super(null,c,l,a,f,d,s,o,m,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ys=new _s,pg=new Gt(.5,.5),Da=new Q,xr=class{constructor(t=new En,e=new En,i=new En,s=new En,o=new En,c=new En){this.planes=[t,e,i,s,o,c]}set(t,e,i,s,o,c){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(i),l[3].copy(s),l[4].copy(o),l[5].copy(c),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Wn,i=!1){let s=this.planes,o=t.elements,c=o[0],l=o[1],a=o[2],f=o[3],d=o[4],m=o[5],p=o[6],x=o[7],y=o[8],M=o[9],v=o[10],_=o[11],C=o[12],P=o[13],w=o[14],N=o[15];if(s[0].setComponents(f-c,x-d,_-y,N-C).normalize(),s[1].setComponents(f+c,x+d,_+y,N+C).normalize(),s[2].setComponents(f+l,x+m,_+M,N+P).normalize(),s[3].setComponents(f-l,x-m,_-M,N-P).normalize(),i)s[4].setComponents(a,p,v,w).normalize(),s[5].setComponents(f-a,x-p,_-v,N-w).normalize();else if(s[4].setComponents(f-a,x-p,_-v,N-w).normalize(),e===Wn)s[5].setComponents(f+a,x+p,_+v,N+w).normalize();else if(e===hr)s[5].setComponents(a,p,v,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(t){ys.center.set(0,0,0);let e=pg.distanceTo(t.center);return ys.radius=.7071067811865476+e,ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Da.x=s.normal.x>0?t.max.x:t.min.x,Da.y=s.normal.y>0?t.max.y:t.min.y,Da.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Da)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$n=class extends li{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ll=new Q,cl=new Q,ad=new Te,ho=new Vi,Oa=new _s,yh=new Q,ld=new Q,bs=class extends qe{constructor(t=new De,e=new $n){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,o=e.count;s<o;s++)ll.fromBufferAttribute(e,s-1),cl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ll.distanceTo(cl);t.setAttribute("lineDistance",new Le(i,1))}else Zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,c=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Oa.copy(i.boundingSphere),Oa.applyMatrix4(s),Oa.radius+=o,t.ray.intersectsSphere(Oa)===!1)return;ad.copy(s).invert(),ho.copy(t.ray).applyMatrix4(ad);let l=o/((this.scale.x+this.scale.y+this.scale.z)/3),a=l*l,f=this.isLineSegments?2:1,d=i.index,p=i.attributes.position;if(d!==null){let x=Math.max(0,c.start),y=Math.min(d.count,c.start+c.count);for(let M=x,v=y-1;M<v;M+=f){let _=d.getX(M),C=d.getX(M+1),P=Fa(this,t,ho,a,_,C,M);P&&e.push(P)}if(this.isLineLoop){let M=d.getX(y-1),v=d.getX(x),_=Fa(this,t,ho,a,M,v,y-1);_&&e.push(_)}}else{let x=Math.max(0,c.start),y=Math.min(p.count,c.start+c.count);for(let M=x,v=y-1;M<v;M+=f){let _=Fa(this,t,ho,a,M,M+1,M);_&&e.push(_)}if(this.isLineLoop){let M=Fa(this,t,ho,a,y-1,x,y-1);M&&e.push(M)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,c=s.length;o<c;o++){let l=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=o}}}}};cd=new Q,hd=new Q,Ms=class extends bs{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,o=e.count;s<o;s+=2)cd.fromBufferAttribute(e,s),hd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+cd.distanceTo(hd);t.setAttribute("lineDistance",new Le(i,1))}else Zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Eo=class extends pn{constructor(t=[],e=ji,i,s,o,c,l,a,f,d){super(t,e,i,s,o,c,l,a,f,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},To=class extends pn{constructor(t,e,i,s,o,c,l,a,f){super(t,e,i,s,o,c,l,a,f),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hi=class extends pn{constructor(t,e,i=Zn,s,o,c,l=Qe,a=Qe,f,d=ai,m=1){if(d!==ai&&d!==Qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:m};super(p,s,o,c,l,a,d,i,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new dr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},hl=class extends Hi{constructor(t,e=Zn,i=ji,s,o,c=Qe,l=Qe,a,f=ai){let d={width:t,height:t,depth:1},m=[d,d,d,d,d,d];super(t,t,e,i,s,o,c,l,a,f),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ao=class extends pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Gi=class n extends De{constructor(t=1,e=1,i=1,s=1,o=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:c};let l=this;s=Math.floor(s),o=Math.floor(o),c=Math.floor(c);let a=[],f=[],d=[],m=[],p=0,x=0;y("z","y","x",-1,-1,i,e,t,c,o,0),y("z","y","x",1,-1,i,e,-t,c,o,1),y("x","z","y",1,1,t,i,e,s,c,2),y("x","z","y",1,-1,t,i,-e,s,c,3),y("x","y","z",1,-1,t,e,i,s,o,4),y("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(a),this.setAttribute("position",new Le(f,3)),this.setAttribute("normal",new Le(d,3)),this.setAttribute("uv",new Le(m,2));function y(M,v,_,C,P,w,N,A,I,E,O){let k=w/I,D=N/E,H=w/2,G=N/2,z=A/2,W=I+1,$=E+1,K=0,ot=0,j=new Q;for(let st=0;st<$;st++){let rt=st*D-G;for(let Tt=0;Tt<W;Tt++){let Nt=Tt*k-H;j[M]=Nt*C,j[v]=rt*P,j[_]=z,f.push(j.x,j.y,j.z),j[M]=0,j[v]=0,j[_]=A>0?1:-1,d.push(j.x,j.y,j.z),m.push(Tt/I),m.push(1-st/E),K+=1}}for(let st=0;st<E;st++)for(let rt=0;rt<I;rt++){let Tt=p+rt+W*st,Nt=p+rt+W*(st+1),wt=p+(rt+1)+W*(st+1),Vt=p+(rt+1)+W*st;a.push(Tt,Nt,Vt),a.push(Nt,wt,Vt),ot+=6}l.addGroup(x,ot,O),x+=ot,p+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Un=class n extends De{constructor(t=1,e=1,i=1,s=32,o=1,c=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:c,thetaStart:l,thetaLength:a};let f=this;s=Math.floor(s),o=Math.floor(o);let d=[],m=[],p=[],x=[],y=0,M=[],v=i/2,_=0;C(),c===!1&&(t>0&&P(!0),e>0&&P(!1)),this.setIndex(d),this.setAttribute("position",new Le(m,3)),this.setAttribute("normal",new Le(p,3)),this.setAttribute("uv",new Le(x,2));function C(){let w=new Q,N=new Q,A=0,I=(e-t)/i;for(let E=0;E<=o;E++){let O=[],k=E/o,D=k*(e-t)+t;for(let H=0;H<=s;H++){let G=H/s,z=G*a+l,W=Math.sin(z),$=Math.cos(z);N.x=D*W,N.y=-k*i+v,N.z=D*$,m.push(N.x,N.y,N.z),w.set(W,I,$).normalize(),p.push(w.x,w.y,w.z),x.push(G,1-k),O.push(y++)}M.push(O)}for(let E=0;E<s;E++)for(let O=0;O<o;O++){let k=M[O][E],D=M[O+1][E],H=M[O+1][E+1],G=M[O][E+1];(t>0||O!==0)&&(d.push(k,D,G),A+=3),(e>0||O!==o-1)&&(d.push(D,H,G),A+=3)}f.addGroup(_,A,0),_+=A}function P(w){let N=y,A=new Gt,I=new Q,E=0,O=w===!0?t:e,k=w===!0?1:-1;for(let H=1;H<=s;H++)m.push(0,v*k,0),p.push(0,k,0),x.push(.5,.5),y++;let D=y;for(let H=0;H<=s;H++){let z=H/s*a+l,W=Math.cos(z),$=Math.sin(z);I.x=O*$,I.y=v*k,I.z=O*W,m.push(I.x,I.y,I.z),p.push(0,k,0),A.x=W*.5+.5,A.y=$*.5*k+.5,x.push(A.x,A.y),y++}for(let H=0;H<s;H++){let G=N+H,z=D+H;w===!0?d.push(z,z+1,G):d.push(z+1,z,G),E+=3}f.addGroup(_,E,w===!0?1:2),_+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ss=class n extends Un{constructor(t=1,e=1,i=32,s=1,o=!1,c=0,l=Math.PI*2){super(0,t,e,i,s,o,c,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:c,thetaLength:l}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ua=new Q,ka=new Q,vh=new Q,Ba=new ri,yr=class extends De{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),o=Math.cos(ar*e),c=t.getIndex(),l=t.getAttribute("position"),a=c?c.count:l.count,f=[0,0,0],d=["a","b","c"],m=new Array(3),p={},x=[];for(let y=0;y<a;y+=3){c?(f[0]=c.getX(y),f[1]=c.getX(y+1),f[2]=c.getX(y+2)):(f[0]=y,f[1]=y+1,f[2]=y+2);let{a:M,b:v,c:_}=Ba;if(M.fromBufferAttribute(l,f[0]),v.fromBufferAttribute(l,f[1]),_.fromBufferAttribute(l,f[2]),Ba.getNormal(vh),m[0]=`${Math.round(M.x*s)},${Math.round(M.y*s)},${Math.round(M.z*s)}`,m[1]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,m[2]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,!(m[0]===m[1]||m[1]===m[2]||m[2]===m[0]))for(let C=0;C<3;C++){let P=(C+1)%3,w=m[C],N=m[P],A=Ba[d[C]],I=Ba[d[P]],E=`${w}_${N}`,O=`${N}_${w}`;O in p&&p[O]?(vh.dot(p[O].normal)<=o&&(x.push(A.x,A.y,A.z),x.push(I.x,I.y,I.z)),p[O]=null):E in p||(p[E]={index0:f[C],index1:f[P],normal:vh.clone()})}}for(let y in p)if(p[y]){let{index0:M,index1:v}=p[y];Ua.fromBufferAttribute(l,M),ka.fromBufferAttribute(l,v),x.push(Ua.x,Ua.y,Ua.z),x.push(ka.x,ka.y,ka.z)}this.setAttribute("position",new Le(x,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};Ph=class{static triangulate(t,e,i=2){return mg(t,e,i)}},Ro=class n{static area(t){let e=t.length,i=0;for(let s=e-1,o=0;o<e;s=o++)i+=t[s].x*t[o].y-t[o].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],o=[];fd(t),dd(i,t);let c=t.length;e.forEach(fd);for(let a=0;a<e.length;a++)s.push(c),c+=e[a].length,dd(i,e[a]);let l=Ph.triangulate(i,s);for(let a=0;a<l.length;a+=3)o.push(l.slice(a,a+3));return o}};Lo=class n extends De{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let o=t/2,c=e/2,l=Math.floor(i),a=Math.floor(s),f=l+1,d=a+1,m=t/l,p=e/a,x=[],y=[],M=[],v=[];for(let _=0;_<d;_++){let C=_*p-c;for(let P=0;P<f;P++){let w=P*m-o;y.push(w,-C,0),M.push(0,0,1),v.push(P/l),v.push(1-_/a)}}for(let _=0;_<a;_++)for(let C=0;C<l;C++){let P=C+f*_,w=C+f*(_+1),N=C+1+f*(_+1),A=C+1+f*_;x.push(P,w,A),x.push(w,N,A)}this.setIndex(x),this.setAttribute("position",new Le(y,3)),this.setAttribute("normal",new Le(M,3)),this.setAttribute("uv",new Le(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},No=class n extends De{constructor(t=.5,e=1,i=32,s=1,o=0,c=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:c},i=Math.max(3,i),s=Math.max(1,s);let l=[],a=[],f=[],d=[],m=t,p=(e-t)/s,x=new Q,y=new Gt;for(let M=0;M<=s;M++){for(let v=0;v<=i;v++){let _=o+v/i*c;x.x=m*Math.cos(_),x.y=m*Math.sin(_),a.push(x.x,x.y,x.z),f.push(0,0,1),y.x=(x.x/e+1)/2,y.y=(x.y/e+1)/2,d.push(y.x,y.y)}m+=p}for(let M=0;M<s;M++){let v=M*(i+1);for(let _=0;_<i;_++){let C=_+v,P=C,w=C+i+1,N=C+i+2,A=C+1;l.push(P,w,A),l.push(w,N,A)}}this.setIndex(l),this.setAttribute("position",new Le(a,3)),this.setAttribute("normal",new Le(f,3)),this.setAttribute("uv",new Le(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Xi=class n extends De{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,c=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:c,thetaLength:l},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let a=Math.min(c+l,Math.PI),f=0,d=[],m=new Q,p=new Q,x=[],y=[],M=[],v=[];for(let _=0;_<=i;_++){let C=[],P=_/i,w=c+P*l,N=t*Math.cos(w),A=Math.sqrt(t*t-N*N),I=0;_===0&&c===0?I=.5/e:_===i&&a===Math.PI&&(I=-.5/e);for(let E=0;E<=e;E++){let O=E/e,k=s+O*o;m.x=-A*Math.cos(k),m.y=N,m.z=A*Math.sin(k),y.push(m.x,m.y,m.z),p.copy(m).normalize(),M.push(p.x,p.y,p.z),v.push(O+I,1-P),C.push(f++)}d.push(C)}for(let _=0;_<i;_++)for(let C=0;C<e;C++){let P=d[_][C+1],w=d[_][C],N=d[_+1][C],A=d[_+1][C+1];(_!==0||c>0)&&x.push(P,w,A),(_!==i-1||a<Math.PI)&&x.push(w,N,A)}this.setIndex(x),this.setAttribute("position",new Le(y,3)),this.setAttribute("normal",new Le(M,3)),this.setAttribute("uv",new Le(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};fp={clone:Cs,merge:hn},Ng=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pn=class extends li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ng,this.fragmentShader=Dg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cs(t.uniforms),this.uniformsGroups=Lg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let c=this.uniforms[s].value;c&&c.isTexture?e.uniforms[s]={type:"t",value:c.toJSON(t).uuid}:c&&c.isColor?e.uniforms[s]={type:"c",value:c.getHex()}:c&&c.isVector2?e.uniforms[s]={type:"v2",value:c.toArray()}:c&&c.isVector3?e.uniforms[s]={type:"v3",value:c.toArray()}:c&&c.isVector4?e.uniforms[s]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?e.uniforms[s]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?e.uniforms[s]={type:"m4",value:c.toArray()}:e.uniforms[s]={value:c}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new ee().setHex(s.value);break;case"v2":this.uniforms[i].value=new Gt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new Q().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Fe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new se().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Te().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ul=class extends Pn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},mn=class extends li{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fc,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},fl=class extends li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},dl=class extends li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Do=class extends $n{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};Wi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],o=e[i-1];n:{t:{let c;e:{i:if(!(t<s)){for(let l=i+2;;){if(s===void 0){if(t<o)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(o=s,s=e[++i],t<s)break t}c=e.length;break e}if(!(t>=o)){let l=e[1];t<l&&(i=2,o=l);for(let a=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===a)break;if(s=o,o=e[--i-1],t>=o)break t}c=i,i=0;break e}break n}for(;i<c;){let l=i+c>>>1;t<e[l]?c=l:i=l+1}if(s=e[i],o=e[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,s)}return this.interpolate_(i,o,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,o=t*s;for(let c=0;c!==s;++c)e[c]=i[o+c];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pl=class extends Wi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wh,endingEnd:wh}}intervalChanged_(t,e,i){let s=this.parameterPositions,o=t-2,c=t+1,l=s[o],a=s[c];if(l===void 0)switch(this.getSettings_().endingStart){case Eh:o=t,l=2*e-i;break;case Th:o=s.length-2,l=e+s[o]-s[o+1];break;default:o=t,l=i}if(a===void 0)switch(this.getSettings_().endingEnd){case Eh:c=t,a=2*i-e;break;case Th:c=1,a=i+s[1]-s[0];break;default:c=t-1,a=e}let f=(i-e)*.5,d=this.valueSize;this._weightPrev=f/(e-l),this._weightNext=f/(a-i),this._offsetPrev=o*d,this._offsetNext=c*d}interpolate_(t,e,i,s){let o=this.resultBuffer,c=this.sampleValues,l=this.valueSize,a=t*l,f=a-l,d=this._offsetPrev,m=this._offsetNext,p=this._weightPrev,x=this._weightNext,y=(i-e)/(s-e),M=y*y,v=M*y,_=-p*v+2*p*M-p*y,C=(1+p)*v+(-1.5-2*p)*M+(-.5+p)*y+1,P=(-1-x)*v+(1.5+x)*M+.5*y,w=x*v-x*M;for(let N=0;N!==l;++N)o[N]=_*c[d+N]+C*c[f+N]+P*c[a+N]+w*c[m+N];return o}},ml=class extends Wi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let o=this.resultBuffer,c=this.sampleValues,l=this.valueSize,a=t*l,f=a-l,d=(i-e)/(s-e),m=1-d;for(let p=0;p!==l;++p)o[p]=c[f+p]*m+c[a+p]*d;return o}},gl=class extends Wi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xl=class extends Wi{interpolate_(t,e,i,s){let o=this.resultBuffer,c=this.sampleValues,l=this.valueSize,a=t*l,f=a-l,d=this.inTangents,m=this.outTangents;if(!d||!m){let y=(i-e)/(s-e),M=1-y;for(let v=0;v!==l;++v)o[v]=c[f+v]*M+c[a+v]*y;return o}let p=l*2,x=t-1;for(let y=0;y!==l;++y){let M=c[f+y],v=c[a+y],_=x*p+y*2,C=m[_],P=m[_+1],w=t*p+y*2,N=d[w],A=d[w+1],I=Fg(i,e,C,N,s);o[y]=dp(I,M,P,A,v)}return o}};In=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=sr(e,this.TimeBufferType),this.values=sr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:sr(t.times,Array),values:sr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),_h(t.settings)&&(i.settings={inTangents:sr(t.settings.inTangents,Array),outTangents:sr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case po:e=this.InterpolantFactoryMethodDiscrete;break;case nl:e=this.InterpolantFactoryMethodLinear;break;case Wa:e=this.InterpolantFactoryMethodSmooth;break;case Sh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Zt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return po;case this.InterpolantFactoryMethodLinear:return nl;case this.InterpolantFactoryMethodSmooth:return Wa;case this.InterpolantFactoryMethodBezier:return Sh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;_h(this.settings)&&(md(this.settings.inTangents,t),md(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,o=0,c=s-1;for(;o!==s&&i[o]<t;)++o;for(;c!==-1&&i[c]>e;)--c;if(++c,o!==0||c!==s){o>=c&&(c=Math.max(c,1),o=c-1);let l=this.getValueSize();this.times=i.slice(o,c),this.values=this.values.slice(o*l,c*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,o=i.length;o===0&&(jt("KeyframeTrack: Track is empty.",this),t=!1);let c=null;for(let l=0;l!==o;l++){let a=i[l];if(typeof a=="number"&&isNaN(a)){jt("KeyframeTrack: Time is not a valid number.",this,l,a),t=!1;break}if(c!==null&&c>a){jt("KeyframeTrack: Out of order keys.",this,l,a,c),t=!1;break}c=a}if(s!==void 0&&D0(s))for(let l=0,a=s.length;l!==a;++l){let f=s[l];if(isNaN(f)){jt("KeyframeTrack: Value is not a valid number.",this,l,f),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Wa,o=t.length-1,c=1;for(let l=1;l<o;++l){let a=!1,f=t[l],d=t[l+1];if(f!==d&&(l!==1||f!==t[0]))if(s)a=!0;else{let m=l*i,p=m-i,x=m+i;for(let y=0;y!==i;++y){let M=e[m+y];if(M!==e[p+y]||M!==e[x+y]){a=!0;break}}}if(a){if(l!==c){t[c]=t[l];let m=l*i,p=c*i;for(let x=0;x!==i;++x)e[p+x]=e[m+x]}++c}}if(o>0){t[c]=t[o];for(let l=o*i,a=c*i,f=0;f!==i;++f)e[a+f]=e[l+f];++c}return c!==t.length?(this.times=t.slice(0,c),this.values=e.slice(0,c*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,_h(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=nl;Yi=class extends In{constructor(t,e,i){super(t,e,i)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=po;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;yl=class extends In{constructor(t,e,i,s){super(t,e,i,s)}};yl.prototype.ValueTypeName="color";vl=class extends In{constructor(t,e,i,s){super(t,e,i,s)}};vl.prototype.ValueTypeName="number";_l=class extends Wi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let o=this.resultBuffer,c=this.sampleValues,l=this.valueSize,a=(i-e)/(s-e),f=t*l;for(let d=f+l;f!==d;f+=4)An.slerpFlat(o,0,c,f-l,c,f,a);return o}},Oo=class extends In{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new _l(this.times,this.values,this.getValueSize(),t)}};Oo.prototype.ValueTypeName="quaternion";Oo.prototype.InterpolantFactoryMethodSmooth=void 0;$i=class extends In{constructor(t,e,i){super(t,e,i)}};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=po;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;bl=class extends In{constructor(t,e,i,s){super(t,e,i,s)}};bl.prototype.ValueTypeName="vector";Ml=class{constructor(t,e,i){let s=this,o=!1,c=0,l=0,a,f=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(d){l++,o===!1&&s.onStart!==void 0&&s.onStart(d,c,l),o=!0},this.itemEnd=function(d){c++,s.onProgress!==void 0&&s.onProgress(d,c,l),c===l&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),a?a(d):d},this.setURLModifier=function(d){return a=d,this},this.addHandler=function(d,m){return f.push(d,m),this},this.removeHandler=function(d){let m=f.indexOf(d);return m!==-1&&f.splice(m,2),this},this.getHandler=function(d){for(let m=0,p=f.length;m<p;m+=2){let x=f[m],y=f[m+1];if(x.global&&(x.lastIndex=0),x.test(d))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pp=new Ml,Sl=class{constructor(t){this.manager=t!==void 0?t:pp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,o){i.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Sl.DEFAULT_MATERIAL_NAME="__DEFAULT";Fo=class extends qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Uo=class extends Fo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},bh=new Te,gd=new Q,xd=new Q,wl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Gt(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xr,this._frameExtents=new Gt(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;gd.setFromMatrixPosition(t.matrixWorld),e.position.copy(gd),xd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){bh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(bh,t.coordinateSystem,t.reversedDepth);let o=this._frameExtents,c=s?s.z/o.x:1,l=s?s.w/o.y:1,a=s?s.x/o.x:0,f=s?s.y/o.y:0;t.coordinateSystem===hr||t.reversedDepth?e.set(.5*c,0,0,.5*c+a,0,.5*l,0,.5*l+f,0,0,1,0,0,0,0,1):e.set(.5*c,0,0,.5*c+a,0,.5*l,0,.5*l+f,0,0,.5,.5,0,0,0,1),e.multiply(bh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ha=new Q,Ga=new An,si=new Q,ko=class extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ha,Ga,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Ga,si.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Ha,Ga,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Ga,si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Bi=new Q,yd=new Gt,vd=new Gt,ln=class extends ko{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ar*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z)}getViewSize(t,e){return this.getViewBounds(t,yd,vd),e.subVectors(vd,yd)}setViewOffset(t,e,i,s,o,c){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ar*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s,c=this.view;if(this.view!==null&&this.view.enabled){let a=c.fullWidth,f=c.fullHeight;o+=c.offsetX*s/a,e-=c.offsetY*i/f,s*=c.width/a,i*=c.height/f}let l=this.filmOffset;l!==0&&(o+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},_r=class extends ko{constructor(t=-1,e=1,i=1,s=-1,o=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=c,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=i-t,c=i+t,l=s+e,a=s-e;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=f*this.view.offsetX,c=o+f*this.view.width,l-=d*this.view.offsetY,a=l-d*this.view.height}this.projectionMatrix.makeOrthographic(o,c,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ih=class extends wl{constructor(){super(new _r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},br=class extends Fo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new Ih}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},rr=-90,or=1,El=class extends qe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(rr,or,t,e);s.layers=this.layers,this.add(s);let o=new ln(rr,or,t,e);o.layers=this.layers,this.add(o);let c=new ln(rr,or,t,e);c.layers=this.layers,this.add(c);let l=new ln(rr,or,t,e);l.layers=this.layers,this.add(l);let a=new ln(rr,or,t,e);a.layers=this.layers,this.add(a);let f=new ln(rr,or,t,e);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,o,c,l,a]=e;for(let f of e)this.remove(f);if(t===Wn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===hr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let f of e)this.add(f),f.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[o,c,l,a,f,d]=this.children,m=t.getRenderTarget(),p=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let M=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let v=!1;t.isWebGLRenderer===!0?v=t.state.buffers.depth.getReversed():v=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,1,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,2,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,3,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,4,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),i.texture.generateMipmaps=M,t.setRenderTarget(i,5,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(m,p,x),t.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},Tl=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},au="\\[\\]\\.:\\/",Ug=new RegExp("["+au+"]","g"),lu="[^"+au+"]",kg="[^"+au.replace("\\.","")+"]",Bg=/((?:WC+[\/:])*)/.source.replace("WC",lu),zg=/(WCOD+)?/.source.replace("WCOD",kg),Vg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lu),Hg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lu),Gg=new RegExp("^"+Bg+zg+Vg+Hg+"$"),Xg=["material","materials","bones","map"],Rh=class{constructor(t,e,i){let s=i||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=i.length;s!==o;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ne=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ug,"")}static parseTrackName(t){let e=Gg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=i.nodeName.substring(s+1);Xg.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(o){for(let c=0;c<o.length;c++){let l=o[c];if(l.name===e||l.uuid===e)return l;let a=i(l.children);if(a)return a}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,o=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let f=e.objectIndex;switch(i){case"materials":if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===f){f=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(f!==void 0){if(t[f]===void 0){jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[f]}}let c=t[s];if(c===void 0){let f=e.nodeName;jt("PropertyBinding: Trying to update property for track: "+f+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}a=this.BindingType.ArrayElement,this.resolvedProperty=c,this.propertyIndex=o}else c.fromArray!==void 0&&c.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=c):Array.isArray(c)?(a=this.BindingType.EntireArray,this.resolvedProperty=c):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=Rh;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];l1=new Float32Array(1),_d=new Te,Bo=class{constructor(t,e,i=0,s=1/0){this.ray=new Vi(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new pr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):jt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return _d.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_d),this}intersectObject(t,e=!0,i=[]){return Lh(t,this,i,e),i.sort(bd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,o=t.length;s<o;s++)Lh(t[s],this,i,e);return i.sort(bd),i}};Mr=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ue(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ue(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Nh=class n{static{n.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let o=this.elements;return o[0]=t,o[2]=e,o[1]=i,o[3]=s,this}},Md=new Q,zo=class extends qe{constructor(t=new Q(0,0,1),e=new Q(0,0,0),i=1,s=16776960,o=i*.2,c=o*.2){super(),this.type="ArrowHelper",Xa===void 0&&(Xa=new De,Xa.setAttribute("position",new Le([0,0,0,0,1,0],3)),Mh=new Ss(.5,1,5,1),Mh.translate(0,-.5,0)),this.position.copy(e),this.line=new bs(Xa,new $n({color:s,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new ye(Mh,new Cn({color:s,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(i,o,c)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{Md.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(Md,e)}}setLength(t,e=t*.2,i=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(i,e,i),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Vo=class extends Yn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186")});function Fp(){let n=null,t=!1,e=null,i=null;function s(o,c){i=n.requestAnimationFrame(s),e(o,c)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function $g(n){let t=new WeakMap;function e(l,a){let f=l.array,d=l.usage,m=f.byteLength,p=n.createBuffer();n.bindBuffer(a,p),n.bufferData(a,f,d),l.onUploadCallback();let x;if(f instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)x=n.HALF_FLOAT;else if(f instanceof Uint16Array)l.isFloat16BufferAttribute?x=n.HALF_FLOAT:x=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)x=n.SHORT;else if(f instanceof Uint32Array)x=n.UNSIGNED_INT;else if(f instanceof Int32Array)x=n.INT;else if(f instanceof Int8Array)x=n.BYTE;else if(f instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:x,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:m}}function i(l,a,f){let d=a.array,m=a.updateRanges;if(n.bindBuffer(f,l),m.length===0)n.bufferSubData(f,0,d);else{m.sort((x,y)=>x.start-y.start);let p=0;for(let x=1;x<m.length;x++){let y=m[p],M=m[x];M.start<=y.start+y.count+1?y.count=Math.max(y.count,M.start+M.count-y.start):(++p,m[p]=M)}m.length=p+1;for(let x=0,y=m.length;x<y;x++){let M=m[x];n.bufferSubData(f,M.start*d.BYTES_PER_ELEMENT,d,M.start,M.count)}a.clearUpdateRanges()}a.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let a=t.get(l);a&&(n.deleteBuffer(a.buffer),t.delete(l))}function c(l,a){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,a));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,l,a),f.version=l.version}}return{get:s,remove:o,update:c}}function Pv(n,t,e,i,s,o){let c=new ee(0),l=s===!0?0:1,a,f,d=null,m=0,p=null;function x(C){let P=C.isScene===!0?C.background:null;if(P&&P.isTexture){let w=C.backgroundBlurriness>0;P=t.get(P,w)}return P}function y(C){let P=!1,w=x(C);w===null?v(c,l):w&&w.isColor&&(v(w,1),P=!0);let N=n.xr.getEnvironmentBlendMode();N==="additive"?e.buffers.color.setClear(0,0,0,1,o):N==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(n.autoClear||P)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(C,P){let w=x(P);w&&(w.isCubeTexture||w.mapping===Go)?(f===void 0&&(f=new ye(new Gi(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:Cs(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(N,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),f.material.uniforms.envMap.value=w,f.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Cv.makeRotationFromEuler(P.backgroundRotation)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(Up),f.material.toneMapped=pe.getTransfer(w.colorSpace)!==we,(d!==w||m!==w.version||p!==n.toneMapping)&&(f.material.needsUpdate=!0,d=w,m=w.version,p=n.toneMapping),f.layers.enableAll(),C.unshift(f,f.geometry,f.material,0,0,null)):w&&w.isTexture&&(a===void 0&&(a=new ye(new Lo(2,2),new Pn({name:"BackgroundMaterial",uniforms:Cs(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(a)),a.material.uniforms.t2D.value=w,a.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,a.material.toneMapped=pe.getTransfer(w.colorSpace)!==we,w.matrixAutoUpdate===!0&&w.updateMatrix(),a.material.uniforms.uvTransform.value.copy(w.matrix),(d!==w||m!==w.version||p!==n.toneMapping)&&(a.material.needsUpdate=!0,d=w,m=w.version,p=n.toneMapping),a.layers.enableAll(),C.unshift(a,a.geometry,a.material,0,0,null))}function v(C,P){C.getRGB(mc,ou(n)),e.buffers.color.setClear(mc.r,mc.g,mc.b,P,o)}function _(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0)}return{getClearColor:function(){return c},setClearColor:function(C,P=1){c.set(C),l=P,v(c,l)},getClearAlpha:function(){return l},setClearAlpha:function(C){l=C,v(c,l)},render:y,addToRenderList:M,dispose:_}}function Iv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),o=s,c=!1;function l(D,H,G,z,W){let $=!1,K=m(D,z,G,H);o!==K&&(o=K,f(o.object)),$=x(D,z,G,W),$&&y(D,z,G,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),($||c)&&(c=!1,w(D,H,G,z),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function a(){return n.createVertexArray()}function f(D){return n.bindVertexArray(D)}function d(D){return n.deleteVertexArray(D)}function m(D,H,G,z){let W=z.wireframe===!0,$=i[H.id];$===void 0&&($={},i[H.id]=$);let K=D.isInstancedMesh===!0?D.id:0,ot=$[K];ot===void 0&&(ot={},$[K]=ot);let j=ot[G.id];j===void 0&&(j={},ot[G.id]=j);let st=j[W];return st===void 0&&(st=p(a()),j[W]=st),st}function p(D){let H=[],G=[],z=[];for(let W=0;W<e;W++)H[W]=0,G[W]=0,z[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:G,attributeDivisors:z,object:D,attributes:{},index:null}}function x(D,H,G,z){let W=o.attributes,$=H.attributes,K=0,ot=G.getAttributes();for(let j in ot)if(ot[j].location>=0){let rt=W[j],Tt=$[j];if(Tt===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(Tt=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(Tt=D.instanceColor)),rt===void 0||rt.attribute!==Tt||Tt&&rt.data!==Tt.data)return!0;K++}return o.attributesNum!==K||o.index!==z}function y(D,H,G,z){let W={},$=H.attributes,K=0,ot=G.getAttributes();for(let j in ot)if(ot[j].location>=0){let rt=$[j];rt===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(rt=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(rt=D.instanceColor));let Tt={};Tt.attribute=rt,rt&&rt.data&&(Tt.data=rt.data),W[j]=Tt,K++}o.attributes=W,o.attributesNum=K,o.index=z}function M(){let D=o.newAttributes;for(let H=0,G=D.length;H<G;H++)D[H]=0}function v(D){_(D,0)}function _(D,H){let G=o.newAttributes,z=o.enabledAttributes,W=o.attributeDivisors;G[D]=1,z[D]===0&&(n.enableVertexAttribArray(D),z[D]=1),W[D]!==H&&(n.vertexAttribDivisor(D,H),W[D]=H)}function C(){let D=o.newAttributes,H=o.enabledAttributes;for(let G=0,z=H.length;G<z;G++)H[G]!==D[G]&&(n.disableVertexAttribArray(G),H[G]=0)}function P(D,H,G,z,W,$,K){K===!0?n.vertexAttribIPointer(D,H,G,W,$):n.vertexAttribPointer(D,H,G,z,W,$)}function w(D,H,G,z){M();let W=z.attributes,$=G.getAttributes(),K=H.defaultAttributeValues;for(let ot in $){let j=$[ot];if(j.location>=0){let st=W[ot];if(st===void 0&&(ot==="instanceMatrix"&&D.instanceMatrix&&(st=D.instanceMatrix),ot==="instanceColor"&&D.instanceColor&&(st=D.instanceColor)),st!==void 0){let rt=st.normalized,Tt=st.itemSize,Nt=t.get(st);if(Nt===void 0)continue;let wt=Nt.buffer,Vt=Nt.type,Xt=Nt.bytesPerElement,lt=Vt===n.INT||Vt===n.UNSIGNED_INT||st.gpuType===Il;if(st.isInterleavedBufferAttribute){let mt=st.data,Ut=mt.stride,Kt=st.offset;if(mt.isInstancedInterleavedBuffer){for(let Dt=0;Dt<j.locationSize;Dt++)_(j.location+Dt,mt.meshPerAttribute);D.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Dt=0;Dt<j.locationSize;Dt++)v(j.location+Dt);n.bindBuffer(n.ARRAY_BUFFER,wt);for(let Dt=0;Dt<j.locationSize;Dt++)P(j.location+Dt,Tt/j.locationSize,Vt,rt,Ut*Xt,(Kt+Tt/j.locationSize*Dt)*Xt,lt)}else{if(st.isInstancedBufferAttribute){for(let mt=0;mt<j.locationSize;mt++)_(j.location+mt,st.meshPerAttribute);D.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let mt=0;mt<j.locationSize;mt++)v(j.location+mt);n.bindBuffer(n.ARRAY_BUFFER,wt);for(let mt=0;mt<j.locationSize;mt++)P(j.location+mt,Tt/j.locationSize,Vt,rt,Tt*Xt,Tt/j.locationSize*mt*Xt,lt)}}else if(K!==void 0){let rt=K[ot];if(rt!==void 0)switch(rt.length){case 2:n.vertexAttrib2fv(j.location,rt);break;case 3:n.vertexAttrib3fv(j.location,rt);break;case 4:n.vertexAttrib4fv(j.location,rt);break;default:n.vertexAttrib1fv(j.location,rt)}}}}C()}function N(){O();for(let D in i){let H=i[D];for(let G in H){let z=H[G];for(let W in z){let $=z[W];for(let K in $)d($[K].object),delete $[K];delete z[W]}}delete i[D]}}function A(D){if(i[D.id]===void 0)return;let H=i[D.id];for(let G in H){let z=H[G];for(let W in z){let $=z[W];for(let K in $)d($[K].object),delete $[K];delete z[W]}}delete i[D.id]}function I(D){for(let H in i){let G=i[H];for(let z in G){let W=G[z];if(W[D.id]===void 0)continue;let $=W[D.id];for(let K in $)d($[K].object),delete $[K];delete W[D.id]}}}function E(D){for(let H in i){let G=i[H],z=D.isInstancedMesh===!0?D.id:0,W=G[z];if(W!==void 0){for(let $ in W){let K=W[$];for(let ot in K)d(K[ot].object),delete K[ot];delete W[$]}delete G[z],Object.keys(G).length===0&&delete i[H]}}}function O(){k(),c=!0,o!==s&&(o=s,f(o.object))}function k(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:O,resetDefaultState:k,dispose:N,releaseStatesOfGeometry:A,releaseStatesOfObject:E,releaseStatesOfProgram:I,initAttributes:M,enableAttribute:v,disableUnusedAttributes:C}}function Rv(n,t,e){let i;function s(a){i=a}function o(a,f){n.drawArrays(i,a,f),e.update(f,i,1)}function c(a,f,d){d!==0&&(n.drawArraysInstanced(i,a,f,d),e.update(f,i,d))}function l(a,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,f,0,d);let p=0;for(let x=0;x<d;x++)p+=f[x];e.update(p,i,1)}this.setMode=s,this.render=o,this.renderInstances=c,this.renderMultiDraw=l}function Lv(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function c(I){return!(I!==kn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(I){let E=I===jn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==bn&&I!==Jn&&!E&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function a(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=e.precision!==void 0?e.precision:"highp",d=a(f);d!==f&&(Zt("WebGLRenderer:",f,"not supported, using",d,"instead."),f=d);let m=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&p===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),C=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),P=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),N=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:a,textureFormatReadable:c,textureTypeReadable:l,precision:f,logarithmicDepthBuffer:m,reversedDepthBuffer:p,maxTextures:x,maxVertexTextures:y,maxTextureSize:M,maxCubemapSize:v,maxAttributes:_,maxVertexUniforms:C,maxVaryings:P,maxFragmentUniforms:w,maxSamples:N,samples:A}}function Nv(n){let t=this,e=null,i=0,s=!1,o=!1,c=new En,l=new se,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(m,p){let x=m.length!==0||p||i!==0||s;return s=p,i=m.length,x},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(m,p){e=d(m,p,0)},this.setState=function(m,p,x){let y=m.clippingPlanes,M=m.clipIntersection,v=m.clipShadows,_=n.get(m);if(!s||y===null||y.length===0||o&&!v)o?d(null):f();else{let C=o?0:i,P=C*4,w=_.clippingState||null;a.value=w,w=d(y,p,P,x);for(let N=0;N!==P;++N)w[N]=e[N];_.clippingState=w,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=C}};function f(){a.value!==e&&(a.value=e,a.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(m,p,x,y){let M=m!==null?m.length:0,v=null;if(M!==0){if(v=a.value,y!==!0||v===null){let _=x+M*4,C=p.matrixWorldInverse;l.getNormalMatrix(C),(v===null||v.length<_)&&(v=new Float32Array(_));for(let P=0,w=x;P!==M;++P,w+=4)c.copy(m[P]).applyMatrix4(C,l),c.normal.toArray(v,w),v[w+3]=c.constant}a.value=v,a.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,v}}function kv(n){let t=[],e=[],i=n,s=n-Cr+1+Dv;for(let o=0;o<s;o++){let c=Math.pow(2,i);t.push(c);let l=1/(c-2),a=-l,f=1+l,d=[a,a,f,a,f,f,a,a,f,f,a,f],m=6,p=6,x=3,y=new Float32Array(x*p*m),M=new Float32Array(x*p*m);for(let _=0;_<m;_++){let C=_%3*2/3-1,P=_>2?0:-1,w=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];y.set(w,x*p*_);for(let N=0;N<p;N++){let A=d[N*2]*2-1,I=d[N*2+1]*2-1;_===0?Ps.set(1,I,A):_===1?Ps.set(-A,1,-I):_===2?Ps.set(-A,I,1):_===3?Ps.set(-1,I,-A):_===4?Ps.set(-A,-1,I):Ps.set(A,I,-1),Ps.toArray(M,(_*p+N)*x)}}let v=new De;v.setAttribute("position",new Re(y,x)),v.setAttribute("outputDirection",new Re(M,x)),e.push(new ye(v,null)),i>Cr&&i--}return{lodMeshes:e,sizeLods:t}}function gp(n,t,e){let i=new _n(n,t,e);return i.texture.mapping=Go,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ar(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Bv(n,t,e){return new Pn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Fv,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:_c(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function zv(n,t,e){return new Pn({name:"SphericalGaussianBlur",defines:{SAMPLES:Ov,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:_c(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function xp(){return new Pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_c(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function yp(){return new Pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_c(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function _c(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}function Vv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(p,x=!1){return p==null?null:x?c(p):o(p)}function o(p){if(p&&p.isTexture){let x=p.mapping;if(x===Al||x===Cl)if(t.has(p)){let y=t.get(p).texture;return l(y,p.mapping)}else{let y=p.image;if(y&&y.height>0){let M=new yc(y.height);return M.fromEquirectangularTexture(n,p),t.set(p,M),p.addEventListener("dispose",f),l(M.texture,p.mapping)}else return null}}return p}function c(p){if(p&&p.isTexture){let x=p.mapping,y=x===Al||x===Cl,M=x===ji||x===Ts;if(y||M){let v=e.get(p),_=v!==void 0?v.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==_)return i===null&&(i=new xc(n)),v=y?i.fromEquirectangular(p,v):i.fromCubemap(p,v),v.texture.pmremVersion=p.pmremVersion,e.set(p,v),v.texture;if(v!==void 0)return v.texture;{let C=p.image;return y&&C&&C.height>0||M&&C&&a(C)?(i===null&&(i=new xc(n)),v=y?i.fromEquirectangular(p):i.fromCubemap(p),v.texture.pmremVersion=p.pmremVersion,e.set(p,v),p.addEventListener("dispose",d),v.texture):null}}}return p}function l(p,x){return x===Al?p.mapping=ji:x===Cl&&(p.mapping=Ts),p}function a(p){let x=0,y=6;for(let M=0;M<y;M++)p[M]!==void 0&&x++;return x===y}function f(p){let x=p.target;x.removeEventListener("dispose",f);let y=t.get(x);y!==void 0&&(t.delete(x),y.dispose())}function d(p){let x=p.target;x.removeEventListener("dispose",d);let y=e.get(x);y!==void 0&&(e.delete(x),y.dispose())}function m(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:m}}function Hv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&vs("WebGLRenderer: "+i+" extension not supported."),s}}}function Gv(n,t,e,i){let s={},o=new WeakMap;function c(m){let p=m.target;p.index!==null&&t.remove(p.index);for(let y in p.attributes)t.remove(p.attributes[y]);p.removeEventListener("dispose",c),delete s[p.id];let x=o.get(p);x&&(t.remove(x),o.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(m,p){return s[p.id]===!0||(p.addEventListener("dispose",c),s[p.id]=!0,e.memory.geometries++),p}function a(m){let p=m.attributes;for(let x in p)t.update(p[x],n.ARRAY_BUFFER)}function f(m){let p=[],x=m.index,y=m.attributes.position,M=0;if(y===void 0)return;if(x!==null){let C=x.array;M=x.version;for(let P=0,w=C.length;P<w;P+=3){let N=C[P+0],A=C[P+1],I=C[P+2];p.push(N,A,A,I,I,N)}}else{let C=y.array;M=y.version;for(let P=0,w=C.length/3-1;P<w;P+=3){let N=P+0,A=P+1,I=P+2;p.push(N,A,A,I,I,N)}}let v=new(y.count>=65535?Mo:bo)(p,1);v.version=M;let _=o.get(m);_&&t.remove(_),o.set(m,v)}function d(m){let p=o.get(m);if(p){let x=m.index;x!==null&&p.version<x.version&&f(m)}else f(m);return o.get(m)}return{get:l,update:a,getWireframeAttribute:d}}function Xv(n,t,e){let i;function s(m){i=m}let o,c;function l(m){o=m.type,c=m.bytesPerElement}function a(m,p){n.drawElements(i,p,o,m*c),e.update(p,i,1)}function f(m,p,x){x!==0&&(n.drawElementsInstanced(i,p,o,m*c,x),e.update(p,i,x))}function d(m,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,o,m,0,x);let M=0;for(let v=0;v<x;v++)M+=p[v];e.update(M,i,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=f,this.renderMultiDraw=d}function Wv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,c,l){switch(e.calls++,c){case n.TRIANGLES:e.triangles+=l*(o/3);break;case n.LINES:e.lines+=l*(o/2);break;case n.LINE_STRIP:e.lines+=l*(o-1);break;case n.LINE_LOOP:e.lines+=l*o;break;case n.POINTS:e.points+=l*o;break;default:jt("WebGLInfo: Unknown draw mode:",c);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Yv(n,t,e){let i=new WeakMap,s=new Fe;function o(c,l,a){let f=c.morphTargetInfluences,d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,m=d!==void 0?d.length:0,p=i.get(l);if(p===void 0||p.count!==m){let O=function(){I.dispose(),i.delete(l),l.removeEventListener("dispose",O)};p!==void 0&&p.texture.dispose();let x=l.morphAttributes.position!==void 0,y=l.morphAttributes.normal!==void 0,M=l.morphAttributes.color!==void 0,v=l.morphAttributes.position||[],_=l.morphAttributes.normal||[],C=l.morphAttributes.color||[],P=0;x===!0&&(P=1),y===!0&&(P=2),M===!0&&(P=3);let w=l.attributes.position.count*P,N=1;w>t.maxTextureSize&&(N=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let A=new Float32Array(w*N*4*m),I=new vo(A,w,N,m);I.type=Jn,I.needsUpdate=!0;let E=P*4;for(let k=0;k<m;k++){let D=v[k],H=_[k],G=C[k],z=w*N*4*k;for(let W=0;W<D.count;W++){let $=W*E;x===!0&&(s.fromBufferAttribute(D,W),A[z+$+0]=s.x,A[z+$+1]=s.y,A[z+$+2]=s.z,A[z+$+3]=0),y===!0&&(s.fromBufferAttribute(H,W),A[z+$+4]=s.x,A[z+$+5]=s.y,A[z+$+6]=s.z,A[z+$+7]=0),M===!0&&(s.fromBufferAttribute(G,W),A[z+$+8]=s.x,A[z+$+9]=s.y,A[z+$+10]=s.z,A[z+$+11]=G.itemSize===4?s.w:1)}}p={count:m,texture:I,size:new Gt(w,N)},i.set(l,p),l.addEventListener("dispose",O)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",c.morphTexture,e);else{let x=0;for(let M=0;M<f.length;M++)x+=f[M];let y=l.morphTargetsRelative?1:1-x;a.getUniforms().setValue(n,"morphTargetBaseInfluence",y),a.getUniforms().setValue(n,"morphTargetInfluences",f)}a.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),a.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:o}}function $v(n,t,e,i,s){let o=new WeakMap;function c(f){let d=s.render.frame,m=f.geometry,p=t.get(f,m);if(o.get(p)!==d&&(t.update(p),o.set(p,d)),f.isInstancedMesh&&(f.hasEventListener("dispose",a)===!1&&f.addEventListener("dispose",a),o.get(f)!==d&&(e.update(f.instanceMatrix,n.ARRAY_BUFFER),f.instanceColor!==null&&e.update(f.instanceColor,n.ARRAY_BUFFER),o.set(f,d))),f.isSkinnedMesh){let x=f.skeleton;o.get(x)!==d&&(x.update(),o.set(x,d))}return p}function l(){o=new WeakMap}function a(f){let d=f.target;d.removeEventListener("dispose",a),i.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:c,dispose:l}}function Zv(n,t,e,i,s,o){let c=new _n(t,e,{type:n,depthBuffer:s,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,f=new De;f.setAttribute("position",new Le([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Le([0,2,0,0,2,0],2));let d=new ul({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new ye(f,d),p=new _r(-1,1,1,-1,0,1),x=null,y=null,M=!1,v,_=null,C=[],P=!1;this.setSize=function(w,N){c.setSize(w,N),l!==null&&l.setSize(w,N),a!==null&&a.setSize(w,N);for(let A=0;A<C.length;A++){let I=C[A];I.setSize&&I.setSize(w,N)}},this.setEffects=function(w){C=w,P=C.length>0&&C[0].isRenderPass===!0;let N=c.width,A=c.height;C.length>0&&l===null&&(l=new _n(N,A,{type:jn,depthBuffer:!1,stencilBuffer:!1}),a=new _n(N,A,{type:jn,depthBuffer:!1,stencilBuffer:!1}));for(let I=0;I<C.length;I++){let E=C[I];E.setSize&&E.setSize(N,A)}},this.begin=function(w,N){if(M||w.toneMapping===qn&&C.length===0)return!1;if(_=N,N!==null){let A=N.width,I=N.height;(c.width!==A||c.height!==I)&&this.setSize(A,I)}return P===!1&&w.setRenderTarget(c),v=w.toneMapping,w.toneMapping=qn,!0},this.hasRenderPass=function(){return P},this.end=function(w,N){w.toneMapping=v,M=!0;let A=c,I=l;for(let E=0;E<C.length;E++){let O=C[E];O.enabled!==!1&&(O.render(w,I,A,N),O.needsSwap!==!1&&(A=I,I=I===l?a:l))}if(x!==w.outputColorSpace||y!==w.toneMapping){x=w.outputColorSpace,y=w.toneMapping,d.defines={},pe.getTransfer(x)===we&&(d.defines.SRGB_TRANSFER="");let E=qv[y];E&&(d.defines[E]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=A.texture,w.setRenderTarget(_),w.render(m,p),_=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){c.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),f.dispose(),d.dispose()}}function Ir(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,o=vp[s];if(o===void 0&&(o=new Float32Array(s),vp[s]=o),t!==0){i.toArray(o,0);for(let c=1,l=0;c!==t;++c)l+=e,n[c].toArray(o,l)}return o}function Ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function bc(n,t){let e=_p[t];e===void 0&&(e=new Int32Array(t),_p[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Jv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function jv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2fv(this.addr,t),Je(e,t)}}function Kv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;n.uniform3fv(this.addr,t),Je(e,t)}}function Qv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4fv(this.addr,t),Je(e,t)}}function t_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,i))return;Sp.set(i),n.uniformMatrix2fv(this.addr,!1,Sp),Je(e,i)}}function e_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,i))return;Mp.set(i),n.uniformMatrix3fv(this.addr,!1,Mp),Je(e,i)}}function n_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,i))return;bp.set(i),n.uniformMatrix4fv(this.addr,!1,bp),Je(e,i)}}function i_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function s_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2iv(this.addr,t),Je(e,t)}}function r_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3iv(this.addr,t),Je(e,t)}}function o_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4iv(this.addr,t),Je(e,t)}}function a_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function l_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2uiv(this.addr,t),Je(e,t)}}function c_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3uiv(this.addr,t),Je(e,t)}}function h_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4uiv(this.addr,t),Je(e,t)}}function u_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(xu.compareFunction=e.isReversedDepthBuffer()?pc:dc,o=xu):o=kp,e.setTexture2D(t||o,s)}function f_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||zp,s)}function d_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Vp,s)}function p_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Bp,s)}function m_(n){switch(n){case 5126:return Jv;case 35664:return jv;case 35665:return Kv;case 35666:return Qv;case 35674:return t_;case 35675:return e_;case 35676:return n_;case 5124:case 35670:return i_;case 35667:case 35671:return s_;case 35668:case 35672:return r_;case 35669:case 35673:return o_;case 5125:return a_;case 36294:return l_;case 36295:return c_;case 36296:return h_;case 35678:case 36198:case 36298:case 36306:case 35682:return u_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return d_;case 36289:case 36303:case 36311:case 36292:return p_}}function g_(n,t){n.uniform1fv(this.addr,t)}function x_(n,t){let e=Ir(t,this.size,2);n.uniform2fv(this.addr,e)}function y_(n,t){let e=Ir(t,this.size,3);n.uniform3fv(this.addr,e)}function v_(n,t){let e=Ir(t,this.size,4);n.uniform4fv(this.addr,e)}function __(n,t){let e=Ir(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function b_(n,t){let e=Ir(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function M_(n,t){let e=Ir(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function S_(n,t){n.uniform1iv(this.addr,t)}function w_(n,t){n.uniform2iv(this.addr,t)}function E_(n,t){n.uniform3iv(this.addr,t)}function T_(n,t){n.uniform4iv(this.addr,t)}function A_(n,t){n.uniform1uiv(this.addr,t)}function C_(n,t){n.uniform2uiv(this.addr,t)}function P_(n,t){n.uniform3uiv(this.addr,t)}function I_(n,t){n.uniform4uiv(this.addr,t)}function R_(n,t,e){let i=this.cache,s=t.length,o=bc(e,s);Ze(i,o)||(n.uniform1iv(this.addr,o),Je(i,o));let c;this.type===n.SAMPLER_2D_SHADOW?c=xu:c=kp;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||c,o[l])}function L_(n,t,e){let i=this.cache,s=t.length,o=bc(e,s);Ze(i,o)||(n.uniform1iv(this.addr,o),Je(i,o));for(let c=0;c!==s;++c)e.setTexture3D(t[c]||zp,o[c])}function N_(n,t,e){let i=this.cache,s=t.length,o=bc(e,s);Ze(i,o)||(n.uniform1iv(this.addr,o),Je(i,o));for(let c=0;c!==s;++c)e.setTextureCube(t[c]||Vp,o[c])}function D_(n,t,e){let i=this.cache,s=t.length,o=bc(e,s);Ze(i,o)||(n.uniform1iv(this.addr,o),Je(i,o));for(let c=0;c!==s;++c)e.setTexture2DArray(t[c]||Bp,o[c])}function O_(n){switch(n){case 5126:return g_;case 35664:return x_;case 35665:return y_;case 35666:return v_;case 35674:return __;case 35675:return b_;case 35676:return M_;case 5124:case 35670:return S_;case 35667:case 35671:return w_;case 35668:case 35672:return E_;case 35669:case 35673:return T_;case 5125:return A_;case 36294:return C_;case 36295:return P_;case 36296:return I_;case 35678:case 36198:case 36298:case 36306:case 35682:return R_;case 35679:case 36299:case 36307:return L_;case 35680:case 36300:case 36308:case 36293:return N_;case 36289:case 36303:case 36311:case 36292:return D_}}function wp(n,t){n.seq.push(t),n.map[t.id]=t}function F_(n,t,e){let i=n.name,s=i.length;for(mu.lastIndex=0;;){let o=mu.exec(i),c=mu.lastIndex,l=o[1],a=o[2]==="]",f=o[3];if(a&&(l=l|0),f===void 0||f==="["&&c+2===s){wp(e,f===void 0?new yu(l,n,t):new vu(l,n,t));break}else{let m=e.map[l];m===void 0&&(m=new _u(l),wp(e,m)),e=m}}}function Ep(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}function B_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let c=s;c<o;c++){let l=c+1;i.push(`${l===t?">":" "} ${l}: ${e[c]}`)}return i.join(`
`)}function z_(n){pe._getMatrix(Tp,pe.workingColorSpace,n);let t=`mat3( ${Tp.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(n)){case go:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Ap(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),o=(n.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";let c=/ERROR: 0:(\d+)/.exec(o);if(c){let l=parseInt(c[1]);return e.toUpperCase()+`

`+o+`

`+B_(n.getShaderSource(t),l)}else return o}function V_(n,t){let e=z_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function G_(n,t){let e=H_[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function X_(){pe.getLuminanceCoefficients(gc);let n=gc.x.toFixed(4),t=gc.y.toFixed(4),e=gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function W_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qo).join(`
`)}function Y_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function $_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let o=n.getActiveAttrib(t,s),c=o.name,l=1;o.type===n.FLOAT_MAT2&&(l=2),o.type===n.FLOAT_MAT3&&(l=3),o.type===n.FLOAT_MAT4&&(l=4),e[c]={type:o.type,location:n.getAttribLocation(t,c),locationSize:l}}return e}function Qo(n){return n!==""}function Cp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Pp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function bu(n){return n.replace(q_,J_)}function J_(n,t){let e=oe[t];if(e===void 0){let i=Z_.get(t);if(i!==void 0)e=oe[i],Zt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return bu(e)}function Ip(n){return n.replace(j_,K_)}function K_(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Rp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function tb(n){return Q_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function nb(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":eb[n.envMapMode]||"ENVMAP_TYPE_CUBE"}function sb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ib[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function ob(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":rb[n.combine]||"ENVMAP_BLENDING_NONE"}function ab(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function lb(n,t,e,i){let s=n.getContext(),o=e.defines,c=e.vertexShader,l=e.fragmentShader,a=tb(e),f=nb(e),d=sb(e),m=ob(e),p=ab(e),x=W_(e),y=Y_(o),M=s.createProgram(),v,_,C=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(Qo).join(`
`),v.length>0&&(v+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(Qo).join(`
`),_.length>0&&(_+=`
`)):(v=[Rp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qo).join(`
`),_=[Rp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",e.envMap?"#define "+m:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qn?"#define TONE_MAPPING":"",e.toneMapping!==qn?oe.tonemapping_pars_fragment:"",e.toneMapping!==qn?G_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,V_("linearToOutputTexel",e.outputColorSpace),X_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qo).join(`
`)),c=bu(c),c=Cp(c,e),c=Pp(c,e),l=bu(l),l=Cp(l,e),l=Pp(l,e),c=Ip(c),l=Ip(l),e.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,v=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,_=["#define varying in",e.glslVersion===iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let P=C+v+c,w=C+_+l,N=Ep(s,s.VERTEX_SHADER,P),A=Ep(s,s.FRAGMENT_SHADER,w);s.attachShader(M,N),s.attachShader(M,A),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function I(D){if(n.debug.checkShaderErrors){let H=s.getProgramInfoLog(M)||"",G=s.getShaderInfoLog(N)||"",z=s.getShaderInfoLog(A)||"",W=H.trim(),$=G.trim(),K=z.trim(),ot=!0,j=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(ot=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,M,N,A);else{let st=Ap(s,N,"vertex"),rt=Ap(s,A,"fragment");jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+W+`
`+st+`
`+rt)}else W!==""?Zt("WebGLProgram: Program Info Log:",W):($===""||K==="")&&(j=!1);j&&(D.diagnostics={runnable:ot,programLog:W,vertexShader:{log:$,prefix:v},fragmentShader:{log:K,prefix:_}})}s.deleteShader(N),s.deleteShader(A),E=new Pr(s,M),O=$_(s,M)}let E;this.getUniforms=function(){return E===void 0&&I(this),E};let O;this.getAttributes=function(){return O===void 0&&I(this),O};let k=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(M,U_)),k},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=k_++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=N,this.fragmentShader=A,this}function hb(n){return n===ts||n===Zo||n===Jo}function ub(n,t,e,i,s,o){let c=new pr,l=new Mu,a=new Set,f=[],d=new Map,m=i.logarithmicDepthBuffer,p=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(E){return a.add(E),E===0?"uv":`uv${E}`}function M(E,O,k,D,H,G){let z=D.fog,W=H.geometry,$=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?D.environment:null,K=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,ot=t.get(E.envMap||$,K),j=ot&&ot.mapping===Go?ot.image.height:null,st=x[E.type];E.precision!==null&&(p=i.getMaxPrecision(E.precision),p!==E.precision&&Zt("WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));let rt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Tt=rt!==void 0?rt.length:0,Nt=0;W.morphAttributes.position!==void 0&&(Nt=1),W.morphAttributes.normal!==void 0&&(Nt=2),W.morphAttributes.color!==void 0&&(Nt=3);let wt,Vt,Xt,lt;if(st){let _e=ui[st];wt=_e.vertexShader,Vt=_e.fragmentShader}else{wt=E.vertexShader,Vt=E.fragmentShader;let _e=l.getVertexShaderStage(E),me=l.getFragmentShaderStage(E);l.update(E,_e,me),Xt=_e.id,lt=me.id}let mt=n.getRenderTarget(),Ut=n.state.buffers.depth.getReversed(),Kt=H.isInstancedMesh===!0,Dt=H.isBatchedMesh===!0,ae=!!E.map,ke=!!E.matcap,le=!!ot,fe=!!E.aoMap,Me=!!E.lightMap,ce=!!E.bumpMap&&E.wireframe===!1,Pe=!!E.normalMap,ze=!!E.displacementMap,en=!!E.emissiveMap,Ce=!!E.metalnessMap,Oe=!!E.roughnessMap,et=E.anisotropy>0,We=E.clearcoat>0,ve=E.dispersion>0,X=E.retroreflectivity>0,L=E.iridescence>0,it=E.sheen>0,ct=E.transmission>0,ft=et&&!!E.anisotropyMap,At=We&&!!E.clearcoatMap,Pt=We&&!!E.clearcoatNormalMap,pt=We&&!!E.clearcoatRoughnessMap,_t=L&&!!E.iridescenceMap,Rt=L&&!!E.iridescenceThicknessMap,kt=it&&!!E.sheenColorMap,Lt=it&&!!E.sheenRoughnessMap,It=!!E.specularMap,Ht=!!E.specularColorMap,$t=!!E.specularIntensityMap,ne=ct&&!!E.transmissionMap,tt=ct&&!!E.thicknessMap,Ct=!!E.gradientMap,xt=!!E.alphaMap,Y=E.alphaTest>0,Ot=!!E.alphaHash,bt=!!E.extensions,zt=qn;E.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(zt=n.toneMapping);let Bt={shaderID:st,shaderType:E.type,shaderName:E.name,vertexShader:wt,fragmentShader:Vt,defines:E.defines,customVertexShaderID:Xt,customFragmentShaderID:lt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:Dt,batchingColor:Dt&&H._colorsTexture!==null,instancing:Kt,instancingColor:Kt&&H.instanceColor!==null,instancingMorph:Kt&&H.morphTexture!==null,outputColorSpace:mt===null?n.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:ae,matcap:ke,envMap:le,envMapMode:le&&ot.mapping,envMapCubeUVHeight:j,aoMap:fe,lightMap:Me,bumpMap:ce,normalMap:Pe,displacementMap:ze,emissiveMap:en,normalMapObjectSpace:Pe&&E.normalMapType===qd,normalMapTangentSpace:Pe&&E.normalMapType===fc,packedNormalMap:Pe&&E.normalMapType===fc&&hb(E.normalMap.format),metalnessMap:Ce,roughnessMap:Oe,anisotropy:et,anisotropyMap:ft,clearcoat:We,clearcoatMap:At,clearcoatNormalMap:Pt,clearcoatRoughnessMap:pt,dispersion:ve,retroreflection:X,iridescence:L,iridescenceMap:_t,iridescenceThicknessMap:Rt,sheen:it,sheenColorMap:kt,sheenRoughnessMap:Lt,specularMap:It,specularColorMap:Ht,specularIntensityMap:$t,transmission:ct,transmissionMap:ne,thicknessMap:tt,gradientMap:Ct,opaque:E.transparent===!1&&E.blending===wr&&E.alphaToCoverage===!1,alphaMap:xt,alphaTest:Y,alphaHash:Ot,combine:E.combine,mapUv:ae&&y(E.map.channel),aoMapUv:fe&&y(E.aoMap.channel),lightMapUv:Me&&y(E.lightMap.channel),bumpMapUv:ce&&y(E.bumpMap.channel),normalMapUv:Pe&&y(E.normalMap.channel),displacementMapUv:ze&&y(E.displacementMap.channel),emissiveMapUv:en&&y(E.emissiveMap.channel),metalnessMapUv:Ce&&y(E.metalnessMap.channel),roughnessMapUv:Oe&&y(E.roughnessMap.channel),anisotropyMapUv:ft&&y(E.anisotropyMap.channel),clearcoatMapUv:At&&y(E.clearcoatMap.channel),clearcoatNormalMapUv:Pt&&y(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&y(E.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&y(E.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&y(E.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&y(E.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&y(E.sheenRoughnessMap.channel),specularMapUv:It&&y(E.specularMap.channel),specularColorMapUv:Ht&&y(E.specularColorMap.channel),specularIntensityMapUv:$t&&y(E.specularIntensityMap.channel),transmissionMapUv:ne&&y(E.transmissionMap.channel),thicknessMapUv:tt&&y(E.thicknessMap.channel),alphaMapUv:xt&&y(E.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Pe||et),vertexNormals:!!W.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!W.attributes.uv&&(ae||xt),fog:!!z,useFog:E.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||W.attributes.normal===void 0&&Pe===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Ut,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:Nt,numSunLights:O.sun.length,numDirLights:O.directional.length,numPointLights:O.point.length,numSpotLights:O.spot.length,numSpotLightMaps:O.spotLightMap.length,numRectAreaLights:O.rectArea.length,numHemiLights:O.hemi.length,numSunLightShadows:O.sunShadowMap.length,numDirLightShadows:O.directionalShadowMap.length,numPointLightShadows:O.pointShadowMap.length,numSpotLightShadows:O.spotShadowMap.length,numSpotLightShadowsWithMaps:O.numSpotLightShadowsWithMaps,numLightProbes:O.numLightProbes,numLightProbeGrids:G.length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&k.length>0,shadowMapType:n.shadowMap.type,toneMapping:zt,decodeVideoTexture:ae&&E.map.isVideoTexture===!0&&pe.getTransfer(E.map.colorSpace)===we,decodeVideoTextureEmissive:en&&E.emissiveMap.isVideoTexture===!0&&pe.getTransfer(E.emissiveMap.colorSpace)===we,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===cn,flipSided:E.side===gn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:bt&&E.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bt&&E.extensions.multiDraw===!0||Dt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Bt.vertexUv1s=a.has(1),Bt.vertexUv2s=a.has(2),Bt.vertexUv3s=a.has(3),a.clear(),Bt}function v(E){let O=[];if(E.shaderID?O.push(E.shaderID):(O.push(E.customVertexShaderID),O.push(E.customFragmentShaderID)),E.defines!==void 0)for(let k in E.defines)O.push(k),O.push(E.defines[k]);return E.isRawShaderMaterial===!1&&(_(O,E),C(O,E),O.push(n.outputColorSpace)),O.push(E.customProgramCacheKey),O.join()}function _(E,O){E.push(O.precision),E.push(O.outputColorSpace),E.push(O.envMapMode),E.push(O.envMapCubeUVHeight),E.push(O.mapUv),E.push(O.alphaMapUv),E.push(O.lightMapUv),E.push(O.aoMapUv),E.push(O.bumpMapUv),E.push(O.normalMapUv),E.push(O.displacementMapUv),E.push(O.emissiveMapUv),E.push(O.metalnessMapUv),E.push(O.roughnessMapUv),E.push(O.anisotropyMapUv),E.push(O.clearcoatMapUv),E.push(O.clearcoatNormalMapUv),E.push(O.clearcoatRoughnessMapUv),E.push(O.iridescenceMapUv),E.push(O.iridescenceThicknessMapUv),E.push(O.sheenColorMapUv),E.push(O.sheenRoughnessMapUv),E.push(O.specularMapUv),E.push(O.specularColorMapUv),E.push(O.specularIntensityMapUv),E.push(O.transmissionMapUv),E.push(O.thicknessMapUv),E.push(O.combine),E.push(O.fogExp2),E.push(O.sizeAttenuation),E.push(O.morphTargetsCount),E.push(O.morphAttributeCount),E.push(O.numSunLights),E.push(O.numDirLights),E.push(O.numPointLights),E.push(O.numSpotLights),E.push(O.numSpotLightMaps),E.push(O.numHemiLights),E.push(O.numRectAreaLights),E.push(O.numSunLightShadows),E.push(O.numDirLightShadows),E.push(O.numPointLightShadows),E.push(O.numSpotLightShadows),E.push(O.numSpotLightShadowsWithMaps),E.push(O.numLightProbes),E.push(O.shadowMapType),E.push(O.toneMapping),E.push(O.numClippingPlanes),E.push(O.numClipIntersection),E.push(O.depthPacking)}function C(E,O){c.disableAll(),O.instancing&&c.enable(0),O.instancingColor&&c.enable(1),O.instancingMorph&&c.enable(2),O.matcap&&c.enable(3),O.envMap&&c.enable(4),O.normalMapObjectSpace&&c.enable(5),O.normalMapTangentSpace&&c.enable(6),O.clearcoat&&c.enable(7),O.iridescence&&c.enable(8),O.alphaTest&&c.enable(9),O.vertexColors&&c.enable(10),O.vertexAlphas&&c.enable(11),O.vertexUv1s&&c.enable(12),O.vertexUv2s&&c.enable(13),O.vertexUv3s&&c.enable(14),O.vertexTangents&&c.enable(15),O.anisotropy&&c.enable(16),O.alphaHash&&c.enable(17),O.batching&&c.enable(18),O.dispersion&&c.enable(19),O.retroreflection&&c.enable(24),O.batchingColor&&c.enable(20),O.gradientMap&&c.enable(21),O.packedNormalMap&&c.enable(22),O.vertexNormals&&c.enable(23),E.push(c.mask),c.disableAll(),O.fog&&c.enable(0),O.useFog&&c.enable(1),O.flatShading&&c.enable(2),O.logarithmicDepthBuffer&&c.enable(3),O.reversedDepthBuffer&&c.enable(4),O.skinning&&c.enable(5),O.morphTargets&&c.enable(6),O.morphNormals&&c.enable(7),O.morphColors&&c.enable(8),O.premultipliedAlpha&&c.enable(9),O.shadowMapEnabled&&c.enable(10),O.doubleSided&&c.enable(11),O.flipSided&&c.enable(12),O.useDepthPacking&&c.enable(13),O.dithering&&c.enable(14),O.transmission&&c.enable(15),O.sheen&&c.enable(16),O.opaque&&c.enable(17),O.pointsUvs&&c.enable(18),O.decodeVideoTexture&&c.enable(19),O.decodeVideoTextureEmissive&&c.enable(20),O.alphaToCoverage&&c.enable(21),O.numLightProbeGrids>0&&c.enable(22),O.hasPositionAttribute&&c.enable(23),E.push(c.mask)}function P(E){let O=x[E.type],k;if(O){let D=ui[O];k=fp.clone(D.uniforms)}else k=E.uniforms;return k}function w(E,O){let k=d.get(O);return k!==void 0?++k.usedTimes:(k=new lb(n,O,E,s),f.push(k),d.set(O,k)),k}function N(E){if(--E.usedTimes===0){let O=f.indexOf(E);f[O]=f[f.length-1],f.pop(),d.delete(E.cacheKey),E.destroy()}}function A(E){l.remove(E)}function I(){l.dispose()}return{getParameters:M,getProgramCacheKey:v,getUniforms:P,acquireProgram:w,releaseProgram:N,releaseShaderCache:A,programs:f,dispose:I}}function fb(){let n=new WeakMap;function t(c){return n.has(c)}function e(c){let l=n.get(c);return l===void 0&&(l={},n.set(c,l)),l}function i(c){n.delete(c)}function s(c,l,a){n.get(c)[l]=a}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function db(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Lp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Np(){let n=[],t=0,e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function c(p){let x=0;return p.isInstancedMesh&&(x+=2),p.isSkinnedMesh&&(x+=1),x}function l(p,x,y,M,v,_){let C=n[t];return C===void 0?(C={id:p.id,object:p,geometry:x,material:y,materialVariant:c(p),groupOrder:M,renderOrder:p.renderOrder,z:v,group:_},n[t]=C):(C.id=p.id,C.object=p,C.geometry=x,C.material=y,C.materialVariant=c(p),C.groupOrder=M,C.renderOrder=p.renderOrder,C.z=v,C.group=_),t++,C}function a(p,x,y,M,v,_,C){C.reversedDepth===!0&&(v=-v);let P=l(p,x,y,M,v,_);y.transmission>0?i.push(P):y.transparent===!0?s.push(P):e.push(P)}function f(p,x,y,M,v,_){let C=l(p,x,y,M,v,_);y.transmission>0?i.unshift(C):y.transparent===!0?s.unshift(C):e.unshift(C)}function d(p,x){e.length>1&&e.sort(p||db),i.length>1&&i.sort(x||Lp),s.length>1&&s.sort(x||Lp)}function m(){for(let p=t,x=n.length;p<x;p++){let y=n[p];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:a,unshift:f,finish:m,sort:d}}function pb(){let n=new WeakMap;function t(i,s){let o=n.get(i),c;return o===void 0?(c=new Np,n.set(i,[c])):s>=o.length?(c=new Np,o.push(c)):c=o[s],c}function e(){n=new WeakMap}return{get:t,dispose:e}}function mb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Q,color:new ee};break;case"SpotLight":e={position:new Q,direction:new Q,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Q,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Q,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return n[t.id]=e,e}}}function gb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}function yb(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function vb(n){let t=new mb,e=gb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)i.probe.push(new Q);let s=new Q,o=new Te,c=new Te;function l(f){let d=0,m=0,p=0;for(let H=0;H<9;H++)i.probe[H].set(0,0,0);let x=0,y=0,M=0,v=0,_=0,C=0,P=0,w=0,N=0,A=0,I=0,E=0,O=0,k=0;f.sort(yb);for(let H=0,G=f.length;H<G;H++){let z=f[H],W=z.color,$=z.intensity,K=z.distance,ot=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===ts?ot=z.shadow.map.texture:ot=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)d+=W.r*$,m+=W.g*$,p+=W.b*$;else if(z.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(z.sh.coefficients[j],$);k++}else if(z.isSunLight){let j=t.get(z);if(j.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let st=z.shadow,rt=e.get(z);rt.shadowIntensity=st.intensity,rt.shadowBias=st.bias,rt.shadowNormalBias=st.normalBias,rt.shadowRadius=st.radius,rt.shadowMapSize.copy(st.mapSize).multiply(st.getFrameExtents()),i.sunShadow[y]=rt,i.sunShadowMap[y]=ot;let Tt=st.getViewportCount();for(let Nt=0;Nt<Tt;Nt++)i.sunShadowMatrix[M+Nt]=st.getMatrix(Nt),i.sunShadowCascade[M+Nt]=st._cascadeData[Nt];M+=Tt,y++}i.sun[x]=j,x++}else if(z.isDirectionalLight){let j=t.get(z);if(j.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let st=z.shadow,rt=e.get(z);rt.shadowIntensity=st.intensity,rt.shadowBias=st.bias,rt.shadowNormalBias=st.normalBias,rt.shadowRadius=st.radius,rt.shadowMapSize=st.mapSize,i.directionalShadow[v]=rt,i.directionalShadowMap[v]=ot,i.directionalShadowMatrix[v]=z.shadow.matrix,N++}i.directional[v]=j,v++}else if(z.isSpotLight){let j=t.get(z);j.position.setFromMatrixPosition(z.matrixWorld),j.color.copy(W).multiplyScalar($),j.distance=K,j.coneCos=Math.cos(z.angle),j.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),j.decay=z.decay,i.spot[C]=j;let st=z.shadow;if(z.map&&(i.spotLightMap[E]=z.map,E++,st.updateMatrices(z),z.castShadow&&O++),i.spotLightMatrix[C]=st.matrix,z.castShadow){let rt=e.get(z);rt.shadowIntensity=st.intensity,rt.shadowBias=st.bias,rt.shadowNormalBias=st.normalBias,rt.shadowRadius=st.radius,rt.shadowMapSize=st.mapSize,i.spotShadow[C]=rt,i.spotShadowMap[C]=ot,I++}C++}else if(z.isRectAreaLight){let j=t.get(z);j.color.copy(W).multiplyScalar($),j.halfWidth.set(z.width*.5,0,0),j.halfHeight.set(0,z.height*.5,0),i.rectArea[P]=j,P++}else if(z.isPointLight){let j=t.get(z);if(j.color.copy(z.color).multiplyScalar(z.intensity),j.distance=z.distance,j.decay=z.decay,z.castShadow){let st=z.shadow,rt=e.get(z);rt.shadowIntensity=st.intensity,rt.shadowBias=st.bias,rt.shadowNormalBias=st.normalBias,rt.shadowRadius=st.radius,rt.shadowMapSize=st.mapSize,rt.shadowCameraNear=st.camera.near,rt.shadowCameraFar=st.camera.far,i.pointShadow[_]=rt,i.pointShadowMap[_]=ot,i.pointShadowMatrix[_]=z.shadow.matrix,A++}i.point[_]=j,_++}else if(z.isHemisphereLight){let j=t.get(z);j.skyColor.copy(z.color).multiplyScalar($),j.groundColor.copy(z.groundColor).multiplyScalar($),i.hemi[w]=j,w++}}P>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ft.LTC_FLOAT_1,i.rectAreaLTC2=Ft.LTC_FLOAT_2):(i.rectAreaLTC1=Ft.LTC_HALF_1,i.rectAreaLTC2=Ft.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=m,i.ambient[2]=p;let D=i.hash;(D.sunLength!==x||D.directionalLength!==v||D.pointLength!==_||D.spotLength!==C||D.rectAreaLength!==P||D.hemiLength!==w||D.numSunShadows!==y||D.numDirectionalShadows!==N||D.numPointShadows!==A||D.numSpotShadows!==I||D.numSpotMaps!==E||D.numLightProbes!==k)&&(i.sun.length=x,i.directional.length=v,i.spot.length=C,i.rectArea.length=P,i.point.length=_,i.hemi.length=w,i.sunShadow.length=y,i.sunShadowMap.length=y,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=N,i.directionalShadowMap.length=N,i.directionalShadowMatrix.length=N,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=I,i.spotShadowMap.length=I,i.spotLightMatrix.length=I+E-O,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=O,i.numLightProbes=k,D.sunLength=x,D.directionalLength=v,D.pointLength=_,D.spotLength=C,D.rectAreaLength=P,D.hemiLength=w,D.numSunShadows=y,D.numDirectionalShadows=N,D.numPointShadows=A,D.numSpotShadows=I,D.numSpotMaps=E,D.numLightProbes=k,i.version=xb++)}function a(f,d){let m=0,p=0,x=0,y=0,M=0,v=0,_=d.matrixWorldInverse;for(let C=0,P=f.length;C<P;C++){let w=f[C];if(w.isSunLight){let N=i.sun[m];N.direction.setFromMatrixPosition(w.matrixWorld),N.direction.transformDirection(_),m++}else if(w.isDirectionalLight){let N=i.directional[p];N.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),N.direction.sub(s),N.direction.transformDirection(_),p++}else if(w.isSpotLight){let N=i.spot[y];N.position.setFromMatrixPosition(w.matrixWorld),N.position.applyMatrix4(_),N.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),N.direction.sub(s),N.direction.transformDirection(_),y++}else if(w.isRectAreaLight){let N=i.rectArea[M];N.position.setFromMatrixPosition(w.matrixWorld),N.position.applyMatrix4(_),c.identity(),o.copy(w.matrixWorld),o.premultiply(_),c.extractRotation(o),N.halfWidth.set(w.width*.5,0,0),N.halfHeight.set(0,w.height*.5,0),N.halfWidth.applyMatrix4(c),N.halfHeight.applyMatrix4(c),M++}else if(w.isPointLight){let N=i.point[x];N.position.setFromMatrixPosition(w.matrixWorld),N.position.applyMatrix4(_),x++}else if(w.isHemisphereLight){let N=i.hemi[v];N.direction.setFromMatrixPosition(w.matrixWorld),N.direction.transformDirection(_),v++}}}return{setup:l,setupView:a,state:i}}function Dp(n){let t=new vb(n),e=[],i=[],s=[];function o(p){m.camera=p,e.length=0,i.length=0,s.length=0}function c(p){e.push(p)}function l(p){i.push(p)}function a(p){s.push(p)}function f(){t.setup(e)}function d(p){t.setupView(e,p)}let m={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:m,setupLights:f,setupLightsView:d,pushLight:c,pushShadow:l,pushLightProbeGrid:a}}function _b(n){let t=new WeakMap;function e(s,o=0){let c=t.get(s),l;return c===void 0?(l=new Dp(n),t.set(s,[l])):o>=c.length?(l=new Dp(n),c.push(l)):l=c[o],l}function i(){t=new WeakMap}return{get:e,dispose:i}}function Eb(n,t,e){let i=new xr,s=new Gt,o=new Gt,c=new Fe,l=new fl,a=new dl,f={},d=e.maxTextureSize,m={[Ji]:gn,[gn]:Ji,[cn]:cn},p=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:bb,fragmentShader:Mb}),x=p.clone();x.defines.HORIZONTAL_PASS=1;let y=new De;y.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new ye(y,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ho;let _=this.type;this.render=function(A,I,E){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||A.length===0)return;this.type===Ed&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ho);let O=n.getRenderTarget(),k=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),H=n.state;H.setBlending(ci),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let G=_!==this.type;G&&I.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(W=>W.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,W=A.length;z<W;z++){let $=A[z],K=$.shadow;if(K===void 0){Zt("WebGLShadowMap:",$,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let ot=K.getFrameExtents();s.multiply(ot),o.copy(K.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(o.x=Math.floor(d/ot.x),s.x=o.x*ot.x,K.mapSize.x=o.x),s.y>d&&(o.y=Math.floor(d/ot.y),s.y=o.y*ot.y,K.mapSize.y=o.y));let j=n.state.buffers.depth.getReversed();if(K.camera._reversedDepth=j,K.map===null||G===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===Sr){if($.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new _n(s.x,s.y,{format:ts,type:jn,minFilter:sn,magFilter:sn,generateMipmaps:!1}),K.map.texture.name=$.name+".shadowMap",K.map.depthTexture=new Hi(s.x,s.y,Jn),K.map.depthTexture.name=$.name+".shadowMapDepth",K.map.depthTexture.format=ai,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Qe,K.map.depthTexture.magFilter=Qe}else $.isPointLight?(K.map=new yc(s.x),K.map.depthTexture=new hl(s.x,Zn)):(K.map=new _n(s.x,s.y),K.map.depthTexture=new Hi(s.x,s.y,Zn)),K.map.depthTexture.name=$.name+".shadowMap",K.map.depthTexture.format=ai,this.type===Ho?(K.map.depthTexture.compareFunction=j?pc:dc,K.map.depthTexture.minFilter=sn,K.map.depthTexture.magFilter=sn):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Qe,K.map.depthTexture.magFilter=Qe);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let st=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();$.isPointLight!==!0&&K.updateMatrices($,E);for(let rt=0;rt<st;rt++){let Tt=K.getCamera(rt);if($.isPointLight){let Nt=K.camera,wt=K.matrix,Vt=$.distance||Nt.far;Vt!==Nt.far&&(Nt.far=Vt,Nt.updateProjectionMatrix()),Ko.setFromMatrixPosition($.matrixWorld),Nt.position.copy(Ko),gu.copy(Nt.position),gu.add(Sb[rt]),Nt.up.copy(wb[rt]),Nt.lookAt(gu),Nt.updateMatrixWorld(),wt.makeTranslation(-Ko.x,-Ko.y,-Ko.z),Op.multiplyMatrices(Nt.projectionMatrix,Nt.matrixWorldInverse),K._frustum.setFromProjectionMatrix(Op,Nt.coordinateSystem,Nt.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)n.setRenderTarget(K.map,rt),n.clear();else{rt===0&&(n.setRenderTarget(K.map),n.clear());let Nt=K.getViewport(rt);c.set(o.x*Nt.x,o.y*Nt.y,o.x*Nt.z,o.y*Nt.w),H.viewport(c)}i=K.getFrustum(rt),w(I,E,Tt,$,this.type)}K.isPointLightShadow!==!0&&this.type===Sr&&C(K,E),K.needsUpdate=!1}_=this.type,v.needsUpdate=!1,n.setRenderTarget(O,k,D)};function C(A,I){let E=t.update(M);p.defines.VSM_SAMPLES!==A.blurSamples&&(p.defines.VSM_SAMPLES=A.blurSamples,x.defines.VSM_SAMPLES=A.blurSamples,p.needsUpdate=!0,x.needsUpdate=!0),A.mapPass===null?A.mapPass=new _n(s.x,s.y,{format:ts,type:jn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),p.uniforms.shadow_pass.value=A.map.depthTexture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(I,null,E,p,M,null),x.uniforms.shadow_pass.value=A.mapPass.texture,x.uniforms.resolution.value.set(A.map.width,A.map.height),x.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(I,null,E,x,M,null)}function P(A,I,E,O){let k=null,D=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)k=D;else if(k=E.isPointLight===!0?a:l,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let H=k.uuid,G=I.uuid,z=f[H];z===void 0&&(z={},f[H]=z);let W=z[G];W===void 0&&(W=k.clone(),z[G]=W,I.addEventListener("dispose",N)),k=W}if(k.visible=I.visible,k.wireframe=I.wireframe,O===Sr?k.side=I.shadowSide!==null?I.shadowSide:I.side:k.side=I.shadowSide!==null?I.shadowSide:m[I.side],k.alphaMap=I.alphaMap,k.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,k.map=I.map,k.clipShadows=I.clipShadows,k.clippingPlanes=I.clippingPlanes,k.clipIntersection=I.clipIntersection,k.displacementMap=I.displacementMap,k.displacementScale=I.displacementScale,k.displacementBias=I.displacementBias,k.wireframeLinewidth=I.wireframeLinewidth,k.linewidth=I.linewidth,E.isPointLight===!0&&k.isMeshDistanceMaterial===!0){let H=n.properties.get(k);H.light=E}return k}function w(A,I,E,O,k){if(A.visible===!1)return;if(A.layers.test(I.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&k===Sr)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);let G=t.update(A),z=A.material;if(Array.isArray(z)){let W=G.groups;for(let $=0,K=W.length;$<K;$++){let ot=W[$],j=z[ot.materialIndex];if(j&&j.visible){let st=P(A,j,O,k);A.onBeforeShadow(n,A,I,E,G,st,ot),n.renderBufferDirect(E,null,G,st,A,ot),A.onAfterShadow(n,A,I,E,G,st,ot)}}}else if(z.visible){let W=P(A,z,O,k);A.onBeforeShadow(n,A,I,E,G,W,null),n.renderBufferDirect(E,null,G,W,A,null),A.onAfterShadow(n,A,I,E,G,W,null)}}let H=A.children;for(let G=0,z=H.length;G<z;G++)w(H[G],I,E,O,k)}function N(A){A.target.removeEventListener("dispose",N);for(let E in f){let O=f[E],k=A.target.uuid;k in O&&(O[k].dispose(),delete O[k])}}}function Tb(n,t){function e(){let tt=!1,Ct=new Fe,xt=null,Y=new Fe(0,0,0,0);return{setMask:function(Ot){xt!==Ot&&!tt&&(n.colorMask(Ot,Ot,Ot,Ot),xt=Ot)},setLocked:function(Ot){tt=Ot},setClear:function(Ot,bt,zt,Bt,_e){_e===!0&&(Ot*=Bt,bt*=Bt,zt*=Bt),Ct.set(Ot,bt,zt,Bt),Y.equals(Ct)===!1&&(n.clearColor(Ot,bt,zt,Bt),Y.copy(Ct))},reset:function(){tt=!1,xt=null,Y.set(-1,0,0,0)}}}function i(){let tt=!1,Ct=!1,xt=null,Y=null,Ot=null;return{setReversed:function(bt){if(Ct!==bt){let zt=t.get("EXT_clip_control");bt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),Ct=bt;let Bt=Ot;Ot=null,this.setClear(Bt)}},getReversed:function(){return Ct},setTest:function(bt){bt?mt(n.DEPTH_TEST):Ut(n.DEPTH_TEST)},setMask:function(bt){xt!==bt&&!tt&&(n.depthMask(bt),xt=bt)},setFunc:function(bt){if(Ct&&(bt=rp[bt]),Y!==bt){switch(bt){case $a:n.depthFunc(n.NEVER);break;case qa:n.depthFunc(n.ALWAYS);break;case Za:n.depthFunc(n.LESS);break;case cr:n.depthFunc(n.LEQUAL);break;case Ja:n.depthFunc(n.EQUAL);break;case ja:n.depthFunc(n.GEQUAL);break;case Ka:n.depthFunc(n.GREATER);break;case Qa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Y=bt}},setLocked:function(bt){tt=bt},setClear:function(bt){Ot!==bt&&(Ot=bt,Ct&&(bt=1-bt),n.clearDepth(bt))},reset:function(){tt=!1,xt=null,Y=null,Ot=null,Ct=!1}}}function s(){let tt=!1,Ct=null,xt=null,Y=null,Ot=null,bt=null,zt=null,Bt=null,_e=null;return{setTest:function(me){tt||(me?mt(n.STENCIL_TEST):Ut(n.STENCIL_TEST))},setMask:function(me){Ct!==me&&!tt&&(n.stencilMask(me),Ct=me)},setFunc:function(me,Ve,yn){(xt!==me||Y!==Ve||Ot!==yn)&&(n.stencilFunc(me,Ve,yn),xt=me,Y=Ve,Ot=yn)},setOp:function(me,Ve,yn){(bt!==me||zt!==Ve||Bt!==yn)&&(n.stencilOp(me,Ve,yn),bt=me,zt=Ve,Bt=yn)},setLocked:function(me){tt=me},setClear:function(me){_e!==me&&(n.clearStencil(me),_e=me)},reset:function(){tt=!1,Ct=null,xt=null,Y=null,Ot=null,bt=null,zt=null,Bt=null,_e=null}}}let o=new e,c=new i,l=new s,a=new WeakMap,f=new WeakMap,d={},m={},p={},x=new WeakMap,y=[],M=null,v=!1,_=null,C=null,P=null,w=null,N=null,A=null,I=null,E=new ee(0,0,0),O=0,k=!1,D=null,H=null,G=null,z=null,W=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,ot=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(j)[1]),K=ot>=1):j.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),K=ot>=2);let st=null,rt={},Tt=n.getParameter(n.SCISSOR_BOX),Nt=n.getParameter(n.VIEWPORT),wt=new Fe().fromArray(Tt),Vt=new Fe().fromArray(Nt);function Xt(tt,Ct,xt,Y){let Ot=new Uint8Array(4),bt=n.createTexture();n.bindTexture(tt,bt),n.texParameteri(tt,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(tt,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let zt=0;zt<xt;zt++)tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?n.texImage3D(Ct,0,n.RGBA,1,1,Y,0,n.RGBA,n.UNSIGNED_BYTE,Ot):n.texImage2D(Ct+zt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ot);return bt}let lt={};lt[n.TEXTURE_2D]=Xt(n.TEXTURE_2D,n.TEXTURE_2D,1),lt[n.TEXTURE_CUBE_MAP]=Xt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),lt[n.TEXTURE_2D_ARRAY]=Xt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),lt[n.TEXTURE_3D]=Xt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),c.setClear(1),l.setClear(0),mt(n.DEPTH_TEST),c.setFunc(cr),ce(!1),Pe(Dh),mt(n.CULL_FACE),fe(ci);function mt(tt){d[tt]!==!0&&(n.enable(tt),d[tt]=!0)}function Ut(tt){d[tt]!==!1&&(n.disable(tt),d[tt]=!1)}function Kt(tt,Ct){return p[tt]!==Ct?(n.bindFramebuffer(tt,Ct),p[tt]=Ct,tt===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=Ct),tt===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=Ct),!0):!1}function Dt(tt,Ct){let xt=y,Y=!1;if(tt){xt=x.get(Ct),xt===void 0&&(xt=[],x.set(Ct,xt));let Ot=tt.textures;if(xt.length!==Ot.length||xt[0]!==n.COLOR_ATTACHMENT0){for(let bt=0,zt=Ot.length;bt<zt;bt++)xt[bt]=n.COLOR_ATTACHMENT0+bt;xt.length=Ot.length,Y=!0}}else xt[0]!==n.BACK&&(xt[0]=n.BACK,Y=!0);Y&&n.drawBuffers(xt)}function ae(tt){return M!==tt?(n.useProgram(tt),M=tt,!0):!1}let ke={[Es]:n.FUNC_ADD,[Ad]:n.FUNC_SUBTRACT,[Cd]:n.FUNC_REVERSE_SUBTRACT};ke[Pd]=n.MIN,ke[Id]=n.MAX;let le={[Rd]:n.ZERO,[Ld]:n.ONE,[Nd]:n.SRC_COLOR,[kh]:n.SRC_ALPHA,[Bd]:n.SRC_ALPHA_SATURATE,[Ud]:n.DST_COLOR,[Od]:n.DST_ALPHA,[Dd]:n.ONE_MINUS_SRC_COLOR,[Bh]:n.ONE_MINUS_SRC_ALPHA,[kd]:n.ONE_MINUS_DST_COLOR,[Fd]:n.ONE_MINUS_DST_ALPHA,[zd]:n.CONSTANT_COLOR,[Vd]:n.ONE_MINUS_CONSTANT_COLOR,[Hd]:n.CONSTANT_ALPHA,[Gd]:n.ONE_MINUS_CONSTANT_ALPHA};function fe(tt,Ct,xt,Y,Ot,bt,zt,Bt,_e,me){if(tt===ci){v===!0&&(Ut(n.BLEND),v=!1);return}if(v===!1&&(mt(n.BLEND),v=!0),tt!==Td){if(tt!==_||me!==k){if((C!==Es||N!==Es)&&(n.blendEquation(n.FUNC_ADD),C=Es,N=Es),me)switch(tt){case wr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Oh:n.blendFunc(n.ONE,n.ONE);break;case Fh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Uh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:jt("WebGLState: Invalid blending: ",tt);break}else switch(tt){case wr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Oh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Fh:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uh:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",tt);break}P=null,w=null,A=null,I=null,E.set(0,0,0),O=0,_=tt,k=me}return}Ot=Ot||Ct,bt=bt||xt,zt=zt||Y,(Ct!==C||Ot!==N)&&(n.blendEquationSeparate(ke[Ct],ke[Ot]),C=Ct,N=Ot),(xt!==P||Y!==w||bt!==A||zt!==I)&&(n.blendFuncSeparate(le[xt],le[Y],le[bt],le[zt]),P=xt,w=Y,A=bt,I=zt),(Bt.equals(E)===!1||_e!==O)&&(n.blendColor(Bt.r,Bt.g,Bt.b,_e),E.copy(Bt),O=_e),_=tt,k=!1}function Me(tt,Ct){tt.side===cn?Ut(n.CULL_FACE):mt(n.CULL_FACE);let xt=tt.side===gn;Ct&&(xt=!xt),ce(xt),tt.blending===wr&&tt.transparent===!1?fe(ci):fe(tt.blending,tt.blendEquation,tt.blendSrc,tt.blendDst,tt.blendEquationAlpha,tt.blendSrcAlpha,tt.blendDstAlpha,tt.blendColor,tt.blendAlpha,tt.premultipliedAlpha),c.setFunc(tt.depthFunc),c.setTest(tt.depthTest),c.setMask(tt.depthWrite),o.setMask(tt.colorWrite);let Y=tt.stencilWrite;l.setTest(Y),Y&&(l.setMask(tt.stencilWriteMask),l.setFunc(tt.stencilFunc,tt.stencilRef,tt.stencilFuncMask),l.setOp(tt.stencilFail,tt.stencilZFail,tt.stencilZPass)),en(tt.polygonOffset,tt.polygonOffsetFactor,tt.polygonOffsetUnits),tt.alphaToCoverage===!0?mt(n.SAMPLE_ALPHA_TO_COVERAGE):Ut(n.SAMPLE_ALPHA_TO_COVERAGE)}function ce(tt){D!==tt&&(tt?n.frontFace(n.CW):n.frontFace(n.CCW),D=tt)}function Pe(tt){tt!==Sd?(mt(n.CULL_FACE),tt!==H&&(tt===Dh?n.cullFace(n.BACK):tt===wd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ut(n.CULL_FACE),H=tt}function ze(tt){tt!==G&&(K&&n.lineWidth(tt),G=tt)}function en(tt,Ct,xt){tt?(mt(n.POLYGON_OFFSET_FILL),(z!==Ct||W!==xt)&&(z=Ct,W=xt,c.getReversed()&&(Ct=-Ct),n.polygonOffset(Ct,xt))):Ut(n.POLYGON_OFFSET_FILL)}function Ce(tt){tt?mt(n.SCISSOR_TEST):Ut(n.SCISSOR_TEST)}function Oe(tt){tt===void 0&&(tt=n.TEXTURE0+$-1),st!==tt&&(n.activeTexture(tt),st=tt)}function et(tt,Ct,xt){xt===void 0&&(st===null?xt=n.TEXTURE0+$-1:xt=st);let Y=rt[xt];Y===void 0&&(Y={type:void 0,texture:void 0},rt[xt]=Y),(Y.type!==tt||Y.texture!==Ct)&&(st!==xt&&(n.activeTexture(xt),st=xt),n.bindTexture(tt,Ct||lt[tt]),Y.type=tt,Y.texture=Ct)}function We(){let tt=rt[st];tt!==void 0&&tt.type!==void 0&&(n.bindTexture(tt.type,null),tt.type=void 0,tt.texture=void 0)}function ve(){try{n.compressedTexImage2D(...arguments)}catch(tt){jt("WebGLState:",tt)}}function X(){try{n.compressedTexImage3D(...arguments)}catch(tt){jt("WebGLState:",tt)}}function L(){try{n.texSubImage2D(...arguments)}catch(tt){jt("WebGLState:",tt)}}function it(){try{n.texSubImage3D(...arguments)}catch(tt){jt("WebGLState:",tt)}}function ct(){try{n.compressedTexSubImage2D(...arguments)}catch(tt){jt("WebGLState:",tt)}}function ft(){try{n.compressedTexSubImage3D(...arguments)}catch(tt){jt("WebGLState:",tt)}}function At(){try{n.texStorage2D(...arguments)}catch(tt){jt("WebGLState:",tt)}}function Pt(){try{n.texStorage3D(...arguments)}catch(tt){jt("WebGLState:",tt)}}function pt(){try{n.texImage2D(...arguments)}catch(tt){jt("WebGLState:",tt)}}function _t(){try{n.texImage3D(...arguments)}catch(tt){jt("WebGLState:",tt)}}function Rt(tt){return m[tt]!==void 0?m[tt]:n.getParameter(tt)}function kt(tt,Ct){m[tt]!==Ct&&(n.pixelStorei(tt,Ct),m[tt]=Ct)}function Lt(tt){wt.equals(tt)===!1&&(n.scissor(tt.x,tt.y,tt.z,tt.w),wt.copy(tt))}function It(tt){Vt.equals(tt)===!1&&(n.viewport(tt.x,tt.y,tt.z,tt.w),Vt.copy(tt))}function Ht(tt,Ct){let xt=f.get(Ct);xt===void 0&&(xt=new WeakMap,f.set(Ct,xt));let Y=xt.get(tt);Y===void 0&&(Y=n.getUniformBlockIndex(Ct,tt.name),xt.set(tt,Y))}function $t(tt,Ct){let Y=f.get(Ct).get(tt);a.get(Ct)!==Y&&(n.uniformBlockBinding(Ct,Y,tt.__bindingPointIndex),a.set(Ct,Y))}function ne(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),c.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},m={},st=null,rt={},p={},x=new WeakMap,y=[],M=null,v=!1,_=null,C=null,P=null,w=null,N=null,A=null,I=null,E=new ee(0,0,0),O=0,k=!1,D=null,H=null,G=null,z=null,W=null,wt.set(0,0,n.canvas.width,n.canvas.height),Vt.set(0,0,n.canvas.width,n.canvas.height),o.reset(),c.reset(),l.reset()}return{buffers:{color:o,depth:c,stencil:l},enable:mt,disable:Ut,bindFramebuffer:Kt,drawBuffers:Dt,useProgram:ae,setBlending:fe,setMaterial:Me,setFlipSided:ce,setCullFace:Pe,setLineWidth:ze,setPolygonOffset:en,setScissorTest:Ce,activeTexture:Oe,bindTexture:et,unbindTexture:We,compressedTexImage2D:ve,compressedTexImage3D:X,texImage2D:pt,texImage3D:_t,pixelStorei:kt,getParameter:Rt,updateUBOMapping:Ht,uniformBlockBinding:$t,texStorage2D:At,texStorage3D:Pt,texSubImage2D:L,texSubImage3D:it,compressedTexSubImage2D:ct,compressedTexSubImage3D:ft,scissor:Lt,viewport:It,reset:ne}}function Ab(n,t,e,i,s,o,c){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new Gt,d=new WeakMap,m=new Set,p,x=new WeakMap,y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(X,L){return y?new OffscreenCanvas(X,L):xo("canvas")}function v(X,L,it){let ct=1,ft=ve(X);if((ft.width>it||ft.height>it)&&(ct=it/Math.max(ft.width,ft.height)),ct<1)if(typeof HTMLImageElement<"u"&&X instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&X instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&X instanceof ImageBitmap||typeof VideoFrame<"u"&&X instanceof VideoFrame){let At=Math.floor(ct*ft.width),Pt=Math.floor(ct*ft.height);p===void 0&&(p=M(At,Pt));let pt=L?M(At,Pt):p;return pt.width=At,pt.height=Pt,pt.getContext("2d").drawImage(X,0,0,At,Pt),Zt("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+At+"x"+Pt+")."),pt}else return"data"in X&&Zt("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),X;return X}function _(X){return X.generateMipmaps}function C(X){n.generateMipmap(X)}function P(X){return X.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:X.isWebGL3DRenderTarget?n.TEXTURE_3D:X.isWebGLArrayRenderTarget||X.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(X,L,it,ct,ft,At=!1){if(X!==null){if(n[X]!==void 0)return n[X];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+X+"'")}let Pt;ct&&(Pt=t.get("EXT_texture_norm16"),Pt||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pt=L;if(L===n.RED&&(it===n.FLOAT&&(pt=n.R32F),it===n.HALF_FLOAT&&(pt=n.R16F),it===n.UNSIGNED_BYTE&&(pt=n.R8),it===n.UNSIGNED_SHORT&&Pt&&(pt=Pt.R16_EXT),it===n.SHORT&&Pt&&(pt=Pt.R16_SNORM_EXT)),L===n.RED_INTEGER&&(it===n.UNSIGNED_BYTE&&(pt=n.R8UI),it===n.UNSIGNED_SHORT&&(pt=n.R16UI),it===n.UNSIGNED_INT&&(pt=n.R32UI),it===n.BYTE&&(pt=n.R8I),it===n.SHORT&&(pt=n.R16I),it===n.INT&&(pt=n.R32I)),L===n.RG&&(it===n.FLOAT&&(pt=n.RG32F),it===n.HALF_FLOAT&&(pt=n.RG16F),it===n.UNSIGNED_BYTE&&(pt=n.RG8),it===n.UNSIGNED_SHORT&&Pt&&(pt=Pt.RG16_EXT),it===n.SHORT&&Pt&&(pt=Pt.RG16_SNORM_EXT)),L===n.RG_INTEGER&&(it===n.UNSIGNED_BYTE&&(pt=n.RG8UI),it===n.UNSIGNED_SHORT&&(pt=n.RG16UI),it===n.UNSIGNED_INT&&(pt=n.RG32UI),it===n.BYTE&&(pt=n.RG8I),it===n.SHORT&&(pt=n.RG16I),it===n.INT&&(pt=n.RG32I)),L===n.RGB_INTEGER&&(it===n.UNSIGNED_BYTE&&(pt=n.RGB8UI),it===n.UNSIGNED_SHORT&&(pt=n.RGB16UI),it===n.UNSIGNED_INT&&(pt=n.RGB32UI),it===n.BYTE&&(pt=n.RGB8I),it===n.SHORT&&(pt=n.RGB16I),it===n.INT&&(pt=n.RGB32I)),L===n.RGBA_INTEGER&&(it===n.UNSIGNED_BYTE&&(pt=n.RGBA8UI),it===n.UNSIGNED_SHORT&&(pt=n.RGBA16UI),it===n.UNSIGNED_INT&&(pt=n.RGBA32UI),it===n.BYTE&&(pt=n.RGBA8I),it===n.SHORT&&(pt=n.RGBA16I),it===n.INT&&(pt=n.RGBA32I)),L===n.RGB&&(it===n.UNSIGNED_SHORT&&Pt&&(pt=Pt.RGB16_EXT),it===n.SHORT&&Pt&&(pt=Pt.RGB16_SNORM_EXT),it===n.UNSIGNED_INT_5_9_9_9_REV&&(pt=n.RGB9_E5),it===n.UNSIGNED_INT_10F_11F_11F_REV&&(pt=n.R11F_G11F_B10F)),L===n.RGBA){let _t=At?go:pe.getTransfer(ft);it===n.FLOAT&&(pt=n.RGBA32F),it===n.HALF_FLOAT&&(pt=n.RGBA16F),it===n.UNSIGNED_BYTE&&(pt=_t===we?n.SRGB8_ALPHA8:n.RGBA8),it===n.UNSIGNED_SHORT&&Pt&&(pt=Pt.RGBA16_EXT),it===n.SHORT&&Pt&&(pt=Pt.RGBA16_SNORM_EXT),it===n.UNSIGNED_SHORT_4_4_4_4&&(pt=n.RGBA4),it===n.UNSIGNED_SHORT_5_5_5_1&&(pt=n.RGB5_A1)}return(pt===n.R16F||pt===n.R32F||pt===n.RG16F||pt===n.RG32F||pt===n.RGBA16F||pt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function N(X,L){let it;return X?L===null||L===Zn||L===Tr?it=n.DEPTH24_STENCIL8:L===Jn?it=n.DEPTH32F_STENCIL8:L===Er&&(it=n.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===Zn||L===Tr?it=n.DEPTH_COMPONENT24:L===Jn?it=n.DEPTH_COMPONENT32F:L===Er&&(it=n.DEPTH_COMPONENT16),it}function A(X,L){return _(X)===!0||X.isFramebufferTexture&&X.minFilter!==Qe&&X.minFilter!==sn?Math.log2(Math.max(L.width,L.height))+1:X.mipmaps!==void 0&&X.mipmaps.length>0?X.mipmaps.length:X.isCompressedTexture&&Array.isArray(X.image)?L.mipmaps.length:1}function I(X){let L=X.target;L.removeEventListener("dispose",I),O(L),L.isVideoTexture&&d.delete(L),L.isHTMLTexture&&m.delete(L)}function E(X){let L=X.target;L.removeEventListener("dispose",E),D(L)}function O(X){let L=i.get(X);if(L.__webglInit===void 0)return;let it=X.source,ct=x.get(it);if(ct){let ft=ct[L.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&k(X),Object.keys(ct).length===0&&x.delete(it)}i.remove(X)}function k(X){let L=i.get(X);n.deleteTexture(L.__webglTexture);let it=X.source,ct=x.get(it);delete ct[L.__cacheKey],c.memory.textures--}function D(X){let L=i.get(X);if(X.depthTexture&&(X.depthTexture.dispose(),i.remove(X.depthTexture)),X.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(L.__webglFramebuffer[ct]))for(let ft=0;ft<L.__webglFramebuffer[ct].length;ft++)n.deleteFramebuffer(L.__webglFramebuffer[ct][ft]);else n.deleteFramebuffer(L.__webglFramebuffer[ct]);L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer[ct])}else{if(Array.isArray(L.__webglFramebuffer))for(let ct=0;ct<L.__webglFramebuffer.length;ct++)n.deleteFramebuffer(L.__webglFramebuffer[ct]);else n.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&n.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let ct=0;ct<L.__webglColorRenderbuffer.length;ct++)L.__webglColorRenderbuffer[ct]&&n.deleteRenderbuffer(L.__webglColorRenderbuffer[ct]);L.__webglDepthRenderbuffer&&n.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let it=X.textures;for(let ct=0,ft=it.length;ct<ft;ct++){let At=i.get(it[ct]);At.__webglTexture&&(n.deleteTexture(At.__webglTexture),c.memory.textures--),i.remove(it[ct])}i.remove(X)}let H=0;function G(){H=0}function z(){return H}function W(X){H=X}function $(){let X=H;return X>=s.maxTextures&&Zt("WebGLTextures: Trying to use "+(X+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,X}function K(X){let L=[];return L.push(X.wrapS),L.push(X.wrapT),L.push(X.wrapR||0),L.push(X.magFilter),L.push(X.minFilter),L.push(X.anisotropy),L.push(X.internalFormat),L.push(X.format),L.push(X.type),L.push(X.generateMipmaps),L.push(X.premultiplyAlpha),L.push(X.flipY),L.push(X.unpackAlignment),L.push(X.colorSpace),L.join()}function ot(X,L){let it=i.get(X);if(X.isVideoTexture&&et(X),X.isRenderTargetTexture===!1&&X.isExternalTexture!==!0&&X.version>0&&it.__version!==X.version){let ct=X.image;if(ct===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ut(it,X,L);return}}else X.isExternalTexture&&(it.__webglTexture=X.sourceTexture?X.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,it.__webglTexture,n.TEXTURE0+L)}function j(X,L){let it=i.get(X);if(X.isRenderTargetTexture===!1&&X.version>0&&it.__version!==X.version){Ut(it,X,L);return}else X.isExternalTexture&&(it.__webglTexture=X.sourceTexture?X.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,it.__webglTexture,n.TEXTURE0+L)}function st(X,L){let it=i.get(X);if(X.isRenderTargetTexture===!1&&X.version>0&&it.__version!==X.version){Ut(it,X,L);return}e.bindTexture(n.TEXTURE_3D,it.__webglTexture,n.TEXTURE0+L)}function rt(X,L){let it=i.get(X);if(X.isCubeDepthTexture!==!0&&X.version>0&&it.__version!==X.version){Kt(it,X,L);return}e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture,n.TEXTURE0+L)}let Tt={[tl]:n.REPEAT,[oi]:n.CLAMP_TO_EDGE,[el]:n.MIRRORED_REPEAT},Nt={[Qe]:n.NEAREST,[Yd]:n.NEAREST_MIPMAP_NEAREST,[Xo]:n.NEAREST_MIPMAP_LINEAR,[sn]:n.LINEAR,[Pl]:n.LINEAR_MIPMAP_NEAREST,[Ki]:n.LINEAR_MIPMAP_LINEAR},wt={[Jd]:n.NEVER,[ep]:n.ALWAYS,[jd]:n.LESS,[dc]:n.LEQUAL,[Kd]:n.EQUAL,[pc]:n.GEQUAL,[Qd]:n.GREATER,[tp]:n.NOTEQUAL};function Vt(X,L){if(L.type===Jn&&t.has("OES_texture_float_linear")===!1&&(L.magFilter===sn||L.magFilter===Pl||L.magFilter===Xo||L.magFilter===Ki||L.minFilter===sn||L.minFilter===Pl||L.minFilter===Xo||L.minFilter===Ki)&&Zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(X,n.TEXTURE_WRAP_S,Tt[L.wrapS]),n.texParameteri(X,n.TEXTURE_WRAP_T,Tt[L.wrapT]),(X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY)&&n.texParameteri(X,n.TEXTURE_WRAP_R,Tt[L.wrapR]),n.texParameteri(X,n.TEXTURE_MAG_FILTER,Nt[L.magFilter]),n.texParameteri(X,n.TEXTURE_MIN_FILTER,Nt[L.minFilter]),L.compareFunction&&(n.texParameteri(X,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(X,n.TEXTURE_COMPARE_FUNC,wt[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===Qe||L.minFilter!==Xo&&L.minFilter!==Ki||L.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||i.get(L).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");n.texParameterf(X,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,s.getMaxAnisotropy())),i.get(L).__currentAnisotropy=L.anisotropy}}}function Xt(X,L){let it=!1;X.__webglInit===void 0&&(X.__webglInit=!0,L.addEventListener("dispose",I));let ct=L.source,ft=x.get(ct);ft===void 0&&(ft={},x.set(ct,ft));let At=K(L);if(At!==X.__cacheKey){ft[At]===void 0&&(ft[At]={texture:n.createTexture(),usedTimes:0},c.memory.textures++,it=!0),ft[At].usedTimes++;let Pt=ft[X.__cacheKey];Pt!==void 0&&(ft[X.__cacheKey].usedTimes--,Pt.usedTimes===0&&k(L)),X.__cacheKey=At,X.__webglTexture=ft[At].texture}return it}function lt(X,L,it){return Math.floor(Math.floor(X/it)/L)}function mt(X,L,it,ct){let At=X.updateRanges;if(At.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,L.width,L.height,it,ct,L.data);else{At.sort((kt,Lt)=>kt.start-Lt.start);let Pt=0;for(let kt=1;kt<At.length;kt++){let Lt=At[Pt],It=At[kt],Ht=Lt.start+Lt.count,$t=lt(It.start,L.width,4),ne=lt(Lt.start,L.width,4);It.start<=Ht+1&&$t===ne&&lt(It.start+It.count-1,L.width,4)===$t?Lt.count=Math.max(Lt.count,It.start+It.count-Lt.start):(++Pt,At[Pt]=It)}At.length=Pt+1;let pt=e.getParameter(n.UNPACK_ROW_LENGTH),_t=e.getParameter(n.UNPACK_SKIP_PIXELS),Rt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,L.width);for(let kt=0,Lt=At.length;kt<Lt;kt++){let It=At[kt],Ht=Math.floor(It.start/4),$t=Math.ceil(It.count/4),ne=Ht%L.width,tt=Math.floor(Ht/L.width),Ct=$t,xt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ne),e.pixelStorei(n.UNPACK_SKIP_ROWS,tt),e.texSubImage2D(n.TEXTURE_2D,0,ne,tt,Ct,xt,it,ct,L.data)}X.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,pt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(n.UNPACK_SKIP_ROWS,Rt)}}function Ut(X,L,it){let ct=n.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(ct=n.TEXTURE_2D_ARRAY),L.isData3DTexture&&(ct=n.TEXTURE_3D);let ft=Xt(X,L),At=L.source;e.bindTexture(ct,X.__webglTexture,n.TEXTURE0+it);let Pt=i.get(At);if(At.version!==Pt.__version||ft===!0){if(e.activeTexture(n.TEXTURE0+it),(typeof ImageBitmap<"u"&&L.image instanceof ImageBitmap)===!1){let xt=pe.getPrimaries(pe.workingColorSpace),Y=L.colorSpace===Ei?null:pe.getPrimaries(L.colorSpace),Ot=L.colorSpace===Ei||xt===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment);let _t=v(L.image,!1,s.maxTextureSize);_t=We(L,_t);let Rt=o.convert(L.format,L.colorSpace),kt=o.convert(L.type),Lt=w(L.internalFormat,Rt,kt,L.normalized,L.colorSpace,L.isVideoTexture);Vt(ct,L);let It,Ht=L.mipmaps,$t=L.isVideoTexture!==!0,ne=Pt.__version===void 0||ft===!0,tt=At.dataReady,Ct=A(L,_t);if(L.isDepthTexture)Lt=N(L.format===Qi,L.type),ne&&($t?e.texStorage2D(n.TEXTURE_2D,1,Lt,_t.width,_t.height):e.texImage2D(n.TEXTURE_2D,0,Lt,_t.width,_t.height,0,Rt,kt,null));else if(L.isDataTexture)if(Ht.length>0){$t&&ne&&e.texStorage2D(n.TEXTURE_2D,Ct,Lt,Ht[0].width,Ht[0].height);for(let xt=0,Y=Ht.length;xt<Y;xt++)It=Ht[xt],$t?tt&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,It.width,It.height,Rt,kt,It.data):e.texImage2D(n.TEXTURE_2D,xt,Lt,It.width,It.height,0,Rt,kt,It.data);L.generateMipmaps=!1}else $t?(ne&&e.texStorage2D(n.TEXTURE_2D,Ct,Lt,_t.width,_t.height),tt&&mt(L,_t,Rt,kt)):e.texImage2D(n.TEXTURE_2D,0,Lt,_t.width,_t.height,0,Rt,kt,_t.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){$t&&ne&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ct,Lt,Ht[0].width,Ht[0].height,_t.depth);for(let xt=0,Y=Ht.length;xt<Y;xt++)if(It=Ht[xt],L.format!==kn)if(Rt!==null)if($t){if(tt)if(L.layerUpdates.size>0){let Ot=cu(It.width,It.height,L.format,L.type);for(let bt of L.layerUpdates){let zt=It.data.subarray(bt*Ot/It.data.BYTES_PER_ELEMENT,(bt+1)*Ot/It.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,bt,It.width,It.height,1,Rt,zt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,It.width,It.height,_t.depth,Rt,It.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,xt,Lt,It.width,It.height,_t.depth,0,It.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $t?tt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,It.width,It.height,_t.depth,Rt,kt,It.data):e.texImage3D(n.TEXTURE_2D_ARRAY,xt,Lt,It.width,It.height,_t.depth,0,Rt,kt,It.data);L.layerUpdates.size>0&&L.clearLayerUpdates()}else{$t&&ne&&e.texStorage2D(n.TEXTURE_2D,Ct,Lt,Ht[0].width,Ht[0].height);for(let xt=0,Y=Ht.length;xt<Y;xt++)It=Ht[xt],L.format!==kn?Rt!==null?$t?tt&&e.compressedTexSubImage2D(n.TEXTURE_2D,xt,0,0,It.width,It.height,Rt,It.data):e.compressedTexImage2D(n.TEXTURE_2D,xt,Lt,It.width,It.height,0,It.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?tt&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,It.width,It.height,Rt,kt,It.data):e.texImage2D(n.TEXTURE_2D,xt,Lt,It.width,It.height,0,Rt,kt,It.data)}else if(L.isDataArrayTexture)if($t){if(ne&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ct,Lt,_t.width,_t.height,_t.depth),tt)if(L.layerUpdates.size>0){let xt=cu(_t.width,_t.height,L.format,L.type);for(let Y of L.layerUpdates){let Ot=_t.data.subarray(Y*xt/_t.data.BYTES_PER_ELEMENT,(Y+1)*xt/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Y,_t.width,_t.height,1,Rt,kt,Ot)}L.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,Rt,kt,_t.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Lt,_t.width,_t.height,_t.depth,0,Rt,kt,_t.data);else if(L.isData3DTexture)$t?(ne&&e.texStorage3D(n.TEXTURE_3D,Ct,Lt,_t.width,_t.height,_t.depth),tt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,Rt,kt,_t.data)):e.texImage3D(n.TEXTURE_3D,0,Lt,_t.width,_t.height,_t.depth,0,Rt,kt,_t.data);else if(L.isFramebufferTexture){if(ne)if($t)e.texStorage2D(n.TEXTURE_2D,Ct,Lt,_t.width,_t.height);else{let xt=_t.width,Y=_t.height;for(let Ot=0;Ot<Ct;Ot++)e.texImage2D(n.TEXTURE_2D,Ot,Lt,xt,Y,0,Rt,kt,null),xt>>=1,Y>>=1}}else if(L.isHTMLTexture){if("texElementImage2D"in n){let xt=n.canvas;if(xt.hasAttribute("layoutsubtree")||xt.setAttribute("layoutsubtree","true"),_t.parentNode!==xt){xt.appendChild(_t),m.add(L),xt.onpaint=Y=>{let Ot=Y.changedElements;for(let bt of m)Ot.includes(bt.image)&&(bt.needsUpdate=!0)},xt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,_t);else{let Ot=n.RGBA,bt=n.RGBA,zt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ot,bt,zt,_t)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ht.length>0){if($t&&ne){let xt=ve(Ht[0]);e.texStorage2D(n.TEXTURE_2D,Ct,Lt,xt.width,xt.height)}for(let xt=0,Y=Ht.length;xt<Y;xt++)It=Ht[xt],$t?tt&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,Rt,kt,It):e.texImage2D(n.TEXTURE_2D,xt,Lt,Rt,kt,It);L.generateMipmaps=!1}else if($t){if(ne){let xt=ve(_t);e.texStorage2D(n.TEXTURE_2D,Ct,Lt,xt.width,xt.height)}tt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Rt,kt,_t)}else e.texImage2D(n.TEXTURE_2D,0,Lt,Rt,kt,_t);_(L)&&C(ct),Pt.__version=At.version,L.onUpdate&&L.onUpdate(L)}X.__version=L.version}function Kt(X,L,it){if(L.image.length!==6)return;let ct=Xt(X,L),ft=L.source;e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+it);let At=i.get(ft);if(ft.version!==At.__version||ct===!0){e.activeTexture(n.TEXTURE0+it);let Pt=pe.getPrimaries(pe.workingColorSpace),pt=L.colorSpace===Ei?null:pe.getPrimaries(L.colorSpace),_t=L.colorSpace===Ei||Pt===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let Rt=L.isCompressedTexture||L.image[0].isCompressedTexture,kt=L.image[0]&&L.image[0].isDataTexture,Lt=[];for(let bt=0;bt<6;bt++)!Rt&&!kt?Lt[bt]=v(L.image[bt],!0,s.maxCubemapSize):Lt[bt]=kt?L.image[bt].image:L.image[bt],Lt[bt]=We(L,Lt[bt]);let It=Lt[0],Ht=o.convert(L.format,L.colorSpace),$t=o.convert(L.type),ne=w(L.internalFormat,Ht,$t,L.normalized,L.colorSpace),tt=L.isVideoTexture!==!0,Ct=At.__version===void 0||ct===!0,xt=ft.dataReady,Y=A(L,It);Vt(n.TEXTURE_CUBE_MAP,L);let Ot;if(Rt){tt&&Ct&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Y,ne,It.width,It.height);for(let bt=0;bt<6;bt++){Ot=Lt[bt].mipmaps;for(let zt=0;zt<Ot.length;zt++){let Bt=Ot[zt];L.format!==kn?Ht!==null?tt?xt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,zt,0,0,Bt.width,Bt.height,Ht,Bt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,zt,ne,Bt.width,Bt.height,0,Bt.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,zt,0,0,Bt.width,Bt.height,Ht,$t,Bt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,zt,ne,Bt.width,Bt.height,0,Ht,$t,Bt.data)}}}else{if(Ot=L.mipmaps,tt&&Ct){Ot.length>0&&Y++;let bt=ve(Lt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Y,ne,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(kt){tt?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,Lt[bt].width,Lt[bt].height,Ht,$t,Lt[bt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ne,Lt[bt].width,Lt[bt].height,0,Ht,$t,Lt[bt].data);for(let zt=0;zt<Ot.length;zt++){let _e=Ot[zt].image[bt].image;tt?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,zt+1,0,0,_e.width,_e.height,Ht,$t,_e.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,zt+1,ne,_e.width,_e.height,0,Ht,$t,_e.data)}}else{tt?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,Ht,$t,Lt[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ne,Ht,$t,Lt[bt]);for(let zt=0;zt<Ot.length;zt++){let Bt=Ot[zt];tt?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,zt+1,0,0,Ht,$t,Bt.image[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,zt+1,ne,Ht,$t,Bt.image[bt])}}}_(L)&&C(n.TEXTURE_CUBE_MAP),At.__version=ft.version,L.onUpdate&&L.onUpdate(L)}X.__version=L.version}function Dt(X,L,it,ct,ft,At){let Pt=o.convert(it.format,it.colorSpace),pt=o.convert(it.type),_t=w(it.internalFormat,Pt,pt,it.normalized,it.colorSpace),Rt=i.get(L),kt=i.get(it);if(kt.__renderTarget=L,!Rt.__hasExternalTextures){let Lt=Math.max(1,L.width>>At),It=Math.max(1,L.height>>At);ft===n.TEXTURE_3D||ft===n.TEXTURE_2D_ARRAY?e.texImage3D(ft,At,_t,Lt,It,L.depth,0,Pt,pt,null):e.texImage2D(ft,At,_t,Lt,It,0,Pt,pt,null)}e.bindFramebuffer(n.FRAMEBUFFER,X),Oe(L)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,ft,kt.__webglTexture,0,Ce(L)):(ft===n.TEXTURE_2D||ft>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ct,ft,kt.__webglTexture,At),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(X,L,it){if(n.bindRenderbuffer(n.RENDERBUFFER,X),L.depthBuffer){let ct=L.depthTexture,ft=ct&&ct.isDepthTexture?ct.type:null,At=N(L.stencilBuffer,ft),Pt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Oe(L)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ce(L),At,L.width,L.height):it?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce(L),At,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,At,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pt,n.RENDERBUFFER,X)}else{let ct=L.textures;for(let ft=0;ft<ct.length;ft++){let At=ct[ft],Pt=o.convert(At.format,At.colorSpace),pt=o.convert(At.type),_t=w(At.internalFormat,Pt,pt,At.normalized,At.colorSpace);Oe(L)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ce(L),_t,L.width,L.height):it?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce(L),_t,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,_t,L.width,L.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ke(X,L,it){let ct=L.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,X),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=i.get(L.depthTexture);if(ft.__renderTarget=L,(!ft.__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),ct){if(ft.__webglInit===void 0&&(ft.__webglInit=!0,L.depthTexture.addEventListener("dispose",I)),ft.__webglTexture===void 0){ft.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,ft.__webglTexture),Vt(n.TEXTURE_CUBE_MAP,L.depthTexture);let Rt=o.convert(L.depthTexture.format),kt=o.convert(L.depthTexture.type),Lt;L.depthTexture.format===ai?Lt=n.DEPTH_COMPONENT24:L.depthTexture.format===Qi&&(Lt=n.DEPTH24_STENCIL8);for(let It=0;It<6;It++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Lt,L.width,L.height,0,Rt,kt,null)}}else ot(L.depthTexture,0);let At=ft.__webglTexture,Pt=Ce(L),pt=ct?n.TEXTURE_CUBE_MAP_POSITIVE_X+it:n.TEXTURE_2D,_t=L.depthTexture.format===Qi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(L.depthTexture.format===ai)Oe(L)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,pt,At,0,Pt):n.framebufferTexture2D(n.FRAMEBUFFER,_t,pt,At,0);else if(L.depthTexture.format===Qi)Oe(L)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,pt,At,0,Pt):n.framebufferTexture2D(n.FRAMEBUFFER,_t,pt,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function le(X){let L=i.get(X),it=X.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==X.depthTexture){let ct=X.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),ct){let ft=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,ct.removeEventListener("dispose",ft)};ct.addEventListener("dispose",ft),L.__depthDisposeCallback=ft}L.__boundDepthTexture=ct}if(X.depthTexture&&!L.__autoAllocateDepthBuffer)if(it)for(let ct=0;ct<6;ct++)ke(L.__webglFramebuffer[ct],X,ct);else{let ct=X.texture.mipmaps;ct&&ct.length>0?ke(L.__webglFramebuffer[0],X,0):ke(L.__webglFramebuffer,X,0)}else if(it){L.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer[ct]),L.__webglDepthbuffer[ct]===void 0)L.__webglDepthbuffer[ct]=n.createRenderbuffer(),ae(L.__webglDepthbuffer[ct],X,!1);else{let ft=X.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=L.__webglDepthbuffer[ct];n.bindRenderbuffer(n.RENDERBUFFER,At),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,At)}}else{let ct=X.texture.mipmaps;if(ct&&ct.length>0?e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=n.createRenderbuffer(),ae(L.__webglDepthbuffer,X,!1);else{let ft=X.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=L.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,At),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,At)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function fe(X,L,it){let ct=i.get(X);L!==void 0&&Dt(ct.__webglFramebuffer,X,X.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),it!==void 0&&le(X)}function Me(X){let L=X.texture,it=i.get(X),ct=i.get(L);X.addEventListener("dispose",E);let ft=X.textures,At=X.isWebGLCubeRenderTarget===!0,Pt=ft.length>1;if(Pt||(ct.__webglTexture===void 0&&(ct.__webglTexture=n.createTexture()),ct.__version=L.version,c.memory.textures++),At){it.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(L.mipmaps&&L.mipmaps.length>0){it.__webglFramebuffer[pt]=[];for(let _t=0;_t<L.mipmaps.length;_t++)it.__webglFramebuffer[pt][_t]=n.createFramebuffer()}else it.__webglFramebuffer[pt]=n.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){it.__webglFramebuffer=[];for(let pt=0;pt<L.mipmaps.length;pt++)it.__webglFramebuffer[pt]=n.createFramebuffer()}else it.__webglFramebuffer=n.createFramebuffer();if(Pt)for(let pt=0,_t=ft.length;pt<_t;pt++){let Rt=i.get(ft[pt]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=n.createTexture(),c.memory.textures++)}if(X.samples>0&&Oe(X)===!1){it.__webglMultisampledFramebuffer=n.createFramebuffer(),it.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let pt=0;pt<ft.length;pt++){let _t=ft[pt];it.__webglColorRenderbuffer[pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,it.__webglColorRenderbuffer[pt]);let Rt=o.convert(_t.format,_t.colorSpace),kt=o.convert(_t.type),Lt=w(_t.internalFormat,Rt,kt,_t.normalized,_t.colorSpace,X.isXRRenderTarget===!0),It=Ce(X);n.renderbufferStorageMultisample(n.RENDERBUFFER,It,Lt,X.width,X.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,it.__webglColorRenderbuffer[pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),X.depthBuffer&&(it.__webglDepthRenderbuffer=n.createRenderbuffer(),ae(it.__webglDepthRenderbuffer,X,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(At){e.bindTexture(n.TEXTURE_CUBE_MAP,ct.__webglTexture),Vt(n.TEXTURE_CUBE_MAP,L);for(let pt=0;pt<6;pt++)if(L.mipmaps&&L.mipmaps.length>0)for(let _t=0;_t<L.mipmaps.length;_t++)Dt(it.__webglFramebuffer[pt][_t],X,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,_t);else Dt(it.__webglFramebuffer[pt],X,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);_(L)&&C(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let pt=0,_t=ft.length;pt<_t;pt++){let Rt=ft[pt],kt=i.get(Rt),Lt=n.TEXTURE_2D;(X.isWebGL3DRenderTarget||X.isWebGLArrayRenderTarget)&&(Lt=X.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Lt,kt.__webglTexture),Vt(Lt,Rt),Dt(it.__webglFramebuffer,X,Rt,n.COLOR_ATTACHMENT0+pt,Lt,0),_(Rt)&&C(Lt)}e.unbindTexture()}else{let pt=n.TEXTURE_2D;if((X.isWebGL3DRenderTarget||X.isWebGLArrayRenderTarget)&&(pt=X.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,ct.__webglTexture),Vt(pt,L),L.mipmaps&&L.mipmaps.length>0)for(let _t=0;_t<L.mipmaps.length;_t++)Dt(it.__webglFramebuffer[_t],X,L,n.COLOR_ATTACHMENT0,pt,_t);else Dt(it.__webglFramebuffer,X,L,n.COLOR_ATTACHMENT0,pt,0);_(L)&&C(pt),e.unbindTexture()}X.depthBuffer&&le(X)}function ce(X){let L=X.textures;for(let it=0,ct=L.length;it<ct;it++){let ft=L[it];if(_(ft)){let At=P(X),Pt=i.get(ft).__webglTexture;e.bindTexture(At,Pt),C(At),e.unbindTexture()}}}let Pe=[],ze=[];function en(X){if(X.samples>0){if(Oe(X)===!1){let L=X.textures,it=X.width,ct=X.height,ft=n.COLOR_BUFFER_BIT,At=X.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=i.get(X),pt=L.length>1;if(pt)for(let Rt=0;Rt<L.length;Rt++)e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer);let _t=X.texture.mipmaps;_t&&_t.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Rt=0;Rt<L.length;Rt++){if(X.resolveDepthBuffer&&(X.depthBuffer&&(ft|=n.DEPTH_BUFFER_BIT),X.stencilBuffer&&X.resolveStencilBuffer&&(ft|=n.STENCIL_BUFFER_BIT)),pt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[Rt]);let kt=i.get(L[Rt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,kt,0)}n.blitFramebuffer(0,0,it,ct,0,0,it,ct,ft,n.NEAREST),a===!0&&(Pe.length=0,ze.length=0,Pe.push(n.COLOR_ATTACHMENT0+Rt),X.depthBuffer&&X.storeMultisampledDepthBuffer===!1&&(Pe.push(At),ze.push(At),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ze)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Pe))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pt)for(let Rt=0;Rt<L.length;Rt++){e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[Rt]);let kt=i.get(L[Rt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,kt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(X.depthBuffer&&X.storeMultisampledDepthBuffer===!1&&a){let L=X.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[L])}}}function Ce(X){return Math.min(s.maxSamples,X.samples)}function Oe(X){let L=i.get(X);return X.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function et(X){let L=c.render.frame;d.get(X)!==L&&(d.set(X,L),X.update())}function We(X,L){let it=X.colorSpace,ct=X.format,ft=X.type;return X.isCompressedTexture===!0||X.isVideoTexture===!0||it!==mo&&it!==Ei&&(pe.getTransfer(it)===we?(ct!==kn||ft!==bn)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",it)),L}function ve(X){return typeof HTMLImageElement<"u"&&X instanceof HTMLImageElement?(f.width=X.naturalWidth||X.width,f.height=X.naturalHeight||X.height):typeof VideoFrame<"u"&&X instanceof VideoFrame?(f.width=X.displayWidth,f.height=X.displayHeight):(f.width=X.width,f.height=X.height),f}this.allocateTextureUnit=$,this.resetTextureUnits=G,this.getTextureUnits=z,this.setTextureUnits=W,this.setTexture2D=ot,this.setTexture2DArray=j,this.setTexture3D=st,this.setTextureCube=rt,this.rebindTextures=fe,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=en,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=Oe,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Cb(n,t){function e(i,s=Ei){let o,c=pe.getTransfer(s);if(i===bn)return n.UNSIGNED_BYTE;if(i===Rl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ll)return n.UNSIGNED_SHORT_5_5_5_1;if(i===jh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Kh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Zh)return n.BYTE;if(i===Jh)return n.SHORT;if(i===Er)return n.UNSIGNED_SHORT;if(i===Il)return n.INT;if(i===Zn)return n.UNSIGNED_INT;if(i===Jn)return n.FLOAT;if(i===jn)return n.HALF_FLOAT;if(i===Qh)return n.ALPHA;if(i===tu)return n.RGB;if(i===kn)return n.RGBA;if(i===ai)return n.DEPTH_COMPONENT;if(i===Qi)return n.DEPTH_STENCIL;if(i===eu)return n.RED;if(i===Nl)return n.RED_INTEGER;if(i===ts)return n.RG;if(i===Dl)return n.RG_INTEGER;if(i===Ol)return n.RGBA_INTEGER;if(i===Wo||i===Yo||i===$o||i===qo)if(c===we)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Wo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Yo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$o)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Wo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Yo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$o)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fl||i===Ul||i===kl||i===Bl)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Fl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ul)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===kl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zl||i===Vl||i===Hl||i===Gl||i===Xl||i===Zo||i===Wl)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===zl||i===Vl)return c===we?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Hl)return c===we?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===Gl)return o.COMPRESSED_R11_EAC;if(i===Xl)return o.COMPRESSED_SIGNED_R11_EAC;if(i===Zo)return o.COMPRESSED_RG11_EAC;if(i===Wl)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Yl||i===$l||i===ql||i===Zl||i===Jl||i===jl||i===Kl||i===Ql||i===tc||i===ec||i===nc||i===ic||i===sc||i===rc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Yl)return c===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$l)return c===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ql)return c===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Zl)return c===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Jl)return c===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===jl)return c===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kl)return c===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ql)return c===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===tc)return c===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ec)return c===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nc)return c===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ic)return c===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sc)return c===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rc)return c===we?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===oc||i===ac||i===lc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===oc)return c===we?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ac)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===lc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===cc||i===hc||i===Jo||i===uc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===cc)return o.COMPRESSED_RED_RGTC1_EXT;if(i===hc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Jo)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===uc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Tr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}function Lb(n,t){function e(v,_){v.matrixAutoUpdate===!0&&v.updateMatrix(),_.value.copy(v.matrix)}function i(v,_){_.color.getRGB(v.fogColor.value,ou(n)),_.isFog?(v.fogNear.value=_.near,v.fogFar.value=_.far):_.isFogExp2&&(v.fogDensity.value=_.density)}function s(v,_,C,P,w){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?o(v,_):_.isMeshLambertMaterial?(o(v,_),_.envMap&&(v.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(o(v,_),m(v,_)):_.isMeshPhongMaterial?(o(v,_),d(v,_),_.envMap&&(v.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(o(v,_),p(v,_),_.isMeshPhysicalMaterial&&x(v,_,w)):_.isMeshMatcapMaterial?(o(v,_),y(v,_)):_.isMeshDepthMaterial?o(v,_):_.isMeshDistanceMaterial?(o(v,_),M(v,_)):_.isMeshNormalMaterial?o(v,_):_.isLineBasicMaterial?(c(v,_),_.isLineDashedMaterial&&l(v,_)):_.isPointsMaterial?a(v,_,C,P):_.isSpriteMaterial?f(v,_):_.isShadowMaterial?(v.color.value.copy(_.color),v.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function o(v,_){v.opacity.value=_.opacity,_.color&&v.diffuse.value.copy(_.color),_.emissive&&v.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(v.map.value=_.map,e(_.map,v.mapTransform)),_.alphaMap&&(v.alphaMap.value=_.alphaMap,e(_.alphaMap,v.alphaMapTransform)),_.bumpMap&&(v.bumpMap.value=_.bumpMap,e(_.bumpMap,v.bumpMapTransform),v.bumpScale.value=_.bumpScale,_.side===gn&&(v.bumpScale.value*=-1)),_.normalMap&&(v.normalMap.value=_.normalMap,e(_.normalMap,v.normalMapTransform),v.normalScale.value.copy(_.normalScale),_.side===gn&&v.normalScale.value.negate()),_.displacementMap&&(v.displacementMap.value=_.displacementMap,e(_.displacementMap,v.displacementMapTransform),v.displacementScale.value=_.displacementScale,v.displacementBias.value=_.displacementBias),_.emissiveMap&&(v.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,v.emissiveMapTransform)),_.specularMap&&(v.specularMap.value=_.specularMap,e(_.specularMap,v.specularMapTransform)),_.alphaTest>0&&(v.alphaTest.value=_.alphaTest);let C=t.get(_),P=C.envMap,w=C.envMapRotation;P&&(v.envMap.value=P,v.envMapRotation.value.setFromMatrix4(Rb.makeRotationFromEuler(w)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Hp),v.reflectivity.value=_.reflectivity,v.ior.value=_.ior,v.refractionRatio.value=_.refractionRatio),_.lightMap&&(v.lightMap.value=_.lightMap,v.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,v.lightMapTransform)),_.aoMap&&(v.aoMap.value=_.aoMap,v.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,v.aoMapTransform))}function c(v,_){v.diffuse.value.copy(_.color),v.opacity.value=_.opacity,_.map&&(v.map.value=_.map,e(_.map,v.mapTransform))}function l(v,_){v.dashSize.value=_.dashSize,v.totalSize.value=_.dashSize+_.gapSize,v.scale.value=_.scale}function a(v,_,C,P){v.diffuse.value.copy(_.color),v.opacity.value=_.opacity,v.size.value=_.size*C,v.scale.value=P*.5,_.map&&(v.map.value=_.map,e(_.map,v.uvTransform)),_.alphaMap&&(v.alphaMap.value=_.alphaMap,e(_.alphaMap,v.alphaMapTransform)),_.alphaTest>0&&(v.alphaTest.value=_.alphaTest)}function f(v,_){v.diffuse.value.copy(_.color),v.opacity.value=_.opacity,v.rotation.value=_.rotation,_.map&&(v.map.value=_.map,e(_.map,v.mapTransform)),_.alphaMap&&(v.alphaMap.value=_.alphaMap,e(_.alphaMap,v.alphaMapTransform)),_.alphaTest>0&&(v.alphaTest.value=_.alphaTest)}function d(v,_){v.specular.value.copy(_.specular),v.shininess.value=Math.max(_.shininess,1e-4)}function m(v,_){_.gradientMap&&(v.gradientMap.value=_.gradientMap)}function p(v,_){v.metalness.value=_.metalness,_.metalnessMap&&(v.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,v.metalnessMapTransform)),v.roughness.value=_.roughness,_.roughnessMap&&(v.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,v.roughnessMapTransform)),_.envMap&&(v.envMapIntensity.value=_.envMapIntensity)}function x(v,_,C){v.ior.value=_.ior,_.sheen>0&&(v.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),v.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(v.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,v.sheenColorMapTransform)),_.sheenRoughnessMap&&(v.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,v.sheenRoughnessMapTransform))),_.clearcoat>0&&(v.clearcoat.value=_.clearcoat,v.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(v.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,v.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(v.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===gn&&v.clearcoatNormalScale.value.negate())),_.dispersion>0&&(v.dispersion.value=_.dispersion),_.retroreflectivity>0&&(v.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(v.iridescence.value=_.iridescence,v.iridescenceIOR.value=_.iridescenceIOR,v.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(v.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,v.iridescenceMapTransform)),_.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),_.transmission>0&&(v.transmission.value=_.transmission,v.transmissionSamplerMap.value=C.texture,v.transmissionSamplerSize.value.set(C.width,C.height),_.transmissionMap&&(v.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,v.transmissionMapTransform)),v.thickness.value=_.thickness,_.thicknessMap&&(v.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=_.attenuationDistance,v.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(v.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(v.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=_.specularIntensity,v.specularColor.value.copy(_.specularColor),_.specularColorMap&&(v.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,v.specularColorMapTransform)),_.specularIntensityMap&&(v.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,v.specularIntensityMapTransform))}function y(v,_){_.matcap&&(v.matcap.value=_.matcap)}function M(v,_){let C=t.get(_).light;v.referencePosition.value.setFromMatrixPosition(C.matrixWorld),v.nearDistance.value=C.shadow.camera.near,v.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Nb(n,t,e,i){let s={},o={},c=[],l=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function a(w,N){let A=N.program;i.uniformBlockBinding(w,A)}function f(w,N){let A=s[w.id];A===void 0&&(v(w),A=d(w),s[w.id]=A,w.addEventListener("dispose",C));let I=N.program;i.updateUBOMapping(w,I);let E=t.render.frame;o[w.id]!==E&&(p(w),o[w.id]=E)}function d(w){let N=m();w.__bindingPointIndex=N;let A=n.createBuffer(),I=w.__size,E=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,I,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,N,A),A}function m(){for(let w=0;w<l;w++)if(c.indexOf(w)===-1)return c.push(w),w;return jt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(w){let N=s[w.id],A=w.uniforms,I=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,N);for(let E=0,O=A.length;E<O;E++){let k=A[E];if(Array.isArray(k))for(let D=0,H=k.length;D<H;D++)x(k[D],E,D,I);else x(k,E,0,I)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function x(w,N,A,I){if(M(w,N,A,I)===!0){let E=w.__offset,O=w.value;if(Array.isArray(O)){let k=0;for(let D=0;D<O.length;D++){let H=O[D],G=_(H);y(H,w.__data,k),typeof H!="number"&&typeof H!="boolean"&&!H.isMatrix3&&!ArrayBuffer.isView(H)&&(k+=G.storage/Float32Array.BYTES_PER_ELEMENT)}}else y(O,w.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,w.__data)}}function y(w,N,A){typeof w=="number"||typeof w=="boolean"?N[0]=w:w.isMatrix3?(N[0]=w.elements[0],N[1]=w.elements[1],N[2]=w.elements[2],N[3]=0,N[4]=w.elements[3],N[5]=w.elements[4],N[6]=w.elements[5],N[7]=0,N[8]=w.elements[6],N[9]=w.elements[7],N[10]=w.elements[8],N[11]=0):ArrayBuffer.isView(w)?N.set(new w.constructor(w.buffer,w.byteOffset,N.length)):w.toArray(N,A)}function M(w,N,A,I){let E=w.value,O=N+"_"+A;if(I[O]===void 0)return typeof E=="number"||typeof E=="boolean"?I[O]=E:ArrayBuffer.isView(E)?I[O]=E.slice():I[O]=E.clone(),!0;{let k=I[O];if(typeof E=="number"||typeof E=="boolean"){if(k!==E)return I[O]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(k.equals(E)===!1)return k.copy(E),!0}}return!1}function v(w){let N=w.uniforms,A=0,I=16;for(let O=0,k=N.length;O<k;O++){let D=Array.isArray(N[O])?N[O]:[N[O]];for(let H=0,G=D.length;H<G;H++){let z=D[H],W=Array.isArray(z.value)?z.value:[z.value];for(let $=0,K=W.length;$<K;$++){let ot=W[$],j=_(ot),st=A%I,rt=st%j.boundary,Tt=st+rt;A+=rt,Tt!==0&&I-Tt<j.storage&&(A+=I-Tt),z.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=A,A+=j.storage}}}let E=A%I;return E>0&&(A+=I-E),w.__size=A,w.__cache={},this}function _(w){let N={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(N.boundary=4,N.storage=4):w.isVector2?(N.boundary=8,N.storage=8):w.isVector3||w.isColor?(N.boundary=16,N.storage=12):w.isVector4?(N.boundary=16,N.storage=16):w.isMatrix3?(N.boundary=48,N.storage=48):w.isMatrix4?(N.boundary=64,N.storage=64):w.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(N.boundary=16,N.storage=w.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",w),N}function C(w){let N=w.target;N.removeEventListener("dispose",C);let A=c.indexOf(N.__bindingPointIndex);c.splice(A,1),n.deleteBuffer(s[N.id]),delete s[N.id],delete o[N.id]}function P(){for(let w in s)n.deleteBuffer(s[w]);c=[],s={},o={}}return{bind:a,update:f,dispose:P}}function Ob(){return hi===null&&(hi=new al(Db,16,16,ts,jn),hi.name="DFG_LUT",hi.minFilter=sn,hi.magFilter=sn,hi.wrapS=oi,hi.wrapT=oi,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi}var qg,Zg,Jg,jg,Kg,Qg,tx,ex,nx,ix,sx,rx,ox,ax,lx,cx,hx,ux,fx,dx,px,mx,gx,xx,yx,vx,_x,bx,Mx,Sx,wx,Ex,Tx,Ax,Cx,Px,Ix,Rx,Lx,Nx,Dx,Ox,Fx,Ux,kx,Bx,zx,Vx,Hx,Gx,Xx,Wx,Yx,$x,qx,Zx,Jx,jx,Kx,Qx,ty,ey,ny,iy,sy,ry,oy,ay,ly,cy,hy,uy,fy,dy,py,my,gy,xy,yy,vy,_y,by,My,Sy,wy,Ey,Ty,Ay,Cy,Py,Iy,Ry,Ly,Ny,Dy,Oy,Fy,Uy,ky,By,zy,Vy,Hy,Gy,Xy,Wy,Yy,$y,qy,Zy,Jy,jy,Ky,Qy,tv,ev,nv,iv,sv,rv,ov,av,lv,cv,hv,uv,fv,dv,pv,mv,gv,xv,yv,vv,_v,bv,Mv,Sv,wv,Ev,Tv,Av,oe,Ft,ui,mc,Cv,Up,Cr,Dv,Ov,Fv,jo,mp,uu,fu,du,pu,Uv,Ps,xc,yc,qv,kp,xu,Bp,zp,Vp,vp,_p,bp,Mp,Sp,yu,vu,_u,mu,Pr,U_,k_,Tp,H_,gc,q_,Z_,j_,Q_,eb,ib,rb,cb,Mu,Su,xb,bb,Mb,Sb,wb,Op,Ko,gu,Pb,Ib,wu,Eu,Rb,Hp,Db,hi,vc,ta=Qt(()=>{hu();hu();qg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zg=`#ifdef USE_ALPHAHASH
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
#endif`,Jg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tx=`#ifdef USE_AOMAP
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
#endif`,ex=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nx=`#ifdef USE_BATCHING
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
#endif`,ix=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ox=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ax=`#ifdef USE_IRIDESCENCE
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
#endif`,lx=`#ifdef USE_BUMPMAP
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
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xx=`#define PI 3.141592653589793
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
} // validated`,yx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vx=`vec3 transformedNormal = objectNormal;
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
#endif`,_x=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ex=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tx=`#ifdef USE_ENVMAP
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
#endif`,Ax=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Cx=`#ifdef USE_ENVMAP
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
#endif`,Px=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ix=`#ifdef USE_ENVMAP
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
#endif`,Rx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ox=`#ifdef USE_GRADIENTMAP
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
}`,Fx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ux=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,zx=`#ifdef USE_ENVMAP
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
#endif`,Vx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wx=`PhysicalMaterial material;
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
#endif`,Yx=`uniform sampler2D dfgLUT;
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
}`,$x=`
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
#endif`,qx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jx=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,jx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ty=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ey=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ny=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,iy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sy=`#if defined( USE_POINTS_UV )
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
#endif`,ry=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,oy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ay=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ly=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hy=`#ifdef USE_MORPHTARGETS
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
#endif`,uy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,py=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,my=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xy=`#ifdef USE_NORMALMAP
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
#endif`,yy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_y=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,by=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,My=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ey=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ty=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ay=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Py=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Iy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ry=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ly=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ny=`float getShadowMask() {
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
}`,Dy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Oy=`#ifdef USE_SKINNING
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
#endif`,Fy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Uy=`#ifdef USE_SKINNING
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
#endif`,ky=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,By=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hy=`#ifdef USE_TRANSMISSION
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
#endif`,Gy=`#ifdef USE_TRANSMISSION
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
#endif`,Xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$y=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zy=`uniform sampler2D t2D;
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
}`,Jy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ky=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tv=`#include <common>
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
}`,ev=`#if DEPTH_PACKING == 3200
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
}`,nv=`#define DISTANCE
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
}`,iv=`#define DISTANCE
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
}`,sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ov=`uniform float scale;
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
}`,av=`uniform vec3 diffuse;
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
}`,lv=`#include <common>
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
}`,cv=`uniform vec3 diffuse;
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
}`,hv=`#define LAMBERT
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
}`,uv=`#define LAMBERT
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
}`,fv=`#define MATCAP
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
}`,dv=`#define MATCAP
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
}`,pv=`#define NORMAL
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
}`,mv=`#define NORMAL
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
}`,gv=`#define PHONG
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
}`,xv=`#define PHONG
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
}`,yv=`#define STANDARD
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
}`,vv=`#define STANDARD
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
}`,_v=`#define TOON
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
}`,bv=`#define TOON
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
}`,Mv=`uniform float size;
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
}`,Sv=`uniform vec3 diffuse;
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
}`,wv=`#include <common>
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
}`,Ev=`uniform vec3 color;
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
}`,Tv=`uniform float rotation;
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
}`,Av=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:qg,alphahash_pars_fragment:Zg,alphamap_fragment:Jg,alphamap_pars_fragment:jg,alphatest_fragment:Kg,alphatest_pars_fragment:Qg,aomap_fragment:tx,aomap_pars_fragment:ex,batching_pars_vertex:nx,batching_vertex:ix,begin_vertex:sx,beginnormal_vertex:rx,bsdfs:ox,iridescence_fragment:ax,bumpmap_pars_fragment:lx,clipping_planes_fragment:cx,clipping_planes_pars_fragment:hx,clipping_planes_pars_vertex:ux,clipping_planes_vertex:fx,color_fragment:dx,color_pars_fragment:px,color_pars_vertex:mx,color_vertex:gx,common:xx,cube_uv_reflection_fragment:yx,defaultnormal_vertex:vx,displacementmap_pars_vertex:_x,displacementmap_vertex:bx,emissivemap_fragment:Mx,emissivemap_pars_fragment:Sx,colorspace_fragment:wx,colorspace_pars_fragment:Ex,envmap_fragment:Tx,envmap_common_pars_fragment:Ax,envmap_pars_fragment:Cx,envmap_pars_vertex:Px,envmap_physical_pars_fragment:zx,envmap_vertex:Ix,fog_vertex:Rx,fog_pars_vertex:Lx,fog_fragment:Nx,fog_pars_fragment:Dx,gradientmap_pars_fragment:Ox,lightmap_pars_fragment:Fx,lights_lambert_fragment:Ux,lights_lambert_pars_fragment:kx,lights_pars_begin:Bx,lights_toon_fragment:Vx,lights_toon_pars_fragment:Hx,lights_phong_fragment:Gx,lights_phong_pars_fragment:Xx,lights_physical_fragment:Wx,lights_physical_pars_fragment:Yx,lights_fragment_begin:$x,lights_fragment_maps:qx,lights_fragment_end:Zx,lightprobes_pars_fragment:Jx,logdepthbuf_fragment:jx,logdepthbuf_pars_fragment:Kx,logdepthbuf_pars_vertex:Qx,logdepthbuf_vertex:ty,map_fragment:ey,map_pars_fragment:ny,map_particle_fragment:iy,map_particle_pars_fragment:sy,metalnessmap_fragment:ry,metalnessmap_pars_fragment:oy,morphinstance_vertex:ay,morphcolor_vertex:ly,morphnormal_vertex:cy,morphtarget_pars_vertex:hy,morphtarget_vertex:uy,normal_fragment_begin:fy,normal_fragment_maps:dy,normal_pars_fragment:py,normal_pars_vertex:my,normal_vertex:gy,normalmap_pars_fragment:xy,clearcoat_normal_fragment_begin:yy,clearcoat_normal_fragment_maps:vy,clearcoat_pars_fragment:_y,iridescence_pars_fragment:by,opaque_fragment:My,packing:Sy,premultiplied_alpha_fragment:wy,project_vertex:Ey,dithering_fragment:Ty,dithering_pars_fragment:Ay,roughnessmap_fragment:Cy,roughnessmap_pars_fragment:Py,shadowmap_pars_fragment:Iy,shadowmap_pars_vertex:Ry,shadowmap_vertex:Ly,shadowmask_pars_fragment:Ny,skinbase_vertex:Dy,skinning_pars_vertex:Oy,skinning_vertex:Fy,skinnormal_vertex:Uy,specularmap_fragment:ky,specularmap_pars_fragment:By,tonemapping_fragment:zy,tonemapping_pars_fragment:Vy,transmission_fragment:Hy,transmission_pars_fragment:Gy,uv_pars_fragment:Xy,uv_pars_vertex:Wy,uv_vertex:Yy,worldpos_vertex:$y,background_vert:qy,background_frag:Zy,backgroundCube_vert:Jy,backgroundCube_frag:jy,cube_vert:Ky,cube_frag:Qy,depth_vert:tv,depth_frag:ev,distance_vert:nv,distance_frag:iv,equirect_vert:sv,equirect_frag:rv,linedashed_vert:ov,linedashed_frag:av,meshbasic_vert:lv,meshbasic_frag:cv,meshlambert_vert:hv,meshlambert_frag:uv,meshmatcap_vert:fv,meshmatcap_frag:dv,meshnormal_vert:pv,meshnormal_frag:mv,meshphong_vert:gv,meshphong_frag:xv,meshphysical_vert:yv,meshphysical_frag:vv,meshtoon_vert:_v,meshtoon_frag:bv,points_vert:Mv,points_frag:Sv,shadow_vert:wv,shadow_frag:Ev,sprite_vert:Tv,sprite_frag:Av},Ft={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new Q},probesMax:{value:new Q},probesResolution:{value:new Q}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},ui={basic:{uniforms:hn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:hn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new ee(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:hn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:hn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:hn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new ee(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:hn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:hn([Ft.points,Ft.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:hn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:hn([Ft.common,Ft.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:hn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:hn([Ft.sprite,Ft.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:hn([Ft.common,Ft.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:hn([Ft.lights,Ft.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};ui.physical={uniforms:hn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};mc={r:0,b:0,g:0},Cv=new Te,Up=new se;Up.set(-1,0,0,0,1,0,0,0,1);Cr=4,Dv=6,Ov=20,Fv=256,jo=new _r,mp=new ee,uu=null,fu=0,du=0,pu=!1,Uv=new Q,Ps=new Q,xc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,o={}){let{size:c=256,position:l=Uv}=o;uu=this._renderer.getRenderTarget(),fu=this._renderer.getActiveCubeFace(),du=this._renderer.getActiveMipmapLevel(),pu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(c);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,i,s,a,l),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(uu,fu,du),this._renderer.xr.enabled=pu,t.scissorTest=!1,Ar(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ji||t.mapping===Ts?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),uu=this._renderer.getRenderTarget(),fu=this._renderer.getActiveCubeFace(),du=this._renderer.getActiveMipmapLevel(),pu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:jn,format:kn,colorSpace:mo,depthBuffer:!1},s=gp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gp(t,e,i);let{_lodMax:o}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=kv(o)),this._blurMaterial=zv(o,t,e),this._ggxMaterial=Bv(o,t,e)}return s}_compileMaterial(t){let e=new ye(new De,t);this._renderer.compile(e,jo)}_sceneToCubeUV(t,e,i,s,o){let a=new ln(90,1,e,i),f=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],m=this._renderer,p=m.autoClear,x=m.toneMapping;m.getClearColor(mp),m.toneMapping=qn,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(s),m.clearDepth(),m.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ye(new Gi,new Cn({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1})));let M=this._backgroundBox,v=M.material,_=!1,C=t.background;C?C.isColor&&(v.color.copy(C),t.background=null,_=!0):(v.color.copy(mp),_=!0);for(let P=0;P<6;P++){let w=P%3;w===0?(a.up.set(0,f[P],0),a.position.set(o.x,o.y,o.z),a.lookAt(o.x+d[P],o.y,o.z)):w===1?(a.up.set(0,0,f[P]),a.position.set(o.x,o.y,o.z),a.lookAt(o.x,o.y+d[P],o.z)):(a.up.set(0,f[P],0),a.position.set(o.x,o.y,o.z),a.lookAt(o.x,o.y,o.z+d[P]));let N=this._cubeSize;Ar(s,w*N,P>2?N:0,N,N),m.setRenderTarget(s),_&&m.render(M,a),m.render(t,a)}m.toneMapping=x,m.autoClear=p,t.background=C}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===ji||t.mapping===Ts;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=yp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xp());let o=s?this._cubemapMaterial:this._equirectMaterial,c=this._lodMeshes[0];c.material=o;let l=o.uniforms;l.envMap.value=t;let a=this._cubeSize;Ar(e,0,0,3*a,2*a),i.setRenderTarget(e),i.render(c,jo)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let o=1;o<s;o++)this._applyGGXFilter(t,o-1,o);e.autoClear=i}_applyGGXFilter(t,e,i){let s=this._renderer,o=this._pingPongRenderTarget,c=this._ggxMaterial,l=this._lodMeshes[i];l.material=c;let a=c.uniforms,f=i/(this._lodMeshes.length-1),d=e/(this._lodMeshes.length-1),m=Math.sqrt(f*f-d*d),p=f*1.25,x=m*p,{_lodMax:y}=this,M=this._sizeLods[i],v=3*M*(i>y-Cr?i-y+Cr:0),_=4*(this._cubeSize-M);a.envMap.value=t.texture,a.roughness.value=x,a.mipInt.value=y-e,Ar(o,v,_,3*M,2*M),s.setRenderTarget(o),s.render(l,jo),a.envMap.value=o.texture,a.roughness.value=0,a.mipInt.value=y-i,Ar(t,v,_,3*M,2*M),s.setRenderTarget(t),s.render(l,jo)}_blur(t,e,i,s){let o=this._pingPongRenderTarget,c=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,o,e,i,c),this._blurPass(o,t,i,i,c)}_blurPass(t,e,i,s,o){let c=this._renderer,l=this._blurMaterial,a=this._lodMeshes[s];a.material=l;let f=l.uniforms;f.envMap.value=t.texture,f.sigma.value=o,f.mipInt.value=this._lodMax-i;let d=this._sizeLods[s],m=3*d*(s>this._lodMax-Cr?s-this._lodMax+Cr:0),p=4*(this._cubeSize-d);Ar(e,m,p,3*d,2*d),c.setRenderTarget(e),c.render(a,jo)}};yc=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Eo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gi(5,5,5),o=new Pn({name:"CubemapFromEquirect",uniforms:Cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gn,blending:ci});o.uniforms.tEquirect.value=e;let c=new ye(s,o),l=e.minFilter;return e.minFilter===Ki&&(e.minFilter=sn),new El(1,10,this).update(t,c),e.minFilter=l,c.geometry.dispose(),c.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let o=t.getRenderTarget();for(let c=0;c<6;c++)t.setRenderTarget(this,c),t.clear(e,i,s);t.setRenderTarget(o)}};qv={[Vh]:"LINEAR_TONE_MAPPING",[Hh]:"REINHARD_TONE_MAPPING",[Gh]:"CINEON_TONE_MAPPING",[Xh]:"ACES_FILMIC_TONE_MAPPING",[Yh]:"AGX_TONE_MAPPING",[$h]:"NEUTRAL_TONE_MAPPING",[Wh]:"CUSTOM_TONE_MAPPING"};kp=new pn,xu=new Hi(1,1),Bp=new vo,zp=new rl,Vp=new Eo,vp=[],_p=[],bp=new Float32Array(16),Mp=new Float32Array(9),Sp=new Float32Array(4);yu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=m_(e.type)}},vu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=O_(e.type)}},_u=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let o=0,c=s.length;o!==c;++o){let l=s[o];l.setValue(t,e[l.id],i)}}},mu=/(\w+)(\])?(\[|\.)?/g;Pr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let c=0;c<i;++c){let l=t.getActiveUniform(e,c),a=t.getUniformLocation(e,l.name);F_(l,a,this)}let s=[],o=[];for(let c of this.seq)c.type===t.SAMPLER_2D_SHADOW||c.type===t.SAMPLER_CUBE_SHADOW||c.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(c):o.push(c);s.length>0&&(this.seq=s.concat(o))}setValue(t,e,i,s){let o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,c=e.length;o!==c;++o){let l=e[o],a=i[l.id];a.needsUpdate!==!1&&l.setValue(t,a.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,o=t.length;s!==o;++s){let c=t[s];c.id in e&&i.push(c)}return i}};U_=37297,k_=0;Tp=new se;H_={[Vh]:"Linear",[Hh]:"Reinhard",[Gh]:"Cineon",[Xh]:"ACESFilmic",[Yh]:"AgX",[$h]:"Neutral",[Wh]:"Custom"};gc=new Q;q_=/^[ \t]*#include +<([\w\d./]+)>/gm;Z_=new Map;j_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Q_={[Ho]:"SHADOWMAP_TYPE_PCF",[Sr]:"SHADOWMAP_TYPE_VSM"};eb={[ji]:"ENVMAP_TYPE_CUBE",[Ts]:"ENVMAP_TYPE_CUBE",[Go]:"ENVMAP_TYPE_CUBE_UV"};ib={[Ts]:"ENVMAP_MODE_REFRACTION"};rb={[zh]:"ENVMAP_BLENDING_MULTIPLY",[Xd]:"ENVMAP_BLENDING_MIX",[Wd]:"ENVMAP_BLENDING_ADD"};cb=0,Mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Su(t),e.set(t,i)),i}},Su=class{constructor(t){this.id=cb++,this.code=t,this.usedTimes=0}};xb=0;bb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mb=`uniform sampler2D shadow_pass;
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
}`,Sb=[new Q(1,0,0),new Q(-1,0,0),new Q(0,1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1)],wb=[new Q(0,-1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,-1,0),new Q(0,-1,0)],Op=new Te,Ko=new Q,gu=new Q;Pb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ib=`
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

}`,wu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ao(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Pn({vertexShader:Pb,fragmentShader:Ib,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ye(new Lo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eu=class extends Yn{constructor(t,e){super();let i=this,s=null,o=1,c=null,l="local-floor",a=1,f=null,d=null,m=null,p=null,x=null,y=null,M=typeof XRWebGLBinding<"u",v=new wu,_={},C=e.getContextAttributes(),P=null,w=null,N=[],A=[],I=new Gt,E=null,O=null,k=new ln;k.viewport=new Fe;let D=new ln;D.viewport=new Fe;let H=[k,D],G=new Tl,z=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(lt){let mt=N[lt];return mt===void 0&&(mt=new mr,N[lt]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(lt){let mt=N[lt];return mt===void 0&&(mt=new mr,N[lt]=mt),mt.getGripSpace()},this.getHand=function(lt){let mt=N[lt];return mt===void 0&&(mt=new mr,N[lt]=mt),mt.getHandSpace()};function $(lt){let mt=A.indexOf(lt.inputSource);if(mt===-1)return;let Ut=N[mt];Ut!==void 0&&(Ut.update(lt.inputSource,lt.frame,f||c),Ut.dispatchEvent({type:lt.type,data:lt.inputSource}))}function K(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",ot);for(let lt=0;lt<N.length;lt++){let mt=A[lt];mt!==null&&(A[lt]=null,N[lt].disconnect(mt))}z=null,W=null,v.reset();for(let lt in _)delete _[lt];if(t.setRenderTarget(P),x=null,p=null,m=null,s=null,w=null,Xt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(I.width,I.height,!1),O!==null){let lt=O.camera;lt.fov=O.fov,lt.zoom=O.zoom,lt.updateProjectionMatrix(),O=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(lt){o=lt,i.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(lt){l=lt,i.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||c},this.setReferenceSpace=function(lt){f=lt},this.getBaseLayer=function(){return p!==null?p:x},this.getBinding=function(){return m===null&&M&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(lt){if(s=lt,s!==null){if(P=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",K),s.addEventListener("inputsourceschange",ot),C.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(I),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ut=null,Kt=null,Dt=null;C.depth&&(Dt=C.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ut=C.stencil?Qi:ai,Kt=C.stencil?Tr:Zn);let ae={colorFormat:e.RGBA8,depthFormat:Dt,scaleFactor:o};m=this.getBinding(),p=m.createProjectionLayer(ae),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),w=new _n(p.textureWidth,p.textureHeight,{format:kn,type:bn,depthTexture:new Hi(p.textureWidth,p.textureHeight,Kt,void 0,void 0,void 0,void 0,void 0,void 0,Ut),stencilBuffer:C.stencil,colorSpace:t.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Ut={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:o};x=new XRWebGLLayer(s,e,Ut),s.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),w=new _n(x.framebufferWidth,x.framebufferHeight,{format:kn,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(a),f=null,c=await s.requestReferenceSpace(l),Xt.setContext(s),Xt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function ot(lt){for(let mt=0;mt<lt.removed.length;mt++){let Ut=lt.removed[mt],Kt=A.indexOf(Ut);Kt>=0&&(A[Kt]=null,N[Kt].disconnect(Ut))}for(let mt=0;mt<lt.added.length;mt++){let Ut=lt.added[mt],Kt=A.indexOf(Ut);if(Kt===-1){for(let ae=0;ae<N.length;ae++)if(ae>=A.length){A.push(Ut),Kt=ae;break}else if(A[ae]===null){A[ae]=Ut,Kt=ae;break}if(Kt===-1)break}let Dt=N[Kt];Dt&&Dt.connect(Ut)}}let j=new Q,st=new Q;function rt(lt,mt,Ut){j.setFromMatrixPosition(mt.matrixWorld),st.setFromMatrixPosition(Ut.matrixWorld);let Kt=j.distanceTo(st),Dt=mt.projectionMatrix.elements,ae=Ut.projectionMatrix.elements,ke=Dt[14]/(Dt[10]-1),le=Dt[14]/(Dt[10]+1),fe=(Dt[9]+1)/Dt[5],Me=(Dt[9]-1)/Dt[5],ce=(Dt[8]-1)/Dt[0],Pe=(ae[8]+1)/ae[0],ze=ke*ce,en=ke*Pe,Ce=Kt/(-ce+Pe),Oe=Ce*-ce;if(mt.matrixWorld.decompose(lt.position,lt.quaternion,lt.scale),lt.translateX(Oe),lt.translateZ(Ce),lt.matrixWorld.compose(lt.position,lt.quaternion,lt.scale),lt.matrixWorldInverse.copy(lt.matrixWorld).invert(),Dt[10]===-1)lt.projectionMatrix.copy(mt.projectionMatrix),lt.projectionMatrixInverse.copy(mt.projectionMatrixInverse);else{let et=ke+Ce,We=le+Ce,ve=ze-Oe,X=en+(Kt-Oe),L=fe*le/We*et,it=Me*le/We*et;lt.projectionMatrix.makePerspective(ve,X,L,it,et,We),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert()}}function Tt(lt,mt){mt===null?lt.matrixWorld.copy(lt.matrix):lt.matrixWorld.multiplyMatrices(mt.matrixWorld,lt.matrix),lt.matrixWorldInverse.copy(lt.matrixWorld).invert()}this.updateCamera=function(lt){if(s===null)return;let mt=lt.near,Ut=lt.far;v.texture!==null&&(v.depthNear>0&&(mt=v.depthNear),v.depthFar>0&&(Ut=v.depthFar)),G.near=D.near=k.near=mt,G.far=D.far=k.far=Ut,(z!==G.near||W!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),z=G.near,W=G.far),G.layers.mask=lt.layers.mask|6,k.layers.mask=G.layers.mask&-5,D.layers.mask=G.layers.mask&-3;let Kt=lt.parent,Dt=G.cameras;Tt(G,Kt);for(let ae=0;ae<Dt.length;ae++)Tt(Dt[ae],Kt);Dt.length===2?rt(G,k,D):G.projectionMatrix.copy(k.projectionMatrix),O===null&&lt.isPerspectiveCamera&&(O={camera:lt,fov:lt.fov,zoom:lt.zoom}),Nt(lt,G,Kt)};function Nt(lt,mt,Ut){Ut===null?lt.matrix.copy(mt.matrixWorld):(lt.matrix.copy(Ut.matrixWorld),lt.matrix.invert(),lt.matrix.multiply(mt.matrixWorld)),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.updateMatrixWorld(!0),lt.projectionMatrix.copy(mt.projectionMatrix),lt.projectionMatrixInverse.copy(mt.projectionMatrixInverse),lt.isPerspectiveCamera&&(lt.fov=fr*2*Math.atan(1/lt.projectionMatrix.elements[5]),lt.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(p===null&&x===null))return a},this.setFoveation=function(lt){a=lt,p!==null&&(p.fixedFoveation=lt),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=lt)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(G)},this.getCameraTexture=function(lt){return _[lt]};let wt=null;function Vt(lt,mt){if(d=mt.getViewerPose(f||c),y=mt,d!==null){let Ut=d.views;x!==null&&(t.setRenderTargetFramebuffer(w,x.framebuffer),t.setRenderTarget(w));let Kt=!1;Ut.length!==G.cameras.length&&(G.cameras.length=0,Kt=!0);for(let le=0;le<Ut.length;le++){let fe=Ut[le],Me=null;if(x!==null)Me=x.getViewport(fe);else{let Pe=m.getViewSubImage(p,fe);Me=Pe.viewport,le===0&&(t.setRenderTargetTextures(w,Pe.colorTexture,Pe.depthStencilTexture),t.setRenderTarget(w))}let ce=H[le];ce===void 0&&(ce=new ln,ce.layers.enable(le),ce.viewport=new Fe,H[le]=ce),ce.matrix.fromArray(fe.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(fe.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(Me.x,Me.y,Me.width,Me.height),le===0&&(G.matrix.copy(ce.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Kt===!0&&G.cameras.push(ce)}let Dt=s.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){m=i.getBinding();let le=m.getDepthInformation(Ut[0]);le&&le.isValid&&le.texture&&v.init(le,s.renderState)}if(Dt&&Dt.includes("camera-access")&&M){t.state.unbindTexture(),m=i.getBinding();for(let le=0;le<Ut.length;le++){let fe=Ut[le].camera;if(fe){let Me=_[fe];Me||(Me=new Ao,_[fe]=Me);let ce=m.getCameraImage(fe);Me.sourceTexture=ce}}}}for(let Ut=0;Ut<N.length;Ut++){let Kt=A[Ut],Dt=N[Ut];Kt!==null&&Dt!==void 0&&Dt.update(Kt,mt,f||c)}wt&&wt(lt,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),y=null}let Xt=new Fp;Xt.setAnimationLoop(Vt),this.setAnimationLoop=function(lt){wt=lt},this.dispose=function(){}}},Rb=new Te,Hp=new se;Hp.set(-1,0,0,0,1,0,0,0,1);Db=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hi=null;vc=class{constructor(t={}){let{canvas:e=np(),context:i=null,depth:s=!0,stencil:o=!1,alpha:c=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:f=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:p=!1,outputBufferType:x=bn}=t;this.isWebGLRenderer=!0;let y;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=i.getContextAttributes().alpha}else y=c;let M=x,v=new Set([Ol,Dl,Nl]),_=new Set([bn,Zn,Er,Tr,Rl,Ll]),C=new Uint32Array(4),P=new Int32Array(4),w=new Q,N=null,A=null,I=[],E=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,D=!1,H=null,G=null,z=null,W=null;this._outputColorSpace=dn;let $=0,K=0,ot=null,j=-1,st=null,rt=new Fe,Tt=new Fe,Nt=null,wt=new ee(0),Vt=0,Xt=e.width,lt=e.height,mt=1,Ut=null,Kt=null,Dt=new Fe(0,0,Xt,lt),ae=new Fe(0,0,Xt,lt),ke=!1,le=new xr,fe=!1,Me=!1,ce=new Te,Pe=new Q,ze=new Fe,en={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function Oe(){return ot===null?mt:1}let et=i;function We(b,T){return e.getContext(b,T)}let ve,X,L,it,ct,ft,At,Pt,pt,_t,Rt,kt,Lt,It,Ht,$t,ne,tt,Ct,xt,Y,Ot,bt;try{let b={alpha:!0,depth:s,stencil:o,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:f,powerPreference:d,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",_e,!1),e.addEventListener("webglcontextrestored",me,!1),e.addEventListener("webglcontextcreationerror",Ve,!1),et===null){let T="webgl2";if(et=We(T,b),et===null)throw We(T)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}zt()}catch(b){throw e.removeEventListener("webglcontextlost",_e,!1),e.removeEventListener("webglcontextrestored",me,!1),e.removeEventListener("webglcontextcreationerror",Ve,!1),jt("WebGLRenderer: "+b.message),b}function zt(){ve=new Hv(et),ve.init(),Y=new Cb(et,ve),X=new Lv(et,ve,t,Y),L=new Tb(et,ve),X.reversedDepthBuffer&&p&&L.buffers.depth.setReversed(!0),G=et.createFramebuffer(),z=et.createFramebuffer(),W=et.createFramebuffer(),it=new Wv(et),ct=new fb,ft=new Ab(et,ve,L,ct,X,Y,it),At=new Vv(k),Pt=new $g(et),Ot=new Iv(et,Pt),pt=new Gv(et,Pt,it,Ot),_t=new $v(et,pt,Pt,Ot,it),tt=new Yv(et,X,ft),Ht=new Nv(ct),Rt=new ub(k,At,ve,X,Ot,Ht),kt=new Lb(k,ct),Lt=new pb,It=new _b(ve),ne=new Pv(k,At,L,_t,y,a),$t=new Eb(k,_t,X),bt=new Nb(et,it,X,L),Ct=new Rv(et,ve,it),xt=new Xv(et,ve,it),it.programs=Rt.programs,k.capabilities=X,k.extensions=ve,k.properties=ct,k.renderLists=Lt,k.shadowMap=$t,k.state=L,k.info=it}M!==bn&&(O=new Zv(M,e.width,e.height,l,s,o));let Bt=new Eu(k,et);this.xr=Bt,this.getContext=function(){return et},this.getContextAttributes=function(){return et.getContextAttributes()},this.forceContextLoss=function(){let b=ve.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=ve.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(b){b!==void 0&&(mt=b,this.setSize(Xt,lt,!1))},this.getSize=function(b){return b.set(Xt,lt)},this.setSize=function(b,T,V=!0){if(Bt.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}Xt=b,lt=T,e.width=Math.floor(b*mt),e.height=Math.floor(T*mt),V===!0&&(e.style.width=b+"px",e.style.height=T+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,b,T)},this.getDrawingBufferSize=function(b){return b.set(Xt*mt,lt*mt).floor()},this.setDrawingBufferSize=function(b,T,V){Xt=b,lt=T,mt=V,e.width=Math.floor(b*V),e.height=Math.floor(T*V),this.setViewport(0,0,b,T)},this.setEffects=function(b){if(M===bn){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let T=0;T<b.length;T++)if(b[T].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(rt)},this.getViewport=function(b){return b.copy(Dt)},this.setViewport=function(b,T,V,B){b.isVector4?Dt.set(b.x,b.y,b.z,b.w):Dt.set(b,T,V,B),L.viewport(rt.copy(Dt).multiplyScalar(mt).round())},this.getScissor=function(b){return b.copy(ae)},this.setScissor=function(b,T,V,B){b.isVector4?ae.set(b.x,b.y,b.z,b.w):ae.set(b,T,V,B),L.scissor(Tt.copy(ae).multiplyScalar(mt).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(b){L.setScissorTest(ke=b)},this.setOpaqueSort=function(b){Ut=b},this.setTransparentSort=function(b){Kt=b},this.getClearColor=function(b){return b.copy(ne.getClearColor())},this.setClearColor=function(){ne.setClearColor(...arguments)},this.getClearAlpha=function(){return ne.getClearAlpha()},this.setClearAlpha=function(){ne.setClearAlpha(...arguments)},this.clear=function(b=!0,T=!0,V=!0){let B=0;if(b){let F=!1;if(ot!==null){let J=ot.texture.format;F=v.has(J)}if(F){let J=ot.texture.type,ut=_.has(J),vt=ne.getClearColor(),ht=ne.getClearAlpha(),at=vt.r,dt=vt.g,St=vt.b;ut?(C[0]=at,C[1]=dt,C[2]=St,C[3]=ht,et.clearBufferuiv(et.COLOR,0,C)):(P[0]=at,P[1]=dt,P[2]=St,P[3]=ht,et.clearBufferiv(et.COLOR,0,P))}else B|=et.COLOR_BUFFER_BIT}T&&(B|=et.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(B|=et.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&et.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),H=b},this.dispose=function(){e.removeEventListener("webglcontextlost",_e,!1),e.removeEventListener("webglcontextrestored",me,!1),e.removeEventListener("webglcontextcreationerror",Ve,!1),ne.dispose(),Lt.dispose(),It.dispose(),ct.dispose(),At.dispose(),_t.dispose(),Ot.dispose(),bt.dispose(),Rt.dispose(),Bt.dispose(),Bt.removeEventListener("sessionstart",os),Bt.removeEventListener("sessionend",Ds),Nn.stop()};function _e(b){b.preventDefault(),yo("WebGLRenderer: Context Lost."),D=!0}function me(){yo("WebGLRenderer: Context Restored."),D=!1;let b=it.autoReset,T=$t.enabled,V=$t.autoUpdate,B=$t.needsUpdate,F=$t.type;zt(),it.autoReset=b,$t.enabled=T,$t.autoUpdate=V,$t.needsUpdate=B,$t.type=F}function Ve(b){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function yn(b){let T=b.target;T.removeEventListener("dispose",yn),ss(T)}function ss(b){fi(b),ct.remove(b)}function fi(b){let T=ct.get(b).programs;T!==void 0&&(T.forEach(function(V){Rt.releaseProgram(V)}),b.isShaderMaterial&&Rt.releaseShaderCache(b))}this.renderBufferDirect=function(b,T,V,B,F,J){T===null&&(T=en);let ut=F.isMesh&&F.matrixWorld.determinantAffine()<0,vt=Kn(b,T,V,B,F);L.setMaterial(B,ut);let ht=V.index,at=1;if(B.wireframe===!0){if(ht=pt.getWireframeAttribute(V),ht===void 0)return;at=2}let dt=V.drawRange,St=V.attributes.position,Et=dt.start*at,Wt=(dt.start+dt.count)*at;J!==null&&(Et=Math.max(Et,J.start*at),Wt=Math.min(Wt,(J.start+J.count)*at)),ht!==null?(Et=Math.max(Et,0),Wt=Math.min(Wt,ht.count)):St!=null&&(Et=Math.max(Et,0),Wt=Math.min(Wt,St.count));let re=Wt-Et;if(re<0||re===1/0)return;Ot.setup(F,B,vt,V,ht);let ge,r=Ct;if(ht!==null&&(ge=Pt.get(ht),r=xt,r.setIndex(ge)),F.isMesh)B.wireframe===!0?(L.setLineWidth(B.wireframeLinewidth*Oe()),r.setMode(et.LINES)):r.setMode(et.TRIANGLES);else if(F.isLine){let h=B.linewidth;h===void 0&&(h=1),L.setLineWidth(h*Oe()),F.isLineSegments?r.setMode(et.LINES):F.isLineLoop?r.setMode(et.LINE_LOOP):r.setMode(et.LINE_STRIP)}else F.isPoints?r.setMode(et.POINTS):F.isSprite&&r.setMode(et.TRIANGLES);if(F.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))r.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let h=F._multiDrawStarts,u=F._multiDrawCounts,g=F._multiDrawCount,S=ht?Pt.get(ht).bytesPerElement:1,R=ct.get(B).currentProgram.getUniforms();for(let U=0;U<g;U++)R.setValue(et,"_gl_DrawID",U),r.render(h[U]/S,u[U])}else if(F.isInstancedMesh)r.renderInstances(Et,re,F.count);else if(V.isInstancedBufferGeometry){let h=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,u=Math.min(V.instanceCount,h);r.renderInstances(Et,re,u)}else r.render(Et,re)};function rs(b,T,V,B){H!==null&&b.isNodeMaterial&&H.setObject(B,b),fe===!0&&Ht.setState(b,V,!1),b.transparent===!0&&b.side===cn&&b.forceSinglePass===!1?(b.side=gn,b.needsUpdate=!0,Pi(b,T,B),b.side=Ji,b.needsUpdate=!0,Pi(b,T,B),b.side=cn):Pi(b,T,B)}this.compile=function(b,T,V=null){V===null&&(V=b),H!==null&&H.renderStart(b,T,V),A=It.get(V),A.init(T),E.push(A),V.traverseVisible(function(F){F.isLight&&F.layers.test(T.layers)&&(A.pushLight(F),F.castShadow&&A.pushShadow(F))}),b!==V&&b.traverseVisible(function(F){F.isLight&&F.layers.test(T.layers)&&(A.pushLight(F),F.castShadow&&A.pushShadow(F))}),A.setupLights(),H!==null&&H.updateLights(A.state.lightsArray),Me=this.localClippingEnabled,fe=Ht.init(this.clippingPlanes,Me),fe===!0&&Ht.setGlobalState(this.clippingPlanes,T),H!==null&&$t.render(A.state.shadowsArray,V,T);let B=new Set;return b.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let J=F.material;if(J)if(Array.isArray(J))for(let ut=0;ut<J.length;ut++){let vt=J[ut];rs(vt,V,T,F),B.add(vt)}else rs(J,V,T,F),B.add(J)}),A=E.pop(),H!==null&&H.renderEnd(),B},this.compileAsync=function(b,T,V=null){let B=this.compile(b,T,V);return new Promise(F=>{function J(){if(B.forEach(function(ut){let ht=ct.get(ut).currentProgram;(ht===void 0||ht.isReady())&&B.delete(ut)}),B.size===0){F(b);return}setTimeout(J,10)}ve.get("KHR_parallel_shader_compile")!==null?J():setTimeout(J,10)})};let Ai=null;function Ln(b){Ai&&Ai(b)}function os(){Nn.stop()}function Ds(){Nn.start()}let Nn=new Fp;Nn.setAnimationLoop(Ln),typeof self<"u"&&Nn.setContext(self),this.setAnimationLoop=function(b){Ai=b,Bt.setAnimationLoop(b),b===null?Nn.stop():Nn.start()},Bt.addEventListener("sessionstart",os),Bt.addEventListener("sessionend",Ds),this.render=function(b,T){if(T!==void 0&&T.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;H!==null&&H.renderStart(b,T);let V=Bt.enabled===!0&&Bt.isPresenting===!0,B=O!==null&&(ot===null||V)&&O.begin(k,ot);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),T.parent===null&&T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),Bt.enabled===!0&&Bt.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(Bt.cameraAutoUpdate===!0&&Bt.updateCamera(T),T=Bt.getCamera()),b.isScene===!0&&b.onBeforeRender(k,b,T,ot),A=It.get(b,E.length),A.init(T),A.state.textureUnits=ft.getTextureUnits(),E.push(A),ce.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),le.setFromProjectionMatrix(ce,Wn,T.reversedDepth),Me=this.localClippingEnabled,fe=Ht.init(this.clippingPlanes,Me),N=Lt.get(b,I.length),N.init(),I.push(N),Bt.enabled===!0&&Bt.isPresenting===!0){let ut=k.xr.getDepthSensingMesh();ut!==null&&as(ut,T,-1/0,k.sortObjects)}as(b,T,0,k.sortObjects),N.finish(),H!==null&&H.updateLights(A.state.lightsArray),k.sortObjects===!0&&N.sort(Ut,Kt),Ce=Bt.enabled===!1||Bt.isPresenting===!1||Bt.hasDepthSensing()===!1,Ce&&ne.addToRenderList(N,b),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),fe===!0&&Ht.beginShadows();let F=A.state.shadowsArray;if($t.render(F,b,T),fe===!0&&Ht.endShadows(),(B&&O.hasRenderPass())===!1){let ut=N.opaque,vt=N.transmissive;if(A.setupLights(),T.isArrayCamera){let ht=T.cameras;if(vt.length>0)for(let at=0,dt=ht.length;at<dt;at++){let St=ht[at];zn(ut,vt,b,St)}Ce&&ne.render(b);for(let at=0,dt=ht.length;at<dt;at++){let St=ht[at];Ci(N,b,St,St.viewport)}}else vt.length>0&&zn(ut,vt,b,T),Ce&&ne.render(b),Ci(N,b,T)}ot!==null&&K===0&&(ft.updateMultisampleRenderTarget(ot),ft.updateRenderTargetMipmap(ot)),B&&O.end(k),b.isScene===!0&&b.onAfterRender(k,b,T),Ot.resetDefaultState(),j=-1,st=null,E.pop(),E.length>0?(A=E[E.length-1],ft.setTextureUnits(A.state.textureUnits),fe===!0&&Ht.setGlobalState(k.clippingPlanes,A.state.camera)):A=null,I.pop(),I.length>0?N=I[I.length-1]:N=null,H!==null&&H.renderEnd()};function as(b,T,V,B){if(b.visible===!1)return;if(b.layers.test(T.layers)){if(b.isGroup)V=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(T);else if(b.isLightProbeGrid)A.pushLightProbeGrid(b);else if(b.isLight)A.pushLight(b),b.castShadow&&A.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||b.intersectsFrustum(le)){B&&ze.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ce);let ut=_t.update(b),vt=b.material;vt.visible&&N.push(b,ut,vt,V,ze.z,null,T)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||b.intersectsFrustum(le))){let ut=_t.update(b),vt=b.material;if(B&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ze.copy(b.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),ze.copy(ut.boundingSphere.center)),ze.applyMatrix4(b.matrixWorld).applyMatrix4(ce)),Array.isArray(vt)){let ht=ut.groups;for(let at=0,dt=ht.length;at<dt;at++){let St=ht[at],Et=vt[St.materialIndex];Et&&Et.visible&&N.push(b,ut,Et,V,ze.z,St,T)}}else vt.visible&&N.push(b,ut,vt,V,ze.z,null,T)}}let J=b.children;for(let ut=0,vt=J.length;ut<vt;ut++)as(J[ut],T,V,B)}function Ci(b,T,V,B){let{opaque:F,transmissive:J,transparent:ut}=b;A.setupLightsView(V),fe===!0&&Ht.setGlobalState(k.clippingPlanes,V),B&&L.viewport(rt.copy(B)),F.length>0&&un(F,T,V),J.length>0&&un(J,T,V),ut.length>0&&un(ut,T,V),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function zn(b,T,V,B){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[B.id]===void 0){let Et=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[B.id]=new _n(1,1,{generateMipmaps:!0,type:Et?jn:bn,minFilter:Ki,samples:Math.max(4,X.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let J=A.state.transmissionRenderTarget[B.id],ut=B.viewport||rt;J.setSize(ut.z*k.transmissionResolutionScale,ut.w*k.transmissionResolutionScale);let vt=k.getRenderTarget(),ht=k.getActiveCubeFace(),at=k.getActiveMipmapLevel();k.setRenderTarget(J),k.getClearColor(wt),Vt=k.getClearAlpha(),Vt<1&&k.setClearColor(16777215,.5),k.clear(),Ce&&ne.render(V);let dt=k.toneMapping;k.toneMapping=qn;let St=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),A.setupLightsView(B),fe===!0&&Ht.setGlobalState(k.clippingPlanes,B),un(b,V,B),ft.updateMultisampleRenderTarget(J),ft.updateRenderTargetMipmap(J),ve.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let Wt=0,re=T.length;Wt<re;Wt++){let ge=T[Wt],{object:r,geometry:h,material:u,group:g}=ge;if(u.side===cn&&r.layers.test(B.layers)){let S=u.side;u.side=gn,u.needsUpdate=!0,Os(r,V,B,h,u,g),u.side=S,u.needsUpdate=!0,Et=!0}}Et===!0&&(ft.updateMultisampleRenderTarget(J),ft.updateRenderTargetMipmap(J))}k.setRenderTarget(vt,ht,at),k.setClearColor(wt,Vt),St!==void 0&&(B.viewport=St),k.toneMapping=dt}function un(b,T,V){let B=T.isScene===!0?T.overrideMaterial:null;for(let F=0,J=b.length;F<J;F++){let ut=b[F],{object:vt,geometry:ht,group:at}=ut,dt=ut.material;dt.allowOverride===!0&&B!==null&&(dt=B),vt.layers.test(V.layers)&&Os(vt,T,V,ht,dt,at)}}function Os(b,T,V,B,F,J){H!==null&&F.isNodeMaterial&&H.setObject(b,F),b.onBeforeRender(k,T,V,B,F,J),b.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),F.onBeforeRender(k,T,V,B,b,J),F.transparent===!0&&F.side===cn&&F.forceSinglePass===!1?(F.side=gn,F.needsUpdate=!0,k.renderBufferDirect(V,T,B,F,b,J),F.side=Ji,F.needsUpdate=!0,k.renderBufferDirect(V,T,B,F,b,J),F.side=cn):k.renderBufferDirect(V,T,B,F,b,J),b.onAfterRender(k,T,V,B,F,J)}function Pi(b,T,V){T.isScene!==!0&&(T=en);let B=ct.get(b),F=A.state.lights,J=A.state.shadowsArray,ut=F.state.version,vt=Rt.getParameters(b,F.state,J,T,V,A.state.lightProbeGridArray),ht=Rt.getProgramCacheKey(vt),at=B.programs;B.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?T.environment:null,B.fog=T.fog;let dt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;B.envMap=At.get(b.envMap||B.environment,dt),B.envMapRotation=B.environment!==null&&b.envMap===null?T.environmentRotation:b.envMapRotation,at===void 0&&(b.addEventListener("dispose",yn),at=new Map,B.programs=at);let St=at.get(ht);if(St!==void 0){if(B.currentProgram===St&&B.lightsStateVersion===ut)return ls(b,vt),St}else vt.uniforms=Rt.getUniforms(b),H!==null&&b.isNodeMaterial&&H.build(b,V,vt),b.onBeforeCompile(vt,k),St=Rt.acquireProgram(vt,ht),at.set(ht,St),B.uniforms=vt.uniforms;let Et=B.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Et.clippingPlanes=Ht.uniform),ls(b,vt),B.needsLights=Fs(b),B.lightsStateVersion=ut,B.needsLights&&(Et.ambientLightColor.value=F.state.ambient,Et.lightProbe.value=F.state.probe,Et.sunLights.value=F.state.sun,Et.sunLightShadows.value=F.state.sunShadow,Et.directionalLights.value=F.state.directional,Et.directionalLightShadows.value=F.state.directionalShadow,Et.spotLights.value=F.state.spot,Et.spotLightShadows.value=F.state.spotShadow,Et.rectAreaLights.value=F.state.rectArea,Et.ltc_1.value=F.state.rectAreaLTC1,Et.ltc_2.value=F.state.rectAreaLTC2,Et.pointLights.value=F.state.point,Et.pointLightShadows.value=F.state.pointShadow,Et.hemisphereLights.value=F.state.hemi,Et.sunShadowMatrix.value=F.state.sunShadowMatrix,Et.sunShadowCascade.value=F.state.sunShadowCascade,Et.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Et.spotLightMatrix.value=F.state.spotLightMatrix,Et.spotLightMap.value=F.state.spotLightMap,Et.pointShadowMatrix.value=F.state.pointShadowMatrix),B.lightProbeGrid=A.state.lightProbeGridArray.length>0,B.currentProgram=St,B.uniformsList=null,St}function Se(b){if(b.uniformsList===null){let T=b.currentProgram.getUniforms();b.uniformsList=Pr.seqWithValue(T.seq,b.uniforms)}return b.uniformsList}function ls(b,T){let V=ct.get(b);V.outputColorSpace=T.outputColorSpace,V.batching=T.batching,V.batchingColor=T.batchingColor,V.instancing=T.instancing,V.instancingColor=T.instancingColor,V.instancingMorph=T.instancingMorph,V.skinning=T.skinning,V.morphTargets=T.morphTargets,V.morphNormals=T.morphNormals,V.morphColors=T.morphColors,V.morphTargetsCount=T.morphTargetsCount,V.numClippingPlanes=T.numClippingPlanes,V.numIntersection=T.numClipIntersection,V.vertexAlphas=T.vertexAlphas,V.vertexTangents=T.vertexTangents,V.toneMapping=T.toneMapping}function Ii(b,T){if(b.length===0)return null;if(b.length===1)return b[0].texture!==null?b[0]:null;w.setFromMatrixPosition(T.matrixWorld);for(let V=0,B=b.length;V<B;V++){let F=b[V];if(F.texture!==null&&F.boundingBox.containsPoint(w))return F}return null}function Kn(b,T,V,B,F){T.isScene!==!0&&(T=en),ft.resetTextureUnits();let J=T.fog,ut=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?T.environment:null,vt=ot===null?k.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:pe.workingColorSpace,ht=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,at=At.get(B.envMap||ut,ht),dt=B.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,St=!!V.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Et=!!V.morphAttributes.position,Wt=!!V.morphAttributes.normal,re=!!V.morphAttributes.color,ge=qn;B.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(ge=k.toneMapping);let r=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,h=r!==void 0?r.length:0,u=ct.get(B),g=A.state.lights;if(fe===!0&&(Me===!0||b!==st)){let Mt=b===st&&B.id===j;Ht.setState(B,b,Mt)}let S=!1;B.version===u.__version?(u.needsLights&&u.lightsStateVersion!==g.state.version||u.outputColorSpace!==vt||F.isBatchedMesh&&u.batching===!1||!F.isBatchedMesh&&u.batching===!0||F.isBatchedMesh&&u.batchingColor===!0&&F._colorsTexture===null||F.isBatchedMesh&&u.batchingColor===!1&&F._colorsTexture!==null||F.isInstancedMesh&&u.instancing===!1||!F.isInstancedMesh&&u.instancing===!0||F.isSkinnedMesh&&u.skinning===!1||!F.isSkinnedMesh&&u.skinning===!0||F.isInstancedMesh&&u.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&u.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&u.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&u.instancingMorph===!1&&F.morphTexture!==null||u.envMap!==at||B.fog===!0&&u.fog!==J||u.numClippingPlanes!==void 0&&(u.numClippingPlanes!==Ht.numPlanes||u.numIntersection!==Ht.numIntersection)||u.vertexAlphas!==dt||u.vertexTangents!==St||u.morphTargets!==Et||u.morphNormals!==Wt||u.morphColors!==re||u.toneMapping!==ge||u.morphTargetsCount!==h||!!u.lightProbeGrid!=A.state.lightProbeGridArray.length>0)&&(S=!0):(S=!0,u.__version=B.version);let R=u.currentProgram;S===!0&&(R=Pi(B,T,F),H&&B.isNodeMaterial&&H.onUpdateProgram(B,R,u));let U=!1,q=!1,Z=!1,nt=R.getUniforms(),yt=u.uniforms;if(L.useProgram(R.program)&&(U=!0,q=!0,Z=!0),B.id!==j&&(j=B.id,q=!0),u.needsLights){let Mt=Ii(A.state.lightProbeGridArray,F);u.lightProbeGrid!==Mt&&(u.lightProbeGrid=Mt,q=!0)}if(U||st!==b){L.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),nt.setValue(et,"projectionMatrix",b.projectionMatrix),nt.setValue(et,"viewMatrix",b.matrixWorldInverse);let Yt=nt.map.cameraPosition;Yt!==void 0&&Yt.setValue(et,Pe.setFromMatrixPosition(b.matrixWorld)),X.logarithmicDepthBuffer&&nt.setValue(et,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&nt.setValue(et,"isOrthographic",b.isOrthographicCamera===!0),st!==b&&(st=b,q=!0,Z=!0)}if(u.needsLights&&(g.state.sunShadowMap.length>0&&nt.setValue(et,"sunShadowMap",g.state.sunShadowMap,ft),g.state.directionalShadowMap.length>0&&nt.setValue(et,"directionalShadowMap",g.state.directionalShadowMap,ft),g.state.spotShadowMap.length>0&&nt.setValue(et,"spotShadowMap",g.state.spotShadowMap,ft),g.state.pointShadowMap.length>0&&nt.setValue(et,"pointShadowMap",g.state.pointShadowMap,ft)),F.isSkinnedMesh){nt.setOptional(et,F,"bindMatrix"),nt.setOptional(et,F,"bindMatrixInverse");let Mt=F.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),nt.setValue(et,"boneTexture",Mt.boneTexture,ft))}F.isBatchedMesh&&(nt.setOptional(et,F,"batchingTexture"),nt.setValue(et,"batchingTexture",F._matricesTexture,ft),nt.setOptional(et,F,"batchingIdTexture"),nt.setValue(et,"batchingIdTexture",F._indirectTexture,ft),nt.setOptional(et,F,"batchingColorTexture"),F._colorsTexture!==null&&nt.setValue(et,"batchingColorTexture",F._colorsTexture,ft));let gt=V.morphAttributes;if((gt.position!==void 0||gt.normal!==void 0||gt.color!==void 0)&&tt.update(F,V,R),(q||u.receiveShadow!==F.receiveShadow)&&(u.receiveShadow=F.receiveShadow,nt.setValue(et,"receiveShadow",F.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&T.environment!==null&&(yt.envMapIntensity.value=T.environmentIntensity),yt.dfgLUT!==void 0&&(yt.dfgLUT.value=Ob()),q){if(nt.setValue(et,"toneMappingExposure",k.toneMappingExposure),u.needsLights&&Nr(yt,Z),J&&B.fog===!0&&kt.refreshFogUniforms(yt,J),kt.refreshMaterialUniforms(yt,B,mt,lt,A.state.transmissionRenderTarget[b.id]),u.needsLights&&u.lightProbeGrid){let Mt=u.lightProbeGrid;yt.probesSH.value=Mt.texture,yt.probesMin.value.copy(Mt.boundingBox.min),yt.probesMax.value.copy(Mt.boundingBox.max),yt.probesResolution.value.copy(Mt.resolution)}Pr.upload(et,Se(u),yt,ft)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Pr.upload(et,Se(u),yt,ft),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&nt.setValue(et,"center",F.center),nt.setValue(et,"modelViewMatrix",F.modelViewMatrix),nt.setValue(et,"normalMatrix",F.normalMatrix),nt.setValue(et,"modelMatrix",F.matrixWorld),B.uniformsGroups!==void 0){let Mt=B.uniformsGroups;for(let Yt=0,ie=Mt.length;Yt<ie;Yt++){let he=Mt[Yt];bt.update(he,R),bt.bind(he,R)}}return R}function Nr(b,T){b.ambientLightColor.needsUpdate=T,b.lightProbe.needsUpdate=T,b.sunLights.needsUpdate=T,b.sunLightShadows.needsUpdate=T,b.directionalLights.needsUpdate=T,b.directionalLightShadows.needsUpdate=T,b.pointLights.needsUpdate=T,b.pointLightShadows.needsUpdate=T,b.spotLights.needsUpdate=T,b.spotLightShadows.needsUpdate=T,b.rectAreaLights.needsUpdate=T,b.hemisphereLights.needsUpdate=T}function Fs(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(b,T,V){let B=ct.get(b);B.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),ct.get(b.texture).__webglTexture=T,ct.get(b.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:V,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,T){let V=ct.get(b);V.__webglFramebuffer=T,V.__useDefaultFramebuffer=T===void 0},this.setRenderTarget=function(b,T=0,V=0){ot=b,$=T,K=V;let B=null,F=!1,J=!1;if(b){let vt=ct.get(b);if(vt.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(et.FRAMEBUFFER,vt.__webglFramebuffer),rt.copy(b.viewport),Tt.copy(b.scissor),Nt=b.scissorTest,L.viewport(rt),L.scissor(Tt),L.setScissorTest(Nt),j=-1;return}else if(vt.__webglFramebuffer===void 0)ft.setupRenderTarget(b);else if(vt.__hasExternalTextures)ft.rebindTextures(b,ct.get(b.texture).__webglTexture,ct.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let dt=b.depthTexture;if(vt.__boundDepthTexture!==dt){if(dt!==null&&ct.has(dt)&&(b.width!==dt.image.width||b.height!==dt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ft.setupDepthRenderbuffer(b)}}let ht=b.texture;(ht.isData3DTexture||ht.isDataArrayTexture||ht.isCompressedArrayTexture)&&(J=!0);let at=ct.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(at[T])?B=at[T][V]:B=at[T],F=!0):b.samples>0&&ft.useMultisampledRTT(b)===!1?B=ct.get(b).__webglMultisampledFramebuffer:Array.isArray(at)?B=at[V]:B=at,rt.copy(b.viewport),Tt.copy(b.scissor),Nt=b.scissorTest}else rt.copy(Dt).multiplyScalar(mt).floor(),Tt.copy(ae).multiplyScalar(mt).floor(),Nt=ke;if(V!==0&&(B=G),L.bindFramebuffer(et.FRAMEBUFFER,B)&&L.drawBuffers(b,B),L.viewport(rt),L.scissor(Tt),L.setScissorTest(Nt),F){let vt=ct.get(b.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_CUBE_MAP_POSITIVE_X+T,vt.__webglTexture,V)}else if(J){let vt=T;for(let ht=0;ht<b.textures.length;ht++){let at=ct.get(b.textures[ht]);et.framebufferTextureLayer(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0+ht,at.__webglTexture,V,vt)}}else if(b!==null&&V!==0){let vt=ct.get(b.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,vt.__webglTexture,V)}j=-1};function cs(b){let T=ct.get(b);return(T.__readFormat!==b.format||T.__readType!==b.type)&&(T.__readFormat=b.format,T.__readType=b.type,T.__formatReadable=X.textureFormatReadable(b.format),T.__typeReadable=X.textureTypeReadable(b.type)),T}this.readRenderTargetPixels=function(b,T,V,B,F,J,ut,vt=0){if(!(b&&b.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ht=ct.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ut!==void 0&&(ht=ht[ut]),ht){L.bindFramebuffer(et.FRAMEBUFFER,ht);try{let at=b.textures[vt],dt=at.format,St=at.type;b.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+vt);let Et=cs(at);if(Et.__formatReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Et.__typeReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}T>=0&&T<=b.width-B&&V>=0&&V<=b.height-F&&et.readPixels(T,V,B,F,Y.convert(dt),Y.convert(St),J)}finally{let at=ot!==null?ct.get(ot).__webglFramebuffer:null;L.bindFramebuffer(et.FRAMEBUFFER,at)}}},this.readRenderTargetPixelsAsync=async function(b,T,V,B,F,J,ut,vt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ht=ct.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ut!==void 0&&(ht=ht[ut]),ht)if(T>=0&&T<=b.width-B&&V>=0&&V<=b.height-F){L.bindFramebuffer(et.FRAMEBUFFER,ht);let at=b.textures[vt],dt=at.format,St=at.type;b.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+vt);let Et=cs(at);if(Et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Wt=et.createBuffer();et.bindBuffer(et.PIXEL_PACK_BUFFER,Wt),et.bufferData(et.PIXEL_PACK_BUFFER,J.byteLength,et.STREAM_READ),et.readPixels(T,V,B,F,Y.convert(dt),Y.convert(St),0),et.bindBuffer(et.PIXEL_PACK_BUFFER,null);let re=ot!==null?ct.get(ot).__webglFramebuffer:null;L.bindFramebuffer(et.FRAMEBUFFER,re);let ge=et.fenceSync(et.SYNC_GPU_COMMANDS_COMPLETE,0);return et.flush(),await sp(et,ge,4),et.bindBuffer(et.PIXEL_PACK_BUFFER,Wt),et.getBufferSubData(et.PIXEL_PACK_BUFFER,0,J),et.bindBuffer(et.PIXEL_PACK_BUFFER,null),et.deleteBuffer(Wt),et.deleteSync(ge),J}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,T=null,V=0){let B=Math.pow(2,-V),F=Math.floor(b.image.width*B),J=Math.floor(b.image.height*B),ut=T!==null?T.x:0,vt=T!==null?T.y:0;ft.setTexture2D(b,0),et.copyTexSubImage2D(et.TEXTURE_2D,V,0,0,ut,vt,F,J),L.unbindTexture()},this.copyTextureToTexture=function(b,T,V=null,B=null,F=0,J=0){let ut,vt,ht,at,dt,St,Et,Wt,re,ge=b.isCompressedTexture?b.mipmaps[J]:b.image;if(V!==null)ut=V.max.x-V.min.x,vt=V.max.y-V.min.y,ht=V.isBox3?V.max.z-V.min.z:1,at=V.min.x,dt=V.min.y,St=V.isBox3?V.min.z:0;else{let yt=Math.pow(2,-F);ut=Math.floor(ge.width*yt),vt=Math.floor(ge.height*yt),b.isDataArrayTexture?ht=ge.depth:b.isData3DTexture?ht=Math.floor(ge.depth*yt):ht=1,at=0,dt=0,St=0}B!==null?(Et=B.x,Wt=B.y,re=B.z):(Et=0,Wt=0,re=0);let r=Y.convert(T.format),h=Y.convert(T.type),u;T.isData3DTexture?(ft.setTexture3D(T,0),u=et.TEXTURE_3D):T.isDataArrayTexture||T.isCompressedArrayTexture?(ft.setTexture2DArray(T,0),u=et.TEXTURE_2D_ARRAY):(ft.setTexture2D(T,0),u=et.TEXTURE_2D),L.activeTexture(et.TEXTURE0),L.pixelStorei(et.UNPACK_FLIP_Y_WEBGL,T.flipY),L.pixelStorei(et.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),L.pixelStorei(et.UNPACK_ALIGNMENT,T.unpackAlignment);let g=L.getParameter(et.UNPACK_ROW_LENGTH),S=L.getParameter(et.UNPACK_IMAGE_HEIGHT),R=L.getParameter(et.UNPACK_SKIP_PIXELS),U=L.getParameter(et.UNPACK_SKIP_ROWS),q=L.getParameter(et.UNPACK_SKIP_IMAGES);L.pixelStorei(et.UNPACK_ROW_LENGTH,ge.width),L.pixelStorei(et.UNPACK_IMAGE_HEIGHT,ge.height),L.pixelStorei(et.UNPACK_SKIP_PIXELS,at),L.pixelStorei(et.UNPACK_SKIP_ROWS,dt),L.pixelStorei(et.UNPACK_SKIP_IMAGES,St);let Z=b.isDataArrayTexture||b.isData3DTexture,nt=T.isDataArrayTexture||T.isData3DTexture;if(b.isDepthTexture){let yt=ct.get(b),gt=ct.get(T),Mt=ct.get(yt.__renderTarget),Yt=ct.get(gt.__renderTarget);L.bindFramebuffer(et.READ_FRAMEBUFFER,Mt.__webglFramebuffer),L.bindFramebuffer(et.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let ie=0;ie<ht;ie++)Z&&(et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,ct.get(b).__webglTexture,F,St+ie),et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,ct.get(T).__webglTexture,J,re+ie)),et.blitFramebuffer(at,dt,ut,vt,Et,Wt,ut,vt,et.DEPTH_BUFFER_BIT,et.NEAREST);L.bindFramebuffer(et.READ_FRAMEBUFFER,null),L.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else if(F!==0||b.isRenderTargetTexture||ct.has(b)){let yt=ct.get(b),gt=ct.get(T);L.bindFramebuffer(et.READ_FRAMEBUFFER,z),L.bindFramebuffer(et.DRAW_FRAMEBUFFER,W);for(let Mt=0;Mt<ht;Mt++)Z?et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,yt.__webglTexture,F,St+Mt):et.framebufferTexture2D(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,yt.__webglTexture,F),nt?et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,gt.__webglTexture,J,re+Mt):et.framebufferTexture2D(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,gt.__webglTexture,J),F!==0?et.blitFramebuffer(at,dt,ut,vt,Et,Wt,ut,vt,et.COLOR_BUFFER_BIT,et.NEAREST):nt?et.copyTexSubImage3D(u,J,Et,Wt,re+Mt,at,dt,ut,vt):et.copyTexSubImage2D(u,J,Et,Wt,at,dt,ut,vt);L.bindFramebuffer(et.READ_FRAMEBUFFER,null),L.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else nt?b.isDataTexture||b.isData3DTexture?et.texSubImage3D(u,J,Et,Wt,re,ut,vt,ht,r,h,ge.data):T.isCompressedArrayTexture?et.compressedTexSubImage3D(u,J,Et,Wt,re,ut,vt,ht,r,ge.data):et.texSubImage3D(u,J,Et,Wt,re,ut,vt,ht,r,h,ge):b.isDataTexture?et.texSubImage2D(et.TEXTURE_2D,J,Et,Wt,ut,vt,r,h,ge.data):b.isCompressedTexture?et.compressedTexSubImage2D(et.TEXTURE_2D,J,Et,Wt,ge.width,ge.height,r,ge.data):et.texSubImage2D(et.TEXTURE_2D,J,Et,Wt,ut,vt,r,h,ge);L.pixelStorei(et.UNPACK_ROW_LENGTH,g),L.pixelStorei(et.UNPACK_IMAGE_HEIGHT,S),L.pixelStorei(et.UNPACK_SKIP_PIXELS,R),L.pixelStorei(et.UNPACK_SKIP_ROWS,U),L.pixelStorei(et.UNPACK_SKIP_IMAGES,q),J===0&&T.generateMipmaps&&et.generateMipmap(u),L.unbindTexture()},this.initRenderTarget=function(b){ct.get(b).__webglFramebuffer===void 0&&ft.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?ft.setTextureCube(b,0):b.isData3DTexture?ft.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?ft.setTexture2DArray(b,0):ft.setTexture2D(b,0),L.unbindTexture()},this.resetState=function(){$=0,K=0,ot=null,L.reset(),Ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}}});function Mc(n,t){let e=0;for(let i of t)mi(n,i)&&(e+=Ye(i)>0?1:-1);return e>0}function Tu(n){let t=Gp(n);return Ub(t)}function Gp(n,t=n.ops.filter(e=>e.kind!=="chamfer")){let e=n.stock.top;t=t.filter(p=>p.enabled!==!1);let i=t.filter(p=>p.kind==="cutout"),s=i.some(p=>!p.inner)?Dn(i.flatMap(p=>p.region)):[[[n.stock.minX,n.stock.minY],[n.stock.maxX,n.stock.minY],[n.stock.maxX,n.stock.maxY],[n.stock.minX,n.stock.maxY]]],o=new Map;for(let p of t){let x=p.kind==="pocket"?p.region:p.kind==="inside"?p.zBottom>0?ei(p.loops,xe(p.loops,-p.tool.diameter)):p.loops:null;if(!x?.length)continue;let y=Math.max(0,p.zBottom);o.set(y,[...o.get(y)||[],...x])}let c=[...o.keys()].sort((p,x)=>p-x),l=[],a=[];for(let p of c){let x=Dn(o.get(p)),y=Ge(ua(ei(x,a),s),.01);p>0&&y.length&&l.push({z:p,region:y}),a=Dn([...a,...x])}let f=Dn(i.filter(p=>p.inner).flatMap(p=>p.region)),d=f.length?Dn([...o.values()].flat().filter(p=>Mc(p[0],f))):[],m=Ge(Dn([...ei(s,a),...ei(f,d)]),.01);return l.push({z:e,region:m}),l}function Ub(n){let t=o=>{for(let c of n)if(Mc(o,c.region))return c.z;return 0},e=[],i=[],s=(o,c,l)=>(e.push(o,c,l),e.length/3-1);for(let o of n)for(let[c,...l]of On(o.region)){let a=y=>y.map(([M,v])=>new Gt(M,v)),f=a(c),d=l.map(a),m=Ro.triangulateShape(f,d),p=[...f,...d.flat()],x=e.length/3;for(let y of p)e.push(y.x,y.y,o.z);for(let y of m)i.push(x+y[0],x+y[1],x+y[2]);for(let y of[c,...l])for(let M=0;M<y.length;M++){let v=y[M],_=y[(M+1)%y.length],C=_[0]-v[0],P=_[1]-v[1],w=Math.hypot(C,P);if(w<1e-9)continue;let N=(v[0]+_[0])/2,A=(v[1]+_[1])/2,I=P/w*.05,E=-C/w*.05,O=Mc([N+I,A+E],o.region)?[N-I,A-E]:[N+I,A+E],k=t(O);if(k>=o.z-1e-6)continue;let D=s(v[0],v[1],o.z),H=s(_[0],_[1],o.z),G=s(_[0],_[1],k),z=s(v[0],v[1],k);i.push(D,H,G,D,G,z)}}return{positions:Float32Array.from(e),indices:Uint32Array.from(i)}}var Au=Qt(()=>{ta();Vs()});function Bn(n,t,e){let i=Math.max(1,Math.ceil((n-t)/e-1e-6));return Array.from({length:i},(s,o)=>n-(o+1)*(n-t)/i)}function Rs(n,t,e,i,s,o,c){let l=[...t.breaks(e,i),i];if(c)for(let f of c.edges(e,i))l.push(f);l.sort((f,d)=>f-d);let a=e;for(let f of l){if(f-a<1e-9)continue;let d=(a+f)/2,m=c&&c.inside(d)?c.top:-1/0,[p,x]=t.at(a),y=Math.max(s(a),m),M=n.at;M&&(Math.abs(M.z-y)>1e-6||Math.abs(M.x-p)>1e-6||Math.abs(M.y-x)>1e-6)&&n.feed(p,x,y,o);let[v,_]=t.at(f);n.feed(v,_,Math.max(s(f),m),o),a=f}}function Vb(n,t){if(!(t>0)||!(n.length>0))return 0;let e=0,i=0,s=0,o=n.p;for(let c=0;c<o.length;c++){let[l,a]=o[c],[f,d]=o[(c+1)%o.length],m=l*d-f*a;e+=m,i+=(l+f)*m,s+=(a+d)*m}if(Math.abs(e)<1e-12)return 0;i/=3*e,s/=3*e;for(let[c,l]of o)if(Math.hypot(c-i,l-s)>=t/2)return 0;return n.length/(2*Math.PI)}function Hb(n,t){let e=Math.tan(t.rampAngle*Math.PI/180);if(t.packsChips||!(t.plunge>0)||!(t.feed>0))return e;let i=Vb(n,t.toolR);if(!i)return e;let s=t.accel>0?Math.min(t.feed,Math.sqrt(t.accel*i)*60):t.feed;return Math.max(e,Math.min(t.plunge,t.feed)/s)}function ea(n,t,e,i,s,o,c){let l=Math.tan(o.rampAngle*Math.PI/180),a=t.length<1?l:Hb(t,o),f=a>l*1.001,d=Math.max(0,(i-s)/a);if(t.length<1||d<1e-6||a>1){let[x,y]=t.at(e),M=f?Bn(i,s,o.stepdown):[s];for(let v of M)n.feed(x,y,c&&c.inside(e)?Math.max(v,c.top):v,f?Math.min(o.plunge,o.feed):o.plunge),Rs(n,t,e,e+t.length,()=>v,o.feed,c);return e}let m=f?Math.max(1,Math.min(o.feed,Math.round(o.plunge*Math.sqrt(1+a*a)/a))):Math.min(o.feed,o.plunge*2),p=e+d;return Rs(n,t,e,p,x=>i-(x-e)/d*(i-s),m,c),Rs(n,t,p,p+t.length,()=>s,o.feed,c),p}function Gb(n,t,e,i){let s=[];for(let o=t,c=0;c<500;o+=e,c++){let l=ni(Ge(xe(n,-o,i),.001),.005);if(!l.length)break;s.push(l)}return s}function Xb(n){let t=n.map((s,o)=>s.map(c=>({loop:c,depth:o,kids:[]})));for(let s=1;s<t.length;s++)for(let o of t[s])(t[s-1].find(l=>mi(o.loop[0],l.loop)&&Math.sign(Ye(l.loop))===Math.sign(Ye(o.loop)))||t[s-1].find(l=>mi(o.loop[0],l.loop))||t[0][0]).kids.push(o);let e=[],i=s=>{if(!s.kids.length){e.push([s.loop]);return}for(let o of s.kids)i(o);e[e.length-1].push(s.loop)};for(let s of t[0]||[])Ye(s.loop)>0&&i(s);for(let s of t[0]||[])Ye(s.loop)<=0&&!t[0].some(o=>o.kids.includes(s))&&i(s);return e}function Rr(n,t){let e=0;for(let i of t)mi(n,i)&&(e+=Ye(i)>0?1:-1);return e>0}function Wb(n,t,e){let i=Math.max(2,Math.ceil(Math.hypot(t[0]-n[0],t[1]-n[1])/.2));for(let s=1;s<i;s++){let o=s/i;if(!Rr([n[0]+(t[0]-n[0])*o,n[1]+(t[1]-n[1])*o],e))return!1}return!0}function Sc(n,t,e,i,s,o,c,l=null,a=null){let f=Math.min(i.stepover,e*.95),d=Gb(t,e+c,f,c>=.2?.05:void 0);if(!d.length)return;let m=xe(t,-(e+c)+.01),p=Xb(d),x=s;for(let y of Bn(s,o,i.stepdown)){for(let M of p){let v=new Rn(M[0]),[_,C]=v.at(0);n.goTo(_,C,Math.max(x,a?a(_,C):x)),n.feed(_,C,x,i.plunge);let P=ea(n,v,0,x,y,i);for(let w=1;w<M.length;w++){let N=v.at(P),A=new Rn(M[w]),I=A.nearest(N);if(!Wb(N,A.at(I),m)){[_,C]=A.at(I);let E=n.travel?Math.max(x+1,Math.min(l??1/0,n.travel({x:N[0],y:N[1]},{x:_,y:C}))):l??x+1;n.rapid(N[0],N[1],E),n.rapid(_,C,E);let O=Math.max(x,a?a(_,C):x)+1;E>O&&n.rapid(_,C,O),n.feed(_,C,y,i.plunge)}Rs(n,A,I,I+A.length,()=>y,i.feed),v=A,P=I}}x=y}n.retract()}function Wp(n,t,e,i,s,o,c){let l=ni(Ge(xe(t,-e),.001),.005);for(let a of l){let f=new Rn(a),[d,m]=f.at(0);n.goTo(d,m,s);for(let p of Bn(s,o,c))n.feed(d,m,p,i.plunge),Rs(n,f,0,f.length,()=>p,i.feed*.9);n.retract()}}function Yb(n,t,e,i,s,o,c,l){let a=e?xe(e,-(i-.05)):null,f=e?xe(e,-(i+.05)):null,d=m=>!e||Rr(m,a)&&!Rr(m,f);for(let m of ni(Ge(xe(t,-(i+.02)),.001),.005)){let p=new Rn(m),x=Math.max(8,Math.ceil(p.length/.5)),y=Array.from({length:x},(_,C)=>d(p.at(C/x*p.length)));if(!y.some(Boolean))continue;let M=y.every(Boolean),v=M?0:y.indexOf(!1);for(let _=0;_<x;_++){let C=(v+_)%x;if(!y[C]||!M&&y[(C-1+x)%x])continue;let P=C;for(;P-C<x-1&&y[(P+1)%x];)P++;let w=C/x*p.length,N=M?w+p.length:(P+1)/x*p.length,[A,I]=p.at(w);if(n.goTo(A,I,Math.max(o,l(A,I))),n.feed(A,I,c,s.plunge),Rs(n,p,w,N,()=>c,s.feed*.9),n.retract(),M)break}}}function $b(n,t,e){for(let i of t)for(let s of Is(i.loops.map(o=>[o]),n.at).map(o=>o[0])){let o=new Rn(s.slice().reverse()),c=Math.max(8,Math.ceil(o.length/.25)),l=Array.from({length:c},(d,m)=>{let p=o.at(m/c*o.length);return!Rr(p,i.bad)&&(!i.keep||Rr(p,i.keep))});if(!l.some(Boolean))continue;let a=l.every(Boolean),f=a?0:l.indexOf(!1);for(let d=0;d<c;d++){let m=(f+d)%c;if(!l[m]||!a&&l[(m-1+c)%c])continue;let p=m;for(;p-m<c-1&&l[(p+1)%c];)p++;let x=m/c*o.length,y=a?x+o.length:p/c*o.length;if(!a&&y-x<.5)continue;let[M,v]=o.at(x);for(let _ of Bn(i.z,i.z-i.depth,Math.max(e.stepdown,i.depth/2)))a?(!n.at||Math.hypot(n.at.x-M,n.at.y-v)>1e-6)&&n.goTo(M,v,i.z):n.goTo(M,v,i.z),n.feed(M,v,_,e.plunge),Rs(n,o,x,y,()=>_,e.feed),a||n.retract();if(n.retract(),a)break}}}function qb(n,t,e,i,s,o,c){let l=Ge(ei(t,xe(xe(t,-i),i)),.01);if(!l.length)return;let a=xe(l,e+.5);for(let f of ni(Ge(xe(t,-e),.001),.005)){let d=new Rn(f),m=Math.max(8,Math.ceil(d.length/.25)),p=Array.from({length:m},(y,M)=>a.some(v=>mi(d.at(M/m*d.length),v)));if(p.every(Boolean)){Wp(n,t,e,s,o,c,s.stepdown);return}let x=p.indexOf(!1);for(let y=0;y<m;y++){let M=(x+y)%m;if(!p[M]||p[(M-1+m)%m])continue;let v=M;for(;p[(v+1)%m]&&v-M<m;)v++;let _=M/m*d.length,C=(v+1)/m*d.length,[P,w]=d.at(_);n.goTo(P,w,o);let N=!0;for(let A of Bn(o,c,s.stepdown)){let I=[...d.breaks(_,C),C],E=N?I:[...I.slice(0,-1).reverse(),_],[O,k]=d.at(N?_:C);n.feed(O,k,A,s.plunge);for(let D of E){let[H,G]=d.at(D);n.feed(H,G,A,s.feed)}N=!N}n.retract()}}}function Zb(n,t,e,i,s,o){let c=Math.min(i.stepover,e*1.6),l=t.minX-e-2,a=t.maxX+e+2;for(let f of Bn(s,o,i.stepdown)){let d=t.minY+e*.6;n.goTo(l,d,s),n.feed(l,d,f,i.plunge);let m=1;for(;n.feed(m>0?a:l,d,f,i.feed),!(d>=t.maxY-e*.6-1e-6);)d=Math.min(d+c,t.maxY-e*.6),n.feed(m>0?a:l,d,f,i.feed),m=-m}n.retract()}function Jb(n,t,e,i){let s=t.thread,o=t.tool.cut??t.tool.diameter,c=Math.max(0,(s.major-o)/2),l=s.pitch,a=s.hand==="left"?-1:1,f=72,d=t.centers.slice();for(;d.length;){let m=n.at||d[0],p=0;d.forEach((y,M)=>{Math.hypot(y.x-m.x,y.y-m.y)<Math.hypot(d[p].x-m.x,d[p].y-m.y)&&(p=M)});let[x]=d.splice(p,1);n.goTo(x.x,x.y,t.zTop);for(let y of Xp[i]||Xp.balanced){let M=c*y;n.feed(x.x,x.y,t.zTop,e.plunge),n.feed(x.x,x.y,s.zLow,e.plunge);let v=s.zLow;for(let I=1;I<=f/2;I++){let E=Math.PI+Math.PI*I/(f/2);v=s.zLow+l/4*(I/(f/2)),n.feed(x.x+M/2+M/2*Math.cos(E),x.y+a*(M/2)*Math.sin(E),v,e.feed)}let _=(s.zHigh-v)/l,C=Math.max(1,Math.ceil(_*f)),P=0;for(let I=1;I<=C;I++)P=2*Math.PI*_*I/C,n.feed(x.x+M*Math.cos(P),x.y+a*M*Math.sin(P),v+l*P/(2*Math.PI),e.feed);let w=v+l*_,N=x.x+M/2*Math.cos(P),A=x.y+a*(M/2)*Math.sin(P);for(let I=1;I<=f/2;I++){let E=P+Math.PI*I/(f/2);n.feed(N+M/2*Math.cos(E),A+a*(M/2)*Math.sin(E),Math.min(t.zTop,w+l/4*(I/(f/2))),e.feed)}}n.feed(x.x,x.y,t.zTop,e.feed),n.retract()}}function jb(n,t,e,i,s,o){let c=t.slice();for(;c.length;){let l=n.at||c[0],a=0;c.forEach((x,y)=>{Math.hypot(x.x-l.x,x.y-l.y)<Math.hypot(c[a].x-l.x,c[a].y-l.y)&&(a=y)});let[f]=c.splice(a,1),d=Math.max(0,f.d/2-e),m=Math.max(1,Math.ceil((s-o)/i.stepdown-1e-6)),p=Math.max(12,Math.ceil(2*Math.PI*d/.05));n.goTo(f.x,f.y,s),n.feed(f.x,f.y,s,i.plunge),n.feed(f.x+d,f.y,s,i.feed);for(let x=1;x<=(m+1)*p;x++){let y=2*Math.PI*x/p,M=Math.max(o,s-(s-o)*x/(m*p));n.feed(f.x+d*Math.cos(y),f.y+d*Math.sin(y),M,i.feed)}n.feed(f.x,f.y,o,i.feed),n.retract()}}function Kb(n,t,e,i,s,o){let c=Math.max(.5,o*1.5);for(let l of t){n.goTo(l.x,l.y,i);let a=i;for(;a>s+1e-6;){let f=Math.max(s,a-c);a<i&&n.rapid(l.x,l.y,a+.5),n.feed(l.x,l.y,f,e.plunge),n.rapid(l.x,l.y,i+1),a=f}n.retract()}}function Yp(n,t,e,i,s=null){let o=s?s.length:Math.max(0,Math.round(t.tabs.count));if(!t.tabs.enabled||!o)return null;let c=t.tabs.length??gi(t.material).length,l=2*e+c,a=Array.from({length:o},(d,m)=>{let p=s?s[m]:(m+.5)/o*n;return[p-l/2,p+l/2]}),f=n;return{top:i+(t.tabs.height??gi(t.material).height),inside:d=>{let m=(d%f+f)%f;return a.some(([p,x])=>m>p&&m<x)},edges:(d,m)=>{let p=[];for(let x=Math.floor(d/f);x*f<=m;x++)for(let[y,M]of a)for(let v of[y,M]){let _=x*f+v;_>d&&_<m&&p.push(_)}return p}}}function $p(n,t){let e=[];for(let i of n){let s=new Rn(i);for(let o=0;o<t;o++)e.push(s.at((o+.5)/t*s.length))}return e}function qp(n,t,e,i){return!t||!t.length?null:t.map(s=>n.project(s)).filter(s=>s.dist<=i).map(s=>s.at).sort((s,o)=>s-o)}function Qb(n,t,e,i,s,o,c,l){let a=[{off:e+l,fd:i}];l>0&&a.push({off:e,fd:{...i,feed:Math.round(i.feed*.9)},finish:!0});let f=Math.max(0,Math.round(c.tabs.count));for(let d of a)for(let m of On(t).map(p=>p[0])){let p=ni(Ge(xe([m],d.off),.001),.005).filter(y=>Ye(y)>0),x=l>0&&!d.finish&&c.tabs.enabled&&f?$p(ni(Ge(xe([m],e),.001),.005).filter(y=>Ye(y)>0).map(y=>y.slice().reverse()),f):null;for(let y of p){let M=new Rn(y.slice().reverse()),v=Yp(M.length,c,e,0,qp(M,x,f,l+.05)),[_,C]=M.at(0);n.goTo(_,C,s),n.feed(_,C,s,i.plunge);let P=0,w=s,N=d.finish?Bn(s,o,Math.max(i.stepdown,Math.min(6*e,s-o))):Bn(s,o,i.stepdown);for(let A of N)P=ea(n,M,P,w,A,d.fd,v),w=A;n.retract()}}}function tM(n,t,e,i,s,o,c,l,a){let f={...c,tabs:{...c.tabs,enabled:!!a}},d=[{off:e+l,fd:i}];l>0&&d.push({off:e,fd:{...i,feed:Math.round(i.feed*.9)},finish:!0});let m=new Set,p=Math.max(0,Math.round(f.tabs.count));for(let x of d)for(let y of Is(t.map(M=>[Ye(M)<0?M.slice().reverse():M]),n.at).map(M=>M[0])){let M=ni(Ge(xe([y],-x.off),.001),.005).filter(_=>Ye(_)>0);!x.finish&&M.length&&m.add(y);let v=l>0&&!x.finish&&f.tabs.enabled&&p?$p(ni(Ge(xe([y],-e),.001),.005).filter(_=>Ye(_)>0),p):null;for(let _ of M){let C=new Rn(_),P=Yp(C.length,f,e,0,qp(C,v,p,l+.05)),[w,N]=C.at(0);n.goTo(w,N,s),n.feed(w,N,s,i.plunge);let A=0,I=s,E=x.finish&&m.has(y)?Bn(s,o,Math.max(i.stepdown,Math.min(6*e,s-o))):Bn(s,o,i.stepdown);for(let O of E)A=ea(n,C,A,I,O,x.fd,P),I=O;n.retract()}}}function eM(n,t,e,i,s){let o=t.slice();for(;o.length;){let c=n.at||{x:o[0].pts[0][0],y:o[0].pts[0][1]},l=0,a=!1,f=1/0;o.forEach((p,x)=>{let y=p.pts[0],M=p.pts[p.pts.length-1],v=Math.hypot(y[0]-c.x,y[1]-c.y),_=p.closed?1/0:Math.hypot(M[0]-c.x,M[1]-c.y);Math.min(v,_)<f&&(f=Math.min(v,_),l=x,a=_<v)});let[d]=o.splice(l,1),m=a?d.pts.slice().reverse():d.pts;if(d.closed){let p=new Rn(m[0][0]===m.at(-1)[0]&&m[0][1]===m.at(-1)[1]?m.slice(0,-1):m),[x,y]=p.at(0);n.goTo(x,y,i),n.feed(x,y,i,e.plunge);let M=0,v=i;for(let _ of Bn(i,s,e.stepdown))M=ea(n,p,M,v,_,e),v=_}else{let p=m;n.goTo(p[0][0],p[0][1],i);for(let x of Bn(i,s,e.stepdown)){n.feed(p[0][0],p[0][1],x,e.plunge);for(let[y,M]of p.slice(1))n.feed(y,M,x,e.feed);p=p.slice().reverse()}}n.retract()}}function nM(n,t,e,i,s){for(let o of Is(t.map(c=>[c]),n.at).map(c=>c[0])){let c=new Rn(o),[l,a]=c.at(0);n.goTo(l,a,i),n.feed(l,a,i,e.plunge),ea(n,c,0,i,s,e),n.retract()}}function iM(n,t,e){let i=t.diameter/2,s=n.cell,o=t.kind==="ball",c=s*Math.SQRT1_2,l=Math.ceil((i+c)/s),a=w=>o?i-Math.sqrt(Math.max(0,i*i-w*w)):0,f=[];for(let w=-l;w<=l;w++)for(let N=-l;N<=l;N++){let A=Math.max(0,Math.hypot(N,w)*s-c);A<=i+1e-9&&f.push(N,w,a(A))}let{nx:d,ny:m,h:p,x0:x,y0:y}=n,M={r:i,c:s,n:l,zFloor:e,x:w=>x+w*s,y:w=>y+w*s};M.drop=(w,N)=>{let A=-1/0;for(let I=0;I<f.length;I+=3){let E=w+f[I],O=N+f[I+1];if(E<0||O<0||E>=d||O>=m)continue;let k=p[O*d+E]-f[I+2];k>A&&(A=k)}return A===-1/0?null:Math.max(A,e)},M.dropAt=(w,N)=>{let A=(w-x)/s,I=(N-y)/s,E=(i+c)/s,O=-1/0;for(let k=Math.max(0,Math.ceil(I-E));k<=Math.min(m-1,Math.floor(I+E));k++)for(let D=Math.max(0,Math.ceil(A-E));D<=Math.min(d-1,Math.floor(A+E));D++){let H=Math.max(0,Math.hypot(D-A,k-I)*s-c);if(H>i)continue;let G=p[k*d+D]-a(H);G>O&&(O=G)}return O===-1/0?null:Math.max(O,e)},M.underAt=(w,N)=>{let A=(w-x)/s,I=(N-y)/s,E=(i+c)/s,O=e;for(let k=Math.max(0,Math.ceil(I-E));k<=Math.min(m-1,Math.floor(I+E));k++)for(let D=Math.max(0,Math.ceil(A-E));D<=Math.min(d-1,Math.floor(A+E));D++)p[k*d+D]>O&&(O=p[k*d+D]);return O};let v=1/0,_=-1,C=1/0,P=-1;for(let w=0;w<m;w++)for(let N=0;N<d;N++)p[w*d+N]!==-1/0&&(N<v&&(v=N),N>_&&(_=N),w<C&&(C=w),w>P&&(P=w));return M.box=_<0?null:{i0:Math.max(0,v-l),i1:Math.min(d-1,_+l),j0:Math.max(0,C-l),j1:Math.min(m-1,P+l)},M}function Zp(n,t,e,i,s,o){let c=e[0],l=n.at;if(l&&!l.r&&Math.hypot(c.x-l.x,c.y-l.y)<=s){let f=Math.max(1,Math.ceil(Math.hypot(c.x-l.x,c.y-l.y)/(t.c/2))),d=Math.max(l.z,c.z),m=!1;for(let p=1;p<f;p++){let x=p/f,y=t.dropAt(l.x+(c.x-l.x)*x,l.y+(c.y-l.y)*x)??t.zFloor;y>l.z+(c.z-l.z)*x+.001&&(m=!0,d=Math.max(d,y))}m&&(n.feed(l.x,l.y,d+.5,i.feed),n.feed(c.x,c.y,d+.5,i.feed)),n.feed(c.x,c.y,c.z,i.plunge)}else n.goTo(c.x,c.y,t.underAt(c.x,c.y)+o),n.feed(c.x,c.y,c.z,i.plunge);let a=c;for(let f of e.slice(1))n.feed(f.x,f.y,f.z,a.z-f.z>sM*Math.hypot(f.x-a.x,f.y-a.y)?i.plunge:i.feed),a=f}function oM(n,t,e,i,s,o,c,l=!0){let a=iM(t,e,o);if(!a.box)return;let{r:f,c:d}=a,{i0:m,i1:p,j0:x,j1:y}=a.box,M=e.kind==="ball"?2*Math.sqrt(Math.max(0,2*f*s-s*s)):i.stepover*.5,v=Math.max(1,Math.floor(Math.min(M,f)/d+1e-9)),_=3*v*d+1e-6,C=[];for(let P=x;P<=y;P+=v)C.push(P);C[C.length-1]!==y&&C.push(y),C.forEach((P,w)=>{let N=[],A=[];for(let I=m;I<=p;I++){let E=a.drop(I,P);if(E===null){A.length&&N.push(A),A=[];continue}A.push({x:a.x(I),y:a.y(P),z:E})}A.length&&N.push(A),w%2&&(N.reverse(),N.forEach(I=>I.reverse()));for(let I of N)Zp(n,a,Jp(I,.005),i,_,c)}),l&&aM(n,a,i,Math.min(M,f),_,c),n.retract()}function aM(n,t,e,i,s,o){let{i0:l,i1:a,j0:f,j1:d}=t.box,m=Math.floor((a-l)/2)+1,p=Math.floor((d-f)/2)+1,x=new Float32Array(m*p),y=-1/0;for(let w=0;w<p;w++)for(let N=0;N<m;N++){let A=t.drop(l+N*2,f+w*2);x[w*m+N]=A===null?NaN:A,A!==null&&A>y&&(y=A)}let M=2*t.c,v=rM*M,_=w=>t.x(l+w*2),C=w=>t.y(f+w*2),P=new Uint8Array(m*p);for(let w=0;w+1<p;w++)for(let N=0;N+1<m;N++){let A=x[w*m+N],I=x[w*m+N+1],E=x[(w+1)*m+N],O=x[(w+1)*m+N+1];[A,I,E,O].some(Number.isNaN)||(Math.abs(A-I)>v||Math.abs(E-O)>v||Math.abs(A-E)>v||Math.abs(I-O)>v)&&(P[w*m+N]=1)}for(let w=y-i/2;w>t.zFloor+.05;w-=i){let N=new Map,A=[],I=(D,H,G)=>{let z=G?`h${D},${H}`:`v${D},${H}`;if(!N.has(z)){let W=x[H*m+D],$=G?x[H*m+D+1]:x[(H+1)*m+D],K=(w-W)/($-W);N.set(z,{key:z,x:G?_(D)+K*M:_(D),y:G?C(H):C(H)+K*M,segs:[]})}return N.get(z)};for(let D=0;D+1<p;D++)for(let H=0;H+1<m;H++){if(!P[D*m+H])continue;let G=x[D*m+H]>w,z=x[D*m+H+1]>w,W=x[(D+1)*m+H]>w,$=x[(D+1)*m+H+1]>w,K=[];G!==z&&K.push(I(H,D,!0)),z!==$&&K.push(I(H+1,D,!1)),W!==$&&K.push(I(H,D+1,!0)),G!==W&&K.push(I(H,D,!1));for(let ot=0;ot+1<K.length;ot+=2){let j=[K[ot],K[ot+1]];A.push(j),j[0].segs.push(j),j[1].segs.push(j)}}let E=new Set,O=[];for(let D of A){if(E.has(D))continue;E.add(D);let H=[D[0],D[1]];for(let G of[!1,!0])for(;;){let z=G?H[0]:H[H.length-1],W=z.segs.find(K=>!E.has(K));if(!W)break;E.add(W);let $=W[0]===z?W[1]:W[0];G?H.unshift($):H.push($)}H.length>=3&&O.push(H)}let k=n.at;for(;O.length;){let D=0,H=1/0,G=!1;O.forEach(($,K)=>{for(let[ot,j]of[[$[0],!1],[$[$.length-1],!0]]){let st=k?Math.hypot(ot.x-k.x,ot.y-k.y):0;st<H&&(H=st,D=K,G=j)}});let[z]=O.splice(D,1);G&&z.reverse();let W=z.map($=>({x:$.x,y:$.y,z:Math.max(w,t.dropAt($.x,$.y)??w)}));Zp(n,t,Jp(W,.005),e,s,o),k=n.at}}}function Jp(n,t){if(n.length<3)return n;let e=new Uint8Array(n.length);e[0]=e[n.length-1]=1;let i=[[0,n.length-1]];for(;i.length;){let[s,o]=i.pop(),c=n[s],l=n[o],a=l.x-c.x,f=l.y-c.y,d=l.z-c.z,m=a*a+f*f+d*d,p=-1,x=t;for(let y=s+1;y<o;y++){let M=n[y],v=m>0?((M.x-c.x)*a+(M.y-c.y)*f+(M.z-c.z)*d)/m:0,_=Math.hypot(c.x+a*v-M.x,c.y+f*v-M.y,c.z+d*v-M.z);_>x&&(x=_,p=y)}p>=0&&(e[p]=1,i.push([s,p],[p,o]))}return n.filter((s,o)=>e[o])}function lM(n){let t=[],e=[];n.forEach((i,s)=>{let o=[];for(let c of On(i.region)){let l=fs([c[0]]),a=[...new Set(t.filter(d=>d.b.minX<l.maxX&&l.minX<d.b.maxX&&d.b.minY<l.maxY&&l.minY<d.b.maxY&&pi(ua(d.last,c))>0).map(d=>d.spot))],f=a[0]||{parts:[]};a.length||e.push(f);for(let d of a.slice(1)){f.parts.push(...d.parts),e=e.filter(m=>m!==d);for(let m of[...t,...o])m.spot===d&&(m.spot=f)}f.parts.push({k:s,area:c}),o.push({k:s,b:l,last:c,spot:f})}t.length=0,t.push(...o)});for(let i of e)i.parts.sort((s,o)=>s.k-o.k);return e.map(i=>Object.assign([...i.parts[0].area],{parts:i.parts}))}function Is(n,t){let e=c=>{let l=fs([c[0]]);return[(l.minX+l.maxX)/2,(l.minY+l.maxY)/2]},i=n.map(c=>({a:c,m:e(c)})),s=[],o=t?[t.x,t.y]:i[0]?.m;for(;i.length;){let c=0;for(let a=1;a<i.length;a++)Math.hypot(i[a].m[0]-o[0],i[a].m[1]-o[1])<Math.hypot(i[c].m[0]-o[0],i[c].m[1]-o[1])&&(c=a);let[l]=i.splice(c,1);s.push(l.a),o=l.m}return s}function cM(n,t,e,i,s,o){let c=[...new Set(n.map(a=>a.z))].sort((a,f)=>f-a),l=o;for(let a of c){if(a<t-1e-6||!Rr([i,s],hM(n,a,e)))break;l=a}return Math.max(l,t)}function hM(n,t,e){let i=n.filter(l=>Math.abs(l.z-t)<1e-6);n.inner||=new Map;let s=`${t}|${e}`,o=n.inner.get(s);if(o&&o.n===i.length)return o.loops;let c=xe(Dn(i.flatMap(l=>l.area)),-e-zb);return n.inner.set(s,{n:i.length,loops:c}),c}function jp(n){let t=n.stock.top+kb,e=[],i=null,s=(ii[n.job.finish]||ii.balanced).allowance,c=n.ops.some(l=>l.kind==="face"&&l.enabled)?n.analysis.top:n.stock.top;for(let l of n.ops){let a=new Cu(t),f=l.kind!=="face"&&l.zTop>=n.analysis.top-1e-6?Math.max(l.zTop,c):l.zTop,d=l.tool.diameter/2,m={...l.feeds,toolR:d,accel:n.limits?.accel||0,packsChips:!!l.tool.cut},p=Math.min(l.tool.fluteLength||1/0,3*l.tool.diameter);switch(l.kind){case"face":Zb(a,n.stock,d,m,f,l.zBottom);break;case"hole":if(l.bore){jb(a,l.centers,d,m,f,l.zBottom);break}case"pocket":case"step":for(let x of Is(On(l.region),a.at))Sc(a,x,d,m,f,l.zBottom,s),s>0&&Wp(a,x,d,m,f,l.zBottom,p);break;case"corners":{let x=n.ops.find(y=>y.id===l.after);qb(a,l.region,d,x?x.tool.diameter/2:d*2,m,f,l.zBottom);break}case"rough3d":case"rest3d":{let x=l.kind==="rough3d"?l.allowance:0,y=M=>(v,_)=>cM(e,l.layers[M].zFrom,d,v,_,f);if(i||=new Pu(n.stock,c),a.travel=(M,v)=>i.over(M,v,d),l.kind==="rest3d"){for(let M of Is(lM(l.layers),a.at))for(let{k:v,area:_}of M.parts){let C=l.layers[v],P=C.zFrom>=n.analysis.top-1e-6?f:C.zFrom;Sc(a,_,d,m,P,C.z,0,f+1,y(v));let w=xe(xe(_,-d),d);w.length&&l.enabled&&(e.push({zFrom:P,z:C.z,area:w}),i.layer(w,P,C.z))}a.travel=null,a.retract();break}l.layers.forEach((M,v)=>{let _=M.zFrom>=n.analysis.top-1e-6?f:M.zFrom;for(let P of Is(On(M.region),a.at))Sc(a,P,d,m,_,M.z,x,f+1,y(v));for(let P of Is(On(M.fresh||[]),a.at))Sc(a,P,d,m,f,M.z,x,f+1);x>0&&v&&Yb(a,M.exact||M.region,l.layers[v-1].exact||l.layers[v-1].region,d,m,_,M.z,y(v));let C=xe(xe([...M.region,...M.fresh||[]],-(d+x)),d);C.length&&l.enabled&&(e.push({zFrom:_,z:M.z,area:C}),i.layer(C,_,M.z))}),a.travel=null,a.retract();break}case"finish3d":oM(a,l.surface,l.tool,m,l.ridge,0,l.left??Bb,l.steep!==!1);break;case"drill":Kb(a,l.centers,m,f,l.zBottom,l.tool.diameter);break;case"thread":Jb(a,l,m,n.job.finish);break;case"cutout":Qb(a,l.region,d,m,f,l.zBottom,l.tabs===!1?{...n.job,tabs:{...n.job.tabs,enabled:!1}}:n.job,s);break;case"inside":tM(a,l.loops,d,m,f,l.zBottom,n.job,s,l.tabs);break;case"online":case"vcarve":eM(a,l.lines,m,f,l.zBottom);break;case"inlayv":nM(a,l.loops,m,f,l.zBottom);break;case"chamfer":$b(a,l.levels.map(x=>x.z>=n.analysis.top-1e-6?{...x,z:x.z+c-n.analysis.top}:x),m);break}l.moves=a.moves}return n}var kb,Bb,zb,Cu,Rn,Xp,sM,rM,Pu,Iu=Qt(()=>{Vs();Gs();kb=3,Bb=3.5,zb=.02;Cu=class{constructor(t){this.moves=[],this.clearZ=t,this.at=null,this.travel=null}rapid(t,e,i){this.push({r:!0,x:t,y:e,z:i})}feed(t,e,i,s){this.push({x:t,y:e,z:i,f:s})}push(t){let e=this.at;e&&Math.abs(e.x-t.x)<1e-6&&Math.abs(e.y-t.y)<1e-6&&Math.abs(e.z-t.z)<1e-6||(this.moves.push(t),this.at=t)}goTo(t,e,i){let s=this.at,o=this.clearZ;s&&this.travel&&(o=Math.min(o,Math.max(this.travel(s,{x:t,y:e}),s.z,i+1))),s&&this.rapid(s.x,s.y,o),this.rapid(t,e,o),this.rapid(t,e,i+1)}retract(){this.at&&!this.travel&&this.rapid(this.at.x,this.at.y,this.clearZ)}},Rn=class{constructor(t){this.p=t,this.s=[0];for(let e=1;e<=t.length;e++){let i=t[e-1],s=t[e%t.length];this.s.push(this.s[e-1]+Math.hypot(s[0]-i[0],s[1]-i[1]))}this.length=this.s[t.length]}at(t){let e=this.length,i=(t%e+e)%e,s=1;for(;s<this.s.length-1&&this.s[s]<i;)s++;let o=this.p[s-1],c=this.p[s%this.p.length],l=this.s[s]-this.s[s-1]||1,a=(i-this.s[s-1])/l;return[o[0]+(c[0]-o[0])*a,o[1]+(c[1]-o[1])*a]}breaks(t,e){let i=[],s=this.length;for(let o=Math.floor(t/s);o*s<=e;o++)for(let c=0;c<this.p.length;c++){let l=o*s+this.s[c];l>t+1e-9&&l<e-1e-9&&i.push(l)}return i}project([t,e]){let i=0,s=1/0;for(let o=0;o<this.p.length;o++){let c=this.p[o],l=this.p[(o+1)%this.p.length],a=l[0]-c[0],f=l[1]-c[1],d=a*a+f*f||1,m=Math.max(0,Math.min(1,((t-c[0])*a+(e-c[1])*f)/d)),p=Math.hypot(t-(c[0]+a*m),e-(c[1]+f*m));p<s&&(s=p,i=this.s[o]+m*Math.sqrt(d))}return{at:i,dist:s}}nearest([t,e]){let i=0,s=1/0;for(let o=0;o<this.p.length;o++){let c=(this.p[o][0]-t)**2+(this.p[o][1]-e)**2;c<s&&(s=c,i=this.s[o])}return i}};Xp={fast:[.6,1],balanced:[.5,.8,1,1],smooth:[.4,.65,.85,1,1]};sM=Math.tan(70*Math.PI/180);rM=Math.tan(50*Math.PI/180);Pu=class{constructor(t,e){this.c=1,this.x0=t.minX,this.y0=t.minY,this.nx=Math.ceil((t.maxX-t.minX)/this.c)+1,this.ny=Math.ceil((t.maxY-t.minY)/this.c)+1,this.top=new Float32Array(this.nx*this.ny).fill(e)}layer(t,e,i){let{c:s,x0:o,y0:c,nx:l,ny:a,top:f}=this,d=xe(t,-(s*Math.SQRT1_2+.02));for(let m=0;m<a;m++){let p=c+m*s,x=[];for(let y of d)for(let M=0;M<y.length;M++){let[v,_]=y[M],[C,P]=y[(M+1)%y.length];_<=p!=P<=p&&x.push(v+(p-_)/(P-_)*(C-v))}x.sort((y,M)=>y-M);for(let y=0;y+1<x.length;y+=2)for(let M=Math.max(0,Math.ceil((x[y]-o)/s));M<=Math.min(l-1,Math.floor((x[y+1]-o)/s));M++){let v=m*l+M;f[v]<=e+1e-6&&i<f[v]&&(f[v]=i)}}}over(t,e,i){let{c:s,x0:o,y0:c,nx:l,ny:a,top:f}=this,d=(i+1.5*s)/s,m=Math.max(1,Math.ceil(Math.hypot(e.x-t.x,e.y-t.y)/(s/2))),p=-1/0;for(let x=0;x<=m;x++){let y=(t.x+(e.x-t.x)*x/m-o)/s,M=(t.y+(e.y-t.y)*x/m-c)/s;for(let v=Math.max(0,Math.ceil(M-d));v<=Math.min(a-1,Math.floor(M+d));v++)for(let _=Math.max(0,Math.ceil(y-d));_<=Math.min(l-1,Math.floor(y+d));_++)(_-y)**2+(v-M)**2<=d*d&&f[v*l+_]>p&&(p=f[v*l+_])}return p+1}}});function wc(n){let t=n.flatMap(y=>y.pts);if(!t.length)return{shapes:[],size:[0,0],nest:[]};let e=Math.min(...t.map(y=>y[0])),i=Math.min(...t.map(y=>y[1])),s=Math.max(...t.map(y=>y[0])),o=Math.max(...t.map(y=>y[1])),c=n.map(y=>({...y,pts:y.pts.map(([M,v])=>[M-e,v-i])})),l=c.map(y=>y.closed&&y.pts.length>2&&Math.abs(Ye(Kp(y.pts)))>uM?fM(Kp(y.pts)):null),a=l.map(y=>y?Ye(y):0),f=c.map((y,M)=>{let v=y.pts[0],_=-1,C=0;return l.forEach((P,w)=>{!P||w===M||a[w]<=a[M]||!mi(v,P)||(C++,(_<0||a[w]<a[_])&&(_=w))}),{parent:_,depth:C}}),d=l.map(y=>y?dM(y):null),m=y=>c[y].layer??c[y].color,p=(y,M)=>d[y]&&d[M]&&m(y)===m(M)&&Math.hypot(d[y].x-d[M].x,d[y].y-d[M].y)<.05;f.forEach((y,M)=>{if(y.step=null,!d[M])return;let v=0,_=M;for(let P=y.parent;P>=0&&p(M,P);P=f[P].parent)v++,_=P;let C=f.some((P,w)=>P.parent===M&&p(M,w));(v||C)&&f[_].depth>0&&(y.step=v,y.last=!C,y.top=_)});let x=new Map;return f.forEach(y=>{y.top!==void 0&&y.step!==null&&x.set(y.top,(x.get(y.top)||0)+1)}),f.forEach(y=>{y.top!==void 0&&y.step!==null&&(y.of=x.get(y.top))}),{shapes:c,loops:l,areas:a,nest:f,circles:d,size:[s-e,o-i]}}function dM(n){if(n.length<12)return null;let t=n.reduce((o,c)=>o+c[0],0)/n.length,e=n.reduce((o,c)=>o+c[1],0)/n.length,i=n.map(o=>Math.hypot(o[0]-t,o[1]-e)),s=i.reduce((o,c)=>o+c,0)/i.length;return s>0&&i.every(o=>Math.abs(o-s)<=Math.max(.01*s,.02))&&Math.abs(Math.abs(Ye(n))-Math.PI*s*s)<=.03*Math.PI*s*s?{x:t,y:e,r:s}:null}function tm(n,t){if(!n.loops[t])return"online";let e=n.nest[t];return e.step!==null&&e.step!==void 0?e.last?"inside":"pocket":e.depth%2?"inside":"outside"}function em(n,t=6){return{material:"mdf",finish:"balanced",stock:{fit:!0,margin:5,width:n.size[0]+10,depth:n.size[1]+10,thickness:t},zero:{xy:"front-left",z:"top"},tabs:{enabled:!0,count:4,...gi("mdf")},throughDepth:.3,groups:{},layers:{},shapes:{},depths:{pocket:3,online:1,vcarve:1},disabled:{},toolOverride:{}}}function nm(n){let t=new Map,e=o=>Math.round(o*100)/100,i=new Set(n.shapes.map(o=>o.layer??o.color)).size>1;n.shapes.forEach((o,c)=>{let l=tm(n,c),a=n.nest[c],f=n.circles[c],d=i?`${o.layer??o.color}:`:"",m,p,x;if(!n.loops[c])m=`line:${d}`,p="line",x="line";else if(l==="outside"&&a.depth===0)m=`outline:${d}`,p="outline",x="outline";else if(f&&a.step!==null&&a.step!==void 0){let y=c;for(;n.nest[y].step>0;)y=n.nest[y].parent;let M=[];for(let v=y;v>=0;)M.push(e(2*n.circles[v].r)),v=n.nest.findIndex((C,P)=>C.parent===v&&n.nest[P].step===n.nest[v].step+1);m=`cb:${d}${M.join("/")}:${a.step}`,p="counterbore",x={d:2*f.r,sizes:M,step:a.step,last:a.last}}else if(f)m=`circle:${d}${e(2*f.r)}:${l}`,p="circle",x={d:2*f.r};else{let y=fs([n.loops[c]]),M=y.maxX-y.minX,v=y.maxY-y.minY,_=Math.abs(n.areas[c]-M*v)<.01*M*v;m=`shape:${d}${e(M)}x${e(v)}:${Math.round(n.areas[c])}:${l}`,p=_?"rect":"shape",x={w:M,h:v}}t.has(m)||t.set(m,{key:m,kind:p,label:x,layer:i?o.layer??o.color:null,idx:[],cut:l}),t.get(m).idx.push(c)});let s={outline:0,counterbore:1,circle:2,rect:3,shape:4,line:5};return[...t.values()].sort((o,c)=>s[o.kind]-s[c.kind]||(c.label?.d||0)-(o.label?.d||0)||o.key.localeCompare(c.key))}function Ec(n){let t=new Map;for(let e of n)for(let i of e.idx)t.set(i,e.key);return t}function na(n,t,e,i=null){let s=n.shapes[e],o=t.shapes?.[e]||i&&t.groups?.[i.get(e)],c=t.layers?.[s.layer??s.color],l=o?.cut||c?.cut||tm(n,e),a=n.nest[e],f=l==="pocket"&&a.step!==null&&a.step!==void 0,d=t.stock?.thickness,m=()=>{let y=t.depths.pocket*(a.step+1);return d>0?Math.min(y,d*(a.step+1)/(a.of||2)):y},p=o?.depth!==void 0?o.depth:c?.depth!==void 0?c.depth:f?m():l==="pocket"||l==="online"||l==="vcarve"?t.depths[l]:null;return{cut:l==="online"||l==="vcarve"||l==="off"||n.loops[e]?l:"online",depth:l==="vcarve"&&p==null?t.depths.vcarve??1:p}}function Tc(n,t){let e=t.xy.split("-"),i=(n.minX+n.maxX)/2,s=(n.minY+n.maxY)/2;return e.includes("left")&&(i=n.minX),e.includes("right")&&(i=n.maxX),e.includes("front")&&(s=n.minY),e.includes("back")&&(s=n.maxY),{x:i,y:s,z:t.z==="bed"?n.bottom:n.top}}function Ac(n){let t=[];for(let e of n.ops)e.enabled&&!t.some(i=>i.id===e.tool.id)&&t.push(e.tool);return t}var Ru,uM,Qp,Kp,fM,Lu=Qt(()=>{Vs();Gs();pa();Au();Iu();Ru={outside:"Outer (part)",inside:"Inner (perimeter)",pocket:"Inner (clearing)",online:"On the line",vcarve:"V-carve on the line",off:"Off"},uM=.01,Qp=["back-left","back-center","back-right","left-center","center","right-center","front-left","front-center","front-right"],Kp=n=>n.length>2&&n[0][0]===n.at(-1)[0]&&n[0][1]===n.at(-1)[1]?n.slice(0,-1):n,fM=n=>Ye(n)<0?n.slice().reverse():n});function Cc(n){let t={...n.inlay||{}};return t.female&&!t.pocket&&(t.pocket=t.female),t.male&&!t.plug&&(t.plug=t.male),{...Nu,...t,pocket:{...Nu.pocket,...t.pocket},plug:{...Nu.plug,...t.plug}}}function mM(n,t=!1){let e=n.size[0],i=n.loops.filter(Boolean).map(s=>t?s.map(([o,c])=>[e-o,c]).reverse():s);return Ge(Df(i),Ls)}function gM(n,{depth:t,gap:e,extra:i},s){let o=Ge(xe(n,-t*s),Ls),c=o.length?Ge(xe(o,e*s),Ls):[],l=t-e,a=l+i,f=o.length?Ge(xe(o,t*s),Ls):[];return{S:n,F:o,P:c,B:f,db:l,dm:a}}function xM(n,t){let e=t.depth,i=n.filter(a=>(a.kind==="vbit"||a.kind==="chamfer")&&a.angle>0&&a.angle<180),s=a=>a.diameter/2>=e*Math.tan(sm(a))-1e-6&&Du(a,e),o=i.filter(s);return{tool:o.find(a=>a.id===t.vbit)||o.sort((a,f)=>Math.abs(a.angle-t.angle)-Math.abs(f.angle-t.angle)||a.diameter-f.diameter)[0]||null,vbits:i,need:e}}function im(n,t,e,i){let s=i==="aluminum"?8:12.8,c=n.filter(d=>d.kind==="flat").sort((d,m)=>m.diameter-d.diameter).filter(d=>d.diameter<=s&&Du(d,e)&&xe(t,-d.diameter/2).length);if(!c.length)return{tool:null,clean:!1,left:0};let l=d=>pi(t)-pi(xe(xe(t,-d.diameter/2),d.diameter/2)),a=d=>l(d)<=vM||d.diameter/2<=yM,f=c.find(a);return f?{tool:f,clean:!0,left:l(f)}:{tool:c[c.length-1],clean:!1,left:l(c[c.length-1])}}function rm(n,t,e,i,s={}){let o=Cc(e),c=o[i],l=Hs(c.material),a=j=>da(j,e.units),f=[],d=[],m=c.thickness,p=e.finish||"balanced",x={...e,material:l,finish:p,zero:e.zero||{xy:"front-left",z:"top"},inlay:{...o,part:i}},{tool:y,vbits:M,need:v}=xM(t,o),_=Math.tan(y?sm(y):Math.PI/6),C=mM(n,i==="plug"),P=n.shapes.length-n.loops.filter(Boolean).length;P&&f.push({kind:"open",text:`${P} open line${P>1?"s":""} in the drawing: an inlay needs closed shapes, so they are left out.`}),y||f.push({kind:"notool",text:M.length?`No V-bit in your Tool Library reaches ${a(v)} deep and is wide enough for it.`:"An inlay needs a V-bit in your Tool Library."}),C.length||f.push({kind:"empty",text:"The drawing has no closed shapes to inlay."});let w=gM(C,o,_),N=o.depth,A=w.dm,E=100*(pi(C)-pi(xe(w.F,N*_)))/Math.max(pi(C),Ls);C.length&&y&&!w.F.length?f.push({kind:"thin",text:`Every shape is narrower than ${a(2*N*_)}: nothing is left at ${a(N)} deep with this bit. Use a shallower depth or a sharper bit.`}):E>3&&f.push({kind:"thin",text:`Parts of the drawing narrower than ${a(2*N*_)} (${Math.round(E)} % of its area) are not cut: a V-bit ${a(N)} deep needs room. Use a shallower depth or a sharper bit to keep them.`});let O=On(w.B).map(j=>j[0]),k=j=>Ge(ei(xe(O,j),w.B),Ls),D=Math.max(o.pad,pM);if(i==="plug"&&w.F.length){let j=im(t,k(Math.max(o.pad,6)),w.dm,l).tool;j&&(D=Math.max(D,j.diameter+.2))}let H=i==="pocket"?w.F:k(D),G=i==="pocket"?w.S:xe(O,D),z=G.length?_M(G):{minX:0,minY:0,maxX:n.size[0],maxY:n.size[1]},W=o.margin,$={minX:z.minX-W,minY:z.minY-W,maxX:z.maxX+W,maxY:z.maxY+W,bottom:0,top:m,thickness:m};$.width=$.maxX-$.minX,$.depth=$.maxY-$.minY;let K=i==="pocket"?N:A;if(m<=K?f.push({kind:"thin",text:`The ${i}'s stock (${a(m)}) is no thicker than its cut (${a(K)}).`}):i==="plug"&&m-K<1.5&&f.push({kind:"thin",text:`The plug's stock leaves only ${a(m-K)} behind the plug: use thicker wood so it holds.`}),y&&w.F.length){let j=im(t,H,K,l);if(j.tool){if(!j.clean){let Nt=j.left>5;f.push({kind:"corners",text:Nt?`${j.tool.name} can't reach ${Math.round(j.left)} mm\xB2 of the ${i==="pocket"?"pocket floor":"cleared area"}: places narrower than ${a(j.tool.diameter)} stay uncut, and the ${i==="pocket"?"plug":"pocket"} won't seat there. Use a smaller end mill, or a shallower depth.`:`${j.tool.name} leaves the tightest corners rounded: the ${i==="pocket"?"plug":"pocket"} may bind there. A smaller end mill clears them.`})}d.push({id:`pocket@${m-K}`,kind:"pocket",label:i==="pocket"?"Clear the pocket floor":"Clear round the plug",tool:j.tool,zTop:m,zBottom:m-K,region:H,detail:`${a(K)} deep`})}else f.push({kind:"notool",text:"No end mill in your Tool Library fits the area to clear."});let st=i==="pocket"?N:w.db,rt=i==="pocket"?w.F:w.B.map(Nt=>Nt.slice().reverse()),Tt=2*st*_;d.push({id:`inlayv@${m-st}`,kind:"inlayv",label:i==="pocket"?"V-bit the pocket walls":"V-bit the plug walls",tool:y,zTop:m,zBottom:m-st,loops:rt,width:Tt,detail:`${a(st)} deep \xB7 ${a(Tt)} wide at the top \xB7 ${Math.round(y.angle)}\xB0 bit`})}if(i==="plug"&&o.cutout!=="off"&&y&&w.F.length&&d.length){let j=On(w.B).map(lt=>lt[0]),st=Ge(Dn(xe(j,o.pad)),Ls),rt=e.throughDepth??.3,Tt=m+rt,Nt=l==="aluminum"?8:12.8,wt=t.filter(lt=>lt.kind==="flat"&&lt.diameter<=Nt&&Du(lt,Tt)).sort((lt,mt)=>mt.diameter-lt.diameter),Vt=d[0].tool,Xt=wt.find(lt=>lt.id===Vt.id)||wt.slice().sort((lt,mt)=>Math.abs(lt.diameter-6.35)-Math.abs(mt.diameter-6.35))[0];if(!Xt)f.push({kind:"notool",text:`No end mill in your Tool Library is long enough to cut the plug out (${a(Tt)}).`});else{let lt=o.cutout==="tabs";d.push({id:`cutout@${-rt}`,kind:"cutout",label:"Cut the plug out",tool:Xt,zTop:m,zBottom:-rt,region:st,tabs:lt,detail:`through${lt?` \xB7 ${o.tabs} tabs`:""} \xB7 a ${a(o.pad)} lip round the plug`});let mt=m-A;x.tabs={enabled:lt,count:Math.max(1,Math.round(o.tabs)),...gi(l)},x.tabs.height=Math.max(.4,Math.min(x.tabs.height,mt*.6)),mt<1&&f.push({kind:"thin",text:`Only ${a(mt)} of backing is left under the lip: thicker wood, or a shallower cut, so the lip holds.`})}}for(let j of d){let st=e.toolOverride?.[j.id];if(st){let rt=t.find(Tt=>Tt.id===st);rt&&(j.tool=rt)}j.enabled=!e.disabled?.[j.id],j.feeds=jc(j.kind==="inlayv"?{...j.tool,diameter:Math.min(j.tool.diameter,j.width)}:j.tool,l,p,s)}return{analysis:{top:m,size:[$.width,$.depth,m]},stock:$,zero:Tc($,x.zero),ops:d,warnings:f,job:x,limits:s,inlay:{part:i,k:_,d:N,db:w.db,dm:A,vbit:y?.id??null,shapes:w}}}var Nu,Ls,pM,sm,Du,yM,vM,_M,om=Qt(()=>{Vs();Gs();pa();Lu();Nu={depth:3,gap:.2,extra:1,pad:6,cutout:"off",tabs:4,margin:5,angle:60,pocket:{thickness:6,material:"hardwood"},plug:{thickness:6,material:"hardwood"}},Ls=.01,pM=3,sm=n=>n.angle*Math.PI/360,Du=(n,t)=>!n.fluteLength||n.fluteLength+1e-6>=t;yM=.85,vM=.02;_M=n=>fs(n)});function am(n,t){let e=(C,P,w)=>Number.isFinite(C)&&C>=P?C:w,i=e(n.depth,.1,3),s=Math.min(e(n.gap,0,.2),i-.05),o=e(n.extra,0,1),c=e(n.pad,0,6),l=e(n.pocket?.thickness,.5,6),a=e(n.plug?.thickness,.5,6),f=i-s,d=f+o,m=2*i*t+6,p=Math.max(0,a-d),x=Math.max(8,c+3),y=i*t,M=f*t,v=[[-x,0],[0,0],[y,i],[m-y,i],[m,0],[m+x,0],[m+x,l],[-x,l]],_=[[M,f],[0,0],[0,-o],[-c,-o],[-c,-o-p],[m+c,-o-p],[m+c,-o],[m,-o],[m,0],[m-M,f]];return{d:i,g:s,e:o,lip:c,Tp:l,Tg:a,db:f,dm:d,W0:m,backing:p,k:t,board:v,plug:_,x0:-x,x1:m+x,y0:-o-p,y1:l,issues:[...i>=l?["pocket"]:[],...p<1?["backing"]:[]]}}var Ou=Qt(()=>{});function lm(n,t={}){let{name:e="part",numbering:i="slot",safeZHeightMm:s=null,safeZCommand:o=!1,spindleDelay:c=3}=t,l=o?"$SAFEZ":Number.isFinite(s)?`G53 G0 Z${es(s)}`:"G53 G0 Z0",a=n.zero,f=n.stock,d=[Ns(`inlays: ${e}`),Ns(`Stock ${es(f.width)} x ${es(f.depth)} x ${es(f.thickness)} mm, ${(Di[n.job.material]||{}).name||n.job.material}, ${(ii[n.job.finish]||{}).name||n.job.finish}`),Ns(`Zero: X Y at the ${MM[n.job.zero.xy]||n.job.zero.xy}, Z on ${n.job.zero.z==="bed"?"the bed":"top of the stock"}`)],m=n.ops.filter(C=>C.enabled&&C.moves&&C.moves.length);for(let C of[...new Map(m.map(P=>[P.tool.id,P.tool])).values()])d.push(Ns(`T${ds(C,i)}: ${C.name}, ${es(C.diameter)} mm`));d.push("G21 G90 G94 G17");let p=Number.isFinite(f.top)?f.top:(Number.isFinite(f.bottom)?f.bottom:0)+f.thickness,x=null,y={},M=null,v=null,_=-1/0;for(let C of m){(!x||C.tool.id!==x.id)&&(x&&d.push("M5"),d.push(l,`M6 T${ds(C.tool,i)}`,Ns(C.tool.name)),x=C.tool,_=!no(C.tool)&&C.tool.fluteLength>0?p-C.tool.fluteLength:-1/0,no(C.tool)?(d.push(`M3 S${C.feeds.rpm}`),c>0&&d.push(`G4 P${c}`)):d.push(Ns("No spindle: this tool does not spin")),y={},M=null,v=null),d.push(Ns(`${C.label}${C.detail?": "+C.detail:""}`));for(let P of C.moves){let w=es(P.x-a.x),N=es(P.y-a.y),A=es(Math.max(P.z,_)-a.z);if(P.r&&(w!==y.x||N!==y.y)&&A!==y.z){let k=y.z===void 0||+A<+y.z?[`X${w} Y${N}`,`Z${A}`]:[`Z${A}`,`X${w} Y${N}`];for(let D of k)d.push(`${v==="G0"?"":"G0 "}${D}`),v="G0";y={x:w,y:N,z:A};continue}if(w===y.x&&N===y.y&&A===y.z)continue;let I=P.r?"G0":"G1",E=I===v?"":I;w!==y.x&&(E+=` X${w}`),N!==y.y&&(E+=` Y${N}`),A!==y.z&&(E+=` Z${A}`),!P.r&&P.f!==M&&(E+=` F${Math.round(P.f)}`,M=P.f),E=E.trim(),!(!E||E===I)&&(d.push(E),v=I,y={x:w,y:N,z:A})}}return d.push("M5",l,"M30",""),d.join(`
`)}function cm(n,{maxRapid:t=5e3,spindleDelay:e=3,toolChange:i=30}={}){let s=0,o=null,c=null;for(let l of n.ops){if(!l.enabled||!l.moves)continue;(!c||l.tool.id!==c.id)&&(s+=(no(l.tool)?e:0)+(c?i:0),c=l.tool);let a=0;for(let f of l.moves){if(o){let d=Math.hypot(f.x-o.x,f.y-o.y,f.z-o.z);a+=d/(f.r?t:f.f)*60}o=f}l.seconds=a,s+=a}return s}var es,bM,Ns,MM,hm=Qt(()=>{Gs();es=n=>{let t=(Math.round(n*1e3)/1e3).toFixed(3).replace(/\.?0+$/,"");return t==="-0"?"0":t},bM={"\xD7":"x","\xB7":"-",\u00D8:"D","\xB0":" deg","\u2019":"'","\u2026":"..."},Ns=n=>`(${String(n).replace(/\(/g,"[").replace(/\)/g,"]").replace(/[^\x20-\x7e]/g,t=>bM[t]??"")})`,MM={"back-left":"back left corner","back-center":"back edge, middle","back-right":"back right corner","left-center":"left edge, middle",center:"center","right-center":"right edge, middle","front-left":"front left corner","front-center":"front edge, middle","front-right":"front right corner"}});function SM(n,t){let e=String(t||"").trim();if(e==="dev"||/-dev\b/.test(e))return!0;let i=/^v?(\d+)\.(\d+)\.(\d+)(-.*)?$/.exec(e);if(!i)return!1;let s=n==="pro"?[2,0,326]:[2,0,228];for(let o=0;o<3;o++){let c=Number(i[o+1])-s[o];if(c)return c>0}return!i[4]}function um(n="",t=5e3){let e=async o=>{let c=await fetch(n+o);if(!c.ok)throw new Error(`${o}: ${c.status}`);return c.json()},i=Promise.all([e("/api/app-info"),e("/api/updates/check")]).then(([o,c])=>SM(o?.edition,c?.currentVersion)).catch(()=>!1),s=new Promise(o=>setTimeout(()=>o(!1),t));return Promise.race([i,s])}function fm({base:n="",win:t=globalThis.window,send:e,wait:i=1500,settle:s=250}={}){if(!t?.addEventListener)return Promise.resolve([]);let o=e||(c=>fetch(n+"/api/send-command",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(c)}));return new Promise(c=>{let l=[],a=null,f=()=>{t.removeEventListener("message",d),clearTimeout(a),clearTimeout(m),c(l)},d=p=>{let x=p?.data;x?.type!=="cnc-data"||typeof x.data!="string"||!x.data.trim().startsWith("[SPINDLE:")||(l.push(x.data.trim()),clearTimeout(a),a=setTimeout(f,s))},m=setTimeout(f,i);t.addEventListener("message",d),Promise.resolve().then(()=>o({command:"$SPINDLESH",meta:{sourceId:"inlays",quiet:{terminalCommand:!0,terminalResponse:!0,logCommand:!0,logResponse:!0}}})).catch(f)})}var dm=Qt(()=>{});function Fu(n,t){let e=(n.kind==="threadmill"?n.neck:n.diameter)/2;(n.kind==="pen"||n.kind==="drag knife")&&(e=Math.max(e,t*1.5));let i=Math.ceil(e/t),s=[];for(let c=-i;c<=i;c++)for(let l=-i;l<=i;l++){let a=Math.hypot(l,c)*t;if(a>e+1e-6)continue;let f=Math.min(a,e),d=0;if(n.kind==="ball")d=e-Math.sqrt(Math.max(0,e*e-f*f));else if(n.kind==="vbit"||n.kind==="chamfer"||n.kind==="drill"){let m=(n.angle||(n.kind==="drill"?118:90))*Math.PI/360;d=f/Math.tan(m)}s.push(l,c,d,a)}let o=Float32Array.from(s);return o.inner=Math.max(0,e-t*Math.SQRT1_2),o}function wM(n,t,e,i,s,o){let c=Math.hypot(i.x-e.x,i.y-e.y),l=Math.max(1,Math.ceil(c/(n.cell*.5))),a=!1;for(let f=s?0:1;f<=l;f++){let d=f/l,m=(e.x+(i.x-e.x)*d-n.x0)/n.cell,p=(e.y+(i.y-e.y)*d-n.y0)/n.cell,x=e.z+(i.z-e.z)*d;if(x>=n.top)continue;let y=Math.round(m),M=Math.round(p);for(let v=0;v<t.length;v+=4){let _=y+t[v],C=M+t[v+1];if(_<0||C<0||_>=n.nx||C>=n.ny)continue;let P=C*n.nx+_,w=x+t[v+2];if(n.h[P]>w+1e-4){if(s){n.h[P]>w+.05&&t[v+3]<=t.inner&&(a=!0);continue}n.h[P]=w,n.op[P]=o+1}}}return a}function pm(n){let t=n.nx*n.ny;return n.sx=new Float32Array(t),n.sy=new Float32Array(t),n.wx=new Float32Array(t),n.wy=new Float32Array(t),n.gap=new Float32Array(t).fill(1/0),n.deep=new Float32Array(t).fill(-1/0),n}function Uu(n,t,e,i,s){let o=(t.kind==="threadmill"?t.neck:t.diameter)/2,c=n.cell,l=o/c,a=t.kind==="ball"?G=>o-Math.sqrt(Math.max(0,o*o-G*G)):t.kind==="vbit"||t.kind==="chamfer"||t.kind==="drill"?(G=>z=>z/G)(Math.tan((t.angle||(t.kind==="drill"?118:90))*Math.PI/360)):()=>0,f=!t.kind||t.kind==="flat"||t.kind==="surfacing"||t.kind==="threadmill",{h:d,sx:m,sy:p,wx:x,wy:y,gap:M,deep:v,nx:_,ny:C}=n,P=1.5*c,w=l+1.5,N=(G,z,W,$)=>{let K=!f&&(x[G]||y[G]),ot=K?z+m[G]/c:z,j=K?W+p[G]/c:W,st=Math.hypot(ot,j);if(st>w)return;let rt=st*c;if(rt<=o){let Tt=$+a(rt);if(d[G]>Tt+1e-4){if(d[G]=Tt,n.op[G]=s+1,K)return;M[G]=1/0,v[G]=-1/0}else if(d[G]<Tt-1e-4)return;o-rt>v[G]&&(v[G]=o-rt,f&&o-rt<P&&st>1e-6?(m[G]=ot/st*(o-rt),p[G]=j/st*(o-rt),x[G]=-ot/st,y[G]=-j/st):(m[G]=0,p[G]=0,x[G]=0,y[G]=0))}else f&&d[G]>$+1e-4&&rt-o<M[G]&&(M[G]=rt-o,m[G]=ot/st*(o-rt),p[G]=j/st*(o-rt),x[G]=-ot/st,y[G]=-j/st)},A=(e.x-n.x0)/c,I=(e.y-n.y0)/c,E=(i.x-n.x0)/c,O=(i.y-n.y0)/c;if(Math.abs(i.z-e.z)<1e-9){if(e.z>=n.top)return;let G=E-A,z=O-I,W=G*G+z*z,$=Math.max(0,Math.floor(Math.min(A,E)-w)),K=Math.min(_-1,Math.ceil(Math.max(A,E)+w)),ot=Math.max(0,Math.floor(Math.min(I,O)-w)),j=Math.min(C-1,Math.ceil(Math.max(I,O)+w));for(let st=ot;st<=j;st++)for(let rt=$;rt<=K;rt++){let Tt=W>0?Math.max(0,Math.min(1,((rt-A)*G+(st-I)*z)/W)):0;N(st*_+rt,rt-(A+G*Tt),st-(I+z*Tt),e.z)}return}let k=Math.hypot(i.x-e.x,i.y-e.y),D=Math.max(1,Math.ceil(k/(c*.5))),H=Math.ceil(w);for(let G=1;G<=D;G++){let z=G/D,W=A+(E-A)*z,$=I+(O-I)*z,K=e.z+(i.z-e.z)*z;if(K>=n.top)continue;let ot=Math.max(0,Math.floor(W-H)),j=Math.min(_-1,Math.ceil(W+H)),st=Math.max(0,Math.floor($-H)),rt=Math.min(C-1,Math.ceil($+H));for(let Tt=st;Tt<=rt;Tt++)for(let Nt=ot;Nt<=j;Nt++)N(Tt*_+Nt,Nt-W,Tt-$,K)}}function mm(n,t){let e=new Ti(n.stock,t||Ti.cellFor(n.stock)),i=[];return n.ops.forEach((s,o)=>{if(!s.enabled||!s.moves)return;let c=Fu(s.tool,e.cell),l=null;for(let a of s.moves)l&&wM(e,c,l,a,!!a.r,o)&&i.push({op:s.id,at:a}),l=a}),{hm:e,collisions:i}}var Ti,gm=Qt(()=>{Ti=class{constructor(t,e){this.cell=e,this.x0=t.minX,this.y0=t.minY,this.nx=Math.max(2,Math.ceil((t.maxX-t.minX)/e)+1),this.ny=Math.max(2,Math.ceil((t.maxY-t.minY)/e)+1),this.h=new Float32Array(this.nx*this.ny).fill(t.top),this.op=new Uint8Array(this.nx*this.ny),this.top=t.top,this.bottom=t.bottom}static cellFor(t,e=600*600){let i=(t.maxX-t.minX)*(t.maxY-t.minY);return Math.max(.1,Math.sqrt(i/e))}}});var Pc=Qt(()=>{Or();ef();Af();If();Rf();Lu();om();Ou();Au();Iu();hm();dm();gm();Gs();pa();Vs()});function TM(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function AM(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function CM(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(_m),this.state=Ae.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function PM(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case qi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Ae.DOLLY;break;case qi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ae.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ae.ROTATE}break;case qi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ae.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ae.PAN}break;default:this.state=Ae.NONE}this.state!==Ae.NONE&&this.dispatchEvent(zu)}function IM(n){switch(this.state){case Ae.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Ae.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Ae.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function RM(n){this.enabled===!1||this.enableZoom===!1||this.state!==Ae.NONE||(n.preventDefault(),this.dispatchEvent(zu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(_m))}function LM(n){this.enabled!==!1&&this._handleKeyDown(n)}function NM(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Zi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Ae.TOUCH_ROTATE;break;case Zi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Ae.TOUCH_PAN;break;default:this.state=Ae.NONE}break;case 2:switch(this.touches.TWO){case Zi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Ae.TOUCH_DOLLY_PAN;break;case Zi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Ae.TOUCH_DOLLY_ROTATE;break;default:this.state=Ae.NONE}break;default:this.state=Ae.NONE}this.state!==Ae.NONE&&this.dispatchEvent(zu)}function DM(n){switch(this._trackPointer(n),this.state){case Ae.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Ae.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Ae.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Ae.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Ae.NONE}}function OM(n){this.enabled!==!1&&n.preventDefault()}function FM(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function UM(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ym,zu,_m,Ic,vm,EM,je,Mn,Ae,Bu,Rc,bm=Qt(()=>{ta();ym={type:"change"},zu={type:"start"},_m={type:"end"},Ic=new Vi,vm=new En,EM=Math.cos(70*ru.DEG2RAD),je=new Q,Mn=2*Math.PI,Ae={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Bu=1e-6,Rc=class extends Vo{constructor(t,e=null){super(t,e),this.state=Ae.NONE,this.target=new Q,this.cursor=new Q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:qi.ROTATE,MIDDLE:qi.DOLLY,RIGHT:qi.PAN},this.touches={ONE:Zi.ROTATE,TWO:Zi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new Q,this._lastQuaternion=new An,this._lastTargetPosition=new Q,this._quat=new An().setFromUnitVectors(t.up,new Q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Mr,this._sphericalDelta=new Mr,this._scale=1,this._panOffset=new Q,this._rotateStart=new Gt,this._rotateEnd=new Gt,this._rotateDelta=new Gt,this._panStart=new Gt,this._panEnd=new Gt,this._panDelta=new Gt,this._dollyStart=new Gt,this._dollyEnd=new Gt,this._dollyDelta=new Gt,this._dollyDirection=new Q,this._mouse=new Gt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=AM.bind(this),this._onPointerDown=TM.bind(this),this._onPointerUp=CM.bind(this),this._onContextMenu=OM.bind(this),this._onMouseWheel=RM.bind(this),this._onKeyDown=LM.bind(this),this._onTouchStart=NM.bind(this),this._onTouchMove=DM.bind(this),this._onMouseDown=PM.bind(this),this._onMouseMove=IM.bind(this),this._interceptControlDown=FM.bind(this),this._interceptControlUp=UM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ae.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let t=this.domElement.getRootNode();t.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),t.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ym),this.update(),this.state=Ae.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;je.copy(e).sub(this.target),je.applyQuaternion(this._quat),this._spherical.setFromVector3(je),this.autoRotate&&this.state===Ae.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Mn:i>Math.PI&&(i-=Mn),s<-Math.PI?s+=Mn:s>Math.PI&&(s-=Mn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let c=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=c!=this._spherical.radius}if(je.setFromSpherical(this._spherical),je.applyQuaternion(this._quatInverse),e.copy(this.target).add(je),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let c=null;if(this.object.isPerspectiveCamera){let l=je.length();c=this._clampDistance(l*this._scale);let a=l-c;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),o=!!a}else if(this.object.isOrthographicCamera){let l=new Q(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=a!==this.object.zoom;let f=new Q(this._mouse.x,this._mouse.y,0);f.unproject(this.object),this.object.position.sub(f).add(l),this.object.updateMatrixWorld(),c=je.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;c!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(c).add(this.object.position):(Ic.origin.copy(this.object.position),Ic.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ic.direction))<EM?this.object.lookAt(this.target):(vm.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ic.intersectPlane(vm,this.target))))}else if(this.object.isOrthographicCamera){let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),c!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>Bu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Bu||this._lastTargetPosition.distanceToSquared(this.target)>Bu?(this.dispatchEvent(ym),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Mn/60*this.autoRotateSpeed*t:Mn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){je.setFromMatrixColumn(e,0),je.multiplyScalar(-t),this._panOffset.add(je)}_panUp(t,e){this.screenSpacePanning===!0?je.setFromMatrixColumn(e,1):(je.setFromMatrixColumn(e,0),je.crossVectors(this.object.up,je)),je.multiplyScalar(t),this._panOffset.add(je)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;je.copy(s).sub(this.target);let o=je.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/i.clientHeight,this.object.matrix),this._panUp(2*e*o/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,o=e-i.top,c=i.width,l=i.height;this._mouse.x=s/c*2-1,this._mouse.y=-(o/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),o=.5*(t.pageY+i.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let c=(t.pageX+e.x)*.5,l=(t.pageY+e.y)*.5;this._updateZoomParameters(c,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Gt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}});function Mm(n,t,e,i){n.onBeforeCompile=s=>{s.uniforms.uCut={value:t-.05},s.uniforms.uBase={value:i||new ee(1,1,1)},s.uniforms.uBottom={value:t},s.vertexShader=`varying float vZ;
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
diffuseColor.rgb = mix(diffuseColor.rgb, uBase, onWall);`).replace("#include <normal_fragment_begin>",oe.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0")+`
if (onWall > 0.0) normal = normalize(mix(normal, (viewMatrix * vec4(normalize(vWall.xy), 0.0, 0.0)).xyz, onWall));`))},n.customProgramCacheKey=()=>`through-${e}`}function Sm(n,t,e){let i=document.createElement("canvas");i.width=256,i.height=128;let s=i.getContext("2d");s.font="600 84px Inter, system-ui, sans-serif",s.fillStyle="#"+new ee(t).getHexString(),s.textAlign="center",s.textBaseline="middle",s.fillText(n,128,64);let o=new To(i);o.colorSpace=dn;let c=new wo(new gr({map:o,depthTest:!1,transparent:!0}));return c.scale.set(e*2,e,1),c.renderOrder=6,c}var xn,Lr,kM,Lc,wm=Qt(()=>{ta();bm();xn={face:"#93a2b4",pocket:"#1abc9c",hole:"#4ea1ff",drill:"#4ea1ff",step:"#2ecc71",corners:"#48d1b4",cutout:"#a78bfa",rough3d:"#f5a524",rest3d:"#e3c341",finish3d:"#ff7a59",chamfer:"#f472b6",thread:"#c084fc",inside:"#4ea1ff",online:"#f5a524",vcarve:"#e11d74",inlayv:"#e11d74"},Lr={softwood:"#d8b38a",hardwood:"#9c6b45",mdf:"#b59672",hdpe:"#eceee8",acrylic:"#d9e2ea",polycarbonate:"#dce4e0",plastic:"#d9e2ea",aluminum:"#b9c1c9",foam:"#c7b8a5"};kM=(n,t)=>n.some(e=>e.key===t);Lc=class{constructor(){this.el=document.createElement("div"),this.el.className="ncc-viewport",this.renderer=new vc({antialias:!0,alpha:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.el.appendChild(this.renderer.domElement),this.scene=new _o,this.camera=new ln(35,1,.1,1e4),this.camera.up.set(0,0,1),this.controls=new Rc(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.12,this.controls.zoomToCursor=!0,this.controls.addEventListener("start",()=>{this.userMoved=!0}),this.scene.add(new Uo(16777215,4478310,1.6));let t=new br(16777215,1.6);t.position.set(-.6,-1,1.6),this.scene.add(t);let e=new br(16777215,.5);e.position.set(1,.6,.4),this.scene.add(e),this.content=new Tn,this.scene.add(this.content),this.onFrame=null,this.alive=!0,this.resize=new ResizeObserver(()=>this.fit()),this.resize.observe(this.el);let i=s=>{if(this.alive){if(!this.el.isConnected&&this.detachedSince&&s-this.detachedSince>3e3&&!document.querySelector(".ncc-wrapper")){this.dispose();return}this.el.isConnected?this.detachedSince=0:this.detachedSince||=s,this.onFrame&&this.onFrame(s),this.controls.update(),this.el.isConnected&&this.renderer.render(this.scene,this.camera),requestAnimationFrame(i)}};requestAnimationFrame(i),this.setupPicking()}fit(){let t=this.el.clientWidth,e=this.el.clientHeight;!t||!e||(this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.userMoved||this.refit())}clear(){for(let t of[...this.content.children])this.content.remove(t),t.traverse(e=>{e.geometry?.dispose(),e.material&&[].concat(e.material).forEach(i=>i.dispose())});this.pickMesh=null,this.markers=null}frame(t,e,i=.08){this.fitBox=[t,e,i],this.userMoved=!1,this.refit()}refit(){if(!this.fitBox)return;let[t,e,i]=this.fitBox,s=new Q((t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2),o=Math.max(e[0]-t[0],e[1]-t[1],e[2]-t[2],.001),c=new Q(-.45,-.8,.75).normalize(),l=[];for(let m of[t[0],e[0]])for(let p of[t[1],e[1]])for(let x of[t[2],e[2]])l.push(new Q(m,p,x));let a=s.clone(),f=o*2,d=()=>{this.camera.position.copy(a).addScaledVector(c,f),this.camera.near=f/100,this.camera.far=f*100,this.camera.lookAt(a),this.camera.updateMatrixWorld(),this.camera.updateProjectionMatrix()};for(let m=0;m<8;m++){d();let p=1/0,x=-1/0,y=1/0,M=-1/0;for(let N of l){let A=N.clone().project(this.camera);p=Math.min(p,A.x),x=Math.max(x,A.x),y=Math.min(y,A.y),M=Math.max(M,A.y)}let v=Math.max((x-p)/2,(M-y)/2);if(!(v>0))break;let _=f*Math.tan(this.camera.fov*Math.PI/360),C=_*this.camera.aspect,P=new Q().setFromMatrixColumn(this.camera.matrixWorld,0),w=new Q().setFromMatrixColumn(this.camera.matrixWorld,1);a.addScaledVector(P,(p+x)/2*C).addScaledVector(w,(y+M)/2*_),f*=v/(1-i)}d(),this.controls.target.copy(a),this.controls.update()}showPart(t,e=[]){this.clear();let i=new De;i.setAttribute("position",new Re(t.positions,3)),i.setIndex(new Re(t.indices,1)),i.computeVertexNormals();let s=new ye(i,new mn({color:9348283,metalness:.15,roughness:.55,side:cn,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}));this.content.add(s),this.pickMesh=s;let o=new Ms(new yr(i,25),new $n({color:2832972,transparent:!0,opacity:.55}));this.content.add(o);for(let l of e)this.addLoops(l.loops,l.z,l.color,l.dashed,l.opacity);i.computeBoundingBox();let c=i.boundingBox;this.keepCamera||this.frame(c.min.toArray(),c.max.toArray())}addLoops(t,e,i,s,o=.95){for(let c of t){let l=c.map(([m,p])=>new Q(m,p,e)),a=new De().setFromPoints([...l,l[0]]),f=s?new Do({color:i,dashSize:2,gapSize:1.5,transparent:!0,opacity:o,depthTest:!1}):new $n({color:i,transparent:!0,opacity:o,depthTest:!1}),d=new bs(a,f);s&&d.computeLineDistances(),d.renderOrder=2,this.content.add(d)}}setupPicking(){let t=this.renderer.domElement,e=null;t.addEventListener("pointerdown",i=>{e=[i.clientX,i.clientY]}),t.addEventListener("pointerup",i=>{if(!e||Math.hypot(i.clientX-e[0],i.clientY-e[1])>4)return;let s=t.getBoundingClientRect(),o=new Bo;if(o.setFromCamera(new Gt((i.clientX-s.left)/s.width*2-1,-((i.clientY-s.top)/s.height)*2+1),this.camera),this.markers?.length&&this.onMarker){let a=o.intersectObjects(this.markers)[0];if(a?.object.userData.axis){this.onAxis?.(a.object.userData.axis);return}if(a){this.onMarker(a.object.userData.key);return}}if(!this.pickMesh||!this.onPick)return;let c=o.intersectObject(this.pickMesh)[0];if(!c||!c.face)return;let l=c.face.normal.clone();l.dot(o.ray.direction)>0&&l.negate(),this.onPick([l.x,l.y,l.z])})}showZero({stock:t,part:e,points:i,selected:s,zFace:o,color:c,accent:l="#4c6ef5"}){this.clear();let a=t.maxX-t.minX,f=t.maxY-t.minY,d=t.top-t.bottom,m=Math.max(a,f,d),p=new Gi(a,f,d);p.translate((t.minX+t.maxX)/2,(t.minY+t.maxY)/2,(t.top+t.bottom)/2);let x=new ye(p,new mn({color:c,transparent:!0,opacity:.45,roughness:.9,depthWrite:!1}));if(x.renderOrder=2,this.content.add(x),this.content.add(new Ms(new yr(p),new $n({color:new ee(c).multiplyScalar(.6)}))),e){let _=new De;_.setAttribute("position",new Re(e.positions,3)),_.setIndex(new Re(e.indices,1)),_.computeVertexNormals(),this.partMesh=new ye(_,new mn({color:9348283,metalness:.15,roughness:.55})),this.content.add(this.partMesh)}else this.partMesh=null;let y=o==="bed"?t.bottom:t.top,M=m*.014;this.markers=[];for(let _ of i){let C=_.key===s,P=new ye(new Xi(C?M*1.3:M,24,16),new Cn({color:C?l:16777215}));if(P.position.set(_.x,_.y,y),P.userData.key=_.key,P.renderOrder=4,P.material.depthTest=!1,!C){let N=new ye(new Xi(M*1.25,24,16),new Cn({color:6187893,depthTest:!1}));N.renderOrder=3,P.add(N)}let w=new ye(new Xi(M*3.5,12,8),new Cn({visible:!1}));if(w.userData.key=_.key,P.add(w),this.markers.push(w),this.content.add(P),C){let N=new ye(new No(M*1.6,M*2,40),new Cn({color:l,transparent:!0,depthTest:!1,side:cn}));N.position.copy(P.position),N.renderOrder=4,this.content.add(N),this.pulse=N;let A=m*.24;for(let[I,E,O]of[[[1,0,0],15158332,"X"],[[0,1,0],3066993,"Y"],[[0,0,1],5147903,"Z"]]){let k=new zo(new Q(...I),P.position,A,E,A*.15,A*.065);k.line.visible=!1;let D=new ye(new Un(m*.0028,m*.0028,A*.86,12),new Cn({color:E,depthTest:!1}));D.position.y=A*.43,D.renderOrder=5,k.add(D),k.cone.material.depthTest=!1,k.renderOrder=5,k.cone.renderOrder=5,this.content.add(k);let H=Sm(O,E,m*.05);H.position.copy(P.position).add(new Q(...I).multiplyScalar(A*1.18)),this.content.add(H);let G=new ye(new Un(A*.1,A*.1,A*1.3,10),new Cn({visible:!1}));G.quaternion.setFromUnitVectors(new Q(0,1,0),new Q(...I)),G.position.copy(P.position).add(new Q(...I).multiplyScalar(A*.65)),G.userData.axis=O.toLowerCase(),this.content.add(G),this.markers.unshift(G)}}}let v=Sm("Front",9675444,m*.04);v.position.set((t.minX+t.maxX)/2,t.minY-m*.08,t.bottom),this.content.add(v),this.keepCamera||this.frame([t.minX,t.minY,t.bottom],[t.maxX,t.maxY,t.top]),kM(i,s)||(this.pulse=null),this.onFrame=_=>{if(!this.pulse)return;let C=_%1600/1600;this.pulse.scale.setScalar(1+C*1.6),this.pulse.material.opacity=.8*(1-C),this.pulse.lookAt(this.camera.position)}}spin(t,e=700){let i=this.partMesh;if(!i)return Promise.resolve();i.geometry.computeBoundingBox();let s=i.geometry.boundingBox.getCenter(new Q),o=t==="x"?new Q(1,0,0):new Q(0,0,1);i.matrixAutoUpdate=!1;let c=performance.now();return new Promise(l=>{let a=f=>{let d=Math.min(1,(f-c)/e),m=d<.5?2*d*d:1-(-2*d+2)**2/2;i.matrix.makeTranslation(s.x,s.y,s.z).multiply(new Te().makeRotationAxis(o,Math.PI*m)).multiply(new Te().makeTranslation(-s.x,-s.y,-s.z)),i.matrixWorldNeedsUpdate=!0,d<1&&i.parent?requestAnimationFrame(a):l()};requestAnimationFrame(a)})}showStock(t,e,i){this.clear(),this.keepCamera=!1;let s=t.nx,o=t.ny,c=s*o,l=new Float32Array(c*3),a=new Float32Array(c*3),f=new ee(e);for(let C=0;C<o;C++)for(let P=0;P<s;P++){let w=C*s+P;l[w*3]=t.x0+P*t.cell,l[w*3+1]=t.y0+C*t.cell,l[w*3+2]=t.h[w],a[w*3]=f.r,a[w*3+1]=f.g,a[w*3+2]=f.b}let d=new Uint32Array((s-1)*(o-1)*6),m=0;for(let C=0;C<o-1;C++)for(let P=0;P<s-1;P++){let w=C*s+P,N=w+1,A=w+s,I=A+1;d[m++]=w,d[m++]=N,d[m++]=I,d[m++]=w,d[m++]=I,d[m++]=A}let p=new De;p.setAttribute("position",new Re(l,3).setUsage(As)),p.setAttribute("color",new Re(a,3).setUsage(As));let x=new Float32Array(c*3);for(let C=0;C<c;C++)x[C*3+2]=1;p.setAttribute("normal",new Re(x,3).setUsage(As));let y=new Float32Array(c*4);for(let C=0;C<c;C++)y[C*4+2]=t.h[C],y[C*4+3]=t.h[C];p.setAttribute("wall",new Re(y,4).setUsage(As)),p.setIndex(new Re(d,1));let M=new mn({vertexColors:!0,flatShading:!1,roughness:.8,metalness:e===Lr.aluminum?.5:.05,side:cn});Mm(M,t.bottom,!1,f);let v=new ye(p,M);this.content.add(v),this.stock={hm:t,geo:p,base:f,sides:this.makeSides(t,f)};let _=new mn({color:f.clone().multiplyScalar(.7),roughness:.9,side:cn});if(Mm(_,t.bottom,!0),this.content.add(new ye(p,_)),i){let C=new De;C.setAttribute("position",new Re(i.positions,3)),C.setIndex(new Re(i.indices,1)),C.computeVertexNormals(),this.partGhost=new ye(C,new mn({color:5153279,transparent:!0,opacity:.25,depthWrite:!1})),this.partGhost.visible=!1,this.content.add(this.partGhost)}this.tool=new Tn,this.content.add(this.tool),this.frame([t.x0,t.y0,t.bottom],[t.x0+(s-1)*t.cell,t.y0+(o-1)*t.cell,t.top])}makeSides(t,e){let i=[];for(let m=0;m<t.nx;m++)i.push(m);for(let m=1;m<t.ny;m++)i.push(m*t.nx+t.nx-1);for(let m=t.nx-2;m>=0;m--)i.push((t.ny-1)*t.nx+m);for(let m=t.ny-2;m>=0;m--)i.push(m*t.nx);let s=new Float32Array(i.length*6),o=new Float32Array(i.length*6),c=[],l=[[0,-1],[1,0],[0,1],[-1,0]],a=[t.nx,t.nx+t.ny-1,2*t.nx+t.ny-2];for(let m=0;m<i.length;m++){let p=i[m],x=t.x0+p%t.nx*t.cell,y=t.y0+Math.floor(p/t.nx)*t.cell;s.set([x,y,t.h[p],x,y,t.bottom],m*6);let[M,v]=l[m<a[0]?0:m<a[1]?1:m<a[2]?2:3];if(o.set([M,v,0,M,v,0],m*6),m<i.length-1){let _=m*2;c.push(_,_+1,_+3,_,_+3,_+2)}}let f=new De;f.setAttribute("position",new Re(s,3).setUsage(As)),f.setAttribute("normal",new Re(o,3)),f.setIndex(c);let d=new ye(f,new mn({color:e.clone().multiplyScalar(.85),roughness:.85,side:cn}));return this.content.add(d),{g:f,edge:i}}refreshStock(t,e,i){let s=this.stock;if(!s||e<t)return;let{hm:o,geo:c,base:l}=s,a=o.nx,f=o.ny,d=o.h,m=c.attributes.position,p=c.attributes.color,x=c.attributes.normal,y=c.attributes.wall,M=new ee,v=Math.max(0,t),_=Math.min(f-1,e),C=o.cell*1.5,P=(E,O,k)=>{let D=d[O*a+E],H=0;for(let G=-1;G<=1;G++)for(let z=-1;z<=1;z++){let W=E+z,$=O+G;(z||G)&&W>=0&&$>=0&&W<a&&$<f&&(H=Math.max(H,k*(d[$*a+W]-D)))}return H};for(let E=v;E<=_;E++)for(let O=0;O<a;O++){let k=E*a+O;m.array[k*3]=o.x0+O*o.cell+(o.sx?o.sx[k]:0),m.array[k*3+1]=o.y0+E*o.cell+(o.sy?o.sy[k]:0),m.array[k*3+2]=d[k];let D=o.op[k];if(D){let H=i[D-1];H.ink?M.copy(l).lerp(H,.9):(M.copy(l).lerp(H,.28),M.multiplyScalar(.82+.18*Math.max(0,Math.min(1,(d[k]-o.bottom)/Math.max(1,o.top-o.bottom)))))}else M.copy(l);p.array[k*3]=M.r,p.array[k*3+1]=M.g,p.array[k*3+2]=M.b}let w=m.array,N=Math.max(0,v-1),A=Math.min(f-1,_+1);for(let E=N;E<=A;E++)for(let O=0;O<a;O++){let k=E*a+O,D=y.array,H=P(O,E,1),G=P(O,E,-1);if(D[k*4]=0,D[k*4+1]=0,D[k*4+2]=d[k],D[k*4+3]=d[k],o.wx&&(o.wx[k]||o.wy[k])&&(H>C||G>C)){D[k*4]=o.wx[k],D[k*4+1]=o.wy[k],D[k*4+2]=d[k]-G,D[k*4+3]=d[k]+H,x.array[k*3]=0,x.array[k*3+1]=0,x.array[k*3+2]=1;continue}let z=(E*a+Math.max(0,O-1))*3,W=(E*a+Math.min(a-1,O+1))*3,$=(Math.max(0,E-1)*a+O)*3,K=(Math.min(f-1,E+1)*a+O)*3,ot=w[W]-w[z],j=w[W+1]-w[z+1],st=w[W+2]-w[z+2],rt=w[K]-w[$],Tt=w[K+1]-w[$+1],Nt=w[K+2]-w[$+2],wt=j*Nt-st*Tt,Vt=st*rt-ot*Nt,Xt=ot*Tt-j*rt,lt=Math.hypot(wt,Vt,Xt)||1;Xt<0&&(wt=-wt,Vt=-Vt,Xt=-Xt),x.array[k*3]=wt/lt,x.array[k*3+1]=Vt/lt,x.array[k*3+2]=Xt/lt}m.addUpdateRange(v*a*3,(_-v+1)*a*3),p.addUpdateRange(v*a*3,(_-v+1)*a*3),x.addUpdateRange(N*a*3,(A-N+1)*a*3),y.addUpdateRange(N*a*4,(A-N+1)*a*4),m.needsUpdate=!0,p.needsUpdate=!0,x.needsUpdate=!0,y.needsUpdate=!0;let I=s.sides.g.attributes.position;s.sides.edge.forEach((E,O)=>{I.array[O*6+2]=d[E]}),I.needsUpdate=!0}setTool(t,e){for(let m of[...this.tool.children])this.tool.remove(m),m.traverse(p=>{p.geometry?.dispose(),p.material?.dispose()});if(t.kind==="pen"||t.kind==="drag knife"){let m=new mn({color:t.kind==="pen"?2832999:11187132,metalness:.6,roughness:.4}),p=new mn({color:t.kind==="pen"?15026253:14015457,metalness:.85,roughness:.3}),x=6,y=26,M=3.5,v=new ye(new Ss(M*.55,x,32),p);v.rotation.x=-Math.PI/2,v.position.z=x/2;let _=new ye(new Un(M,M,y,32),m);_.rotation.x=Math.PI/2,_.position.z=x+y/2,this.tool.add(v,_);return}let i=t.diameter/2,s=t.kind==="surfacing"||i>6.35,o=s?Math.max(e+1,Math.min(8,i*.5)):Math.max(t.fluteLength||0,Math.min(25,Math.max(e+3,t.diameter*2))),c=new mn({color:14015457,metalness:.85,roughness:.3}),l;if(t.kind==="vbit"||t.kind==="chamfer"||t.kind==="drill"){let m=i/Math.tan((t.angle||(t.kind==="drill"?118:90))*Math.PI/360);l=new Tn;let p=new ye(new Ss(i,m,48),c);if(p.rotation.x=-Math.PI/2,p.position.z=m/2,l.add(p),o>m){let x=new ye(new Un(i,i,o-m,48),c);x.rotation.x=Math.PI/2,x.position.z=m+(o-m)/2,l.add(x)}}else if(t.kind==="ball"){l=new Tn;let m=new ye(new Un(i,i,o-i,64),c);m.rotation.x=Math.PI/2,m.position.z=i+(o-i)/2;let p=new ye(new Xi(i,48,24,0,Math.PI*2,Math.PI/2,Math.PI/2),c);p.rotation.x=Math.PI/2,p.position.z=i,l.add(m,p)}else l=new ye(new Un(i,i,o,64),c),l.rotation.x=Math.PI/2,l.position.z=o/2;let a=s?3.175:Math.max(i,Math.min(3.175,i*1.5)),f=20,d=new ye(new Un(a,a,f,32),new mn({color:11187132,metalness:.8,roughness:.35}));d.rotation.x=Math.PI/2,d.position.z=o+f/2,this.tool.add(l,d)}moveTool(t,e,i){this.tool.position.set(t,e,i)}showPaths(t){this.paths&&(this.content.remove(this.paths),this.paths.traverse(e=>{e.geometry?.dispose(),e.material?.dispose()})),this.paths=new Tn;for(let e of t){let i=e.track;if(!i)continue;let s=[],o=[];for(let l=4;l<i.length;l+=4)(i[l+3]>0?s:o).push(i[l-4],i[l-3],i[l-2]+.02,i[l],i[l+1],i[l+2]+.02);let c=(l,a,f)=>{if(!l.length)return;let d=new De;d.setAttribute("position",new Le(l,3));let m=new Ms(d,new $n({color:a,transparent:!0,opacity:f}));m.renderOrder=3,this.paths.add(m)};c(s,xn[e.kind]||"#1abc9c",.75),c(o,"#93a2b4",.3)}this.content.add(this.paths)}dispose(){this.alive=!1,this.resize.disconnect(),this.clear(),this.controls.dispose(),this.renderer.dispose()}}});function VM(){return new Promise((n,t)=>{let e=indexedDB.open(BM,1);e.onupgradeneeded=()=>e.result.createObjectStore("kv"),e.onsuccess=()=>n(e.result),e.onerror=()=>t(e.error)})}async function Vu(n,t){let e=await VM();return new Promise((i,s)=>{let o=e.transaction("kv",n),c=t(o.objectStore("kv"));o.oncomplete=()=>{e.close(),i(c?.result)},o.onerror=o.onabort=()=>{e.close(),s(o.error)}})}function HM(n){let t=new Uint8Array(n),e=2166136261;for(let i=0;i<t.length;i++)e^=t[i],e=Math.imul(e,16777619);return(e>>>0).toString(36)}async function XM(){}async function Am(){await XM();let n=await is("recent");if(Array.isArray(n))return n.filter(Dc);let t=await is("last");if(!t?.bytes)return[];let e=Oc(t.name,t.bytes);await ns(`part:${e}`,t);let i=[{key:e,name:t.name,size:t.bytes.byteLength,savedAt:t.savedAt||Date.now()}];return await ns("recent",i),await Nc("last"),i}async function Cm(n,t,e=Oc(n.name,n.bytes)){await ns(`part:${e}`,n);let i=GM(n.name,n.bytes);t.some(c=>c.key===i)&&await Nc(`part:${i}`);let s=[{key:e,name:n.name,size:n.bytes.byteLength,savedAt:n.savedAt},...t.filter(c=>c.key!==e&&c.key!==i)];for(let c of s.slice(Em))await Nc(`part:${c.key}`);let o=s.slice(0,Em);return await ns("recent",[...o,...(await Tm()).filter(c=>!Dc(c))]),o}async function Hu(n,t){await Nc(`part:${n}`);let e=t.filter(i=>i.key!==n);return await ns("recent",[...e,...(await Tm()).filter(i=>!Dc(i))]),e}var BM,zM,is,ns,Nc,Em,Dc,Tm,Oc,GM,Pm=Qt(()=>{BM="ncinlay",zM="nccam";is=n=>Vu("readonly",t=>t.get(n)).catch(()=>null),ns=(n,t)=>Vu("readwrite",e=>e.put(t,n)).catch(()=>{}),Nc=n=>Vu("readwrite",t=>t.delete(n)).catch(()=>{}),Em=10,Dc=n=>/\.(dxf|svg|pdf|ai)$/i.test(n?.name||""),Tm=async()=>{let n=await is("recent");return Array.isArray(n)?n:[]},Oc=(n,t)=>`${n}|${t.byteLength}|${HM(t)}`;GM=(n,t)=>`${n}|${t.byteLength}`});function Im(n){let t=/^\s*([-+]?[\d.]+(?:e[-+]?\d+)?)\s*([a-z%]*)\s*$/i.exec(n||"");if(!t||t[2]==="%")return null;let e=YM[t[2].toLowerCase()];return e?{mm:+t[1]*e,user:+t[1]}:null}function Rm(n){let t=/rgba?\(\s*(\d+)[, ]+(\d+)[, ]+(\d+)(?:[,/ ]+([\d.]+%?))?/.exec(n||"");return!t||t[4]!==void 0&&parseFloat(t[4])===0?null:"#"+[t[1],t[2],t[3]].map(e=>(+e).toString(16).padStart(2,"0")).join("")}function Lm(n){let t=new DOMParser().parseFromString(n,"image/svg+xml");if(t.querySelector("parsererror")||t.documentElement.nodeName.toLowerCase()!=="svg")throw new Error("This SVG could not be read. Save it again as plain SVG.");let e=t.documentElement,i=(e.getAttribute("viewBox")||"").trim().split(/[\s,]+/).map(Number),s=i.length===4&&i.every(Number.isFinite)&&i[2]>0&&i[3]>0,o=Im(e.getAttribute("width")),c=Im(e.getAttribute("height")),l=s?i[2]:o?.user??0,a=s?i[3]:c?.user??0,f=o&&s?o.mm/i[2]:c&&s?c.mm/i[3]:o?o.mm/o.user:25.4/96,d=o&&/[a-z]+$/i.exec(e.getAttribute("width"))?.[0]||"px",m=document.createElement("div");m.style.cssText="position:absolute;left:-100000px;top:0;width:0;height:0;overflow:hidden;opacity:0;pointer-events:none";let p=document.importNode(e,!0);s?(p.setAttribute("width",String(i[2])),p.setAttribute("height",String(i[3])),p.setAttribute("preserveAspectRatio","none")):(l&&p.setAttribute("width",String(l)),a&&p.setAttribute("height",String(a))),m.appendChild(p),document.body.appendChild(m);let x=[],y={},M=v=>{y[v]=(y[v]||0)+1};try{ZM(p);let v=s?i[3]:a||p.getBBox().height,_=p.querySelectorAll("path, rect, circle, ellipse, line, polyline, polygon, text, image");for(let C of _){if(C.closest($M))continue;let P=getComputedStyle(C);if(P.display==="none"||P.visibility==="hidden")continue;let w=C.nodeName.toLowerCase();if(w==="text"){M("text");continue}if(w==="image"){M("image");continue}let N=P.stroke!=="none"&&parseFloat(P.strokeOpacity)!==0?Rm(P.stroke):null,A=P.fill!=="none"&&parseFloat(P.fillOpacity)!==0?Rm(P.fill):null;if(!N&&!A)continue;let I=C.getCTM();if(!I)continue;let E=qM(C);for(let O of JM(C,w)){let k=O.pts.map(([H,G])=>[(I.a*H+I.c*G+I.e)*f,(v-(I.b*H+I.d*G+I.f))*f]),D=hs(k,O.closed);D.length<2||x.push({pts:D,closed:O.closed&&D.length>2,color:N||A,layer:E,filled:!!A})}}}finally{m.remove()}return{shapes:x,units:d,skipped:y}}function qM(n){for(let t=n.parentElement;t&&t.nodeName.toLowerCase()!=="svg";t=t.parentElement)if(t.getAttribute("inkscape:groupmode")==="layer")return t.getAttribute("inkscape:label")||t.id||"";return""}function ZM(n){for(let t=0;t<6;t++){let e=n.querySelectorAll("use");if(!e.length)return;for(let i of e){let s=i.getAttribute("href")||i.getAttributeNS("http://www.w3.org/1999/xlink","href")||"",o=s.startsWith("#")?n.querySelector(`[id="${CSS.escape(s.slice(1))}"]`):null,c=document.createElementNS("http://www.w3.org/2000/svg","g");for(let f of i.attributes)["href","xlink:href","x","y","width","height","transform"].includes(f.name)||c.setAttribute(f.name,f.value);let l=parseFloat(i.getAttribute("x"))||0,a=parseFloat(i.getAttribute("y"))||0;if(c.setAttribute("transform",`${i.getAttribute("transform")||""} translate(${l} ${a})`),o&&!o.contains(i)){let f=o.nodeName.toLowerCase()==="symbol"?Object.assign(document.createElementNS("http://www.w3.org/2000/svg","g"),{innerHTML:o.innerHTML}):o.cloneNode(!0);f.removeAttribute("id"),c.appendChild(f)}i.replaceWith(c)}}}function JM(n,t){switch(t){case"path":try{return Xc(n.getAttribute("d"))}catch{return[]}case"line":return[{pts:[[tn(n,"x1"),tn(n,"y1")],[tn(n,"x2"),tn(n,"y2")]],closed:!1}];case"polyline":case"polygon":{let e=(n.getAttribute("points")||"").trim().split(/[\s,]+/).map(Number),i=[];for(let s=0;s+1<e.length;s+=2)i.push([e[s],e[s+1]]);return t==="polygon"&&i.length>2&&i.push(i[0].slice()),i.length>1?[{pts:i,closed:t==="polygon"}]:[]}case"circle":{let e=tn(n,"r");return e>0?[{pts:sa(tn(n,"cx"),tn(n,"cy"),e),closed:!0}]:[]}case"ellipse":{let e=tn(n,"rx"),i=tn(n,"ry");if(!(e>0&&i>0))return[];let s=ra(tn(n,"cx"),tn(n,"cy"),e,0,i/e);return s[s.length-1]=s[0].slice(),[{pts:s,closed:!0}]}case"rect":{let e=tn(n,"x"),i=tn(n,"y"),s=tn(n,"width"),o=tn(n,"height");if(!(s>0&&o>0))return[];let c=n.hasAttribute("rx")?tn(n,"rx"):tn(n,"ry"),l=n.hasAttribute("ry")?tn(n,"ry"):c;if(c=Math.min(c,s/2),l=Math.min(l,o/2),!(c>0))return[{pts:[[e,i],[e+s,i],[e+s,i+o],[e,i+o],[e,i]],closed:!0}];let a=Math.max(c,l),f=(m,p,x)=>Bs(0,0,a,x,x+Math.PI/2,!0).map(([y,M])=>[m+y/a*c,p+M/a*l]),d=[...f(e+s-c,i+o-l,0),...f(e+c,i+o-l,Math.PI/2),...f(e+c,i+l,Math.PI),...f(e+s-c,i+l,Math.PI*1.5)];return d.push(d[0].slice()),[{pts:d,closed:!0}]}}return[]}var YM,$M,tn,Nm=Qt(()=>{Pc();YM={mm:1,cm:10,in:25.4,pt:25.4/72,pc:25.4/6,px:25.4/96,"":25.4/96},$M="defs, clipPath, mask, symbol, marker, pattern, metadata, title, desc";tn=(n,t)=>parseFloat(n.getAttribute(t))||0});function Fm(n,t,e,i,s,o,c,l){let a=c==="hardwood";if(!a&&!(c==="softwood"))return"";let d=a?5:3,m=()=>(d=(d*9301+49297)%233280,d/233280),p=o/200,x="",y=i;for(;y<i+o;){let M=(a?1+m()*2.5:3+m()*9)*p,v=a?.1+m()*.16:.05+m()*.09;x+=`<rect x="${qt(e)}" y="${qt(y)}" width="${qt(s)}" height="${qt(M)}" opacity="${v.toFixed(3)}"/>`,y+=M+(a?2+m()*5:6+m()*14)*p}return`<g pointer-events="none"><clipPath id="${n}"><polygon points="${t}"/></clipPath><g clip-path="url(#${n})" fill="${l}">${x}</g></g>`}function Xu(n,t,e){let i=am(n,t),s=`ncs${++jM}`,o=500,c=322,l=74,a=o-150,f=46,d=232,m=Math.min((a-l)/(i.x1-i.x0),(d-f)/(i.y1-i.y0)),p=l+(a-l-(i.x1-i.x0)*m)/2,x=f+(d-f-(i.y1-i.y0)*m)/2,y=wt=>p+(wt-i.x0)*m,M=wt=>x+(wt-i.y0)*m,v=wt=>wt.map(([Vt,Xt])=>`${qt(y(Vt))},${qt(M(Xt))}`).join(" "),_=n.pocket?.material,C=n.plug?.material,P=Om(_),w=Om(C),N=(_||"")===(C||""),A=N?Gu(w[0],"#2b1a0e",.5):w[0],I=N?Gu(w[1],"#2b1a0e",.5):w[1],E=N?Gu(w[4],"#000000",.2):w[4],O=i.y0,k=M(0),D=M(i.d),H=M(i.db),G=y(i.x1),z=y(i.x0),W=y(0),$=y(i.W0),K=[[i.db*t,i.db],[i.W0-i.db*t,i.db],[i.W0-i.d*t,i.d],[i.d*t,i.d]],ot=(wt,Vt,Xt,lt,mt,Ut,Kt=!1)=>`<line x1="${qt(mt[0])}" y1="${qt(Vt)}" x2="${qt(wt+(mt[0]<wt?-4:4))}" y2="${qt(Vt)}" class="ncc-fig-ext"/><line x1="${qt(Ut[0])}" y1="${qt(Xt)}" x2="${qt(wt+(Ut[0]<wt?-4:4))}" y2="${qt(Xt)}" class="ncc-fig-ext"/>`+(Math.abs(Xt-Vt)>16?`<line x1="${qt(wt)}" y1="${qt(Vt+1)}" x2="${qt(wt)}" y2="${qt(Xt-1)}" class="ncc-fig-dim" marker-start="url(#${s}a)" marker-end="url(#${s}a)"/>`:`<line x1="${qt(wt)}" y1="${qt(Vt)}" x2="${qt(wt)}" y2="${qt(Xt)}" class="ncc-fig-dim"/>`)+(Kt?Fc(wt+10+(String(lt).length*7.4+20)/2,(Vt+Xt)/2,lt):Fc(wt,(Vt+Xt)/2,lt,{rotate:!0})),j=[];if(j.push(`<defs>
    <linearGradient id="${s}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P[0]}"/><stop offset="1" stop-color="${P[1]}"/></linearGradient>
    <linearGradient id="${s}p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${A}"/><stop offset="1" stop-color="${I}"/></linearGradient>
    <marker id="${s}a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10z" class="ncc-fig-accent-fill"/></marker>
  </defs>`),j.push(`<text x="${o/2}" y="22" class="ncc-fig-cap">Fitted \xB7 pocket and plug, in section</text>`),j.push(`<polygon points="${v(i.board)}" fill="url(#${s}b)" class="ncc-fig-edge"/>`+Fm(`${s}gb`,v(i.board),z,k,G-z,M(i.Tp)-k,_,P[4])),j.push(`<polygon points="${v(K)}" class="ncc-fig-gap"/>`),j.push(`<polygon points="${v(i.plug)}" fill="url(#${s}p)" class="ncc-fig-edge"/>`+Fm(`${s}gp`,v(i.plug),y(-i.lip),M(O),y(i.W0+i.lip)-y(-i.lip),M(i.db)-M(O),C,E)),j.push(`<line x1="${qt(z-6)}" y1="${qt(k)}" x2="${qt(G+6)}" y2="${qt(k)}" class="ncc-fig-z0"/>`),n.cutout&&n.cutout!=="off"){let wt=M(O)-5,Vt=M(-i.e)+5;if(j.push(`<path d="M${qt(y(-i.lip))} ${qt(wt)}V${qt(Vt)}M${qt(y(i.W0+i.lip))} ${qt(wt)}V${qt(Vt)}" class="ncc-fig-path"/>`),n.cutout==="tabs"){let Xt=Math.min(M(-i.e)-M(O),10);j.push(`<rect x="${qt(y(-i.lip)-3)}" y="${qt(M(-i.e)-Xt)}" width="6" height="${qt(Xt)}" class="ncc-fig-tab"/><rect x="${qt(y(i.W0+i.lip)-3)}" y="${qt(M(-i.e)-Xt)}" width="6" height="${qt(Xt)}" class="ncc-fig-tab"/>`)}}let st=z-40,rt=G+24;if(j.push(ot(st,k,D,`${e(i.d)} deep`,[z],[y(i.d*t)])),i.e>.001&&j.push(ot(rt,M(-i.e),k,`${e(i.e)} proud`,[y(i.W0+i.lip),0],[G,0],!0)),j.push(ot(rt,H,D,`${e(i.g)} gap`,[y(i.W0-i.db*t),0],[y(i.W0-i.d*t),0],!0)),j.push(Fc((y(i.d*t/2)+z)/2+6,(k+D)/2,`${Math.round(2*Math.atan(t)*180/Math.PI)}\xB0 V`,{muted:!0})),i.lip>.001){let wt=M(O)-14;j.push(`<line x1="${qt($)}" y1="${qt(M(O)-3)}" x2="${qt($)}" y2="${qt(wt-4)}" class="ncc-fig-ext"/><line x1="${qt(y(i.W0+i.lip))}" y1="${qt(M(O)-3)}" x2="${qt(y(i.W0+i.lip))}" y2="${qt(wt-4)}" class="ncc-fig-ext"/><line x1="${qt($+1)}" y1="${qt(wt)}" x2="${qt(y(i.W0+i.lip)-1)}" y2="${qt(wt)}" class="ncc-fig-dim" marker-start="url(#${s}a)" marker-end="url(#${s}a)"/>`+Fc(($+y(i.W0+i.lip))/2,wt-14,`${e(i.lip)} lip`))}let Tt=!n.cutout||n.cutout==="off"?"the lip stays in the board":n.cutout==="tabs"?"cut out through the lip, with tabs":"cut out through the lip";j.push(`<text x="${o/2}" y="${c-58}" class="ncc-fig-note">${e(i.Tp)} pocket board \xB7 ${e(i.Tg)} plug board</text>`),j.push(`<text x="${o/2}" y="${c-40}" class="ncc-fig-note">${Tt}</text>`);let Nt=i.issues.includes("pocket")?"The pocket is as deep as its board.":i.issues.includes("backing")?`Only ${e(i.backing)} of backing is left behind the lip.`:"";return j.push(Nt?`<text x="${o/2}" y="${c-18}" class="ncc-fig-warn">${Nt}</text>`:`<text x="${o/2}" y="${c-18}" class="ncc-fig-note">the plug sits ${e(i.g)} above the floor and stands ${e(i.e)} proud</text>`),`<svg viewBox="0 0 ${o} ${c}" role="img" aria-label="The inlay in section: the plug seated in the pocket">${j.join("")}</svg>`}var Dm,Om,Gu,qt,jM,Fc,Um=Qt(()=>{Ou();Dm={"":["#e9dcc6","#c9b493","#3a2e1e","#4a3d2a","#6b5a40","#5c4628"],mdf:["#e9dcc6","#c9b493","#3a2e1e","#4a3d2a","#6b5a40","#5c4628"],softwood:["#f4e3b8","#dbb878","#4a3720","#5a4220","#7a5d30","#8a6a3a"],hardwood:["#c99a6b","#8f6640","#2a1b0f","#2f1f10","#4a3420","#5a3d22"],hdpe:["#f6f7f4","#d9dcd8","#8a9196","#3f464c","#5d656c","#b0b6ba"],acrylic:["#e2f2f7","#aed3e0","#5f8796","#2c4d5a","#46697a","#8fb8c6"],polycarbonate:["#eef3f4","#c3d0d4","#6e7f86","#334247","#55666d","#9eaeb4"],aluminum:["#e7ebef","#a7b0b9","#4a525b","#2a3138","#454e57","#7d8792"],foam:["#eccb92","#cfa258","#6a4a20","#5a3d14","#7a5826","#9a7438"]},Om=n=>Dm[n]||Dm[""],Gu=(n,t,e)=>{let i=c=>[1,3,5].map(l=>parseInt(c.substr(l,2),16)),s=i(n),o=i(t);return`#${s.map((c,l)=>Math.round(c+(o[l]-c)*e).toString(16).padStart(2,"0")).join("")}`},qt=n=>n.toFixed(2),jM=0;Fc=(n,t,e,{rotate:i=!1,muted:s=!1}={})=>{let o=String(e).length*7.4+20;return`<g transform="translate(${qt(n)} ${qt(t)})${i?" rotate(-90)":""}"><rect x="${qt(-o/2)}" y="-11" width="${qt(o)}" height="22" rx="11" class="ncc-fig-pill${s?" ncc-fig-pill--muted":""}"/><text y="4" class="ncc-fig-pill-text">${e}</text></g>`}});function Bm(n){return km||=(async()=>{let t=async o=>{let c=await fetch(n.file(`lib/${o}`));if(!c.ok)throw new Error(`lib/${o}: ${c.status}`);return URL.createObjectURL(new Blob([await c.text()],{type:"text/javascript"}))},[e,i]=await Promise.all([t("pdf.min.mjs"),t("pdf.worker.min.mjs")]),s=await import(e);return s.GlobalWorkerOptions.workerSrc=i,s})().catch(t=>{throw km=null,t})}var km,zm=Qt(()=>{km=null});function Uc(n,t,e){if(n=String(n??""),KM.test(n))return null;n=n.replace(/,/g,".");var i=tS(n,t,e);return i!==null?i:QM(n,t,e)}function Vm(n){var t={mm:1,cm:10,in:25.4,inch:25.4,inches:25.4,'"':25.4};return n==="feed"&&(t["mm/min"]=1,t["mm/m"]=1,t["in/min"]=25.4,t["in/m"]=25.4,t["inch/min"]=25.4,t.ipm=25.4,t["mm/s"]=60,t["mm/sec"]=60,t["in/s"]=25.4*60,t["in/sec"]=25.4*60,t.ips=25.4*60),t}function QM(n,t,e){var i=String(n??"").trim().toLowerCase().replace(/[”″]/g,'"').replace(/''/g,'"'),s=Vm(e),o=t?25.4:1,c=0,l=function(){for(;i[c]===" ";)c++},a=function(){var x=/^(?:(\d+)\/(\d+)(?![\d.])|(\d+(?:\.\d*)?|\.\d+))\s*([a-z"]+(?:\/[a-z]+)?)?/.exec(i.slice(c));if(!x||+x[2]==0)return null;c+=x[0].length;var y=x[1]!=null?x[1]/x[2]:parseFloat(x[3]);return x[4]?Object.prototype.hasOwnProperty.call(s,x[4])?{v:y*s[x[4]],d:1}:null:{v:y,d:0}},f,d=function(x){if(l(),!x&&(i[c]==="-"||i[c]==="+")){var y=i[c++]==="-",M=d(!0);return M&&{v:y?-M.v:M.v,d:M.d}}if(i[c]!=="(")return a();c++;var v=f();return l(),!v||i[c]!==")"?null:(c++,v)},m=function(){for(var x=d();;){l();var y=i[c];if(y!=="*"&&y!=="/")return x;c++;var M=d();if(!x||!M)return null;if(y==="*"){if(x.d+M.d>1)return null;x={v:x.v*M.v,d:x.d+M.d}}else{if(M.d||M.v===0)return null;x={v:x.v/M.v,d:x.d}}}};f=function(){for(var x=m();;){l();var y=i[c];if(y!=="+"&&y!=="-")return x;c++;var M=m();if(!x||!M)return null;x.d!==M.d&&(x.d?M={v:M.v*o,d:1}:x={v:x.v*o,d:1}),x={v:y==="+"?x.v+M.v:x.v-M.v,d:x.d}}};var p=f();return l(),!p||c<i.length||!isFinite(p.v)?null:parseFloat((p.d?p.v/o:p.v).toFixed(t?4:3))}function tS(n,t,e){var i=String(n??"").trim().toLowerCase().replace(/[”″]/g,'"').replace(/''/g,'"'),s=i.match(/^([+-])?\s*(\d+(?:\.\d*)?|\.\d+)(?:(?:\s+|-)(\d+)\/(\d+)|\/(\d+))?\s*([a-z"/]*)$/);if(!s)return null;var o=parseFloat(s[2]),c;if(s[3]!=null){if(/\./.test(s[2])||+s[4]==0)return null;c=o+ +s[3]/+s[4]}else if(s[5]!=null){if(/\./.test(s[2])||+s[5]==0)return null;c=o/+s[5]}else c=o;s[1]==="-"&&(c=-c);var l=Vm(e),a=s[6];if(!a)return c;if(!Object.prototype.hasOwnProperty.call(l,a))return null;var f=c*l[a],d=t?f/25.4:f;return parseFloat(d.toFixed(t?4:3))}function Yu(n,t){return parseFloat(n.toFixed(t?4:3))}function eS(n,t){return t?n/Wu:n}function nS(n,t){if(!t)return n;for(var e=n*Wu,i=Yu(n,!0),s=0;s<=4;s++){var o=parseFloat(e.toFixed(s));if(Yu(o/Wu,!0)===i)return o}return e}function Hm(n,t){return String(Yu(eS(n,t),t))}function kc(n,t,e){var i=Uc(n,t,e);return i==null?null:nS(i,t)}function Gm(n,t){return n==="length"?t?{step:.0625,fine:.005}:{step:1,fine:.1}:n==="feed"?t?{step:5,fine:.5}:{step:100,fine:10}:{step:1,fine:.1}}function Xm(n,t){t=t||{};function e(){return typeof t.imperial=="function"?!!t.imperial():!!t.imperial}function i(l){return l&&l.getAttribute&&l.tagName==="INPUT"&&l.getAttribute("data-unit")?l:null}function s(l){var a=Uc(l.value,e(),l.getAttribute("data-unit"));a==null||String(a)===l.value.trim()||(l.value=a,l.dispatchEvent(new Event("input",{bubbles:!0})))}function o(l){var a=i(l.target);a&&s(a)}function c(l){var a=i(l.target);if(!(!a||a.disabled||a.readOnly)){if(l.key==="Enter"){s(a);return}if(!(t.arrows===!1||l.key!=="ArrowUp"&&l.key!=="ArrowDown")&&!(a.parentNode&&a.parentNode.classList&&a.parentNode.classList.contains("nc-step"))){var f=e(),d=Uc(a.value,f,a.getAttribute("data-unit"));(d==null||!isFinite(d))&&(d=0);var m=Gm(a.getAttribute("data-unit"),f),p=parseFloat(a.getAttribute("data-step")),x=p>0?p:m.step,y=l.ctrlKey||l.metaKey?.001:l.shiftKey?x*10:l.altKey?m.fine:x;a.hasAttribute("data-integer")&&(y=Math.max(1,y));var M=d+(l.key==="ArrowUp"?y:-y),v=parseFloat(a.getAttribute("data-min")!=null?a.getAttribute("data-min"):a.getAttribute("min"));if(isFinite(v)&&M<v){if(!Number.isInteger(v)){l.preventDefault();return}M=v}M=parseFloat(M.toFixed(f?4:3)),l.preventDefault(),String(M)!==a.value&&(a.value=M,a.dispatchEvent(new Event("input",{bubbles:!0})),t.onStep&&t.onStep(a))}}}return n.addEventListener("blur",o,!0),n.addEventListener("keydown",c,!0),function(){n.removeEventListener("blur",o,!0),n.removeEventListener("keydown",c,!0)}}function Wm(n,t){t=t||{};var e=n.ownerDocument||document;function i(){return typeof t.imperial=="function"?!!t.imperial():!!t.imperial}function s(D,H,G){var z=D.getAttribute(H)!=null?D.getAttribute(H):D.getAttribute(G),W=z==null||z===""?NaN:parseFloat(z);return isFinite(W)?W:null}function o(D){var H=i(),G=t.stepOf&&t.stepOf(D,H)||{step:s(D,"data-step","step"),min:s(D,"data-min","min"),max:s(D,"data-max","max")};return{step:G.step>0?G.step:Gm(D.getAttribute("data-unit"),H).step,min:G.min==null?-1/0:G.min,max:G.max==null?1/0:G.max,blankOk:!!G.blankOk||D.hasAttribute("data-blank-ok")}}function c(D){var H=D.value.trim();if(!H)return null;var G=D.getAttribute("data-unit")?Uc(H,i(),D.getAttribute("data-unit")):Number(H.replace(",","."));return G==null||!isFinite(G)?null:G}function l(D){var H=String(D);return H.indexOf(".")<0?0:H.length-H.indexOf(".")-1}function a(D,H){D.dispatchEvent(new Event(H,{bubbles:!0}))}function f(D,H,G){if(D.disabled||D.readOnly)return!1;var z=o(D),W=z.step*(G||1),$=c(D);if($==null&&H<0&&z.blankOk)return!1;$==null&&($=0);var K=(H>0?Math.floor($/W+1e-6)+1:Math.ceil($/W-1e-6)-1)*W;if(!isFinite(K))return!1;K=Math.min(z.max,Math.max(z.min,K));var ot=String(Number(K.toFixed(l(z.step)+2)));return ot===D.value.trim()?!1:(D.value=ot,a(D,"input"),!0)}function d(D,H){if(D===H||/^(SELECT|BUTTON|TEXTAREA|INPUT)$/.test(D.tagName))return"";if(D.nodeType===3)return D.nodeValue;for(var G="",z=D.firstChild;z;z=z.nextSibling)G+=d(z,H);return G}function m(D){var H=D.input,G="",z=H.labels&&H.labels.length?H.labels[0]:D.el.closest&&D.el.closest("label");z&&(G=d(z,D.el));var W=!G.trim()&&H.getAttribute("aria-labelledby");return W&&(G=W.split(/\s+/).map(function($){var K=$&&e.getElementById($);return K?d(K,D.el):""}).join(" ")),G.trim()||(G=H.getAttribute("aria-label")||""),G.replace(/\s+/g," ").trim()||"value"}function p(D,H){D.getAttribute("aria-label")!==H&&D.setAttribute("aria-label",H)}function x(D){var H=D.input,G=o(H),z=c(H),W=H.disabled||H.readOnly,$=t.nameOf&&t.nameOf(H)||m(D);D.minus.disabled=W||(z!=null?z<=G.min+1e-9:G.blankOk),D.plus.disabled=W||z!=null&&z>=G.max-1e-9,D.el.classList.toggle("is-disabled",!!H.disabled),D.el.classList.toggle("is-readonly",!!H.readOnly),p(D.minus,"Decrease "+$),p(D.plus,"Increase "+$)}var y=null,M=null,v=null,_=!1;function C(D){a(D,"change"),t.onCommit&&t.onCommit(D)}function P(){if(y&&(clearTimeout(y),y=null),M){var D=M;M=null,D.value!==v&&C(D)}}function w(){if(M&&!_){var D=M;y&&(clearTimeout(y),y=null),M=null,D.value!==v&&(D.value=v,a(D,"input"));return}P()}function N(D,H,G){var z=e.createElement("button");return z.type="button",z.className="nc-step-btn",z.textContent=D,z.tabIndex=-1,z.addEventListener("pointerdown",function(W){if(!(W.button!==0||z.disabled)){W.preventDefault(),P(),M=G,v=G.value,_=!1,f(G,H);var $=400,K=function(){if(_=!0,!f(G,H))return P();$=Math.max(50,$*.8),y=setTimeout(K,$)};y=setTimeout(K,$)}}),z.addEventListener("pointerup",P),z.addEventListener("pointerleave",P),z.addEventListener("pointercancel",w),z.addEventListener("contextmenu",function(W){W.preventDefault()}),z.addEventListener("click",function(W){W.detail===0&&!z.disabled&&f(G,H)&&C(G)}),z}function A(D){D.key!=="ArrowUp"&&D.key!=="ArrowDown"||(D.preventDefault(),f(D.target,D.key==="ArrowUp"?1:-1,D.shiftKey?10:1)&&C(D.target))}if(t.css!==!1&&e.head&&!e.getElementById("nc-step-css")){var I=e.createElement("style");I.id="nc-step-css",I.textContent=iS,e.head.appendChild(I)}var E=[];Array.prototype.forEach.call(n.querySelectorAll(t.selector||"input[data-unit], input[data-step]"),function(D){if(!(D.parentNode&&D.parentNode.classList&&D.parentNode.classList.contains("nc-step"))){var H={el:e.createElement("div"),input:D,minus:N("\u2212",-1,D),plus:N("+",1,D)};H.el.className="nc-step",D.parentNode.insertBefore(H.el,D),H.el.appendChild(H.minus),H.el.appendChild(D),H.el.appendChild(H.plus),D.addEventListener("keydown",A),E.push(H)}});function O(){E.forEach(x)}function k(D){for(var H=D&&D.target,G=0;G<E.length;G++)if(E[G].input===H){x(E[G]);return}O()}return n.addEventListener("input",k),n.addEventListener("change",O),O(),{refresh:O,unwire:function(){P(),n.removeEventListener("input",k),n.removeEventListener("change",O),E.forEach(function(D){D.input.removeEventListener("keydown",A),D.el.parentNode.insertBefore(D.input,D.el),D.el.parentNode.removeChild(D.el)}),E=[]}}}var Wu,KM,iS,Ym=Qt(()=>{Wu=25.4;KM=/(^|[^\d])([1-9]\d*),(\d{3})(?!\d)/;iS='.nc-step{display:flex;align-items:stretch;width:100%;height:36px;box-sizing:border-box;border:1px solid var(--color-border,#888);border-radius:var(--radius-small,4px);background:var(--color-surface,#fff);overflow:hidden}.nc-step:focus-within{border-color:var(--color-accent,#1abc9c)}.nc-step:has([aria-invalid="true"]){border-color:#d32f2f}.nc-step.is-disabled{opacity:.55}.nc-step.is-readonly .nc-step-btn{visibility:hidden}.nc-step>input{flex:1 1 0;min-width:0;width:0;height:100%;margin:0;border:0 !important;border-radius:0;background:transparent;padding:0 4px;text-align:center;box-shadow:none !important;outline:none}.nc-step-btn{flex:0 0 34px;border:0 !important;padding:0 !important;margin:0;border-radius:0 !important;min-width:0 !important;background:color-mix(in srgb,var(--color-text-secondary,#888) 20%,var(--color-surface,#fff)) !important;color:var(--color-text-primary,#222) !important;font-family:inherit;font-size:1.25rem !important;font-weight:700;line-height:1;cursor:pointer;touch-action:manipulation;user-select:none;-webkit-user-select:none}.nc-step-btn:active:not(:disabled){background:color-mix(in srgb,var(--color-accent,#1abc9c) 35%,var(--color-surface,#fff)) !important}.nc-step-btn:disabled{opacity:.4;cursor:default}'});var qm={};qu(qm,{mountApp:()=>rS});function rS(n,t,e){let i={get:async b=>{let T=await fetch(t.base+b);if(!T.ok)throw new Error(`${b}: ${T.status}`);return T.json()},post:(b,T)=>fetch(t.base+b,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(T)}),put:(b,T)=>fetch(t.base+b,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(T)})},s="/api/plugins/com.tmuka.ncinlay/settings",o={},c=b=>l({tabs:{...o.tabs,[b]:a.job.tabs[b]}}),l=async b=>{let T={...o,...b};try{let V=await i.put(s,T);if(!V.ok)throw new Error(`ncSender said ${V.status}`);return o=T,!0}catch(V){return console.warn("[inlays] settings save failed:",V),!1}},a={step:1,maxStep:1,fileName:"",loading:"",error:"",up:"top",analysis:null,part:null,orient:{turn:0,fx:!1,fy:!1},scale:null,rot:null,lock:!0,fileSize:null,meshKind:null,tools:[],numbering:"slot",safeZ:null,safeZCommand:!1,connected:!1,units:"mm",limits:{},travel:null,job:null,plan:null,planning:!1,result:null,simChecks:null,toast:"",recent:[],partKey:null,raw:null,a:null,groups:[],sel:new Set,info:null},f=new Lc,d=b=>!!b.toolNumber&&(!a.slots||b.toolNumber<=a.slots),m=(b,T)=>ps.num(b,a.units,T),p=(b,T)=>ps.len(b,a.units,T),x=()=>a.units==="in",y=()=>{let b=a.job.inlay[a.job.inlayPart];a.job.material=b.material,a.job.stock.thickness=b.thickness},M=b=>Hm(b,x()),v=b=>{let T=kc(b.value,x());return T!=null&&Number.isFinite(T)&&T>0?T:null},_=0,C=um(t.base).then(b=>{a.safeZCommand=b});(async()=>{let[b,T,V,B,F,J]=await Promise.all([i.get("/api/settings").catch(()=>({})),i.get("/api/tools").catch(()=>[]),i.get("/api/firmware").catch(()=>null),i.get("/api/server-state").catch(()=>null),i.get(s).catch(()=>null),i.get("/api/plugins").catch(()=>null)]);o=F&&typeof F=="object"?F:{};try{let ge=(Array.isArray(J)?J:J?.plugins||[]).find(r=>r.id==="com.tmuka.spoilboard-toolbox");if(ge&&ge.enabled!==!1){let r=await i.get("/api/plugins/com.tmuka.spoilboard-toolbox/settings"),h=parseFloat(r?.stockT);a.stockT=h>0?h*(r.units==="imperial"?25.4:1):0}}catch{a.stockT=0}a.saveToFm=!!o.saveToFileManager,a.units=ps.unitsFrom(b?.unitsPreference),a.numbering=b?.tool?.numbering==="toolId"?"toolId":"slot",a.slots=Math.max(0,Number(b?.tool?.count)||0);let ut=b?.tool?.probe?Number(b?.tool?.probeToolNumber)||99:null,vt=Number(b?.safeZHeight);a.safeZ=Number.isFinite(vt)?vt:null,a.tools=Bf(Array.isArray(T)?T:T?.tools),a.numbering=kf(a.numbering,a.tools,a.slots,ut);let ht=V?.settings||{},at=ge=>{let r=parseFloat(ht[ge]?.value);return Number.isFinite(r)&&r>0?r:null},dt=B?.machineState,St=!!ht[395]||/grblhal/i.test(B?.greetingMessage||""),Et=dt?.connected&&dt?.status==="Idle"&&(!B?.senderStatus||B.senderStatus==="idle"),Wt=St&&Et?zf(await fm({base:t.base})):[];a.limits={...Vf(ht,Wt),maxFeed:Math.min(at("110")||1/0,at("111")||1/0,1/0),maxPlunge:at("112")||void 0},Number.isFinite(a.limits.maxFeed)||delete a.limits.maxFeed;let re=Math.min(at("120")||1/0,at("121")||1/0);Number.isFinite(re)&&(a.limits.accel=re),a.maxRapid=Math.min(at("110")||5e3,at("111")||5e3),at("130")&&at("131")&&(a.travel={x:at("130"),y:at("131"),z:at("132")}),a.connected=!!B?.machineState?.connected,wt(),a.recent=await Am(),a.recent.length&&!a.a&&!a.loading&&ot(a.recent[0].key)})();let P=0,w=/\.(dxf|svg|pdf|ai)$/i;async function N(b,T=null){if(!b&&!T)return;let V=++P,B=()=>V!==P,F=T?T.name:b.name;if(!w.test(F)){a.error=/\.(step|stp|stl|3mf)$/i.test(F)?"That\u2019s a 3D part: open it in ncCAM. inlays reads drawings: DXF, SVG, PDF or AI.":"Open a DXF, SVG, PDF or AI drawing.",wt();return}a.fileName=F,a.loading=`Reading ${F}\u2026`,a.error="",a.plan=null,a.result=null,a.a=null,a.part=null,a.sel=new Set,a.step=1,a.maxStep=1,wt();try{let J=T?T.bytes:await b.arrayBuffer();if(B())return;let ut=Oc(F,J);if(!T&&a.recent.some(St=>St.key===ut)){let St=await is(`part:${ut}`);if(B())return;St?.bytes&&j(St.bytes,J)&&(T={...St,bytes:J})}let vt=F.split(".").pop().toLowerCase(),ht;if(vt==="dxf"?ht=$c(new TextDecoder().decode(J)):vt==="svg"?ht=Lm(new TextDecoder().decode(J)):ht=await qc(new Uint8Array(J.slice(0)),await Bm(t)),B())return;let at=tf(ht.shapes);if(!at.shapes.length)throw new Error("No lines or shapes were found in this drawing. Text must be converted to curves (outlines) first.");let dt=Object.entries(ht.skipped||{}).filter(([,St])=>St>0).map(([St,Et])=>`${Et} ${St}`);if(a.info={units:ht.units,notes:dt.length?`Not drawn: ${dt.join(", ")} (convert text and hatches to curves to cut them).`:""},a.raw=at.shapes,a.bytes=J.slice(0),a.partKey=ut,a.scale=T?.scale||1,a.orient={turn:0,fx:!1,fy:!1,...T?.orient},await A(T?.job),B())return;K()}catch(J){if(B())return;a.error=J.message||String(J),a.fileName="",a.a=null}a.loading="",wt()}async function A(b){let T=a.orient,V=a.scale===1&&!T.turn&&!T.fx&&!T.fy,B=([St,Et])=>{let Wt=T.fx?-St:St,re=T.fy?-Et:Et;for(let ge=0;ge<T.turn;ge++)[Wt,re]=[-re,Wt];return[Wt*a.scale,re*a.scale]},[F,J]=B([1,0]),[ut,vt]=B([0,1]),ht=V?a.raw:Qu(a.raw,[F,J,ut,vt,0,0]),at=a.groups;if(a.a=wc(ht),a.groups=nm(a.a),b?.groups&&at?.length){let St={};for(let Et of a.groups){let Wt=at.find(re=>re.idx.includes(Et.idx[0]));Wt&&b.groups[Wt.key]&&(St[Et.key]=b.groups[Wt.key])}b={...b,groups:St}}await e("load",{shapes:ht});let dt=em(a.a,6);if(dt.inlay=Cc({}),dt.inlayPart="pocket",o.tabs)for(let St of["count","height","length"])o.tabs[St]>0&&(dt.tabs[St]=o.tabs[St]);(o.zeroZ==="top"||o.zeroZ==="bed")&&(dt.zero.z=o.zeroZ),b?.material&&(b={...b,material:Hs(b.material)}),a.job=b?{...dt,...b,stock:{...dt.stock,...b.stock,...b.stock?.fit!==!1?{width:dt.stock.width,depth:dt.stock.depth}:{}},groups:b.groups||{},shapes:b.shapes||{}}:dt,a.job.inlay=Cc(a.job),a.job.inlayPart=a.job.inlayPart==="plug"||a.job.inlayPart==="male"?"plug":"pocket",y();for(let St of Object.keys(a.job.shapes))+St>=a.a.shapes.length&&delete a.job.shapes[St];a.sel=new Set([...a.sel].filter(St=>St<a.a.shapes.length)),await O()}let I=Promise.resolve();function E(b){return I=I.then(async()=>{a.loading="Resizing the drawing\u2026",wt();try{a.scale=b,a.result=null,a.maxStep=Math.min(a.maxStep,3),await A(a.job),K()}catch(T){a.error=T.message||String(T)}a.loading="",wt()}),I}async function O(b=!1){if(!a.a||!(a.job?.stock.thickness>0)){a.plan=null,a.part=null,wt();return}let T=++_;a.planning=!0,b&&(a.result=null),wt(),b&&await C;let V=performance.now();try{let B=await e("plan",{tools:a.tools,job:{...a.job,units:a.units},limits:a.limits,paths:b,gcodeOptions:{name:a.fileName,numbering:a.numbering,safeZHeightMm:a.safeZ,safeZCommand:a.safeZCommand},timing:{maxRapid:a.maxRapid||5e3}});if(T!==_)return;a.slow=H(performance.now()-V,b)??(b?null:a.slow),a.plan=B.plan,a.part=B.part,K(),b&&(a.result=B,a.simChecks=null)}catch(B){T===_&&(a.error=B.message||String(B))}T===_&&(a.planning=!1,wt())}let k={plan:6e3,paths:15e3,tip:5e3},D=()=>{let b=/aarch64|arm64|armv\d|raspberry/i.test(navigator.userAgent||"")||(navigator.hardwareConcurrency||8)<=4,T=/^(localhost|127\.|\[?::1)/.test(location.hostname||"localhost")||!/^https?:$/.test(location.protocol);return b&&T};function H(b,T){return!D()||b<(T?k.paths:k.plan)?null:`${T?"Making the toolpaths":"Planning"} took ${Math.round(b/1e3)} s on this small computer. inlays runs in the browser that shows it: open ncSender in a browser on a laptop or desktop (this machine's address, port 8090) and it works there, usually several times faster. Programs still save to this machine.`}function G(b,T=""){return`<div class="ncc-busy" ${T?`style="${T}"`:""}><div class="ncc-busy-in"><div class="ncc-busy-row"><span class="ncc-spin"></span>${Jt(b)}<span class="ncc-elapsed" data-elapsed></span></div>
      <div class="ncc-busy-tip" data-slowtip hidden>Slow for your parts? Open ncSender in a browser on a laptop or desktop (this machine's address, port 8090): inlays works there, usually several times faster.</div></div></div>`}let z=null,W=setInterval(()=>{if(!n.isConnected){clearInterval(W);return}if(!(a.loading||a.planning||a.result&&!a.simChecks&&a.step===4)){z=null;return}z??=performance.now();let T=performance.now()-z,V=Math.floor(T/1e3);n.querySelectorAll("[data-elapsed]").forEach(B=>{B.textContent=V>=2?` ${V} s`:""}),T>=k.tip&&D()&&n.querySelectorAll("[data-slowtip]").forEach(B=>{B.hidden=!1})},500),$=null;function K(){if(!a.bytes||!a.job)return;clearTimeout($);let b={name:a.fileName,bytes:a.bytes,job:a.job,scale:a.scale,orient:a.orient,savedAt:Date.now()},T=a.partKey,V=a.recent[0]?.key!==T;$=setTimeout(async()=>{a.recent=await Cm(b,a.recent,T),V&&wt()},400)}async function ot(b){let T=await is(`part:${b}`);if(T?.bytes)return N(null,T);a.recent=await Hu(b,a.recent),a.error="That drawing is no longer kept in this browser.",wt()}function j(b,T){if(b.byteLength!==T.byteLength)return!1;let V=new Uint8Array(b),B=new Uint8Array(T);for(let F=0;F<V.length;F++)if(V[F]!==B[F])return!1;return!0}function st(){let b=a.bytes?a.partKey:null;return a.recent.filter(T=>T.key!==b)}function rt(b){let T=(Date.now()-b)/864e5;return T<1?"today":T<2?"yesterday":T<30?`${Math.floor(T)} days ago`:new Date(b).toLocaleDateString()}let Tt=null,Nt=(b,T)=>b.dataset.tabcount!==void 0?{step:1,min:1,max:12}:b.dataset.tabsize?T?{step:.02,min:.02,max:.4}:{step:.5,min:.5,max:10}:b.dataset.chamfersize!==void 0?T?{step:.02,min:.02,max:.236}:{step:.5,min:.5,max:6}:{step:T?.0625:1,min:0};function wt(){if(!n.isConnected)return;let b=n.querySelector("[data-keep-scroll]"),T=b?b.scrollTop:0,V=n.querySelector(".ncc-body"),B=V&&n.dataset.step===String(a.step)?V.scrollTop:0;n.dataset.step=a.step;let F=a.step,J=[a.a?"Every closed shape is inlaid: a pocket in one wood and a plug in another. Set how deep, and how snug.":"Drop a drawing of the shapes to inlay: letters, a logo, a pattern.","Pick the wood for the part you are looking at. The pocket and the plug are cut from different boards.","Tools are picked from your Tool Library. Change any of them, or just continue.","Watch the cut play through. When it looks right, load it."][F-1],ut=[a.a?"The inlay":"Open your drawing","What are you cutting it from?","Here\u2019s the plan",a.simChecks&&!a.simChecks.ok?"Check the warnings":"Ready to cut"][F-1];n.innerHTML=`
      <nav class="ncc-rail" aria-label="Steps">
        <div class="ncc-rail-head"><div class="ncc-eyebrow">Plugin</div><div class="ncc-rail-title">inlays<span class="ncc-beta">Beta</span></div><div class="ncc-rail-sub">V-bit inlays: a pocket and its plug</div></div>
        <div class="ncc-steps">${sS.map((dt,St)=>{let Et=St+1,Wt=Et===F?"on":Et<a.maxStep||Et<F?"done":"";return`<button class="ncc-step ${Wt}" type="button" data-go="${Et}" ${Et<=a.maxStep?"":"disabled"}><span class="ncc-num">${Wt==="done"?"\u2713":Et}</span>${Jt(dt)}</button>`}).join("")}</div>
        <button class="ncc-close" type="button" data-act="close">${Ue.close}Close</button>
      </nav>
      <section class="ncc-main">
        <div class="ncc-top">
          <div><h1>${Jt(ut)}</h1><p class="ncc-lede">${Jt(J)}</p></div>
          <div class="ncc-conn"><span class="ncc-dot ${a.connected?"ok":""}"></span>${a.connected?"Connected":"Not connected"}</div>
        </div>
        <div class="ncc-body ${F===3?"fixed":""}">${[Ut,ct,It,tt][F-1]()}</div>
        <div class="ncc-foot">${Xt()}</div>
      </section>
      ${a.toast?`<div class="ncc-toast" role="status">${Jt(a.toast)}</div>`:""}`;let vt=n.querySelector("[data-keep-scroll]");vt&&(vt.scrollTop=T),Tt&&Tt.unwire(),Tt=Wm(n,{selector:"input[data-unit], input[data-tabcount]",imperial:x,stepOf:Nt});let ht=n.querySelector("[data-viewer]");if(ht){ht.replaceWith(f.el);let dt=a.loading||F===4&&!a.result?G(a.loading||"Making toolpaths\u2026"):"";f.el.querySelectorAll(".ncc-busy, .ncc-overlay").forEach(St=>St.remove()),f.el.insertAdjacentHTML("beforeend",(F===4?bt():"")+dt),f.fit(),F===2&&Lt(),F===3&&Ht(),F===4&&a.result&&Bt()}let at=n.querySelector(".ncc-body");at&&B&&(at.scrollTop=B)}let Vt=b=>`<span class="ncc-spin" aria-hidden="true"></span>${Jt(b)}<span class="ncc-elapsed" data-elapsed></span>`;function Xt(){let b=`<button class="ncc-back" type="button" data-go="${a.step-1}" ${a.step>1?"":"disabled"}>Back</button>`;if(a.step===1){let V=a.a?a.job?.stock.thickness>0?a.plan&&!a.plan.ops.length?"Nothing is set to be cut.":"":"Give the stock\u2019s thickness first.":"";return`${b}${V?`<span class="ncc-foot-note">${V}</span>`:""}<button class="ncc-next ${a.loading||a.planning?"busy":""}" type="button" data-go="2" ${a.plan&&a.plan.ops.length&&!a.loading&&!a.planning?"":"disabled"}>${a.loading||a.planning?Vt(a.loading?"Reading\u2026":"Planning\u2026"):`Next: Stock ${Ue.next}`}</button>`}if(a.step===2)return`${b}<button class="ncc-next" type="button" data-go="3">Next: Operations ${Ue.next}</button>`;if(a.step===3){let V=a.plan&&a.plan.ops.some(B=>B.enabled);return`${b}<button class="ncc-next ${a.planning?"busy":""}" type="button" data-go="4" ${V&&!a.planning?"":"disabled"}>${a.planning?Vt("Planning\u2026"):`Make toolpaths ${Ue.next}`}</button>`}let T=a.simChecks&&!a.simChecks.ok;return`${b}${T?'<span class="ncc-foot-note ncc-bad">Fix the problems above before loading.</span>':""}<button class="ncc-next ${!a.result||!a.simChecks?"busy":""}" type="button" data-act="load" ${a.result&&a.simChecks&&!T?"":"disabled"}>${a.result?a.simChecks?`${Ue.load}Load into ncSender`:Vt("Checking\u2026"):Vt("Making toolpaths\u2026")}</button>`}let lt={outside:xn.cutout,inside:xn.inside,pocket:xn.pocket,online:xn.online,vcarve:xn.vcarve,off:"#8a94a3"},mt=".dxf,.svg,.pdf,.ai,.DXF,.SVG,.PDF,.AI";function Ut(){if(!a.a&&!a.loading)return`<div class="ncc-drop" data-drop>
        <div class="ncc-drop-icon">${Ue.upload}</div>
        <h2>Drop a DXF, SVG, PDF or AI file here</h2>
        <p>A drawing to size, from Fusion, Inkscape, Illustrator, LibreCAD or QCAD. Each shape gets a cut: <strong>Outer (part)</strong>, <strong>Inner (perimeter)</strong>, <strong>Inner (clearing)</strong> or <strong>On the line</strong>.</p>
        <label class="ncc-btn" style="display: inline-flex; align-items: center; gap: 8px">Open file<input type="file" accept="${mt}" data-file hidden></label>
        ${a.error?`<div class="ncc-hint bad" style="max-width: 520px">${Ue.warn}<span>${Jt(a.error)}</span></div>`:""}
        ${st().length?`<div class="ncc-recent"><div class="ncc-recent-h">Recent drawings <span>kept in this browser</span></div>
          ${st().map(T=>`<div class="ncc-recent-row"><button class="ncc-recent-open" type="button" data-recent-open="${Jt(T.key)}"><span class="ncc-file-name">${Jt(T.name)}</span><span class="ncc-file-sub">${rt(T.savedAt)}</span></button><button class="ncc-recent-x" type="button" data-forget="${Jt(T.key)}" aria-label="Forget ${Jt(T.name)}" title="Forget">${Ue.close}</button></div>`).join("")}</div>`:""}
        ${a.tools.length?"":`<div class="ncc-hint" style="max-width: 520px">${Ue.info}<span>Your Tool Library is empty. Add your end mills in Settings \u2192 Tool Library so inlays can pick them.</span></div>`}
      </div>`;let b=a.a;return`
      <div class="ncc-card ncc-viewcard ncc-grow">
        <div class="ncc-file">
          <div style="display: flex; align-items: center; gap: 12px; min-width: 0">
            <div class="ncc-drop-icon" style="width: 38px; height: 38px; border-radius: 10px">${Ue.part}</div>
            <div style="min-width: 0"><div class="ncc-file-name">${Jt(a.fileName)}</div>
            <div class="ncc-file-sub ncc-mono">${b?`${m(b.size[0])} \xD7 ${p(b.size[1])} \xB7 ${b.shapes.length} shape${b.shapes.length===1?"":"s"}`:"&nbsp;"}</div></div>
          </div>
          <div style="display: flex; gap: 8px; align-items: center">
          ${st().length?`<select class="ncc-select ncc-recent-pick" data-recent aria-label="Recent drawings" ${a.loading?"disabled":""}><option value="">Recent drawings\u2026</option>${st().map(T=>`<option value="${Jt(T.key)}">${Jt(T.name)} \xB7 ${rt(T.savedAt)}</option>`).join("")}</select>`:""}
          <label class="ncc-btn muted" style="white-space: nowrap">Open another file<input type="file" accept="${mt}" data-file hidden></label>
          </div>
        </div>
        <div class="ncc-drawing" data-drawing>${b?Dt():G(a.loading||"Reading\u2026","position: static; flex: 1")}</div>
        <div class="ncc-row-sub" style="margin: 0">Closed shapes are inlaid (a hole inside a shape stays wood). Open lines are left out.</div>
      </div>
      <div class="ncc-col ncc-side" data-keep-scroll="cuts">
        ${b?`${Oe()}${X()}${ve()}${L(!0)}`:""}
      </div>`}let Kt=()=>["outside","inside","pocket","online","vcarve","off"].map(b=>`<span style="white-space: nowrap"><span class="ncc-swatch" style="background: ${lt[b]}"></span> ${Jt(Ru[b])}</span>`).join(" ");function Dt(){let b=a.a,[T,V]=b.size,B=Math.max(T,V)*.03+1,F=Math.max(T,V)/500,J=(ht,at)=>ht.map((dt,St)=>`${St?"L":"M"}${dt[0].toFixed(3)} ${(V-dt[1]).toFixed(3)}`).join("")+(at?"Z":""),ut=b.shapes.map((ht,at)=>b.loops[at]?J(ht.pts,!0):"").join(""),vt=b.shapes.map((ht,at)=>b.loops[at]?"":J(ht.pts,!1)).join("");return`<svg viewBox="${-B} ${-B} ${T+2*B} ${V+2*B}" preserveAspectRatio="xMidYMid meet" style="width: 100%; height: 100%; display: block">
      <path d="${ut}" fill="${xn.inlayv}" fill-opacity="0.22" fill-rule="evenodd" stroke="${xn.inlayv}" stroke-width="${1.6*F}" vector-effect="non-scaling-stroke"/>
      ${vt?`<path d="${vt}" fill="none" stroke="#8a94a3" stroke-width="${1.4*F}" stroke-dasharray="${4*F} ${3*F}" vector-effect="non-scaling-stroke"/>`:""}
    </svg>`}let ae=b=>b.cut==="off"?"":b.depth===null||b.depth===void 0?" \xB7 through":` \xB7 ${p(b.depth)} deep`;function ke(b){let T=a.a,V=T.circles[b];if(!T.loops[b])return"Line";if(V)return`\xD8${p(2*V.r)} circle`;let B=Gc([T.shapes[b]]);return`${m(B.w)} \xD7 ${p(B.h)} shape`}function le(b){let T=b.idx.length,V=T>1?`${T} \xD7 `:"";if(b.kind==="outline")return T>1?`Outline (${T} shapes joined)`:"Outline";if(b.kind==="line")return T>1?`${T} lines`:"A line";if(b.kind==="counterbore"){let{sizes:B,step:F,last:J}=b.label;return`${V}\xD8${p(B[F])} ${J?"hole through the":F?"inner step of the":"outer step of the"} counterbore${T>1?"s":""} (${B.map(ut=>m(ut)).join(" / ")})`}return b.kind==="circle"?`${V}\xD8${p(b.label.d)} circle${T>1?"s":""}`:`${V}${m(b.label.w)} \xD7 ${p(b.label.h)} ${b.kind==="rect"?"rectangle":"shape"}${T>1?"s":""}`}let fe={outside:"Outer",inside:"Inner",pocket:"Clear",online:"On line",vcarve:"V-carve",off:"Off"},Me=b=>b?["outside","inside","pocket","online","vcarve","off"]:["online","vcarve","off"];function ce(b,T,V){let B=Me(V).map(ut=>`<label class="${T.cut===ut?"sel":""}" title="${Jt(Ru[ut])}"><input type="radio" name="cut-${Jt(b)}" value="${ut}" data-cut="${Jt(b)}" ${T.cut===ut?"checked":""}>${Jt(fe[ut])}</label>`).join(""),F=T.depth===null||T.depth===void 0,J=T.cut==="off"?"":`${T.cut==="vcarve"?"":`<label class="ncc-chk"><input type="checkbox" data-through="${Jt(b)}" ${F?"checked":""}> Through</label>`}
      ${F&&T.cut!=="vcarve"?"":`<input class="ncc-input ncc-mono ncc-depth" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" aria-label="Depth (${a.units})" data-depth="${Jt(b)}" value="${M(T.depth)}"><span class="ncc-unit">${a.units} deep</span>`}`;return`<div class="ncc-choose"><div class="ncc-cutseg" role="radiogroup" aria-label="Cut">${B}</div>${J}</div>`}function Pe(){let b=Ec(a.groups);return`<div class="ncc-card"><div class="ncc-label">What to cut</div>${a.groups.map(V=>{let B=na(a.a,a.job,V.idx[0],b),F=V.idx.filter(J=>a.job.shapes[J]).length;return`<div class="ncc-decide" data-hover="${Jt(V.key)}">
        <div class="ncc-decide-name"><span class="ncc-swatch" style="background: ${lt[B.cut]}"></span>${Jt(le(V))}${F?`<small> \xB7 ${F} set on ${F>1?"their":"its"} own</small> <button type="button" class="ncc-link" data-act="group-reset" data-group="${Jt(V.key)}">Reset</button>`:""}</div>
        ${ce(V.key,B,V.kind!=="line")}
      </div>`}).join("")}</div>`}function ze(){if(!a.sel.size)return"";let b=[...a.sel],T=Ec(a.groups),V=na(a.a,a.job,b[0],T),B=b.every(J=>a.a.loops[J]),F=b.some(J=>a.job.shapes[J]);return`<div class="ncc-card ncc-sel-card">
        <div class="ncc-row"><div class="ncc-row-title">${b.length>1?`${b.length} shapes selected`:Jt(ke(b[0]))}</div><button type="button" class="ncc-link" data-act="unselect">Clear</button></div>
        ${ce("sel",V,B)}
        ${F?'<button type="button" class="ncc-link" data-act="sel-reset">Back to its group\u2019s choice</button>':'<div class="ncc-row-sub">A change here applies to the selected shapes only.</div>'}
      </div>`}function en(){let b=a.job.stock.thickness,T=b?M(b):"";return`<div class="ncc-card ${b?"":"ncc-need"}">
        <div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title">Stock thickness</div><div class="ncc-row-sub">${b?"\u201CThrough\u201D cuts go this deep and a little into the spoilboard.":"How thick is the board? Measure it: every \u201Cthrough\u201D cut depends on it."}</div></div>
        <div style="display: flex; align-items: center; gap: 6px"><input class="ncc-input ncc-mono ncc-depth" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" aria-label="Stock thickness (${a.units})" data-thick data-blank-ok value="${T}" placeholder="?"><span class="ncc-unit">${a.units}</span>${a.stockT>0?`<button type="button" class="ncc-pill" data-stock-t title="Use ${M(a.stockT)} ${a.units}, the stock thickness in Spoilboard Toolbox. A through cut goes a little deeper." aria-label="Use the stock thickness from Spoilboard Toolbox, ${M(a.stockT)} ${a.units}">Stock</button>`:""}</div></div>
      </div>`}let Ce=b=>a.plan?.inlay?.k??Math.tan((b.angle||60)*Math.PI/360),Oe=(b=a.job.inlay)=>`<div class="ncc-card ncc-section-card"><div class="ncc-section" data-section>${Xu(b,Ce(b),p)}</div></div>`,et=()=>`<div class="ncc-seg" role="group" aria-label="Part">${Object.entries($m).map(([b,T])=>`<button type="button" class="${a.job.inlayPart===b?"sel":""}" data-part="${b}">${T}</button>`).join("")}</div>`;function We(b){a.job.inlayPart=b,y(),a.result=null,a.simChecks=null,Y.playing=!1,a.step===4?(wt(),O(!0)):Se()}function ve(){let b=a.job.inlay,T=(B,F,J)=>`<div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title" style="font-weight: 500">${F}</div><div class="ncc-row-sub">${J}</div></div><input class="ncc-input ncc-mono ncc-depth" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" aria-label="${F} (${a.units})" data-inlay="${B}" value="${M(B.includes(".")?b[B.split(".")[0]][B.split(".")[1]]:b[B])}"></div>`,V=B=>`<select class="ncc-select" data-inlay-mat="${B}" aria-label="Wood for the ${B}">${Object.entries(Di).map(([F,J])=>`<option value="${F}" ${b[B].material===F?"selected":""}>${Jt(J.name)}</option>`).join("")}</select>`;return`<div class="ncc-card">
        <div class="ncc-label">Inlay</div>
        ${T("depth","Pocket depth","How deep the pocket goes. A V-bit this deep must be wide enough.")}
        ${T("gap","Glue gap","The plug sits this far above the pocket floor, for glue.")}
        ${T("extra","Extra plug height","The plug stands this far proud of the pocket: plane or sand it flush.")}
        ${T("pad","Lip round the plug","The cut-out goes this far past the plug\u2019s foot, leaving a lip of backing to hold, saw or flush-trim. 0: right along the foot. The floor beside the plug is always cleared at least 3 mm.")}
        <div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title" style="font-weight: 500">Cut the plug out</div><div class="ncc-row-sub">${{off:"No: the lip stays in the board (saw or trim it yourself).",free:"Through the lip, so the plug comes free.",tabs:"Through the lip, leaving 4 tabs to snap or saw."}[b.cutout]||""}</div></div>
          <div class="ncc-seg" role="group" aria-label="Cut the plug out">${[["off","No"],["free","Cut out"],["tabs","With tabs"]].map(([B,F])=>`<button type="button" class="${b.cutout===B?"sel":""}" data-inlay-cutout="${B}">${F}</button>`).join("")}</div></div>
        <div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title" style="font-weight: 500">V-bit angle</div><div class="ncc-row-sub">The nearest in your Tool Library. Both parts use the same bit.</div></div>
          <div class="ncc-seg" role="group" aria-label="V-bit angle">${[60,90].map(B=>`<button type="button" class="${b.angle===B?"sel":""}" data-inlay-angle="${B}">${B}\xB0</button>`).join("")}</div></div>
      </div>
      <div class="ncc-card">
        <div class="ncc-label">The two boards</div>
        <div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title" style="font-weight: 500">Pocket</div></div>${V("pocket")}</div>
        ${T("pocket.thickness","Thickness","Measure it: the pocket and the stock depend on it.")}
        <div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title" style="font-weight: 500">Plug</div></div>${V("plug")}</div>
        ${T("plug.thickness","Thickness","At least the plug\u2019s height plus about 2 mm behind it.")}
      </div>`}function X(){let b=a.a,T=Gc(a.raw),V=a.info?.units==null||a.info?.units==="unitless",B=Math.round(a.scale*1e4)/100;return`<div class="ncc-card">
        <div class="ncc-fields two">${["X","Y"].map((F,J)=>`<div class="ncc-field"><label for="ncc-size${J}">${F} (${a.units})</label><input id="ncc-size${J}" class="ncc-input ncc-mono" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" data-size="${J}" value="${M(b.size[J])}"></div>`).join("")}</div>
        <div class="ncc-seg" style="padding: 3px; margin-top: 8px" role="group" aria-label="Turn or flip the drawing">
          <button type="button" data-orient="turn" title="Turn the drawing a quarter turn counter-clockwise (swaps X and Y)">${a.orient.turn?`Turned ${a.orient.turn*90}\xB0`:"Turn 90\xB0"}</button>
          <button type="button" class="${a.orient.fx?"sel":""}" data-orient="fx" title="Mirror the drawing left to right (X)">Flip X</button>
          <button type="button" class="${a.orient.fy?"sel":""}" data-orient="fy" title="Mirror the drawing front to back (Y)">Flip Y</button>
        </div>
        <div class="ncc-row-sub">${B===100?"As drawn":`Scaled to ${B}%`}${a.info?.units?` \xB7 the file says ${Jt(a.info.units)}`:""}.${B!==100?' <button type="button" class="ncc-link" data-scale="reset">Back to the drawing\u2019s size</button>':""}</div>
        ${V&&B===100&&Math.max(T.w,T.h)<50?`<div class="ncc-hint">${Ue.info}<span>Only ${m(Math.max(T.w,T.h))} across and the file has no unit: it may be in inches. <button type="button" class="ncc-link" data-scale="inch">Make it inches (\xD7 25.4)</button></span></div>`:""}
        ${a.info?.notes?`<div class="ncc-hint">${Ue.info}<span>${Jt(a.info.notes)}</span></div>`:""}
      </div>`}function L(){let b=a.slow?`<div class="ncc-hint">${Ue.info}<span>${Jt(a.slow)}</span></div>`:"";return a.plan?b+a.plan.warnings.map(T=>`<div class="ncc-hint ${T.kind==="notool"?"bad":""}">${T.kind==="notool"?Ue.warn:Ue.info}<span>${Jt(T.text)}</span></div>`).join(""):b}let it=null;function ct(){let b=a.job,T=a.plan?.stock||{},V=Object.entries(Di).map(([F,J])=>`<button class="ncc-pick ncc-mat ${b.material===F?"sel":""}" type="button" data-material="${F}"><span class="ncc-mat-swatch" style="background: ${Lr[F]}"></span>${Jt(J.name)}<small>${Jt(J.note)}</small></button>`).join(""),B=(F,J,ut)=>`<div class="ncc-field"><label for="ncc-${F}">${J}</label><input id="ncc-${F}" class="ncc-input ncc-mono" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" ${F==="thickness"?`data-inlay="${b.inlayPart}.thickness"`:"disabled"} value="${M(ut)}"></div>`;return`
      <div class="ncc-col ncc-half">
        <div class="ncc-card">${et()}<div class="ncc-row-sub">${b.inlayPart==="pocket"?"The pocket is cut in this board, face up.":"The plug is cut in this board from its face, mirrored left to right: turn it over to glue it in."}</div></div>
        <div class="ncc-card ncc-mat-card"><div class="ncc-label">Material</div><div class="ncc-picks ncc-mats">${V}</div></div>
        <div class="ncc-card">
          <div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title">Stock</div><div class="ncc-row-sub">${Jt($m[b.inlayPart])}: the cut area and ${p(b.inlay.margin)} on every side.</div></div></div>
          <div class="ncc-fields">${B("width",`Width X (${a.units})`,T.width)}${B("depth",`Depth Y (${a.units})`,T.depth)}${B("thickness",`Thickness Z (${a.units})`,T.thickness??b.stock.thickness)}</div>
        </div>
        ${L(!1)}
      </div>
      <div class="ncc-col ncc-half">
        <div class="ncc-card ncc-zero-card"><div class="ncc-label">Where is zero?</div>${Rt(T)}
          <div style="font-size: 14px">X Y zero: <strong>${Jt(At(b.zero.xy))}</strong> of the stock</div>
          <div class="ncc-seg" role="group" aria-label="Z zero">
            <button type="button" class="${b.zero.z==="top"?"sel":""}" data-z="top">Z0 on top of stock</button>
            <button type="button" class="${b.zero.z==="bed"?"sel":""}" data-z="bed">Z0 on the bed</button>
          </div>
        </div>
      </div>`}let ft=(b,T,V,B)=>`<div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title">${Jt(T)}</div><div class="ncc-row-sub">${Jt(V)}</div></div><button class="ncc-toggle" type="button" role="switch" aria-checked="${B}" aria-label="${Jt(T)}" data-toggle="${b}"></button></div>`;function At(b){return{"back-left":"back left corner","back-center":"back edge, middle","back-right":"back right corner","left-center":"left edge, middle",center:"center","right-center":"right edge, middle","front-left":"front left corner","front-center":"front edge, middle","front-right":"front right corner"}[b]}let Pt=()=>({...gi(a.job.material),...Object.fromEntries(["height","length"].filter(b=>a.job.tabs[b]!=null).map(b=>[b,a.job.tabs[b]]))}),pt=()=>a.units==="in"?{min:.508,max:10.16,step:.508,grid:.254}:{min:.5,max:10,step:.5,grid:.1};function _t(b,T,V,B){let F=Pt()[b];return`<div class="ncc-row"><span class="ncc-row-title" style="font-weight: 500">${T}</span><input class="ncc-input ncc-mono" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" data-tabsize="${b}" aria-label="${T} (${a.units})" value="${M(F)}"></div>`}function Rt(b){return`<div class="ncc-zero"><div data-viewer></div></div>
      <div class="ncc-row-sub ncc-mono" style="text-align: center; margin: 0">${m(b.width)} \xD7 ${m(b.depth)} \xD7 ${p(b.thickness)} stock \xB7 tap a point for zero, an arrow to turn the part</div>`}let kt=null;function Lt(){let b=a.plan?.stock;if(!b)return;let T=Qp.map(F=>({key:F,...Tc(b,{xy:F,z:"top"})})),V=getComputedStyle(n).getPropertyValue("--color-accent").trim()||"#4c6ef5",B=`${a.part?.positions?.length}|${b.width}|${b.depth}|${b.thickness}`;f.keepCamera=kt===B,f.showZero({stock:b,part:a.part,points:T,selected:a.job.zero.xy,zFace:a.job.zero.z,color:Lr[a.job.material],accent:V}),kt=B,it=null,zt=null,f.onPick=null,f.onMarker=F=>{F!==a.job.zero.xy&&(a.job.zero.xy=F,Se())},f.onAxis=null}function It(){let b=a.plan;if(!b)return G("Planning\u2026","position: static; flex: 1");let T=b.ops.map(ht=>{let at=ne(ht);return`<div class="ncc-op ${ht.enabled?"":"off"} ${a.focusOp===ht.id?"focus":""}" data-focus="${ht.id}">
        <div class="ncc-op-icon" style="background: color-mix(in srgb, ${xn[ht.kind]} 16%, transparent); color: ${xn[ht.kind]}">${Ue[ht.kind]||Ue.pocket}</div>
        <div class="ncc-op-text"><div class="ncc-op-title">${Jt(ht.label)}</div><div class="ncc-op-sub ncc-mono">${Jt(ht.detail)}</div></div>
        <select class="ncc-select" data-tool="${ht.id}" aria-label="Tool for ${Jt(ht.label)}">${at.map(dt=>`<option value="${dt.id}" ${dt.id===ht.tool.id?"selected":""}>T${ds(dt,a.numbering)} \xB7 ${Jt(dt.name)}</option>`).join("")}</select>
        <button class="ncc-toggle" type="button" role="switch" aria-checked="${ht.enabled}" aria-label="${Jt(ht.label)}" data-op="${ht.id}"></button>
      </div>`}).join(""),V=Ac(b),B=new Map;for(let ht of b.ops)ht.enabled&&ht.kind!=="face"&&B.set(ht.tool.id,(B.get(ht.tool.id)||0)+1);let F=[...B].sort((ht,at)=>at[1]-ht[1])[0]?.[0],J=b.ops.find(ht=>ht.enabled&&ht.tool.id===F)||b.ops.find(ht=>ht.enabled),ut=J?.feeds,vt=`<div class="ncc-pair">
          <div class="ncc-card"><div class="ncc-label">Finish</div>
            <div class="ncc-seg" role="group" aria-label="Finish">${Object.entries(ii).map(([ht,at])=>`<button type="button" class="${a.job.finish===ht?"sel":""}" data-finish="${ht}">${at.name}</button>`).join("")}</div>
            <div class="ncc-row-sub">${{fast:"Bigger steps, no finishing pass.",balanced:`Leaves ${p(.2,a.units==="in"?3:1)} on the walls, then a clean finishing pass.`,smooth:"Lighter steps and a finishing pass, for the best walls."}[a.job.finish]}</div>
            ${ut?`<div class="ncc-mono ncc-row-sub" style="line-height: 1.6">${Jt(J.tool.name)}<br>${Jt(Di[a.job.material].name)}${ut.rpm>0?` \xB7 ${ut.rpm.toLocaleString()} RPM`:" \xB7 no spindle"}<br>${a.units==="in"?`${m(ut.feed,1)} in/min`:`${ut.feed.toLocaleString()} mm/min`} \xB7 ${p(ut.stepdown,a.units==="in"?3:2)} per pass</div>`:""}
          </div>
          <div class="ncc-card"><div class="ncc-label">Tools for this job</div>
            ${V.map(ht=>`<div class="ncc-row"><span style="min-width: 0"><span class="ncc-mono" style="color: var(--color-accent)">T${ds(ht,a.numbering)}</span> ${Jt(ht.name)}</span><span class="ncc-slot ${d(ht)?"":"hand"}">${d(ht)?`Slot ${ht.toolNumber}`:"By hand"}</span></div>`).join("")||'<div class="ncc-row-sub">No operations switched on.</div>'}
            ${V.some(ht=>!ht.toolNumber)?'<div class="ncc-row-sub">By hand: not in the magazine, so you\u2019ll be asked to load it.</div>':""}
          </div>
        </div>`;return`<div class="ncc-plan">
        <div class="ncc-plan-list" data-keep-scroll="ops"><div class="ncc-card">${et()}</div><div class="ncc-ops">${T}</div>${L(!1)}<div class="ncc-plan-pair-in">${vt}</div></div>
        <div class="ncc-card ncc-viewcard ncc-plan-view"><div data-viewer></div></div>
        <div class="ncc-plan-pair">${vt}</div>
      </div>`}function Ht(){let T=(a.plan?.ops||[]).filter(V=>V.enabled&&V.kind!=="face").flatMap(V=>{let B=a.focusOp&&a.focusOp!==V.id;return V.kind==="chamfer"?V.show.map(J=>({loops:J.loops,z:J.z+.05,color:xn.chamfer,opacity:B?.2:1,top:J.z})):{loops:V.region||V.loops||(V.lines||[]).map(J=>J.pts)||[],z:V.kind==="cutout"?V.zTop+.05:Math.max(V.zBottom,0)+.05,color:xn[V.kind],dashed:V.kind==="cutout",opacity:B?.2:1,top:V.zTop}});f.keepCamera=it===a.part?.positions,f.showPart(a.part,T),it=a.part?.positions,zt=null,kt=null,f.onFrame=null,f.onMarker=null,f.onPick=null}function $t(){let b=a.job.chamfer,T=b?.size>0,V=T?b.size:Bc.size,B=b?.edges||"all",F=T?a.plan.ops.some(J=>J.kind==="chamfer")?"A V-bit runs along each top edge the cuts made, after the cut-out.":"No edge can be chamfered: see the notes below.":"Off: edges stay sharp.";return`<div class="ncc-card" style="margin-top: 10px">
        <div class="ncc-row"><div class="ncc-row-text"><div class="ncc-row-title">Add Chamfer to top surfaces</div><div class="ncc-row-sub">${Jt(F)}</div></div><button class="ncc-toggle" type="button" role="switch" aria-checked="${T}" aria-label="Add Chamfer to top surfaces" data-toggle="chamfer"></button></div>
        ${T?`<div class="ncc-row"><span class="ncc-row-title" style="font-weight: 500">Width</span><input class="ncc-input ncc-mono" type="text" data-unit="length" data-min="0" autocomplete="off" spellcheck="false" data-chamfersize aria-label="Chamfer width (${a.units})" value="${M(V)}"></div>
        <div class="ncc-seg" role="group" aria-label="Which edges">${Object.entries({all:"All edges",outside:"Outside",inside:"Pockets & holes"}).map(([J,ut])=>`<button type="button" class="${B===J?"sel":""}" data-chamfer-edges="${J}">${ut}</button>`).join("")}</div>`:""}
      </div>`}function ne(b){let T=b.kind==="drill"?["drill"]:b.kind==="face"?["surfacing","flat"]:b.kind==="finish3d"?["ball","flat"]:b.kind==="chamfer"||b.kind==="vcarve"||b.kind==="inlayv"?["vbit","chamfer"]:b.kind==="thread"?["threadmill"]:["online","cutout","inside"].includes(b.kind)?["flat","pen","drag knife"]:["flat"],V=a.tools.filter(B=>T.includes(B.kind)&&(b.angle==null||Math.abs(B.angle/2-b.angle)<=1.5)).sort((B,F)=>F.diameter-B.diameter);return V.some(B=>B.id===b.tool.id)?V:[b.tool,...V]}function tt(){let b=a.result,T=b?.plan,V=T?Ac(T):[],B=T?T.ops.filter(F=>F.enabled).reduce((F,J,ut,vt)=>F+(ut>0&&vt[ut-1].tool.id!==J.tool.id?1:0),0):0;return`
      <div class="ncc-card ncc-viewcard ncc-grow">
        <div data-viewer></div>
        <div class="ncc-play" data-playbar>${Ot()}</div>
      </div>
      <div class="ncc-col ncc-side">
        <div class="ncc-card">${et()}</div>
        <div class="ncc-card ncc-stats">
          <div class="ncc-stat"><b class="ncc-mono">${T?Math.max(1,Math.round(b.seconds/60)):"\u2013"}<span> min</span></b><span>Run time</span></div>
          <div class="ncc-stat"><b class="ncc-mono">${V.length||"\u2013"}</b><span>Tools</span></div>
          <div class="ncc-stat"><b class="ncc-mono">${T?B:"\u2013"}</b><span>Tool changes</span></div>
        </div>
        ${T?`<div class="ncc-card"><div class="ncc-label">Stock and zero</div>
          <div class="ncc-row-sub" style="margin: 0">Stock <span class="ncc-mono">${p(T.stock.width)} \xD7 ${p(T.stock.depth)} \xD7 ${p(T.stock.thickness)}</span> (X \xD7 Y \xD7 Z)</div>
          <div class="ncc-row-sub" style="margin: 4px 0 0">X Y zero: ${Jt(At(a.job.zero.xy))} of the stock</div>
          <div class="ncc-row-sub" style="margin: 4px 0 0">Z zero: ${a.job.zero.z==="bed"?"on the bed":"on top of the stock"}</div>
        </div>`:""}
        <div class="ncc-card ncc-fill"><div class="ncc-label">Checked</div>${xt()}</div>
        ${a.slow?`<div class="ncc-hint">${Ue.info}<span>${Jt(a.slow)}</span></div>`:""}
        <div class="ncc-card">
          <div class="ncc-mono ncc-row-sub" style="margin: 0">${Jt(Ct())}${b?` \xB7 ${(b.gcode.split(`
`).length-1).toLocaleString()} lines`:""}</div>
          <div class="ncc-row" title="Also save each program you load to File Manager \u203A inlays"><div class="ncc-row-text"><div class="ncc-row-title">Save to File Manager</div><div class="ncc-row-sub">${a.saveToFm?"Load into ncSender also saves it in inlays.":"Off: only loaded."}</div></div><button class="ncc-toggle" type="button" role="switch" aria-checked="${!!a.saveToFm}" aria-label="Save to File Manager" data-toggle="savefm"></button></div>
          <button class="ncc-btn muted" type="button" data-act="save-both" ${a.result?"":"disabled"}>Save both programs to File Manager</button>
        </div>
      </div>`}let Ct=(b=a.job.inlayPart)=>`${(a.fileName||"drawing").replace(/\.(dxf|svg|pdf|ai)$/i,"")} - ${b}.nc`;function xt(){let b=a.simChecks;return b?b.items.map(T=>`<div class="ncc-check"><span class="ncc-ck ${T.state}">${T.state==="bad"?Ue.cross:T.state==="info"?"!":Ue.check}</span><span>${Jt(T.text)}</span></div>`).join(""):`<div class="ncc-row-sub">${a.result?"Checking\u2026":"Waiting for the toolpaths\u2026"}<span class="ncc-elapsed" data-elapsed></span></div>`}let Y={ops:[],moves:null,opOf:null,cum:null,total:0,t:0,i:1,playing:!1,speed:5,hm:null,stamps:[],colors:[],cursor:null,goal:null};function Ot(){if(!a.result)return"";let T=a.result.plan.ops.filter(F=>F.enabled&&F.track),V=Y.total||1,B=T[Math.max(0,Y.opIndexAt?.(Y.t)??0)];return`<button class="ncc-playbtn" type="button" data-act="play" aria-label="${Y.playing?"Pause":"Play"}">${Y.playing?Ue.pause:Ue.play}</button>
      <div class="ncc-track">
        <div class="ncc-bar" data-scrub role="slider" aria-label="Position in the program" aria-valuemin="0" aria-valuemax="${Math.round(V)}" aria-valuenow="${Math.round(Y.t)}">
          ${T.map(F=>`<i style="width: ${(F.seconds||0)/V*100}%; background: ${xn[F.kind]}"></i>`).join("")}
          <b style="width: ${Y.t/V*100}%"></b><em style="left: ${Y.t/V*100}%"></em>
        </div>
        <div class="ncc-row" style="font-size: 12px; color: var(--color-text-secondary)"><span data-pb="step">${zn(T,B)}</span><span class="ncc-mono" data-pb="clock">${zc(Y.t)} / ${zc(V)}</span></div>
      </div>
      <div class="ncc-seg" style="padding: 3px" role="group" aria-label="Speed">${[[1,"Slow"],[5,"Normal"],[25,"Fast"]].map(([F,J])=>`<button type="button" style="padding: 6px 8px" class="${Y.speed===F?"sel":""}" data-speed="${F}">${J}</button>`).join("")}</div>`}function bt(){return`<div class="ncc-overlay tr">
      <button class="ncc-chip ${f.paths?.visible!==!1&&a.showPaths?"on":""}" type="button" data-act="paths">Toolpaths</button>
      <button class="ncc-chip ${a.showPart?"on":""}" type="button" data-act="ghost">Part</button>
    </div>`}let zt=null;function Bt(){if(zt===a.result){_e();return}zt=a.result,it=null,kt=null,f.onMarker=null,f.onPick=null;let b=a.result.plan,T=b.ops.filter(at=>at.enabled&&at.track),V=Ti.cellFor(b.stock,D()?380*380:520*520),B=b.ops.find(at=>at.enabled!==!1&&at.kind==="chamfer");B&&B.size>0&&(V=Math.min(V,Math.max(B.size/(D()?6:10),Math.max(b.stock.width,b.stock.depth)/(D()?900:1400)))),Y.ops=T,Y.hm=pm(new Ti(b.stock,V)),Y.colors=b.ops.map(at=>{let dt=new ee(at.tool.kind==="pen"?"#1d3fae":at.tool.kind==="drag knife"?"#1a1410":xn[at.kind]);return(at.tool.kind==="pen"||at.tool.kind==="drag knife")&&(dt.ink=!0),dt}),Y.stamps=b.ops.map(at=>Fu(at.tool,V));let F=0;for(let at of T)F+=at.track.length/4;Y.moves=new Float32Array(F*4),Y.opOf=new Uint16Array(F),Y.cum=new Float64Array(F);let J=0,ut=0,vt=null,ht=a.maxRapid||5e3;for(let at of T){let dt=b.ops.indexOf(at);for(let St=0;St<at.track.length;St+=4,J++){if(Y.moves.set(at.track.subarray(St,St+4),J*4),Y.opOf[J]=dt,vt){let Et=Math.hypot(at.track[St]-vt[0],at.track[St+1]-vt[1],at.track[St+2]-vt[2]);ut+=Et/(at.track[St+3]>0?at.track[St+3]:ht)*60}vt=[at.track[St],at.track[St+1],at.track[St+2]],Y.cum[J]=ut}}Y.total=ut,Y.opIndexAt=at=>{let dt=Math.min(F-1,me(Y.cum,at));return T.indexOf(b.ops[Y.opOf[dt]])},Y.t=0,Y.i=1,Y.cursor=null,Y.toolOp=-1,Y.snaps=[],Y.goal=null,Y.cutT=0,f.showStock(Y.hm,Lr[b.job.material]||Lr.mdf,a.part);{let at=Y.hm,dt=[at.x0,at.y0,at.bottom],St=[at.x0+(at.nx-1)*at.cell,at.y0+(at.ny-1)*at.cell,at.top];for(let Et of T){let Wt=Et.tool.diameter/2;for(let re=0;re<Et.track.length;re+=4)Et.track[re+3]!==0&&(dt[0]=Math.min(dt[0],Et.track[re]-Wt),St[0]=Math.max(St[0],Et.track[re]+Wt),dt[1]=Math.min(dt[1],Et.track[re+1]-Wt),St[1]=Math.max(St[1],Et.track[re+1]+Wt))}f.frame(dt,St)}f.showPaths(T),a.showPaths=a.showPaths??!1,_e(),ss(0),Y.speed=[1,5,25].includes(o.playSpeed)?o.playSpeed:5,Y.rate=Math.max(1,Y.total/600/5),f.onFrame=Ds,Os(b),Y.playing=!1,un()}function _e(){f.paths&&(f.paths.visible=!!a.showPaths),f.partGhost&&(f.partGhost.visible=!!a.showPart)}function me(b,T){let V=0,B=b.length;for(;V<B;){let F=V+B>>1;b[F]<T?V=F+1:B=F}return V}let Ve=b=>({x:Y.moves[b*4],y:Y.moves[b*4+1],z:Y.moves[b*4+2],r:Y.moves[b*4+3]===0});function yn(b,T=1/0){let V=Y.hm,B=Y.cum.length,F=1/0,J=-1,ut=(ht,at,dt)=>{let St=a.result.plan.ops[dt].tool.diameter/2/V.cell+3,Et=Math.floor((Math.min(ht.y,at.y)-V.y0)/V.cell-St),Wt=Math.ceil((Math.max(ht.y,at.y)-V.y0)/V.cell+St);F=Math.min(F,Math.max(0,Et)),J=Math.max(J,Math.min(V.ny-1,Wt))},vt=0;for(;Y.i<B&&Y.cum[Y.i]<=b;){if((++vt&31)===0&&performance.now()>T)return Y.cutT=Y.cum[Y.i-1],[F,J,!1];!Y.cursor&&(Y.opOf[Y.i]!==Y.opOf[Y.i-1]||Math.floor(Y.cum[Y.i]/Y.total*10)>Math.floor(Y.cum[Y.i-1]/Y.total*10))&&as();let ht=Y.cursor||Ve(Y.i-1),at=Ve(Y.i),dt=Y.opOf[Y.i];at.r||(Uu(V,a.result.plan.ops[dt].tool,ht,at,dt),ut(ht,at,dt)),Y.cursor=null,Y.i++}if(Y.i<B&&b>Y.cum[Y.i-1]){let ht=Y.cursor||Ve(Y.i-1),at=Ve(Y.i),dt=Y.opOf[Y.i],St=Y.cum[Y.i-1],Et=(b-St)/(Y.cum[Y.i]-St||1),Wt=Ve(Y.i-1),re={x:Wt.x+(at.x-Wt.x)*Et,y:Wt.y+(at.y-Wt.y)*Et,z:Wt.z+(at.z-Wt.z)*Et};at.r||(Uu(V,a.result.plan.ops[dt].tool,ht,re,dt),ut(ht,re,dt)),Y.cursor=re}return Y.cutT=b,[F,J,!0]}function ss(b){let T=Y.cum.length;if(!T)return;let V=Math.min(T-1,me(Y.cum,b)),B=Y.opOf[V];if(B!==Y.toolOp){let ht=a.result.plan.ops[B];f.setTool(ht.tool,ht.zTop-ht.zBottom),Y.toolOp=B}let F=Ve(Math.max(0,V-1)),J=Ve(V),ut=V>0?Y.cum[V-1]:0,vt=V>0?Math.max(0,Math.min(1,(b-ut)/(Y.cum[V]-ut||1))):1;f.moveTool(F.x+(J.x-F.x)*vt,F.y+(J.y-F.y)*vt,F.z+(J.z-F.z)*vt)}let fi=0,rs=0,Ai=0,Ln=[1/0,-1],os={drag:12,catchUp:250};function Ds(b){let T=fi?Math.min(.1,(b-fi)/1e3):0;if(fi=b,!Y.cum||(Y.playing&&(Y.t=Math.min(Y.total,Y.t+T*Y.speed*Y.rate),Y.goal=Y.t),Y.goal==null))return;let[V,B,F]=yn(Y.goal,performance.now()+(Y.dragging||Y.playing?os.drag:os.catchUp));Ln[0]=Math.min(Ln[0],V),Ln[1]=Math.max(Ln[1],B),(F||Y.playing||b-Ai>250)&&(f.refreshStock(Ln[0],Ln[1],Y.colors),Ln[0]=1/0,Ln[1]=-1,Ai=b),F&&(Y.goal=null),Y.playing&&(ss(Y.t),Y.t>=Y.total?(Y.playing=!1,un()):b-rs>200&&(rs=b,un()))}let Nn=["h","op","sx","sy","wx","wy","gap","deep"];function as(){Y.snaps.some(b=>b.i===Y.i)||Y.snaps.push({i:Y.i,data:Nn.map(b=>Y.hm[b].slice())})}function Ci(b){if(b=Math.max(0,Math.min(Y.total,b)),b<(Y.cutT??0)){let T=Y.snaps.filter(V=>Y.cum[V.i-1]<=b).sort((V,B)=>B.i-V.i)[0];T?(Nn.forEach((V,B)=>Y.hm[V].set(T.data[B])),Y.i=T.i):(Y.hm.h.fill(Y.hm.top),Y.hm.op.fill(0),Y.hm.sx.fill(0),Y.hm.sy.fill(0),Y.hm.wx.fill(0),Y.hm.wy.fill(0),Y.hm.gap.fill(1/0),Y.hm.deep.fill(-1/0),Y.i=1),Y.cursor=null,Y.cutT=Y.i>1?Y.cum[Y.i-1]:0,f.refreshStock(0,Y.hm.ny-1,Y.colors)}Y.goal=b,Y.t=b,ss(b),un()}let zn=(b,T)=>T?`Step ${b.indexOf(T)+1} of ${b.length} \xB7 ${Jt(T.label)} \xB7 T${ds(T.tool,a.numbering)}`:"";function un(){let b=n.querySelector("[data-playbar]");if(!b)return;if(b._result!==a.result||b._total!==Y.total||!b.querySelector("[data-scrub]")){b.innerHTML=Ot(),b._result=a.result,b._total=Y.total;return}let T=a.result.plan.ops.filter(at=>at.enabled&&at.track),V=Y.total||1,B=`${Y.t/V*100}%`,F=T[Math.max(0,Y.opIndexAt?.(Y.t)??0)],J=b.querySelector("[data-scrub]");J.querySelector("b").style.width=B,J.querySelector("em").style.left=B,J.setAttribute("aria-valuenow",String(Math.round(Y.t)));let ut=(at,dt)=>{at&&at.innerHTML!==dt&&(at.innerHTML=dt)};ut(b.querySelector('[data-pb="step"]'),zn(T,F)),ut(b.querySelector('[data-pb="clock"]'),`${zc(Y.t)} / ${zc(V)}`);let vt=b.querySelector('[data-act="play"]'),ht=Y.playing?"Pause":"Play";vt.getAttribute("aria-label")!==ht&&(vt.setAttribute("aria-label",ht),vt.innerHTML=Y.playing?Ue.pause:Ue.play);for(let at of b.querySelectorAll("[data-speed]"))at.classList.toggle("sel",+at.dataset.speed===Y.speed)}function Os(b){setTimeout(()=>{if(a.result?.plan!==b)return;let T=a.result?.collisions||[],V=[];if(V.push(T.length?{state:"bad",text:`${T.length} fast move${T.length>1?"s go":" goes"} into the material (${[...new Set(T.map(J=>b.ops.find(ut=>ut.id===J.op)?.label))].join(", ")}).`}:{state:"ok",text:"No fast moves through the material"}),a.travel){let J=b.stock.width<=a.travel.x&&b.stock.depth<=a.travel.y;V.push(J?{state:"ok",text:"The stock fits inside your machine\u2019s travel"}:{state:"bad",text:`The stock is bigger than your machine\u2019s travel (${m(a.travel.x)} \xD7 ${p(a.travel.y)}).`})}let B=Ac(b);V.push(B.every(J=>J.fluteLength)?{state:"ok",text:"Every tool is long enough for its depth"}:{state:"info",text:"Some tools have no cutting length in the Tool Library, so their depth isn\u2019t checked."}),b.ops.find(J=>J.kind==="cutout"&&J.enabled)&&V.push({state:"ok",text:`The cut-out goes ${p(b.job.throughDepth,a.units==="in"?3:1)} into the spoilboard${b.job.tabs.enabled?`, with ${b.job.tabs.count} tabs`:""}`}),b.warnings.some(J=>J.kind==="undercut")&&V.push({state:"info",text:"Some features are on the other side. Cut this side, then turn the part over and make a program for that side. Pins (the Spoilboard Toolbox plugin can set them up) put it back in the same place."}),a.simChecks={ok:!V.some(J=>J.state==="bad"),items:V},wt()},50)}let Pi=b=>{if(!(b<1||b>4||b>a.maxStep+1)){if(b===4&&a.step!==4){Y.playing=!1,a.step=4,a.maxStep=4,wt(),O(!0);return}a.step=b,a.maxStep=Math.max(a.maxStep,b),b!==4&&(Y.playing=!1),wt()}},Se=()=>{a.maxStep=Math.min(a.maxStep,Math.max(a.step,3)),a.result=null,O(!1)};n.addEventListener("click",b=>{let T=b.target.closest("[data-shape]");if(T||b.target.closest("[data-drawing]")){let J=T?+T.dataset.shape:null;return J===null?a.sel=new Set:b.shiftKey||b.metaKey||b.ctrlKey?a.sel.has(J)?a.sel.delete(J):a.sel.add(J):a.sel=a.sel.size===1&&a.sel.has(J)?new Set:new Set([J]),wt()}let V=b.target.closest("[data-focus]");if(V&&!b.target.closest("button, select")){a.focusOp=a.focusOp===V.dataset.focus?null:V.dataset.focus,wt();return}let B=b.target.closest("button, [data-scrub]");if(!B||B.disabled)return;let F=B.dataset;if(F.go)return Pi(+F.go);if(F.stockT!==void 0)return a.stockT>0&&(a.job.stock.thickness=a.stockT),Se();if(F.material)return a.job.inlay[a.job.inlayPart].material=F.material,y(),Se();if(F.part)return F.part===a.job.inlayPart?void 0:We(F.part);if(F.inlayCutout)return a.job.inlay.cutout=F.inlayCutout,Se();if(F.inlayAngle)return a.job.inlay.angle=+F.inlayAngle,Se();if(F.act==="save-both")return Nr(B);if(F.zero)return a.job.zero.xy=F.zero,Se();if(F.z)return a.job.zero.z=F.z,l({zeroZ:F.z}),Se();if(F.finish)return a.job.finish=F.finish,Se();if(F.toggle==="fit"){let J=a.plan?.stock;return a.job.stock.fit=!a.job.stock.fit,!a.job.stock.fit&&J&&Object.assign(a.job.stock,{width:J.width,depth:J.depth,thickness:J.thickness}),Se()}if(F.orient){let J=a.orient;return F.orient==="turn"?J.turn=(J.turn+1)%4:J[F.orient]=!J[F.orient],E(a.scale)}if(F.scale==="reset")return E(1);if(F.scale==="inch")return E(ps.INCH);if(F.act==="unselect")return a.sel=new Set,wt();if(F.act==="group-reset"){let J=a.groups.find(ut=>ut.key===F.group);if(J)for(let ut of J.idx)delete a.job.shapes[ut];return Se()}if(F.act==="sel-reset"){for(let J of a.sel)delete a.job.shapes[J];return Se()}if(F.toggle==="tabs")return a.job.tabs.enabled=!a.job.tabs.enabled,Se();if(F.toggle==="savefm")return a.saveToFm=!a.saveToFm,wt(),l({saveToFileManager:a.saveToFm}).then(J=>J||Ii("Couldn\u2019t remember Save to File Manager for next time."));if(F.toggle==="chamfer"){let J=a.job.chamfer||{};return a.job.chamfer=J.size>0?{...J,last:J.size,size:0}:{edges:"all",...J,size:J.last||Bc.size},Se()}if(F.chamferEdges)return a.job.chamfer.edges=F.chamferEdges,Se();if(F.op)return a.job.disabled[F.op]=!a.job.disabled[F.op],Se();if(F.speed)return Y.speed=+F.speed,l({playSpeed:Y.speed}),un();if(F.act==="play")return Y.t>=Y.total&&Ci(0),Y.playing=!Y.playing,fi=0,un();if(F.act==="paths"){a.showPaths=!a.showPaths,_e(),B.classList.toggle("on",a.showPaths);return}if(F.act==="ghost"){a.showPart=!a.showPart,_e(),B.classList.toggle("on",a.showPart);return}if(F.act==="close")return cs();if(F.recentOpen)return ot(F.recentOpen);if(F.forget)return Hu(F.forget,a.recent).then(J=>{a.recent=J,wt()});if(F.act==="load")return Kn(B)}),n.addEventListener("pointerdown",b=>{if(!b.target.closest("[data-scrub]")||!Y.cum)return;let V=Y.playing;Y.playing=!1,Y.dragging=!0;let B=vt=>{let ht=n.querySelector("[data-scrub]").getBoundingClientRect();ht.width>0&&Ci((vt-ht.left)/ht.width*Y.total)};B(b.clientX);let F=null,J=vt=>{F===null&&requestAnimationFrame(()=>{let ht=F;F=null,B(ht)}),F=vt.clientX},ut=()=>{Y.dragging=!1,window.removeEventListener("pointermove",J),window.removeEventListener("pointerup",ut),Y.playing=V&&Y.t<Y.total,fi=0,un()};window.addEventListener("pointermove",J),window.addEventListener("pointerup",ut)}),n.addEventListener("input",b=>{let T=b.target;if(!(T instanceof HTMLInputElement)||!T.dataset.inlay)return;let V=n.querySelector("[data-section]");if(!V)return;let B=JSON.parse(JSON.stringify(a.job.inlay));n.querySelectorAll("input[data-inlay]").forEach(F=>{let J=kc(F.value,x());if(J==null||!Number.isFinite(J)||J<0)return;let[ut,vt]=F.dataset.inlay.split(".");vt?B[ut][vt]=J:B[ut]=J}),V.innerHTML=Xu(B,Ce(B),p)}),n.addEventListener("change",b=>{let T=b.target;if(T.matches("input[data-unit]")){if(T.dataset.done===T.value)return;T.dataset.done=T.defaultValue=T.value}if(T.matches("[data-file]"))return N(T.files[0]);if(T.matches("[data-recent]"))return T.value&&ot(T.value);if(T.dataset.tabcount!==void 0){let B=Math.round(parseFloat(T.value.replace(",",".")));return Number.isFinite(B)?(a.job.tabs.count=Math.max(1,Math.min(12,B)),c("count"),Se()):wt()}if(T.dataset.inlay){let B=kc(T.value,x()),[F,J]=T.dataset.inlay.split(".");return B!=null&&Number.isFinite(B)&&B>=(F==="gap"||F==="extra"||F==="pad"?0:.01)&&(J?a.job.inlay[F][J]=B:a.job.inlay[F]=B),y(),Se()}if(T.dataset.inlayMat)return a.job.inlay[T.dataset.inlayMat].material=T.value,y(),Se();if(T.dataset.tabsize){let B=v(T),F=pt();return B?(a.job.tabs[T.dataset.tabsize]=Math.max(F.min,Math.min(F.max,Math.round(B/F.grid)*F.grid)),c(T.dataset.tabsize),Se()):wt()}if(T.dataset.chamfersize!==void 0){let B=v(T),F=a.job.chamfer;return B?(F.size=Math.max(Bc.min,Math.min(Bc.max,B)),F.last=F.size,Se()):wt()}if(T.dataset.tool)return a.job.toolOverride[T.dataset.tool]=+T.value||T.value,Se();if(T.dataset.size){let B=+T.dataset.size,F=v(T);if(!(F&&a.a?.size[B]>0))return wt();let J=F/a.a.size[B];return Math.abs(J-1)<1e-9?wt():E(a.scale*J)}if(T.matches("[data-thick]")){let B=v(T);return B&&(a.job.stock.thickness=B),Se()}let V=T.dataset.cut??T.dataset.through??T.dataset.depth;if(V!==void 0){let B=V==="sel"?[...a.sel].map(F=>a.job.shapes[F]||={}):[a.job.groups[V]||={}];if(V==="sel"){let F=Ec(a.groups);[...a.sel].forEach((J,ut)=>{let vt=na(a.a,{...a.job,shapes:{}},J,F);B[ut].cut===void 0&&Object.assign(B[ut],{cut:vt.cut,depth:vt.depth})})}else{let F=a.groups.find(ut=>ut.key===V),J=na(a.a,{...a.job,groups:{},shapes:{}},F.idx[0],null);B[0].cut===void 0&&Object.assign(B[0],{cut:J.cut,depth:J.depth})}for(let F of B)if(T.dataset.cut!==void 0)F.cut=T.value,F.depth=T.value==="pocket"||T.value==="online"||T.value==="vcarve"?F.depth??a.job.depths[T.value]:T.value==="off"?F.depth:null;else if(T.dataset.through!==void 0)F.depth=T.checked?null:Math.max(.1,Math.min(a.job.depths[F.cut]||a.job.depths.pocket,(a.job.stock.thickness||6)-.5));else{let J=v(T);J&&(F.depth=J)}return Se()}if(T.dataset.stock){let B=v(T);return B&&(a.job.stock[T.dataset.stock]=B),Se()}}),Xm(n,{imperial:x});let ls=b=>{b?.isConnected&&b.matches("input[data-unit]")&&b.value!==b.defaultValue&&b.dispatchEvent(new Event("change",{bubbles:!0}))};n.addEventListener("focusout",b=>ls(b.target)),n.addEventListener("keydown",b=>{b.key==="Enter"&&ls(b.target)}),n.addEventListener("dragover",b=>{let T=b.target.closest("[data-drop]");T&&(b.preventDefault(),T.classList.add("over"))}),n.addEventListener("dragleave",b=>{let T=b.target.closest("[data-drop]");T&&T.classList.remove("over")}),n.addEventListener("drop",b=>{b.target.closest("[data-drop]")&&(b.preventDefault(),N(b.dataTransfer.files[0]))});function Ii(b){a.toast=b,wt(),setTimeout(()=>{a.toast===b&&(a.toast="",wt())},2600)}async function Kn(b){b.disabled=!0;let T=!!a.saveToFm,V=T?Fs(Ct()).catch(B=>B):null;try{let B=await i.post("/api/gcode-files/load-temp",{filename:Ct(),content:a.result.gcode});if(!B.ok)throw new Error(`ncSender said ${B.status}`);if(T)try{let F=await V;if(F instanceof Error)throw F;let J=await i.post("/api/gcode-files/file/save",{path:F,content:a.result.gcode});if(!J.ok)throw new Error(`save failed (${J.status})`)}catch(F){alert(`The program was loaded, but saving it to File Manager failed: ${F.message}`)}cs()}catch(B){b.disabled=!1,Ii(`Couldn\u2019t load the program: ${B.message}`)}}async function Nr(b){b.disabled=!0;try{for(let T of["pocket","plug"]){let V=T===a.job.inlayPart&&a.result?a.result:await e("plan",{tools:a.tools,job:{...a.job,units:a.units,inlayPart:T},limits:a.limits,paths:!0,gcodeOptions:{name:`${a.fileName} - ${T}`,numbering:a.numbering,safeZHeightMm:a.safeZ,safeZCommand:a.safeZCommand},timing:{maxRapid:a.maxRapid||5e3}}),B=await Fs(Ct(T)),F=await i.post("/api/gcode-files/file/save",{path:B,content:V.gcode});if(!F.ok)throw new Error(`save failed (${F.status})`)}Ii("Saved both programs to File Manager \u203A inlays.")}catch(T){Ii(`Couldn\u2019t save: ${T.message||T}`)}b.disabled=!a.result}async function Fs(b){let T=b.replace(/\.nc$/,""),V=new Set,B=F=>{for(let J of F||[])J.type==="folder"?B(J.children):V.add(J.path)};B((await i.get("/api/gcode-files"))?.tree);for(let F=1;F<1e3;F++){let J=`inlays/${F<2?b:`${T} (${F}).nc`}`;if(!V.has(J))return J}throw new Error("too many saved copies")}function cs(){Y.playing=!1,window.postMessage({type:"close-plugin-dialog"},"*")}wt(),window.__ncinlay={S:a,PLAY:Y,viewer:f,seek:b=>Ci(b)}}var Bc,sS,$m,Jt,zc,Xe,Ue,Zm=Qt(()=>{ta();Pc();wm();Pm();Nm();Um();zm();Ym();Bc={size:1,min:.5,max:6,step:.5},sS=["Drawing","Stock & Zero","Operations","Preview & Load"],$m={pocket:"Pocket",plug:"Plug"},Jt=n=>String(n??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),zc=n=>{let t=Math.max(0,Math.round(n));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},Xe=(n,t=18,e="")=>`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${e}>${n}</svg>`,Ue={close:Xe('<path d="M6 6l12 12M18 6L6 18"/>'),next:Xe('<path d="M9 6l6 6-6 6"/>',16,'stroke-width="2.4"'),part:Xe('<path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M12 22V12M21 7l-9 5-9-5"/>',20),upload:Xe('<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',28),info:Xe('<circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v5h1"/>'),warn:Xe('<path d="M12 3l10 18H2z"/><path d="M12 10v4M12 17h.01"/>'),check:Xe('<path d="M5 12l5 5 9-10"/>',12,'stroke-width="3.2"'),cross:Xe('<path d="M6 6l12 12M18 6L6 18"/>',12,'stroke-width="3.2"'),play:'<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>',pause:'<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>',load:Xe('<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',16,'stroke-width="2.4"'),face:Xe('<path d="M3 9h18M3 15h18"/>'),pocket:Xe('<rect x="4" y="6" width="16" height="12" rx="2"/>'),corners:Xe('<path d="M4 10V6a2 2 0 012-2h4M20 14v4a2 2 0 01-2 2h-4"/>'),hole:Xe('<circle cx="8" cy="12" r="3"/><circle cx="16" cy="12" r="3"/>'),drill:Xe('<path d="M12 3v14M8 13l4 8 4-8"/>'),step:Xe('<path d="M3 18h6v-6h6V6h6"/>'),cutout:Xe('<rect x="3" y="5" width="18" height="14" rx="2" stroke-dasharray="3 2.5"/>'),rough3d:Xe('<path d="M3 19h4v-4h3v-4h4v4h3v4h4"/>'),finish3d:Xe('<path d="M3 18c3 0 4-9 9-9s6 9 9 9"/>'),thread:Xe('<path d="M8 4h8M8 8l8-2M8 12l8-2M8 16l8-2M8 20h8M8 4v16M16 4v16"/>'),chamfer:Xe('<path d="M4 20V9l5-5h11v16z"/><path d="M9 4v5H4" stroke-dasharray="2 2"/>'),rest3d:Xe('<path d="M3 19h4v-4h3v-4h4v4h3v4h4"/><circle cx="12" cy="17" r="1.5"/>')}});Pc();function ku(){let n=null,t={async init(){return!0},async load({shapes:e}){return n=wc(e),{size:n.size,count:n.shapes.length}},async plan({tools:e,job:i,limits:s,paths:o,gcodeOptions:c,timing:l}){if(!n)throw new Error("No drawing open.");let a=rm(n,e,i,i.inlayPart==="plug"||i.inlayPart==="male"?"plug":"pocket",s),f=Tu(a);o&&jp(a);let d=o?cm(a,l):0,m=o?lm(a,c):"",p=o?mm(a,Ti.cellFor(a.stock,300*300)).collisions.map(x=>({op:x.op,at:x.at})):[];for(let x of a.ops){if(!x.moves)continue;let y=new Float32Array(x.moves.length*4);x.moves.forEach((M,v)=>{y[v*4]=M.x,y[v*4+1]=M.y,y[v*4+2]=M.z,y[v*4+3]=M.r?0:M.f}),x.track=y,delete x.moves}return{plan:a,gcode:m,seconds:d,collisions:p,part:f}}};return async function(i){let s=t[i.type];if(!s)throw new Error(`unknown request ${i.type}`);return s(i)}}var Jm="0.0.1-mxqm3bkv";if(typeof document>"u"){let n=ku();self.onmessage=async({data:t})=>{try{let e=await n(t),i=e?.part?[e.part.positions.buffer,e.part.indices.buffer]:[];self.postMessage({id:t.id,ok:!0,result:e},i)}catch(e){self.postMessage({id:t.id,ok:!1,error:e.message||String(e)})}}}else{let n=window.NcInlay=window.NcInlay||{};n.build!==Jm&&n.engine&&(n.engine.then(i=>i.worker?.terminate(),()=>{}),n.engine=null),n.build=Jm,n.mount=async(i,s)=>{let{mountApp:o}=await Promise.resolve().then(()=>(Zm(),qm));try{o(i,s,await t(s))}catch(c){i.textContent=`inlays could not start: ${c.message||c}`}};let t=i=>n.engine||=e(i);async function e(i){let s=null;try{s=new Worker(URL.createObjectURL(new Blob([n.source||""],{type:"text/javascript"})))}catch{s=null}if(s){let c=0,l=new Map;s.onmessage=({data:d})=>{let m=l.get(d.id);m&&(l.delete(d.id),d.ok?m.resolve(d.result):m.reject(new Error(d.error)))};let a=(d,m={},p=[])=>new Promise((x,y)=>{let M=++c;l.set(M,{resolve:x,reject:y}),s.postMessage({...m,id:M,type:d},p)});if(await Promise.race([a("init").then(()=>!0),new Promise(d=>setTimeout(()=>d(!1),5e3))]))return a.worker=s,a;s.terminate()}let o=ku();return await o({type:"init"}),(c,l={})=>o({...l,type:c})}}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
