(()=>{var es={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ns={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ip=0,su=1,sp=2;var bd=1,Wr=2,oi=3,Ri=0,un=1,hn=2,Ei=0,Is=1,ru=2,ou=3,au=4,rp=5,Gi=100,op=101,ap=102,lp=103,cp=104,hp=200,up=201,dp=202,fp=203,Bl=204,Ol=205,pp=206,mp=207,gp=208,_p=209,xp=210,vp=211,yp=212,bp=213,Mp=214,kl=0,zl=1,Hl=2,Ns=3,Vl=4,Gl=5,Wl=6,Xl=7,Md=0,Sp=1,wp=2,Ti=0,Ep=1,Tp=2,Ap=3,Rp=4,Cp=5,Pp=6,Xr=7;var Sd=300,Bs=301,Os=302,ql=303,$l=304,Ua=306,Yl=1e3,Xi=1001,jl=1002,yn=1003,Lp=1004;var mo=1005;var Wn=1006,nl=1007;var qi=1008;var ci=1009,wd=1010,Ed=1011,Rr=1012,lh=1013,$i=1014,Xn=1015,qr=1016,ch=1017,hh=1018,ks=1020,Td=35902,Ad=1021,Rd=1022,Fn=1023,Cd=1024,Pd=1025,Ds=1026,zs=1027,uh=1028,dh=1029,Ld=1030,fh=1031;var ph=1033,$o=33776,Yo=33777,jo=33778,Zo=33779,Zl=35840,Jl=35841,Kl=35842,Ql=35843,tc=36196,ec=37492,nc=37496,ic=37808,sc=37809,rc=37810,oc=37811,ac=37812,lc=37813,cc=37814,hc=37815,uc=37816,dc=37817,fc=37818,pc=37819,mc=37820,gc=37821,Jo=36492,_c=36494,xc=36495,Id=36283,vc=36284,yc=36285,bc=36286;var Ko=2300,Mc=2301,il=2302,lu=2400,cu=2401,hu=2402;var Ip=3200,Dp=3201;var Dd=0,Up=1,Si="",Ze="srgb",$s="srgb-linear",Fa="linear",ve="srgb";var us=7680;var uu=519,Fp=512,Np=513,Bp=514,Ud=515,Op=516,kp=517,zp=518,Hp=519,Sc=35044;var du="300 es",ai=2e3,Qo=2001,hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fu=1234567,Sr=Math.PI/180,Cr=180/Math.PI;function qn(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]).toLowerCase()}function We(n,t,e){return Math.max(t,Math.min(e,n))}function mh(n,t){return(n%t+t)%t}function Vp(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Gp(n,t,e){return n!==t?(e-n)/(t-n):0}function wr(n,t,e){return(1-e)*n+e*t}function Wp(n,t,e,i){return wr(n,t,1-Math.exp(-e*i))}function Xp(n,t=1){return t-Math.abs(mh(n,t*2)-t)}function qp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function $p(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Yp(n,t){return n+Math.floor(Math.random()*(t-n+1))}function jp(n,t){return n+Math.random()*(t-n)}function Zp(n){return n*(.5-Math.random())}function Jp(n){n!==void 0&&(fu=n);let t=fu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Kp(n){return n*Sr}function Qp(n){return n*Cr}function tm(n){return(n&n-1)===0&&n!==0}function em(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function nm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function im(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Un(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function xe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Fd={DEG2RAD:Sr,RAD2DEG:Cr,generateUUID:qn,clamp:We,euclideanModulo:mh,mapLinear:Vp,inverseLerp:Gp,lerp:wr,damp:Wp,pingpong:Xp,smoothstep:qp,smootherstep:$p,randInt:Yp,randFloat:jp,randFloatSpread:Zp,seededRandom:Jp,degToRad:Kp,radToDeg:Qp,isPowerOfTwo:tm,ceilPowerOfTwo:em,floorPowerOfTwo:nm,setQuaternionFromProperEuler:im,normalize:xe,denormalize:Un},nt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(We(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kt=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],_=s[0],g=s[3],p=s[6],y=s[1],S=s[4],v=s[7],R=s[2],T=s[5],P=s[8];return r[0]=o*_+a*y+l*R,r[3]=o*g+a*S+l*T,r[6]=o*p+a*v+l*P,r[1]=c*_+h*y+u*R,r[4]=c*g+h*S+u*T,r[7]=c*p+h*v+u*P,r[2]=d*_+f*y+m*R,r[5]=d*g+f*S+m*T,r[8]=d*p+f*v+m*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,m=e*u+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(sl.makeScale(t,e)),this}rotate(t){return this.premultiply(sl.makeRotation(-t)),this}translate(t,e){return this.premultiply(sl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},sl=new Kt;function Nd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ta(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function sm(){let n=ta("canvas");return n.style.display="block",n}var pu={};function br(n){n in pu||(pu[n]=!0,console.warn(n))}function rm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function om(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function am(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ae={enabled:!0,workingColorSpace:$s,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ve&&(n.r=li(n.r),n.g=li(n.g),n.b=li(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ve&&(n.r=Us(n.r),n.g=Us(n.g),n.b=Us(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Si?Fa:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function li(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Us(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var mu=[.64,.33,.3,.6,.15,.06],gu=[.2126,.7152,.0722],_u=[.3127,.329],xu=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vu=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ae.define({[$s]:{primaries:mu,whitePoint:_u,transfer:Fa,toXYZ:xu,fromXYZ:vu,luminanceCoefficients:gu,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:mu,whitePoint:_u,transfer:ve,toXYZ:xu,fromXYZ:vu,luminanceCoefficients:gu,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}});var ds,wc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ds===void 0&&(ds=ta("canvas")),ds.width=t.width,ds.height=t.height;let i=ds.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=ds}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ta("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=li(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(li(e[i]/255)*255):e[i]=li(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lm=0,ea=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=qn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(rl(s[o].image)):r.push(rl(s[o]))}else r=rl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function rl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?wc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var cm=0,dn=class n extends hi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Xi,s=Xi,r=Wn,o=qi,a=Fn,l=ci,c=n.DEFAULT_ANISOTROPY,h=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=qn(),this.name="",this.source=new ea(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Yl:t.x=t.x-Math.floor(t.x);break;case Xi:t.x=t.x<0?0:1;break;case jl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Yl:t.y=t.y-Math.floor(t.y);break;case Xi:t.y=t.y<0?0:1;break;case jl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Sd;dn.DEFAULT_ANISOTROPY=1;var De=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,v=(f+1)/2,R=(p+1)/2,T=(h+d)/4,P=(u+_)/4,I=(m+g)/4;return S>v&&S>R?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=T/i,r=P/i):v>R?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=T/s,r=I/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=P/r,s=I/r),this.set(i,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ec=class extends hi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new dn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ea(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ui=class extends Ec{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},na=class extends dn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Tc=class extends dn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var He=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==m){let g=1-a,p=l*d+c*f+h*m+u*_,y=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let R=Math.sqrt(S),T=Math.atan2(R,p*y);g=Math.sin(g*T)/R,a=Math.sin(a*T)/R}let v=a*y;if(l=l*g+d*v,c=c*g+f*v,h=h*g+m*v,u=u*g+_*v,g===1-a){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-a*f,t[e+2]=c*m+h*f+a*d-l*u,t[e+3]=h*m-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(We(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ol.copy(this).projectOnVector(t),this.sub(ol)}reflect(t){return this.sub(ol.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(We(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ol=new D,yu=new He,di=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Pn):Pn.fromBufferAttribute(r,o),Pn.applyMatrix4(t.matrixWorld),this.expandByPoint(Pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),go.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),go.copy(i.boundingBox)),go.applyMatrix4(t.matrixWorld),this.union(go)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pn),Pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ur),_o.subVectors(this.max,ur),fs.subVectors(t.a,ur),ps.subVectors(t.b,ur),ms.subVectors(t.c,ur),_i.subVectors(ps,fs),xi.subVectors(ms,ps),Ni.subVectors(fs,ms);let e=[0,-_i.z,_i.y,0,-xi.z,xi.y,0,-Ni.z,Ni.y,_i.z,0,-_i.x,xi.z,0,-xi.x,Ni.z,0,-Ni.x,-_i.y,_i.x,0,-xi.y,xi.x,0,-Ni.y,Ni.x,0];return!al(e,fs,ps,ms,_o)||(e=[1,0,0,0,1,0,0,0,1],!al(e,fs,ps,ms,_o))?!1:(xo.crossVectors(_i,xi),e=[xo.x,xo.y,xo.z],al(e,fs,ps,ms,_o))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ei=[new D,new D,new D,new D,new D,new D,new D,new D],Pn=new D,go=new di,fs=new D,ps=new D,ms=new D,_i=new D,xi=new D,Ni=new D,ur=new D,_o=new D,xo=new D,Bi=new D;function al(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Bi.fromArray(n,r);let a=s.x*Math.abs(Bi.x)+s.y*Math.abs(Bi.y)+s.z*Math.abs(Bi.z),l=t.dot(Bi),c=e.dot(Bi),h=i.dot(Bi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var hm=new di,dr=new D,ll=new D,Ci=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):hm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;dr.subVectors(t,this.center);let e=dr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(dr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ll.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(dr.copy(t.center).add(ll)),this.expandByPoint(dr.copy(t.center).sub(ll))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ni=new D,cl=new D,vo=new D,vi=new D,hl=new D,yo=new D,ul=new D,Yi=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ni.copy(this.origin).addScaledVector(this.direction,e),ni.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){cl.copy(t).add(e).multiplyScalar(.5),vo.copy(e).sub(t).normalize(),vi.copy(this.origin).sub(cl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(vo),a=vi.dot(this.direction),l=-vi.dot(vo),c=vi.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(cl).addScaledVector(vo,d),f}intersectSphere(t,e){ni.subVectors(t.center,this.origin);let i=ni.dot(this.direction),s=ni.dot(ni)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ni)!==null}intersectTriangle(t,e,i,s,r){hl.subVectors(e,t),yo.subVectors(i,t),ul.crossVectors(hl,yo);let o=this.direction.dot(ul),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;vi.subVectors(this.origin,t);let l=a*this.direction.dot(yo.crossVectors(vi,yo));if(l<0)return null;let c=a*this.direction.dot(hl.cross(vi));if(c<0||l+c>o)return null;let h=-a*vi.dot(ul);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oe=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,d,f,m,_,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,d,f,m,_,g)}set(t,e,i,s,r,o,a,l,c,h,u,d,f,m,_,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/gs.setFromMatrixColumn(t,0).length(),r=1/gs.setFromMatrixColumn(t,1).length(),o=1/gs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,m=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,m=c*h,_=c*u;e[0]=d+_*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,m=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,m=a*h,_=a*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*l,f=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(um,t,dm)}lookAt(t,e,i){let s=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),yi.crossVectors(i,xn),yi.lengthSq()===0&&(Math.abs(i.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),yi.crossVectors(i,xn)),yi.normalize(),bo.crossVectors(xn,yi),s[0]=yi.x,s[4]=bo.x,s[8]=xn.x,s[1]=yi.y,s[5]=bo.y,s[9]=xn.y,s[2]=yi.z,s[6]=bo.z,s[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],_=i[6],g=i[10],p=i[14],y=i[3],S=i[7],v=i[11],R=i[15],T=s[0],P=s[4],I=s[8],M=s[12],b=s[1],C=s[5],k=s[9],z=s[13],B=s[2],Y=s[6],V=s[10],G=s[14],N=s[3],Q=s[7],lt=s[11],xt=s[15];return r[0]=o*T+a*b+l*B+c*N,r[4]=o*P+a*C+l*Y+c*Q,r[8]=o*I+a*k+l*V+c*lt,r[12]=o*M+a*z+l*G+c*xt,r[1]=h*T+u*b+d*B+f*N,r[5]=h*P+u*C+d*Y+f*Q,r[9]=h*I+u*k+d*V+f*lt,r[13]=h*M+u*z+d*G+f*xt,r[2]=m*T+_*b+g*B+p*N,r[6]=m*P+_*C+g*Y+p*Q,r[10]=m*I+_*k+g*V+p*lt,r[14]=m*M+_*z+g*G+p*xt,r[3]=y*T+S*b+v*B+R*N,r[7]=y*P+S*C+v*Y+R*Q,r[11]=y*I+S*k+v*V+R*lt,r[15]=y*M+S*z+v*G+R*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*f-i*l*f)+_*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+g*(+e*c*u-e*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],_=t[13],g=t[14],p=t[15],y=u*g*c-_*d*c+_*l*f-a*g*f-u*l*p+a*d*p,S=m*d*c-h*g*c-m*l*f+o*g*f+h*l*p-o*d*p,v=h*_*c-m*u*c+m*a*f-o*_*f-h*a*p+o*u*p,R=m*u*l-h*_*l-m*a*d+o*_*d+h*a*g-o*u*g,T=e*y+i*S+s*v+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/T;return t[0]=y*P,t[1]=(_*d*r-u*g*r-_*s*f+i*g*f+u*s*p-i*d*p)*P,t[2]=(a*g*r-_*l*r+_*s*c-i*g*c-a*s*p+i*l*p)*P,t[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*f-i*l*f)*P,t[4]=S*P,t[5]=(h*g*r-m*d*r+m*s*f-e*g*f-h*s*p+e*d*p)*P,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*P,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*P,t[8]=v*P,t[9]=(m*u*r-h*_*r-m*i*f+e*_*f+h*i*p-e*u*p)*P,t[10]=(o*_*r-m*a*r+m*i*c-e*_*c-o*i*p+e*a*p)*P,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*f-e*a*f)*P,t[12]=R*P,t[13]=(h*_*s-m*u*s+m*i*d-e*_*d-h*i*g+e*u*g)*P,t[14]=(m*a*s-o*_*s-m*i*l+e*_*l+o*i*g-e*a*g)*P,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*d+e*a*d)*P,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,m=r*u,_=o*h,g=o*u,p=a*u,y=l*c,S=l*h,v=l*u,R=i.x,T=i.y,P=i.z;return s[0]=(1-(_+p))*R,s[1]=(f+v)*R,s[2]=(m-S)*R,s[3]=0,s[4]=(f-v)*T,s[5]=(1-(d+p))*T,s[6]=(g+y)*T,s[7]=0,s[8]=(m+S)*P,s[9]=(g-y)*P,s[10]=(1-(d+_))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=gs.set(s[0],s[1],s[2]).length(),o=gs.set(s[4],s[5],s[6]).length(),a=gs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ln.copy(this);let c=1/r,h=1/o,u=1/a;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=u,Ln.elements[9]*=u,Ln.elements[10]*=u,e.setFromRotationMatrix(Ln),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=ai){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),f,m;if(a===ai)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Qo)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ai){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),d=(e+t)*c,f=(i+s)*h,m,_;if(a===ai)m=(o+r)*u,_=-2*u;else if(a===Qo)m=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},gs=new D,Ln=new oe,um=new D(0,0,0),dm=new D(1,1,1),yi=new D,bo=new D,xn=new D,bu=new oe,Mu=new He,Qe=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(We(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return bu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mu.setFromEuler(this),this.setFromQuaternion(Mu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qe.DEFAULT_ORDER="XYZ";var Pr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},fm=0,Su=new D,_s=new He,ii=new oe,Mo=new D,fr=new D,pm=new D,mm=new He,wu=new D(1,0,0),Eu=new D(0,1,0),Tu=new D(0,0,1),Au={type:"added"},gm={type:"removed"},xs={type:"childadded",child:null},dl={type:"childremoved",child:null},Le=class n extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new Qe,i=new He,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new Kt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.multiply(_s),this}rotateOnWorldAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.premultiply(_s),this}rotateX(t){return this.rotateOnAxis(wu,t)}rotateY(t){return this.rotateOnAxis(Eu,t)}rotateZ(t){return this.rotateOnAxis(Tu,t)}translateOnAxis(t,e){return Su.copy(t).applyQuaternion(this.quaternion),this.position.add(Su.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wu,t)}translateY(t){return this.translateOnAxis(Eu,t)}translateZ(t){return this.translateOnAxis(Tu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Mo.copy(t):Mo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(fr,Mo,this.up):ii.lookAt(Mo,fr,this.up),this.quaternion.setFromRotationMatrix(ii),s&&(ii.extractRotation(s.matrixWorld),_s.setFromRotationMatrix(ii),this.quaternion.premultiply(_s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Au),xs.child=t,this.dispatchEvent(xs),xs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gm),dl.child=t,this.dispatchEvent(dl),dl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Au),xs.child=t,this.dispatchEvent(xs),xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,t,pm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,mm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Le.DEFAULT_UP=new D(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=new D,si=new D,fl=new D,ri=new D,vs=new D,ys=new D,Ru=new D,pl=new D,ml=new D,gl=new D,_l=new De,xl=new De,vl=new De,wi=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),In.subVectors(t,e),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){In.subVectors(s,e),si.subVectors(i,e),fl.subVectors(t,e);let o=In.dot(In),a=In.dot(si),l=In.dot(fl),c=si.dot(si),h=si.dot(fl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ri.x),l.addScaledVector(o,ri.y),l.addScaledVector(a,ri.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return _l.setScalar(0),xl.setScalar(0),vl.setScalar(0),_l.fromBufferAttribute(t,e),xl.fromBufferAttribute(t,i),vl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(_l,r.x),o.addScaledVector(xl,r.y),o.addScaledVector(vl,r.z),o}static isFrontFacing(t,e,i,s){return In.subVectors(i,e),si.subVectors(t,e),In.cross(si).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),si.subVectors(this.a,this.b),In.cross(si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;vs.subVectors(s,i),ys.subVectors(r,i),pl.subVectors(t,i);let l=vs.dot(pl),c=ys.dot(pl);if(l<=0&&c<=0)return e.copy(i);ml.subVectors(t,s);let h=vs.dot(ml),u=ys.dot(ml);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(vs,o);gl.subVectors(t,r);let f=vs.dot(gl),m=ys.dot(gl);if(m>=0&&f<=m)return e.copy(r);let _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(ys,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Ru.subVectors(r,s),a=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(Ru,a);let p=1/(g+_+d);return o=_*p,a=d*p,e.copy(i).addScaledVector(vs,o).addScaledVector(ys,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},So={h:0,s:0,l:0};function yl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Wt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,ae.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ae.workingColorSpace){if(t=mh(t,1),e=We(e,0,1),i=We(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=yl(o,r,t+1/3),this.g=yl(o,r,t),this.b=yl(o,r,t-1/3)}return ae.toWorkingColorSpace(this,s),this}setStyle(t,e=Ze){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ze){let i=Bd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=li(t.r),this.g=li(t.g),this.b=li(t.b),this}copyLinearToSRGB(t){return this.r=Us(t.r),this.g=Us(t.g),this.b=Us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return ae.fromWorkingColorSpace(on.copy(this),t),Math.round(We(on.r*255,0,255))*65536+Math.round(We(on.g*255,0,255))*256+Math.round(We(on.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.fromWorkingColorSpace(on.copy(this),e);let i=on.r,s=on.g,r=on.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.fromWorkingColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=Ze){ae.fromWorkingColorSpace(on.copy(this),t);let e=on.r,i=on.g,s=on.b;return t!==Ze?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(bi),this.setHSL(bi.h+t,bi.s+e,bi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(bi),t.getHSL(So);let i=wr(bi.h,So.h,e),s=wr(bi.s,So.s,e),r=wr(bi.l,So.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Wt;Wt.NAMES=Bd;var _m=0,fi=class extends hi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=qn(),this.name="",this.blending=Is,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bl,this.blendDst=Ol,this.blendEquation=Gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=us,this.stencilZFail=us,this.stencilZPass=us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Is&&(i.blending=this.blending),this.side!==Ri&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Bl&&(i.blendSrc=this.blendSrc),this.blendDst!==Ol&&(i.blendDst=this.blendDst),this.blendEquation!==Gi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ns&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==us&&(i.stencilFail=this.stencilFail),this.stencilZFail!==us&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==us&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},wn=class extends fi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=Md,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ze=new D,wo=new nt,Ke=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Sc,this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)wo.fromBufferAttribute(this,e),wo.applyMatrix3(t),this.setXY(e,wo.x,wo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Un(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=xe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Un(e,this.array)),e}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Un(e,this.array)),e}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Un(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Un(e,this.array)),e}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array),s=xe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array),s=xe(s,this.array),r=xe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Sc&&(t.usage=this.usage),t}};var ia=class extends Ke{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var sa=class extends Ke{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Xt=class extends Ke{constructor(t,e,i){super(new Float32Array(t),e,i)}},xm=0,Sn=new oe,bl=new Le,bs=new D,vn=new di,pr=new di,Ye=new D,de=class n extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nd(t)?sa:ia)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,i){return Sn.makeTranslation(t,e,i),this.applyMatrix4(Sn),this}scale(t,e,i){return Sn.makeScale(t,e,i),this.applyMatrix4(Sn),this}lookAt(t){return bl.lookAt(t),bl.updateMatrix(),this.applyMatrix4(bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];pr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ye.addVectors(vn.min,pr.min),vn.expandByPoint(Ye),Ye.addVectors(vn.max,pr.max),vn.expandByPoint(Ye)):(vn.expandByPoint(pr.min),vn.expandByPoint(pr.max))}vn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ye.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ye));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ye.fromBufferAttribute(a,c),l&&(bs.fromBufferAttribute(t,c),Ye.add(bs)),s=Math.max(s,i.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ke(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new D,l[I]=new D;let c=new D,h=new D,u=new D,d=new nt,f=new nt,m=new nt,_=new D,g=new D;function p(I,M,b){c.fromBufferAttribute(i,I),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,b),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,M),m.fromBufferAttribute(r,b),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let C=1/(f.x*m.y-m.x*f.y);isFinite(C)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(C),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(C),a[I].add(_),a[M].add(_),a[b].add(_),l[I].add(g),l[M].add(g),l[b].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let I=0,M=y.length;I<M;++I){let b=y[I],C=b.start,k=b.count;for(let z=C,B=C+k;z<B;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let S=new D,v=new D,R=new D,T=new D;function P(I){R.fromBufferAttribute(s,I),T.copy(R);let M=a[I];S.copy(M),S.sub(R.multiplyScalar(R.dot(M))).normalize(),v.crossVectors(T,M);let C=v.dot(l[I])<0?-1:1;o.setXYZW(I,S.x,S.y,S.z,C)}for(let I=0,M=y.length;I<M;++I){let b=y[I],C=b.start,k=b.count;for(let z=C,B=C+k;z<B;z+=3)P(t.getX(z+0)),P(t.getX(z+1)),P(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ke(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new Ke(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cu=new oe,Oi=new Yi,Eo=new Ci,Pu=new D,To=new D,Ao=new D,Ro=new D,Ml=new D,Co=new D,Lu=new D,Po=new D,ie=class extends Le{constructor(t=new de,e=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Co.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Ml.fromBufferAttribute(u,t),o?Co.addScaledVector(Ml,h):Co.addScaledVector(Ml.sub(e),h))}e.add(Co)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Eo.copy(i.boundingSphere),Eo.applyMatrix4(r),Oi.copy(t.ray).recast(t.near),!(Eo.containsPoint(Oi.origin)===!1&&(Oi.intersectSphere(Eo,Pu)===null||Oi.origin.distanceToSquared(Pu)>(t.far-t.near)**2))&&(Cu.copy(r).invert(),Oi.copy(t.ray).applyMatrix4(Cu),!(i.boundingBox!==null&&Oi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Oi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),S=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,R=S;v<R;v+=3){let T=a.getX(v),P=a.getX(v+1),I=a.getX(v+2);s=Lo(this,p,t,i,c,h,u,T,P,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let y=a.getX(g),S=a.getX(g+1),v=a.getX(g+2);s=Lo(this,o,t,i,c,h,u,y,S,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),S=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,R=S;v<R;v+=3){let T=v,P=v+1,I=v+2;s=Lo(this,p,t,i,c,h,u,T,P,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let y=g,S=g+1,v=g+2;s=Lo(this,o,t,i,c,h,u,y,S,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function vm(n,t,e,i,s,r,o,a){let l;if(t.side===un?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Ri,a),l===null)return null;Po.copy(a),Po.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Po);return c<e.near||c>e.far?null:{distance:c,point:Po.clone(),object:n}}function Lo(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,To),n.getVertexPosition(l,Ao),n.getVertexPosition(c,Ro);let h=vm(n,t,e,i,To,Ao,Ro,Lu);if(h){let u=new D;wi.getBarycoord(Lu,To,Ao,Ro,u),s&&(h.uv=wi.getInterpolatedAttribute(s,a,l,c,u,new nt)),r&&(h.uv1=wi.getInterpolatedAttribute(r,a,l,c,u,new nt)),o&&(h.normal=wi.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new D,materialIndex:0};wi.getNormal(To,Ao,Ro,d.normal),h.face=d,h.barycoord=u}return h}var ji=class n extends de{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2));function m(_,g,p,y,S,v,R,T,P,I,M){let b=v/P,C=R/I,k=v/2,z=R/2,B=T/2,Y=P+1,V=I+1,G=0,N=0,Q=new D;for(let lt=0;lt<V;lt++){let xt=lt*C-z;for(let Ot=0;Ot<Y;Ot++){let Zt=Ot*b-k;Q[_]=Zt*y,Q[g]=xt*S,Q[p]=B,c.push(Q.x,Q.y,Q.z),Q[_]=0,Q[g]=0,Q[p]=T>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(Ot/P),u.push(1-lt/I),G+=1}}for(let lt=0;lt<I;lt++)for(let xt=0;xt<P;xt++){let Ot=d+xt+Y*lt,Zt=d+xt+Y*(lt+1),j=d+(xt+1)+Y*(lt+1),rt=d+(xt+1)+Y*lt;l.push(Ot,Zt,rt),l.push(Zt,j,rt),N+=6}a.addGroup(f,N,M),f+=N,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Hs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function ln(n){let t={};for(let e=0;e<n.length;e++){let i=Hs(n[e]);for(let s in i)t[s]=i[s]}return t}function ym(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Od(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var bm={clone:Hs,merge:ln},Mm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$n=class extends fi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mm,this.fragmentShader=Sm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hs(t.uniforms),this.uniformsGroups=ym(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ra=class extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=ai}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Mi=new D,Iu=new nt,Du=new nt,Je=class extends ra{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Cr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cr*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z)}getViewSize(t,e){return this.getViewBounds(t,Iu,Du),e.subVectors(Du,Iu)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ms=-90,Ss=1,Ac=class extends Le{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Je(Ms,Ss,t,e);s.layers=this.layers,this.add(s);let r=new Je(Ms,Ss,t,e);r.layers=this.layers,this.add(r);let o=new Je(Ms,Ss,t,e);o.layers=this.layers,this.add(o);let a=new Je(Ms,Ss,t,e);a.layers=this.layers,this.add(a);let l=new Je(Ms,Ss,t,e);l.layers=this.layers,this.add(l);let c=new Je(Ms,Ss,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Qo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},oa=class extends dn{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Bs,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Rc=class extends ui{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new oa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Wn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ji(5,5,5),r=new $n({name:"CubemapFromEquirect",uniforms:Hs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:un,blending:Ei});r.uniforms.tEquirect.value=e;let o=new ie(s,r),a=e.minFilter;return e.minFilter===qi&&(e.minFilter=Wn),new Ac(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Sl=new D,wm=new D,Em=new Kt,Dn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Sl.subVectors(i,e).cross(wm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Sl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Em.getNormalMatrix(t),s=this.coplanarPoint(Sl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ki=new Ci,Io=new D,Lr=class{constructor(t=new Dn,e=new Dn,i=new Dn,s=new Dn,r=new Dn,o=new Dn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ai){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],m=s[9],_=s[10],g=s[11],p=s[12],y=s[13],S=s[14],v=s[15];if(i[0].setComponents(l-r,d-c,g-f,v-p).normalize(),i[1].setComponents(l+r,d+c,g+f,v+p).normalize(),i[2].setComponents(l+o,d+h,g+m,v+y).normalize(),i[3].setComponents(l-o,d-h,g-m,v-y).normalize(),i[4].setComponents(l-a,d-u,g-_,v-S).normalize(),e===ai)i[5].setComponents(l+a,d+u,g+_,v+S).normalize();else if(e===Qo)i[5].setComponents(a,u,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(t){return ki.center.set(0,0,0),ki.radius=.7071067811865476,ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Io.x=s.normal.x>0?t.max.x:t.min.x,Io.y=s.normal.y>0?t.max.y:t.min.y,Io.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Io)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function kd(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Tm(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],_=u[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let _=u[f];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Zi=class n extends de{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){let y=p*d-o;for(let S=0;S<c;S++){let v=S*u-r;m.push(v,-y,0),_.push(0,0,1),g.push(S/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let S=y+c*p,v=y+c*(p+1),R=y+1+c*(p+1),T=y+1+c*p;f.push(S,v,T),f.push(v,R,T)}this.setIndex(f),this.setAttribute("position",new Xt(m,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Am=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rm=`#ifdef USE_ALPHAHASH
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
#endif`,Cm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Im=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dm=`#ifdef USE_AOMAP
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
#endif`,Um=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fm=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Nm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Om=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,km=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zm=`#ifdef USE_IRIDESCENCE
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
#endif`,Hm=`#ifdef USE_BUMPMAP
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
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$m=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ym=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,jm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Zm=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Jm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Km=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Qm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,t0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,e0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,n0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,i0="gl_FragColor = linearToOutputTexel( gl_FragColor );",s0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,r0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,o0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,a0=`#ifdef USE_ENVMAP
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
#endif`,l0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,c0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,h0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,u0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,d0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,f0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,p0=`#ifdef USE_GRADIENTMAP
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
}`,m0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,g0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,x0=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,v0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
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
	#endif
#endif`,y0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,b0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,M0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,S0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,w0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,E0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,T0=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,A0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,R0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,C0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,D0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,U0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,F0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,N0=`#if defined( USE_POINTS_UV )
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
#endif`,B0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,O0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,k0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,z0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,H0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V0=`#ifdef USE_MORPHTARGETS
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
#endif`,G0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,X0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,j0=`#ifdef USE_NORMALMAP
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
#endif`,Z0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,J0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,K0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Q0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,ng=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ig=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,og=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ag=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,cg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,hg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,ug=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,dg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fg=`#ifdef USE_SKINNING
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
#endif`,pg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mg=`#ifdef USE_SKINNING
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
#endif`,gg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_g=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yg=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,bg=`#ifdef USE_TRANSMISSION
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ag=`uniform sampler2D t2D;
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
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ig=`#include <common>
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
}`,Dg=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ug=`#define DISTANCE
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
}`,Fg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Og=`uniform float scale;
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
}`,kg=`uniform vec3 diffuse;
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
}`,zg=`#include <common>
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
}`,Hg=`uniform vec3 diffuse;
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
}`,Vg=`#define LAMBERT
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
}`,Gg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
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
}`,Wg=`#define MATCAP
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
}`,Xg=`#define MATCAP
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
}`,qg=`#define NORMAL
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
}`,$g=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Yg=`#define PHONG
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
}`,jg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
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
}`,Zg=`#define STANDARD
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
}`,Jg=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Kg=`#define TOON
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
}`,Qg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,t_=`uniform float size;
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
}`,e_=`uniform vec3 diffuse;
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
}`,n_=`#include <common>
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
}`,i_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,s_=`uniform float rotation;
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
}`,r_=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:Am,alphahash_pars_fragment:Rm,alphamap_fragment:Cm,alphamap_pars_fragment:Pm,alphatest_fragment:Lm,alphatest_pars_fragment:Im,aomap_fragment:Dm,aomap_pars_fragment:Um,batching_pars_vertex:Fm,batching_vertex:Nm,begin_vertex:Bm,beginnormal_vertex:Om,bsdfs:km,iridescence_fragment:zm,bumpmap_pars_fragment:Hm,clipping_planes_fragment:Vm,clipping_planes_pars_fragment:Gm,clipping_planes_pars_vertex:Wm,clipping_planes_vertex:Xm,color_fragment:qm,color_pars_fragment:$m,color_pars_vertex:Ym,color_vertex:jm,common:Zm,cube_uv_reflection_fragment:Jm,defaultnormal_vertex:Km,displacementmap_pars_vertex:Qm,displacementmap_vertex:t0,emissivemap_fragment:e0,emissivemap_pars_fragment:n0,colorspace_fragment:i0,colorspace_pars_fragment:s0,envmap_fragment:r0,envmap_common_pars_fragment:o0,envmap_pars_fragment:a0,envmap_pars_vertex:l0,envmap_physical_pars_fragment:v0,envmap_vertex:c0,fog_vertex:h0,fog_pars_vertex:u0,fog_fragment:d0,fog_pars_fragment:f0,gradientmap_pars_fragment:p0,lightmap_pars_fragment:m0,lights_lambert_fragment:g0,lights_lambert_pars_fragment:_0,lights_pars_begin:x0,lights_toon_fragment:y0,lights_toon_pars_fragment:b0,lights_phong_fragment:M0,lights_phong_pars_fragment:S0,lights_physical_fragment:w0,lights_physical_pars_fragment:E0,lights_fragment_begin:T0,lights_fragment_maps:A0,lights_fragment_end:R0,logdepthbuf_fragment:C0,logdepthbuf_pars_fragment:P0,logdepthbuf_pars_vertex:L0,logdepthbuf_vertex:I0,map_fragment:D0,map_pars_fragment:U0,map_particle_fragment:F0,map_particle_pars_fragment:N0,metalnessmap_fragment:B0,metalnessmap_pars_fragment:O0,morphinstance_vertex:k0,morphcolor_vertex:z0,morphnormal_vertex:H0,morphtarget_pars_vertex:V0,morphtarget_vertex:G0,normal_fragment_begin:W0,normal_fragment_maps:X0,normal_pars_fragment:q0,normal_pars_vertex:$0,normal_vertex:Y0,normalmap_pars_fragment:j0,clearcoat_normal_fragment_begin:Z0,clearcoat_normal_fragment_maps:J0,clearcoat_pars_fragment:K0,iridescence_pars_fragment:Q0,opaque_fragment:tg,packing:eg,premultiplied_alpha_fragment:ng,project_vertex:ig,dithering_fragment:sg,dithering_pars_fragment:rg,roughnessmap_fragment:og,roughnessmap_pars_fragment:ag,shadowmap_pars_fragment:lg,shadowmap_pars_vertex:cg,shadowmap_vertex:hg,shadowmask_pars_fragment:ug,skinbase_vertex:dg,skinning_pars_vertex:fg,skinning_vertex:pg,skinnormal_vertex:mg,specularmap_fragment:gg,specularmap_pars_fragment:_g,tonemapping_fragment:xg,tonemapping_pars_fragment:vg,transmission_fragment:yg,transmission_pars_fragment:bg,uv_pars_fragment:Mg,uv_pars_vertex:Sg,uv_vertex:wg,worldpos_vertex:Eg,background_vert:Tg,background_frag:Ag,backgroundCube_vert:Rg,backgroundCube_frag:Cg,cube_vert:Pg,cube_frag:Lg,depth_vert:Ig,depth_frag:Dg,distanceRGBA_vert:Ug,distanceRGBA_frag:Fg,equirect_vert:Ng,equirect_frag:Bg,linedashed_vert:Og,linedashed_frag:kg,meshbasic_vert:zg,meshbasic_frag:Hg,meshlambert_vert:Vg,meshlambert_frag:Gg,meshmatcap_vert:Wg,meshmatcap_frag:Xg,meshnormal_vert:qg,meshnormal_frag:$g,meshphong_vert:Yg,meshphong_frag:jg,meshphysical_vert:Zg,meshphysical_frag:Jg,meshtoon_vert:Kg,meshtoon_frag:Qg,points_vert:t_,points_frag:e_,shadow_vert:n_,shadow_frag:i_,sprite_vert:s_,sprite_frag:r_},_t={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Gn={basic:{uniforms:ln([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:ln([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Wt(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:ln([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:ln([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:ln([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Wt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:ln([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:ln([_t.points,_t.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:ln([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:ln([_t.common,_t.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:ln([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:ln([_t.sprite,_t.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:ln([_t.common,_t.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:ln([_t.lights,_t.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Gn.physical={uniforms:ln([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var Do={r:0,b:0,g:0},zi=new Qe,o_=new oe;function a_(n,t,e,i,s,r,o){let a=new Wt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function m(y){let S=y.isScene===!0?y.background:null;return S&&S.isTexture&&(S=(y.backgroundBlurriness>0?e:t).get(S)),S}function _(y){let S=!1,v=m(y);v===null?p(a,l):v&&v.isColor&&(p(v,1),S=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,S){let v=m(S);v&&(v.isCubeTexture||v.mapping===Ua)?(h===void 0&&(h=new ie(new ji(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:Hs(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,T,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),zi.copy(S.backgroundRotation),zi.x*=-1,zi.y*=-1,zi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(o_.makeRotationFromEuler(zi)),h.material.toneMapped=ae.getTransfer(v.colorSpace)!==ve,(u!==v||d!==v.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ie(new Zi(2,2),new $n({name:"BackgroundMaterial",uniforms:Hs(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ae.getTransfer(v.colorSpace)!==ve,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,S){y.getRGB(Do,Od(n)),i.buffers.color.setClear(Do.r,Do.g,Do.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(y,S=1){a.set(y),l=S,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:_,addToRenderList:g}}function l_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(b,C,k,z,B){let Y=!1,V=u(z,k,C);r!==V&&(r=V,c(r.object)),Y=f(b,z,k,B),Y&&m(b,z,k,B),B!==null&&t.update(B,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,v(b,C,k,z),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function u(b,C,k){let z=k.wireframe===!0,B=i[b.id];B===void 0&&(B={},i[b.id]=B);let Y=B[C.id];Y===void 0&&(Y={},B[C.id]=Y);let V=Y[z];return V===void 0&&(V=d(l()),Y[z]=V),V}function d(b){let C=[],k=[],z=[];for(let B=0;B<e;B++)C[B]=0,k[B]=0,z[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:k,attributeDivisors:z,object:b,attributes:{},index:null}}function f(b,C,k,z){let B=r.attributes,Y=C.attributes,V=0,G=k.getAttributes();for(let N in G)if(G[N].location>=0){let lt=B[N],xt=Y[N];if(xt===void 0&&(N==="instanceMatrix"&&b.instanceMatrix&&(xt=b.instanceMatrix),N==="instanceColor"&&b.instanceColor&&(xt=b.instanceColor)),lt===void 0||lt.attribute!==xt||xt&&lt.data!==xt.data)return!0;V++}return r.attributesNum!==V||r.index!==z}function m(b,C,k,z){let B={},Y=C.attributes,V=0,G=k.getAttributes();for(let N in G)if(G[N].location>=0){let lt=Y[N];lt===void 0&&(N==="instanceMatrix"&&b.instanceMatrix&&(lt=b.instanceMatrix),N==="instanceColor"&&b.instanceColor&&(lt=b.instanceColor));let xt={};xt.attribute=lt,lt&&lt.data&&(xt.data=lt.data),B[N]=xt,V++}r.attributes=B,r.attributesNum=V,r.index=z}function _(){let b=r.newAttributes;for(let C=0,k=b.length;C<k;C++)b[C]=0}function g(b){p(b,0)}function p(b,C){let k=r.newAttributes,z=r.enabledAttributes,B=r.attributeDivisors;k[b]=1,z[b]===0&&(n.enableVertexAttribArray(b),z[b]=1),B[b]!==C&&(n.vertexAttribDivisor(b,C),B[b]=C)}function y(){let b=r.newAttributes,C=r.enabledAttributes;for(let k=0,z=C.length;k<z;k++)C[k]!==b[k]&&(n.disableVertexAttribArray(k),C[k]=0)}function S(b,C,k,z,B,Y,V){V===!0?n.vertexAttribIPointer(b,C,k,B,Y):n.vertexAttribPointer(b,C,k,z,B,Y)}function v(b,C,k,z){_();let B=z.attributes,Y=k.getAttributes(),V=C.defaultAttributeValues;for(let G in Y){let N=Y[G];if(N.location>=0){let Q=B[G];if(Q===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(Q=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(Q=b.instanceColor)),Q!==void 0){let lt=Q.normalized,xt=Q.itemSize,Ot=t.get(Q);if(Ot===void 0)continue;let Zt=Ot.buffer,j=Ot.type,rt=Ot.bytesPerElement,wt=j===n.INT||j===n.UNSIGNED_INT||Q.gpuType===lh;if(Q.isInterleavedBufferAttribute){let ot=Q.data,Ct=ot.stride,Nt=Q.offset;if(ot.isInstancedInterleavedBuffer){for(let Dt=0;Dt<N.locationSize;Dt++)p(N.location+Dt,ot.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Dt=0;Dt<N.locationSize;Dt++)g(N.location+Dt);n.bindBuffer(n.ARRAY_BUFFER,Zt);for(let Dt=0;Dt<N.locationSize;Dt++)S(N.location+Dt,xt/N.locationSize,j,lt,Ct*rt,(Nt+xt/N.locationSize*Dt)*rt,wt)}else{if(Q.isInstancedBufferAttribute){for(let ot=0;ot<N.locationSize;ot++)p(N.location+ot,Q.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ot=0;ot<N.locationSize;ot++)g(N.location+ot);n.bindBuffer(n.ARRAY_BUFFER,Zt);for(let ot=0;ot<N.locationSize;ot++)S(N.location+ot,xt/N.locationSize,j,lt,xt*rt,xt/N.locationSize*ot*rt,wt)}}else if(V!==void 0){let lt=V[G];if(lt!==void 0)switch(lt.length){case 2:n.vertexAttrib2fv(N.location,lt);break;case 3:n.vertexAttrib3fv(N.location,lt);break;case 4:n.vertexAttrib4fv(N.location,lt);break;default:n.vertexAttrib1fv(N.location,lt)}}}}y()}function R(){I();for(let b in i){let C=i[b];for(let k in C){let z=C[k];for(let B in z)h(z[B].object),delete z[B];delete C[k]}delete i[b]}}function T(b){if(i[b.id]===void 0)return;let C=i[b.id];for(let k in C){let z=C[k];for(let B in z)h(z[B].object),delete z[B];delete C[k]}delete i[b.id]}function P(b){for(let C in i){let k=i[C];if(k[b.id]===void 0)continue;let z=k[b.id];for(let B in z)h(z[B].object),delete z[B];delete k[b.id]}}function I(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:M,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function c_(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*d[_];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function h_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==Fn&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let I=P===qr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==ci&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Xn&&!I)}function l(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:R,maxSamples:T}}function u_(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Dn,a=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let y=r?0:i,S=y*4,v=p.clippingState||null;l.value=v,v=h(m,d,S,f);for(let R=0;R!==S;++R)v[R]=e[R];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,m){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let p=f+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,v=f;S!==_;++S,v+=4)o.copy(u[S]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function d_(n){let t=new WeakMap;function e(o,a){return a===ql?o.mapping=Bs:a===$l&&(o.mapping=Os),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===ql||a===$l)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Rc(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Vs=class extends ra{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ps=4,Uu=[.125,.215,.35,.446,.526,.582],Wi=20,wl=new Vs,Fu=new Wt,El=null,Tl=0,Al=0,Rl=!1,Vi=(1+Math.sqrt(5))/2,ws=1/Vi,Nu=[new D(-Vi,ws,0),new D(Vi,ws,0),new D(-ws,0,Vi),new D(ws,0,Vi),new D(0,Vi,-ws),new D(0,Vi,ws),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],aa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){El=this._renderer.getRenderTarget(),Tl=this._renderer.getActiveCubeFace(),Al=this._renderer.getActiveMipmapLevel(),Rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ku(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ou(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(El,Tl,Al),this._renderer.xr.enabled=Rl,t.scissorTest=!1,Uo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Bs||t.mapping===Os?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),El=this._renderer.getRenderTarget(),Tl=this._renderer.getActiveCubeFace(),Al=this._renderer.getActiveMipmapLevel(),Rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Wn,minFilter:Wn,generateMipmaps:!1,type:qr,format:Fn,colorSpace:$s,depthBuffer:!1},s=Bu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bu(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=f_(r)),this._blurMaterial=p_(r,t,e)}return s}_compileMaterial(t){let e=new ie(this._lodPlanes[0],t);this._renderer.compile(e,wl)}_sceneToCubeUV(t,e,i,s){let a=new Je(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Fu),h.toneMapping=Ti,h.autoClear=!1;let f=new wn({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),m=new ie(new ji,f),_=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,_=!0):(f.color.copy(Fu),_=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let S=this._cubeSize;Uo(s,y*S,p>2?S:0,S,S),h.setRenderTarget(s),_&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Bs||t.mapping===Os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ku()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ou());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ie(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Uo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,wl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Nu[(s-r-1)%Nu.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ie(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Wi-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):Wi;g>Wi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Wi}`);let p=[],y=0;for(let P=0;P<Wi;++P){let I=P/_,M=Math.exp(-I*I/2);p.push(M),P===0?y+=M:P<g&&(y+=2*M)}for(let P=0;P<p.length;P++)p[P]=p[P]/y;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:S}=this;d.dTheta.value=m,d.mipInt.value=S-i;let v=this._sizeLods[s],R=3*v*(s>S-Ps?s-S+Ps:0),T=4*(this._cubeSize-v);Uo(e,R,T,3*v,2*v),l.setRenderTarget(e),l.render(u,wl)}};function f_(n){let t=[],e=[],i=[],s=n,r=n-Ps+1+Uu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Ps?l=Uu[o-n+Ps-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,_=3,g=2,p=1,y=new Float32Array(_*m*f),S=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let T=0;T<f;T++){let P=T%3*2/3-1,I=T>2?0:-1,M=[P,I,0,P+2/3,I,0,P+2/3,I+1,0,P,I,0,P+2/3,I+1,0,P,I+1,0];y.set(M,_*m*T),S.set(d,g*m*T);let b=[T,T,T,T,T,T];v.set(b,p*m*T)}let R=new de;R.setAttribute("position",new Ke(y,_)),R.setAttribute("uv",new Ke(S,g)),R.setAttribute("faceIndex",new Ke(v,p)),t.push(R),s>Ps&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Bu(n,t,e){let i=new ui(n,t,e);return i.texture.mapping=Ua,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Uo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function p_(n,t,e){let i=new Float32Array(Wi),s=new D(0,1,0);return new $n({name:"SphericalGaussianBlur",defines:{n:Wi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:gh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Ou(){return new $n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gh(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function ku(){return new $n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function gh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function m_(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===ql||l===$l,h=l===Bs||l===Os;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new aa(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new aa(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function g_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&br("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function __(n,t,e,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);for(let m in d.morphAttributes){let _=d.morphAttributes[m];for(let g=0,p=_.length;g<p;g++)t.remove(_[g])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let m in d)t.update(d[m],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let _=f[m];for(let g=0,p=_.length;g<p;g++)t.update(_[g],n.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,m=u.attributes.position,_=0;if(f!==null){let y=f.array;_=f.version;for(let S=0,v=y.length;S<v;S+=3){let R=y[S+0],T=y[S+1],P=y[S+2];d.push(R,T,T,P,P,R)}}else if(m!==void 0){let y=m.array;_=m.version;for(let S=0,v=y.length/3-1;S<v;S+=3){let R=S+0,T=S+1,P=S+2;d.push(R,T,T,P,P,R)}}else return;let g=new(Nd(d)?sa:ia)(d,1);g.version=_;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function x_(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),e.update(f,i,1)}function c(d,f,m){m!==0&&(n.drawElementsInstanced(i,f,r,d*o,m),e.update(f,i,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,i,1)}function u(d,f,m,_){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,_,0,m);let p=0;for(let y=0;y<m;y++)p+=f[y]*_[y];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function v_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function y_(n,t,e){let i=new WeakMap,s=new De;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let M=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],S=0;f===!0&&(S=1),m===!0&&(S=2),_===!0&&(S=3);let v=a.attributes.position.count*S,R=1;v>t.maxTextureSize&&(R=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Float32Array(v*R*4*u),P=new na(T,v,R,u);P.type=Xn,P.needsUpdate=!0;let I=S*4;for(let b=0;b<u;b++){let C=g[b],k=p[b],z=y[b],B=v*R*4*b;for(let Y=0;Y<C.count;Y++){let V=Y*I;f===!0&&(s.fromBufferAttribute(C,Y),T[B+V+0]=s.x,T[B+V+1]=s.y,T[B+V+2]=s.z,T[B+V+3]=0),m===!0&&(s.fromBufferAttribute(k,Y),T[B+V+4]=s.x,T[B+V+5]=s.y,T[B+V+6]=s.z,T[B+V+7]=0),_===!0&&(s.fromBufferAttribute(z,Y),T[B+V+8]=s.x,T[B+V+9]=s.y,T[B+V+10]=s.z,T[B+V+11]=z.itemSize===4?s.w:1)}}d={count:u,texture:P,size:new nt(v,R)},i.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function b_(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var la=class extends dn{constructor(t,e,i,s,r,o,a,l,c,h=Ds){if(h!==Ds&&h!==zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ds&&(i=$i),i===void 0&&h===zs&&(i=ks),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:yn,this.minFilter=l!==void 0?l:yn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},zd=new dn,zu=new la(1,1),Hd=new na,Vd=new Tc,Gd=new oa,Hu=[],Vu=[],Gu=new Float32Array(16),Wu=new Float32Array(9),Xu=new Float32Array(4);function Ys(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Hu[s];if(r===void 0&&(r=new Float32Array(s),Hu[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Xe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function qe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Na(n,t){let e=Vu[t];e===void 0&&(e=new Int32Array(t),Vu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function M_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function S_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2fv(this.addr,t),qe(e,t)}}function w_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;n.uniform3fv(this.addr,t),qe(e,t)}}function E_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4fv(this.addr,t),qe(e,t)}}function T_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;Xu.set(i),n.uniformMatrix2fv(this.addr,!1,Xu),qe(e,i)}}function A_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;Wu.set(i),n.uniformMatrix3fv(this.addr,!1,Wu),qe(e,i)}}function R_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;Gu.set(i),n.uniformMatrix4fv(this.addr,!1,Gu),qe(e,i)}}function C_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function P_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2iv(this.addr,t),qe(e,t)}}function L_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;n.uniform3iv(this.addr,t),qe(e,t)}}function I_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4iv(this.addr,t),qe(e,t)}}function D_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function U_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2uiv(this.addr,t),qe(e,t)}}function F_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;n.uniform3uiv(this.addr,t),qe(e,t)}}function N_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4uiv(this.addr,t),qe(e,t)}}function B_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(zu.compareFunction=Ud,r=zu):r=zd,e.setTexture2D(t||r,s)}function O_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Vd,s)}function k_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Gd,s)}function z_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Hd,s)}function H_(n){switch(n){case 5126:return M_;case 35664:return S_;case 35665:return w_;case 35666:return E_;case 35674:return T_;case 35675:return A_;case 35676:return R_;case 5124:case 35670:return C_;case 35667:case 35671:return P_;case 35668:case 35672:return L_;case 35669:case 35673:return I_;case 5125:return D_;case 36294:return U_;case 36295:return F_;case 36296:return N_;case 35678:case 36198:case 36298:case 36306:case 35682:return B_;case 35679:case 36299:case 36307:return O_;case 35680:case 36300:case 36308:case 36293:return k_;case 36289:case 36303:case 36311:case 36292:return z_}}function V_(n,t){n.uniform1fv(this.addr,t)}function G_(n,t){let e=Ys(t,this.size,2);n.uniform2fv(this.addr,e)}function W_(n,t){let e=Ys(t,this.size,3);n.uniform3fv(this.addr,e)}function X_(n,t){let e=Ys(t,this.size,4);n.uniform4fv(this.addr,e)}function q_(n,t){let e=Ys(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function $_(n,t){let e=Ys(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Y_(n,t){let e=Ys(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function j_(n,t){n.uniform1iv(this.addr,t)}function Z_(n,t){n.uniform2iv(this.addr,t)}function J_(n,t){n.uniform3iv(this.addr,t)}function K_(n,t){n.uniform4iv(this.addr,t)}function Q_(n,t){n.uniform1uiv(this.addr,t)}function tx(n,t){n.uniform2uiv(this.addr,t)}function ex(n,t){n.uniform3uiv(this.addr,t)}function nx(n,t){n.uniform4uiv(this.addr,t)}function ix(n,t,e){let i=this.cache,s=t.length,r=Na(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||zd,r[o])}function sx(n,t,e){let i=this.cache,s=t.length,r=Na(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Vd,r[o])}function rx(n,t,e){let i=this.cache,s=t.length,r=Na(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Gd,r[o])}function ox(n,t,e){let i=this.cache,s=t.length,r=Na(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Hd,r[o])}function ax(n){switch(n){case 5126:return V_;case 35664:return G_;case 35665:return W_;case 35666:return X_;case 35674:return q_;case 35675:return $_;case 35676:return Y_;case 5124:case 35670:return j_;case 35667:case 35671:return Z_;case 35668:case 35672:return J_;case 35669:case 35673:return K_;case 5125:return Q_;case 36294:return tx;case 36295:return ex;case 36296:return nx;case 35678:case 36198:case 36298:case 36306:case 35682:return ix;case 35679:case 36299:case 36307:return sx;case 35680:case 36300:case 36308:case 36293:return rx;case 36289:case 36303:case 36311:case 36292:return ox}}var Cc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=H_(e.type)}},Pc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ax(e.type)}},Lc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Cl=/(\w+)(\])?(\[|\.)?/g;function qu(n,t){n.seq.push(t),n.map[t.id]=t}function lx(n,t,e){let i=n.name,s=i.length;for(Cl.lastIndex=0;;){let r=Cl.exec(i),o=Cl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){qu(e,c===void 0?new Cc(a,n,t):new Pc(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Lc(a),qu(e,u)),e=u}}}var Fs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);lx(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function $u(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var cx=37297,hx=0;function ux(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Yu=new Kt;function dx(n){ae._getMatrix(Yu,ae.workingColorSpace,n);let t=`mat3( ${Yu.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(n)){case Fa:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function ju(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+ux(n.getShaderSource(t),o)}else return s}function fx(n,t){let e=dx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function px(n,t){let e;switch(t){case Ep:e="Linear";break;case Tp:e="Reinhard";break;case Ap:e="Cineon";break;case Rp:e="ACESFilmic";break;case Pp:e="AgX";break;case Xr:e="Neutral";break;case Cp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fo=new D;function mx(){ae.getLuminanceCoefficients(Fo);let n=Fo.x.toFixed(4),t=Fo.y.toFixed(4),e=Fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mr).join(`
`)}function _x(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function xx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Mr(n){return n!==""}function Zu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ju(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var vx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ic(n){return n.replace(vx,bx)}var yx=new Map;function bx(n,t){let e=ee[t];if(e===void 0){let i=yx.get(t);if(i!==void 0)e=ee[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ic(e)}var Mx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ku(n){return n.replace(Mx,Sx)}function Sx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function wx(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===bd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Wr?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===oi&&(t="SHADOWMAP_TYPE_VSM"),t}function Ex(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Bs:case Os:t="ENVMAP_TYPE_CUBE";break;case Ua:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Tx(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Os&&(t="ENVMAP_MODE_REFRACTION"),t}function Ax(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Md:t="ENVMAP_BLENDING_MULTIPLY";break;case Sp:t="ENVMAP_BLENDING_MIX";break;case wp:t="ENVMAP_BLENDING_ADD";break}return t}function Rx(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Cx(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=wx(e),c=Ex(e),h=Tx(e),u=Ax(e),d=Rx(e),f=gx(e),m=_x(r),_=s.createProgram(),g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Mr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Mr).join(`
`),p.length>0&&(p+=`
`)):(g=[Qu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mr).join(`
`),p=[Qu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ti?"#define TONE_MAPPING":"",e.toneMapping!==Ti?ee.tonemapping_pars_fragment:"",e.toneMapping!==Ti?px("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,fx("linearToOutputTexel",e.outputColorSpace),mx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Mr).join(`
`)),o=Ic(o),o=Zu(o,e),o=Ju(o,e),a=Ic(a),a=Zu(a,e),a=Ju(a,e),o=Ku(o),a=Ku(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===du?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=y+g+o,v=y+p+a,R=$u(s,s.VERTEX_SHADER,S),T=$u(s,s.FRAGMENT_SHADER,v);s.attachShader(_,R),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function P(C){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(_).trim(),z=s.getShaderInfoLog(R).trim(),B=s.getShaderInfoLog(T).trim(),Y=!0,V=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,R,T);else{let G=ju(s,R,"vertex"),N=ju(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+k+`
`+G+`
`+N)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(z===""||B==="")&&(V=!1);V&&(C.diagnostics={runnable:Y,programLog:k,vertexShader:{log:z,prefix:g},fragmentShader:{log:B,prefix:p}})}s.deleteShader(R),s.deleteShader(T),I=new Fs(s,_),M=xx(s,_)}let I;this.getUniforms=function(){return I===void 0&&P(this),I};let M;this.getAttributes=function(){return M===void 0&&P(this),M};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,cx)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hx++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=T,this}var Px=0,Dc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Uc(t),e.set(t,i)),i}},Uc=class{constructor(t){this.id=Px++,this.code=t,this.usedTimes=0}};function Lx(n,t,e,i,s,r,o){let a=new Pr,l=new Dc,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,b,C,k,z){let B=k.fog,Y=z.geometry,V=M.isMeshStandardMaterial?k.environment:null,G=(M.isMeshStandardMaterial?e:t).get(M.envMap||V),N=G&&G.mapping===Ua?G.image.height:null,Q=m[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let lt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,xt=lt!==void 0?lt.length:0,Ot=0;Y.morphAttributes.position!==void 0&&(Ot=1),Y.morphAttributes.normal!==void 0&&(Ot=2),Y.morphAttributes.color!==void 0&&(Ot=3);let Zt,j,rt,wt;if(Q){let ce=Gn[Q];Zt=ce.vertexShader,j=ce.fragmentShader}else Zt=M.vertexShader,j=M.fragmentShader,l.update(M),rt=l.getVertexShaderID(M),wt=l.getFragmentShaderID(M);let ot=n.getRenderTarget(),Ct=n.state.buffers.depth.getReversed(),Nt=z.isInstancedMesh===!0,Dt=z.isBatchedMesh===!0,Gt=!!M.map,K=!!M.matcap,it=!!G,L=!!M.aoMap,At=!!M.lightMap,st=!!M.bumpMap,gt=!!M.normalMap,ht=!!M.displacementMap,Rt=!!M.emissiveMap,vt=!!M.metalnessMap,A=!!M.roughnessMap,w=M.anisotropy>0,H=M.clearcoat>0,$=M.dispersion>0,et=M.iridescence>0,J=M.sheen>0,yt=M.transmission>0,pt=w&&!!M.anisotropyMap,ut=H&&!!M.clearcoatMap,Qt=H&&!!M.clearcoatNormalMap,at=H&&!!M.clearcoatRoughnessMap,Et=et&&!!M.iridescenceMap,Bt=et&&!!M.iridescenceThicknessMap,kt=J&&!!M.sheenColorMap,Tt=J&&!!M.sheenRoughnessMap,te=!!M.specularMap,Yt=!!M.specularColorMap,pe=!!M.specularIntensityMap,U=yt&&!!M.transmissionMap,ft=yt&&!!M.thicknessMap,q=!!M.gradientMap,tt=!!M.alphaMap,Mt=M.alphaTest>0,bt=!!M.alphaHash,qt=!!M.extensions,we=Ti;M.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(we=n.toneMapping);let Ge={shaderID:Q,shaderType:M.type,shaderName:M.name,vertexShader:Zt,fragmentShader:j,defines:M.defines,customVertexShaderID:rt,customFragmentShaderID:wt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Dt,batchingColor:Dt&&z._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&z.instanceColor!==null,instancingMorph:Nt&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ot===null?n.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:$s,alphaToCoverage:!!M.alphaToCoverage,map:Gt,matcap:K,envMap:it,envMapMode:it&&G.mapping,envMapCubeUVHeight:N,aoMap:L,lightMap:At,bumpMap:st,normalMap:gt,displacementMap:d&&ht,emissiveMap:Rt,normalMapObjectSpace:gt&&M.normalMapType===Up,normalMapTangentSpace:gt&&M.normalMapType===Dd,metalnessMap:vt,roughnessMap:A,anisotropy:w,anisotropyMap:pt,clearcoat:H,clearcoatMap:ut,clearcoatNormalMap:Qt,clearcoatRoughnessMap:at,dispersion:$,iridescence:et,iridescenceMap:Et,iridescenceThicknessMap:Bt,sheen:J,sheenColorMap:kt,sheenRoughnessMap:Tt,specularMap:te,specularColorMap:Yt,specularIntensityMap:pe,transmission:yt,transmissionMap:U,thicknessMap:ft,gradientMap:q,opaque:M.transparent===!1&&M.blending===Is&&M.alphaToCoverage===!1,alphaMap:tt,alphaTest:Mt,alphaHash:bt,combine:M.combine,mapUv:Gt&&_(M.map.channel),aoMapUv:L&&_(M.aoMap.channel),lightMapUv:At&&_(M.lightMap.channel),bumpMapUv:st&&_(M.bumpMap.channel),normalMapUv:gt&&_(M.normalMap.channel),displacementMapUv:ht&&_(M.displacementMap.channel),emissiveMapUv:Rt&&_(M.emissiveMap.channel),metalnessMapUv:vt&&_(M.metalnessMap.channel),roughnessMapUv:A&&_(M.roughnessMap.channel),anisotropyMapUv:pt&&_(M.anisotropyMap.channel),clearcoatMapUv:ut&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&_(M.sheenRoughnessMap.channel),specularMapUv:te&&_(M.specularMap.channel),specularColorMapUv:Yt&&_(M.specularColorMap.channel),specularIntensityMapUv:pe&&_(M.specularIntensityMap.channel),transmissionMapUv:U&&_(M.transmissionMap.channel),thicknessMapUv:ft&&_(M.thicknessMap.channel),alphaMapUv:tt&&_(M.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(gt||w),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Y.attributes.uv&&(Gt||tt),fog:!!B,useFog:M.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ct,skinning:z.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:Ot,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:we,decodeVideoTexture:Gt&&M.map.isVideoTexture===!0&&ae.getTransfer(M.map.colorSpace)===ve,decodeVideoTextureEmissive:Rt&&M.emissiveMap.isVideoTexture===!0&&ae.getTransfer(M.emissiveMap.colorSpace)===ve,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===hn,flipSided:M.side===un,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:qt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&M.extensions.multiDraw===!0||Dt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ge.vertexUv1s=c.has(1),Ge.vertexUv2s=c.has(2),Ge.vertexUv3s=c.has(3),c.clear(),Ge}function p(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)b.push(C),b.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(y(b,M),S(b,M),b.push(n.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function y(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function S(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let b=m[M.type],C;if(b){let k=Gn[b];C=bm.clone(k.uniforms)}else C=M.uniforms;return C}function R(M,b){let C;for(let k=0,z=h.length;k<z;k++){let B=h[k];if(B.cacheKey===b){C=B,++C.usedTimes;break}}return C===void 0&&(C=new Cx(n,b,M,r),h.push(C)),C}function T(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function P(M){l.remove(M)}function I(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:R,releaseProgram:T,releaseShaderCache:P,programs:h,dispose:I}}function Ix(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Dx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function td(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ed(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,f,m,_,g){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=g),t++,p}function a(u,d,f,m,_,g){let p=o(u,d,f,m,_,g);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,m,_,g){let p=o(u,d,f,m,_,g);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||Dx),i.length>1&&i.sort(d||td),s.length>1&&s.sort(d||td)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Ux(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new ed,n.set(i,[o])):s>=r.length?(o=new ed,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Fx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Wt};break;case"SpotLight":e={position:new D,direction:new D,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function Nx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Bx=0;function Ox(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function kx(n){let t=new Fx,e=Nx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);let s=new D,r=new oe,o=new oe;function a(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,y=0,S=0,v=0,R=0,T=0,P=0;c.sort(Ox);for(let M=0,b=c.length;M<b;M++){let C=c[M],k=C.color,z=C.intensity,B=C.distance,Y=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=k.r*z,u+=k.g*z,d+=k.b*z;else if(C.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(C.sh.coefficients[V],z);P++}else if(C.isDirectionalLight){let V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,N=e.get(C);N.shadowIntensity=G.intensity,N.shadowBias=G.bias,N.shadowNormalBias=G.normalBias,N.shadowRadius=G.radius,N.shadowMapSize=G.mapSize,i.directionalShadow[f]=N,i.directionalShadowMap[f]=Y,i.directionalShadowMatrix[f]=C.shadow.matrix,y++}i.directional[f]=V,f++}else if(C.isSpotLight){let V=t.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(k).multiplyScalar(z),V.distance=B,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,i.spot[_]=V;let G=C.shadow;if(C.map&&(i.spotLightMap[R]=C.map,R++,G.updateMatrices(C),C.castShadow&&T++),i.spotLightMatrix[_]=G.matrix,C.castShadow){let N=e.get(C);N.shadowIntensity=G.intensity,N.shadowBias=G.bias,N.shadowNormalBias=G.normalBias,N.shadowRadius=G.radius,N.shadowMapSize=G.mapSize,i.spotShadow[_]=N,i.spotShadowMap[_]=Y,v++}_++}else if(C.isRectAreaLight){let V=t.get(C);V.color.copy(k).multiplyScalar(z),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=V,g++}else if(C.isPointLight){let V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){let G=C.shadow,N=e.get(C);N.shadowIntensity=G.intensity,N.shadowBias=G.bias,N.shadowNormalBias=G.normalBias,N.shadowRadius=G.radius,N.shadowMapSize=G.mapSize,N.shadowCameraNear=G.camera.near,N.shadowCameraFar=G.camera.far,i.pointShadow[m]=N,i.pointShadowMap[m]=Y,i.pointShadowMatrix[m]=C.shadow.matrix,S++}i.point[m]=V,m++}else if(C.isHemisphereLight){let V=t.get(C);V.skyColor.copy(C.color).multiplyScalar(z),V.groundColor.copy(C.groundColor).multiplyScalar(z),i.hemi[p]=V,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_t.LTC_FLOAT_1,i.rectAreaLTC2=_t.LTC_FLOAT_2):(i.rectAreaLTC1=_t.LTC_HALF_1,i.rectAreaLTC2=_t.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let I=i.hash;(I.directionalLength!==f||I.pointLength!==m||I.spotLength!==_||I.rectAreaLength!==g||I.hemiLength!==p||I.numDirectionalShadows!==y||I.numPointShadows!==S||I.numSpotShadows!==v||I.numSpotMaps!==R||I.numLightProbes!==P)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=v+R-T,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=P,I.directionalLength=f,I.pointLength=m,I.spotLength=_,I.rectAreaLength=g,I.hemiLength=p,I.numDirectionalShadows=y,I.numPointShadows=S,I.numSpotShadows=v,I.numSpotMaps=R,I.numLightProbes=P,i.version=Bx++)}function l(c,h){let u=0,d=0,f=0,m=0,_=0,g=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let S=c[p];if(S.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(S.isSpotLight){let v=i.spot[f];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(S.isRectAreaLight){let v=i.rectArea[m];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(S.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){let v=i.hemi[_];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:i}}function nd(n){let t=new kx(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function zx(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new nd(n),t.set(s,[a])):r>=o.length?(a=new nd(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Fc=class extends fi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Nc=class extends fi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Hx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Gx(n,t,e){let i=new Lr,s=new nt,r=new nt,o=new De,a=new Fc({depthPacking:Dp}),l=new Nc,c={},h=e.maxTextureSize,u={[Ri]:un,[un]:Ri,[hn]:hn},d=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:Hx,fragmentShader:Vx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new de;m.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ie(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bd;let p=this.type;this.render=function(T,P,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let M=n.getRenderTarget(),b=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Ei),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let z=p!==oi&&this.type===oi,B=p===oi&&this.type!==oi;for(let Y=0,V=T.length;Y<V;Y++){let G=T[Y],N=G.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let Q=N.getFrameExtents();if(s.multiply(Q),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,N.mapSize.y=r.y)),N.map===null||z===!0||B===!0){let xt=this.type!==oi?{minFilter:yn,magFilter:yn}:{};N.map!==null&&N.map.dispose(),N.map=new ui(s.x,s.y,xt),N.map.texture.name=G.name+".shadowMap",N.camera.updateProjectionMatrix()}n.setRenderTarget(N.map),n.clear();let lt=N.getViewportCount();for(let xt=0;xt<lt;xt++){let Ot=N.getViewport(xt);o.set(r.x*Ot.x,r.y*Ot.y,r.x*Ot.z,r.y*Ot.w),k.viewport(o),N.updateMatrices(G,xt),i=N.getFrustum(),v(P,I,N.camera,G,this.type)}N.isPointLightShadow!==!0&&this.type===oi&&y(N,I),N.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(M,b,C)};function y(T,P){let I=t.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ui(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(P,null,I,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(P,null,I,f,_,null)}function S(T,P,I,M){let b=null,C=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)b=C;else if(b=I.isPointLight===!0?l:a,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let k=b.uuid,z=P.uuid,B=c[k];B===void 0&&(B={},c[k]=B);let Y=B[z];Y===void 0&&(Y=b.clone(),B[z]=Y,P.addEventListener("dispose",R)),b=Y}if(b.visible=P.visible,b.wireframe=P.wireframe,M===oi?b.side=P.shadowSide!==null?P.shadowSide:P.side:b.side=P.shadowSide!==null?P.shadowSide:u[P.side],b.alphaMap=P.alphaMap,b.alphaTest=P.alphaTest,b.map=P.map,b.clipShadows=P.clipShadows,b.clippingPlanes=P.clippingPlanes,b.clipIntersection=P.clipIntersection,b.displacementMap=P.displacementMap,b.displacementScale=P.displacementScale,b.displacementBias=P.displacementBias,b.wireframeLinewidth=P.wireframeLinewidth,b.linewidth=P.linewidth,I.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let k=n.properties.get(b);k.light=I}return b}function v(T,P,I,M,b){if(T.visible===!1)return;if(T.layers.test(P.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===oi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);let z=t.update(T),B=T.material;if(Array.isArray(B)){let Y=z.groups;for(let V=0,G=Y.length;V<G;V++){let N=Y[V],Q=B[N.materialIndex];if(Q&&Q.visible){let lt=S(T,Q,M,b);T.onBeforeShadow(n,T,P,I,z,lt,N),n.renderBufferDirect(I,null,z,lt,T,N),T.onAfterShadow(n,T,P,I,z,lt,N)}}}else if(B.visible){let Y=S(T,B,M,b);T.onBeforeShadow(n,T,P,I,z,Y,null),n.renderBufferDirect(I,null,z,Y,T,null),T.onAfterShadow(n,T,P,I,z,Y,null)}}let k=T.children;for(let z=0,B=k.length;z<B;z++)v(k[z],P,I,M,b)}function R(T){T.target.removeEventListener("dispose",R);for(let I in c){let M=c[I],b=T.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var Wx={[kl]:zl,[Hl]:Wl,[Vl]:Xl,[Ns]:Gl,[zl]:kl,[Wl]:Hl,[Xl]:Vl,[Gl]:Ns};function Xx(n,t){function e(){let U=!1,ft=new De,q=null,tt=new De(0,0,0,0);return{setMask:function(Mt){q!==Mt&&!U&&(n.colorMask(Mt,Mt,Mt,Mt),q=Mt)},setLocked:function(Mt){U=Mt},setClear:function(Mt,bt,qt,we,Ge){Ge===!0&&(Mt*=we,bt*=we,qt*=we),ft.set(Mt,bt,qt,we),tt.equals(ft)===!1&&(n.clearColor(Mt,bt,qt,we),tt.copy(ft))},reset:function(){U=!1,q=null,tt.set(-1,0,0,0)}}}function i(){let U=!1,ft=!1,q=null,tt=null,Mt=null;return{setReversed:function(bt){if(ft!==bt){let qt=t.get("EXT_clip_control");ft?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT);let we=Mt;Mt=null,this.setClear(we)}ft=bt},getReversed:function(){return ft},setTest:function(bt){bt?ot(n.DEPTH_TEST):Ct(n.DEPTH_TEST)},setMask:function(bt){q!==bt&&!U&&(n.depthMask(bt),q=bt)},setFunc:function(bt){if(ft&&(bt=Wx[bt]),tt!==bt){switch(bt){case kl:n.depthFunc(n.NEVER);break;case zl:n.depthFunc(n.ALWAYS);break;case Hl:n.depthFunc(n.LESS);break;case Ns:n.depthFunc(n.LEQUAL);break;case Vl:n.depthFunc(n.EQUAL);break;case Gl:n.depthFunc(n.GEQUAL);break;case Wl:n.depthFunc(n.GREATER);break;case Xl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}tt=bt}},setLocked:function(bt){U=bt},setClear:function(bt){Mt!==bt&&(ft&&(bt=1-bt),n.clearDepth(bt),Mt=bt)},reset:function(){U=!1,q=null,tt=null,Mt=null,ft=!1}}}function s(){let U=!1,ft=null,q=null,tt=null,Mt=null,bt=null,qt=null,we=null,Ge=null;return{setTest:function(ce){U||(ce?ot(n.STENCIL_TEST):Ct(n.STENCIL_TEST))},setMask:function(ce){ft!==ce&&!U&&(n.stencilMask(ce),ft=ce)},setFunc:function(ce,sn,mn){(q!==ce||tt!==sn||Mt!==mn)&&(n.stencilFunc(ce,sn,mn),q=ce,tt=sn,Mt=mn)},setOp:function(ce,sn,mn){(bt!==ce||qt!==sn||we!==mn)&&(n.stencilOp(ce,sn,mn),bt=ce,qt=sn,we=mn)},setLocked:function(ce){U=ce},setClear:function(ce){Ge!==ce&&(n.clearStencil(ce),Ge=ce)},reset:function(){U=!1,ft=null,q=null,tt=null,Mt=null,bt=null,qt=null,we=null,Ge=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,y=null,S=null,v=null,R=null,T=null,P=new Wt(0,0,0),I=0,M=!1,b=null,C=null,k=null,z=null,B=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,G=0,N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(N)[1]),V=G>=1):N.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),V=G>=2);let Q=null,lt={},xt=n.getParameter(n.SCISSOR_BOX),Ot=n.getParameter(n.VIEWPORT),Zt=new De().fromArray(xt),j=new De().fromArray(Ot);function rt(U,ft,q,tt){let Mt=new Uint8Array(4),bt=n.createTexture();n.bindTexture(U,bt),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qt=0;qt<q;qt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ft,0,n.RGBA,1,1,tt,0,n.RGBA,n.UNSIGNED_BYTE,Mt):n.texImage2D(ft+qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Mt);return bt}let wt={};wt[n.TEXTURE_2D]=rt(n.TEXTURE_2D,n.TEXTURE_2D,1),wt[n.TEXTURE_CUBE_MAP]=rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[n.TEXTURE_2D_ARRAY]=rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),wt[n.TEXTURE_3D]=rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(n.DEPTH_TEST),o.setFunc(Ns),st(!1),gt(su),ot(n.CULL_FACE),L(Ei);function ot(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function Ct(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Nt(U,ft){return u[U]!==ft?(n.bindFramebuffer(U,ft),u[U]=ft,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ft),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ft),!0):!1}function Dt(U,ft){let q=f,tt=!1;if(U){q=d.get(ft),q===void 0&&(q=[],d.set(ft,q));let Mt=U.textures;if(q.length!==Mt.length||q[0]!==n.COLOR_ATTACHMENT0){for(let bt=0,qt=Mt.length;bt<qt;bt++)q[bt]=n.COLOR_ATTACHMENT0+bt;q.length=Mt.length,tt=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,tt=!0);tt&&n.drawBuffers(q)}function Gt(U){return m!==U?(n.useProgram(U),m=U,!0):!1}let K={[Gi]:n.FUNC_ADD,[op]:n.FUNC_SUBTRACT,[ap]:n.FUNC_REVERSE_SUBTRACT};K[lp]=n.MIN,K[cp]=n.MAX;let it={[hp]:n.ZERO,[up]:n.ONE,[dp]:n.SRC_COLOR,[Bl]:n.SRC_ALPHA,[xp]:n.SRC_ALPHA_SATURATE,[gp]:n.DST_COLOR,[pp]:n.DST_ALPHA,[fp]:n.ONE_MINUS_SRC_COLOR,[Ol]:n.ONE_MINUS_SRC_ALPHA,[_p]:n.ONE_MINUS_DST_COLOR,[mp]:n.ONE_MINUS_DST_ALPHA,[vp]:n.CONSTANT_COLOR,[yp]:n.ONE_MINUS_CONSTANT_COLOR,[bp]:n.CONSTANT_ALPHA,[Mp]:n.ONE_MINUS_CONSTANT_ALPHA};function L(U,ft,q,tt,Mt,bt,qt,we,Ge,ce){if(U===Ei){_===!0&&(Ct(n.BLEND),_=!1);return}if(_===!1&&(ot(n.BLEND),_=!0),U!==rp){if(U!==g||ce!==M){if((p!==Gi||v!==Gi)&&(n.blendEquation(n.FUNC_ADD),p=Gi,v=Gi),ce)switch(U){case Is:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ru:n.blendFunc(n.ONE,n.ONE);break;case ou:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case au:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Is:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ru:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ou:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case au:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,S=null,R=null,T=null,P.set(0,0,0),I=0,g=U,M=ce}return}Mt=Mt||ft,bt=bt||q,qt=qt||tt,(ft!==p||Mt!==v)&&(n.blendEquationSeparate(K[ft],K[Mt]),p=ft,v=Mt),(q!==y||tt!==S||bt!==R||qt!==T)&&(n.blendFuncSeparate(it[q],it[tt],it[bt],it[qt]),y=q,S=tt,R=bt,T=qt),(we.equals(P)===!1||Ge!==I)&&(n.blendColor(we.r,we.g,we.b,Ge),P.copy(we),I=Ge),g=U,M=!1}function At(U,ft){U.side===hn?Ct(n.CULL_FACE):ot(n.CULL_FACE);let q=U.side===un;ft&&(q=!q),st(q),U.blending===Is&&U.transparent===!1?L(Ei):L(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let tt=U.stencilWrite;a.setTest(tt),tt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Rt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ot(n.SAMPLE_ALPHA_TO_COVERAGE):Ct(n.SAMPLE_ALPHA_TO_COVERAGE)}function st(U){b!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),b=U)}function gt(U){U!==ip?(ot(n.CULL_FACE),U!==C&&(U===su?n.cullFace(n.BACK):U===sp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ct(n.CULL_FACE),C=U}function ht(U){U!==k&&(V&&n.lineWidth(U),k=U)}function Rt(U,ft,q){U?(ot(n.POLYGON_OFFSET_FILL),(z!==ft||B!==q)&&(n.polygonOffset(ft,q),z=ft,B=q)):Ct(n.POLYGON_OFFSET_FILL)}function vt(U){U?ot(n.SCISSOR_TEST):Ct(n.SCISSOR_TEST)}function A(U){U===void 0&&(U=n.TEXTURE0+Y-1),Q!==U&&(n.activeTexture(U),Q=U)}function w(U,ft,q){q===void 0&&(Q===null?q=n.TEXTURE0+Y-1:q=Q);let tt=lt[q];tt===void 0&&(tt={type:void 0,texture:void 0},lt[q]=tt),(tt.type!==U||tt.texture!==ft)&&(Q!==q&&(n.activeTexture(q),Q=q),n.bindTexture(U,ft||wt[U]),tt.type=U,tt.texture=ft)}function H(){let U=lt[Q];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function $(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function yt(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Qt(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function at(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Et(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Bt(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function kt(U){Zt.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Zt.copy(U))}function Tt(U){j.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),j.copy(U))}function te(U,ft){let q=c.get(ft);q===void 0&&(q=new WeakMap,c.set(ft,q));let tt=q.get(U);tt===void 0&&(tt=n.getUniformBlockIndex(ft,U.name),q.set(U,tt))}function Yt(U,ft){let tt=c.get(ft).get(U);l.get(ft)!==tt&&(n.uniformBlockBinding(ft,tt,U.__bindingPointIndex),l.set(ft,tt))}function pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Q=null,lt={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,y=null,S=null,v=null,R=null,T=null,P=new Wt(0,0,0),I=0,M=!1,b=null,C=null,k=null,z=null,B=null,Zt.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:Ct,bindFramebuffer:Nt,drawBuffers:Dt,useProgram:Gt,setBlending:L,setMaterial:At,setFlipSided:st,setCullFace:gt,setLineWidth:ht,setPolygonOffset:Rt,setScissorTest:vt,activeTexture:A,bindTexture:w,unbindTexture:H,compressedTexImage2D:$,compressedTexImage3D:et,texImage2D:Et,texImage3D:Bt,updateUBOMapping:te,uniformBlockBinding:Yt,texStorage2D:Qt,texStorage3D:at,texSubImage2D:J,texSubImage3D:yt,compressedTexSubImage2D:pt,compressedTexSubImage3D:ut,scissor:kt,viewport:Tt,reset:pe}}function id(n,t,e,i){let s=qx(i);switch(e){case Ad:return n*t;case Cd:return n*t;case Pd:return n*t*2;case uh:return n*t/s.components*s.byteLength;case dh:return n*t/s.components*s.byteLength;case Ld:return n*t*2/s.components*s.byteLength;case fh:return n*t*2/s.components*s.byteLength;case Rd:return n*t*3/s.components*s.byteLength;case Fn:return n*t*4/s.components*s.byteLength;case ph:return n*t*4/s.components*s.byteLength;case $o:case Yo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case jo:case Zo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Jl:case Ql:return Math.max(n,16)*Math.max(t,8)/4;case Zl:case Kl:return Math.max(n,8)*Math.max(t,8)/2;case tc:case ec:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case nc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ic:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case sc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case rc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case oc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ac:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case lc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case cc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case hc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case uc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case dc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case fc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case pc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case mc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case gc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Jo:case _c:case xc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Id:case vc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case yc:case bc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qx(n){switch(n){case ci:case wd:return{byteLength:1,components:1};case Rr:case Ed:case qr:return{byteLength:2,components:1};case ch:case hh:return{byteLength:2,components:4};case $i:case lh:case Xn:return{byteLength:4,components:1};case Td:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function $x(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,w){return f?new OffscreenCanvas(A,w):ta("canvas")}function _(A,w,H){let $=1,et=vt(A);if((et.width>H||et.height>H)&&($=H/Math.max(et.width,et.height)),$<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let J=Math.floor($*et.width),yt=Math.floor($*et.height);u===void 0&&(u=m(J,yt));let pt=w?m(J,yt):u;return pt.width=J,pt.height=yt,pt.getContext("2d").drawImage(A,0,0,J,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+J+"x"+yt+")."),pt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),A;return A}function g(A){return A.generateMipmaps}function p(A){n.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(A,w,H,$,et=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let J=w;if(w===n.RED&&(H===n.FLOAT&&(J=n.R32F),H===n.HALF_FLOAT&&(J=n.R16F),H===n.UNSIGNED_BYTE&&(J=n.R8)),w===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.R8UI),H===n.UNSIGNED_SHORT&&(J=n.R16UI),H===n.UNSIGNED_INT&&(J=n.R32UI),H===n.BYTE&&(J=n.R8I),H===n.SHORT&&(J=n.R16I),H===n.INT&&(J=n.R32I)),w===n.RG&&(H===n.FLOAT&&(J=n.RG32F),H===n.HALF_FLOAT&&(J=n.RG16F),H===n.UNSIGNED_BYTE&&(J=n.RG8)),w===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RG8UI),H===n.UNSIGNED_SHORT&&(J=n.RG16UI),H===n.UNSIGNED_INT&&(J=n.RG32UI),H===n.BYTE&&(J=n.RG8I),H===n.SHORT&&(J=n.RG16I),H===n.INT&&(J=n.RG32I)),w===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RGB8UI),H===n.UNSIGNED_SHORT&&(J=n.RGB16UI),H===n.UNSIGNED_INT&&(J=n.RGB32UI),H===n.BYTE&&(J=n.RGB8I),H===n.SHORT&&(J=n.RGB16I),H===n.INT&&(J=n.RGB32I)),w===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),H===n.UNSIGNED_INT&&(J=n.RGBA32UI),H===n.BYTE&&(J=n.RGBA8I),H===n.SHORT&&(J=n.RGBA16I),H===n.INT&&(J=n.RGBA32I)),w===n.RGB&&H===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),w===n.RGBA){let yt=et?Fa:ae.getTransfer($);H===n.FLOAT&&(J=n.RGBA32F),H===n.HALF_FLOAT&&(J=n.RGBA16F),H===n.UNSIGNED_BYTE&&(J=yt===ve?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function v(A,w){let H;return A?w===null||w===$i||w===ks?H=n.DEPTH24_STENCIL8:w===Xn?H=n.DEPTH32F_STENCIL8:w===Rr&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===$i||w===ks?H=n.DEPTH_COMPONENT24:w===Xn?H=n.DEPTH_COMPONENT32F:w===Rr&&(H=n.DEPTH_COMPONENT16),H}function R(A,w){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==yn&&A.minFilter!==Wn?Math.log2(Math.max(w.width,w.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?w.mipmaps.length:1}function T(A){let w=A.target;w.removeEventListener("dispose",T),I(w),w.isVideoTexture&&h.delete(w)}function P(A){let w=A.target;w.removeEventListener("dispose",P),b(w)}function I(A){let w=i.get(A);if(w.__webglInit===void 0)return;let H=A.source,$=d.get(H);if($){let et=$[w.__cacheKey];et.usedTimes--,et.usedTimes===0&&M(A),Object.keys($).length===0&&d.delete(H)}i.remove(A)}function M(A){let w=i.get(A);n.deleteTexture(w.__webglTexture);let H=A.source,$=d.get(H);delete $[w.__cacheKey],o.memory.textures--}function b(A){let w=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(w.__webglFramebuffer[$]))for(let et=0;et<w.__webglFramebuffer[$].length;et++)n.deleteFramebuffer(w.__webglFramebuffer[$][et]);else n.deleteFramebuffer(w.__webglFramebuffer[$]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[$])}else{if(Array.isArray(w.__webglFramebuffer))for(let $=0;$<w.__webglFramebuffer.length;$++)n.deleteFramebuffer(w.__webglFramebuffer[$]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let $=0;$<w.__webglColorRenderbuffer.length;$++)w.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[$]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let H=A.textures;for(let $=0,et=H.length;$<et;$++){let J=i.get(H[$]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),o.memory.textures--),i.remove(H[$])}i.remove(A)}let C=0;function k(){C=0}function z(){let A=C;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),C+=1,A}function B(A){let w=[];return w.push(A.wrapS),w.push(A.wrapT),w.push(A.wrapR||0),w.push(A.magFilter),w.push(A.minFilter),w.push(A.anisotropy),w.push(A.internalFormat),w.push(A.format),w.push(A.type),w.push(A.generateMipmaps),w.push(A.premultiplyAlpha),w.push(A.flipY),w.push(A.unpackAlignment),w.push(A.colorSpace),w.join()}function Y(A,w){let H=i.get(A);if(A.isVideoTexture&&ht(A),A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){let $=A.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(H,A,w);return}}e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+w)}function V(A,w){let H=i.get(A);if(A.version>0&&H.__version!==A.version){j(H,A,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+w)}function G(A,w){let H=i.get(A);if(A.version>0&&H.__version!==A.version){j(H,A,w);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+w)}function N(A,w){let H=i.get(A);if(A.version>0&&H.__version!==A.version){rt(H,A,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+w)}let Q={[Yl]:n.REPEAT,[Xi]:n.CLAMP_TO_EDGE,[jl]:n.MIRRORED_REPEAT},lt={[yn]:n.NEAREST,[Lp]:n.NEAREST_MIPMAP_NEAREST,[mo]:n.NEAREST_MIPMAP_LINEAR,[Wn]:n.LINEAR,[nl]:n.LINEAR_MIPMAP_NEAREST,[qi]:n.LINEAR_MIPMAP_LINEAR},xt={[Fp]:n.NEVER,[Hp]:n.ALWAYS,[Np]:n.LESS,[Ud]:n.LEQUAL,[Bp]:n.EQUAL,[zp]:n.GEQUAL,[Op]:n.GREATER,[kp]:n.NOTEQUAL};function Ot(A,w){if(w.type===Xn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Wn||w.magFilter===nl||w.magFilter===mo||w.magFilter===qi||w.minFilter===Wn||w.minFilter===nl||w.minFilter===mo||w.minFilter===qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,Q[w.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,Q[w.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,Q[w.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,lt[w.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,lt[w.minFilter]),w.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,xt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===yn||w.minFilter!==mo&&w.minFilter!==qi||w.type===Xn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Zt(A,w){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,w.addEventListener("dispose",T));let $=w.source,et=d.get($);et===void 0&&(et={},d.set($,et));let J=B(w);if(J!==A.__cacheKey){et[J]===void 0&&(et[J]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),et[J].usedTimes++;let yt=et[A.__cacheKey];yt!==void 0&&(et[A.__cacheKey].usedTimes--,yt.usedTimes===0&&M(w)),A.__cacheKey=J,A.__webglTexture=et[J].texture}return H}function j(A,w,H){let $=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&($=n.TEXTURE_3D);let et=Zt(A,w),J=w.source;e.bindTexture($,A.__webglTexture,n.TEXTURE0+H);let yt=i.get(J);if(J.version!==yt.__version||et===!0){e.activeTexture(n.TEXTURE0+H);let pt=ae.getPrimaries(ae.workingColorSpace),ut=w.colorSpace===Si?null:ae.getPrimaries(w.colorSpace),Qt=w.colorSpace===Si||pt===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let at=_(w.image,!1,s.maxTextureSize);at=Rt(w,at);let Et=r.convert(w.format,w.colorSpace),Bt=r.convert(w.type),kt=S(w.internalFormat,Et,Bt,w.colorSpace,w.isVideoTexture);Ot($,w);let Tt,te=w.mipmaps,Yt=w.isVideoTexture!==!0,pe=yt.__version===void 0||et===!0,U=J.dataReady,ft=R(w,at);if(w.isDepthTexture)kt=v(w.format===zs,w.type),pe&&(Yt?e.texStorage2D(n.TEXTURE_2D,1,kt,at.width,at.height):e.texImage2D(n.TEXTURE_2D,0,kt,at.width,at.height,0,Et,Bt,null));else if(w.isDataTexture)if(te.length>0){Yt&&pe&&e.texStorage2D(n.TEXTURE_2D,ft,kt,te[0].width,te[0].height);for(let q=0,tt=te.length;q<tt;q++)Tt=te[q],Yt?U&&e.texSubImage2D(n.TEXTURE_2D,q,0,0,Tt.width,Tt.height,Et,Bt,Tt.data):e.texImage2D(n.TEXTURE_2D,q,kt,Tt.width,Tt.height,0,Et,Bt,Tt.data);w.generateMipmaps=!1}else Yt?(pe&&e.texStorage2D(n.TEXTURE_2D,ft,kt,at.width,at.height),U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,at.width,at.height,Et,Bt,at.data)):e.texImage2D(n.TEXTURE_2D,0,kt,at.width,at.height,0,Et,Bt,at.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Yt&&pe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ft,kt,te[0].width,te[0].height,at.depth);for(let q=0,tt=te.length;q<tt;q++)if(Tt=te[q],w.format!==Fn)if(Et!==null)if(Yt){if(U)if(w.layerUpdates.size>0){let Mt=id(Tt.width,Tt.height,w.format,w.type);for(let bt of w.layerUpdates){let qt=Tt.data.subarray(bt*Mt/Tt.data.BYTES_PER_ELEMENT,(bt+1)*Mt/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,bt,Tt.width,Tt.height,1,Et,qt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,Tt.width,Tt.height,at.depth,Et,Tt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,q,kt,Tt.width,Tt.height,at.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?U&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,Tt.width,Tt.height,at.depth,Et,Bt,Tt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,q,kt,Tt.width,Tt.height,at.depth,0,Et,Bt,Tt.data)}else{Yt&&pe&&e.texStorage2D(n.TEXTURE_2D,ft,kt,te[0].width,te[0].height);for(let q=0,tt=te.length;q<tt;q++)Tt=te[q],w.format!==Fn?Et!==null?Yt?U&&e.compressedTexSubImage2D(n.TEXTURE_2D,q,0,0,Tt.width,Tt.height,Et,Tt.data):e.compressedTexImage2D(n.TEXTURE_2D,q,kt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?U&&e.texSubImage2D(n.TEXTURE_2D,q,0,0,Tt.width,Tt.height,Et,Bt,Tt.data):e.texImage2D(n.TEXTURE_2D,q,kt,Tt.width,Tt.height,0,Et,Bt,Tt.data)}else if(w.isDataArrayTexture)if(Yt){if(pe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ft,kt,at.width,at.height,at.depth),U)if(w.layerUpdates.size>0){let q=id(at.width,at.height,w.format,w.type);for(let tt of w.layerUpdates){let Mt=at.data.subarray(tt*q/at.data.BYTES_PER_ELEMENT,(tt+1)*q/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,tt,at.width,at.height,1,Et,Bt,Mt)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Et,Bt,at.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,kt,at.width,at.height,at.depth,0,Et,Bt,at.data);else if(w.isData3DTexture)Yt?(pe&&e.texStorage3D(n.TEXTURE_3D,ft,kt,at.width,at.height,at.depth),U&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Et,Bt,at.data)):e.texImage3D(n.TEXTURE_3D,0,kt,at.width,at.height,at.depth,0,Et,Bt,at.data);else if(w.isFramebufferTexture){if(pe)if(Yt)e.texStorage2D(n.TEXTURE_2D,ft,kt,at.width,at.height);else{let q=at.width,tt=at.height;for(let Mt=0;Mt<ft;Mt++)e.texImage2D(n.TEXTURE_2D,Mt,kt,q,tt,0,Et,Bt,null),q>>=1,tt>>=1}}else if(te.length>0){if(Yt&&pe){let q=vt(te[0]);e.texStorage2D(n.TEXTURE_2D,ft,kt,q.width,q.height)}for(let q=0,tt=te.length;q<tt;q++)Tt=te[q],Yt?U&&e.texSubImage2D(n.TEXTURE_2D,q,0,0,Et,Bt,Tt):e.texImage2D(n.TEXTURE_2D,q,kt,Et,Bt,Tt);w.generateMipmaps=!1}else if(Yt){if(pe){let q=vt(at);e.texStorage2D(n.TEXTURE_2D,ft,kt,q.width,q.height)}U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Et,Bt,at)}else e.texImage2D(n.TEXTURE_2D,0,kt,Et,Bt,at);g(w)&&p($),yt.__version=J.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function rt(A,w,H){if(w.image.length!==6)return;let $=Zt(A,w),et=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+H);let J=i.get(et);if(et.version!==J.__version||$===!0){e.activeTexture(n.TEXTURE0+H);let yt=ae.getPrimaries(ae.workingColorSpace),pt=w.colorSpace===Si?null:ae.getPrimaries(w.colorSpace),ut=w.colorSpace===Si||yt===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let Qt=w.isCompressedTexture||w.image[0].isCompressedTexture,at=w.image[0]&&w.image[0].isDataTexture,Et=[];for(let tt=0;tt<6;tt++)!Qt&&!at?Et[tt]=_(w.image[tt],!0,s.maxCubemapSize):Et[tt]=at?w.image[tt].image:w.image[tt],Et[tt]=Rt(w,Et[tt]);let Bt=Et[0],kt=r.convert(w.format,w.colorSpace),Tt=r.convert(w.type),te=S(w.internalFormat,kt,Tt,w.colorSpace),Yt=w.isVideoTexture!==!0,pe=J.__version===void 0||$===!0,U=et.dataReady,ft=R(w,Bt);Ot(n.TEXTURE_CUBE_MAP,w);let q;if(Qt){Yt&&pe&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ft,te,Bt.width,Bt.height);for(let tt=0;tt<6;tt++){q=Et[tt].mipmaps;for(let Mt=0;Mt<q.length;Mt++){let bt=q[Mt];w.format!==Fn?kt!==null?Yt?U&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt,0,0,bt.width,bt.height,kt,bt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt,te,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt,0,0,bt.width,bt.height,kt,Tt,bt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt,te,bt.width,bt.height,0,kt,Tt,bt.data)}}}else{if(q=w.mipmaps,Yt&&pe){q.length>0&&ft++;let tt=vt(Et[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ft,te,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(at){Yt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Et[tt].width,Et[tt].height,kt,Tt,Et[tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,te,Et[tt].width,Et[tt].height,0,kt,Tt,Et[tt].data);for(let Mt=0;Mt<q.length;Mt++){let qt=q[Mt].image[tt].image;Yt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt+1,0,0,qt.width,qt.height,kt,Tt,qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt+1,te,qt.width,qt.height,0,kt,Tt,qt.data)}}else{Yt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,kt,Tt,Et[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,te,kt,Tt,Et[tt]);for(let Mt=0;Mt<q.length;Mt++){let bt=q[Mt];Yt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt+1,0,0,kt,Tt,bt.image[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt+1,te,kt,Tt,bt.image[tt])}}}g(w)&&p(n.TEXTURE_CUBE_MAP),J.__version=et.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function wt(A,w,H,$,et,J){let yt=r.convert(H.format,H.colorSpace),pt=r.convert(H.type),ut=S(H.internalFormat,yt,pt,H.colorSpace),Qt=i.get(w),at=i.get(H);if(at.__renderTarget=w,!Qt.__hasExternalTextures){let Et=Math.max(1,w.width>>J),Bt=Math.max(1,w.height>>J);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,J,ut,Et,Bt,w.depth,0,yt,pt,null):e.texImage2D(et,J,ut,Et,Bt,0,yt,pt,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),gt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,et,at.__webglTexture,0,st(w)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,et,at.__webglTexture,J),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ot(A,w,H){if(n.bindRenderbuffer(n.RENDERBUFFER,A),w.depthBuffer){let $=w.depthTexture,et=$&&$.isDepthTexture?$.type:null,J=v(w.stencilBuffer,et),yt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=st(w);gt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt,J,w.width,w.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,J,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,J,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,yt,n.RENDERBUFFER,A)}else{let $=w.textures;for(let et=0;et<$.length;et++){let J=$[et],yt=r.convert(J.format,J.colorSpace),pt=r.convert(J.type),ut=S(J.internalFormat,yt,pt,J.colorSpace),Qt=st(w);H&&gt(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qt,ut,w.width,w.height):gt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qt,ut,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ut,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ct(A,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=i.get(w.depthTexture);$.__renderTarget=w,(!$.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),Y(w.depthTexture,0);let et=$.__webglTexture,J=st(w);if(w.depthTexture.format===Ds)gt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0);else if(w.depthTexture.format===zs)gt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Nt(A){let w=i.get(A),H=A.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==A.depthTexture){let $=A.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),$){let et=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,$.removeEventListener("dispose",et)};$.addEventListener("dispose",et),w.__depthDisposeCallback=et}w.__boundDepthTexture=$}if(A.depthTexture&&!w.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Ct(w.__webglFramebuffer,A)}else if(H){w.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[$]),w.__webglDepthbuffer[$]===void 0)w.__webglDepthbuffer[$]=n.createRenderbuffer(),ot(w.__webglDepthbuffer[$],A,!1);else{let et=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,J)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),ot(w.__webglDepthbuffer,A,!1);else{let $=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,et),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,et)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Dt(A,w,H){let $=i.get(A);w!==void 0&&wt($.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Nt(A)}function Gt(A){let w=A.texture,H=i.get(A),$=i.get(w);A.addEventListener("dispose",P);let et=A.textures,J=A.isWebGLCubeRenderTarget===!0,yt=et.length>1;if(yt||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=w.version,o.memory.textures++),J){H.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer[pt]=[];for(let ut=0;ut<w.mipmaps.length;ut++)H.__webglFramebuffer[pt][ut]=n.createFramebuffer()}else H.__webglFramebuffer[pt]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer=[];for(let pt=0;pt<w.mipmaps.length;pt++)H.__webglFramebuffer[pt]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(yt)for(let pt=0,ut=et.length;pt<ut;pt++){let Qt=i.get(et[pt]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&gt(A)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let pt=0;pt<et.length;pt++){let ut=et[pt];H.__webglColorRenderbuffer[pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[pt]);let Qt=r.convert(ut.format,ut.colorSpace),at=r.convert(ut.type),Et=S(ut.internalFormat,Qt,at,ut.colorSpace,A.isXRRenderTarget===!0),Bt=st(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Bt,Et,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,H.__webglColorRenderbuffer[pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),ot(H.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),Ot(n.TEXTURE_CUBE_MAP,w);for(let pt=0;pt<6;pt++)if(w.mipmaps&&w.mipmaps.length>0)for(let ut=0;ut<w.mipmaps.length;ut++)wt(H.__webglFramebuffer[pt][ut],A,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,ut);else wt(H.__webglFramebuffer[pt],A,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);g(w)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let pt=0,ut=et.length;pt<ut;pt++){let Qt=et[pt],at=i.get(Qt);e.bindTexture(n.TEXTURE_2D,at.__webglTexture),Ot(n.TEXTURE_2D,Qt),wt(H.__webglFramebuffer,A,Qt,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,0),g(Qt)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let pt=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(pt=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,$.__webglTexture),Ot(pt,w),w.mipmaps&&w.mipmaps.length>0)for(let ut=0;ut<w.mipmaps.length;ut++)wt(H.__webglFramebuffer[ut],A,w,n.COLOR_ATTACHMENT0,pt,ut);else wt(H.__webglFramebuffer,A,w,n.COLOR_ATTACHMENT0,pt,0);g(w)&&p(pt),e.unbindTexture()}A.depthBuffer&&Nt(A)}function K(A){let w=A.textures;for(let H=0,$=w.length;H<$;H++){let et=w[H];if(g(et)){let J=y(A),yt=i.get(et).__webglTexture;e.bindTexture(J,yt),p(J),e.unbindTexture()}}}let it=[],L=[];function At(A){if(A.samples>0){if(gt(A)===!1){let w=A.textures,H=A.width,$=A.height,et=n.COLOR_BUFFER_BIT,J=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=i.get(A),pt=w.length>1;if(pt)for(let ut=0;ut<w.length;ut++)e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let ut=0;ut<w.length;ut++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),pt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,yt.__webglColorRenderbuffer[ut]);let Qt=i.get(w[ut]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Qt,0)}n.blitFramebuffer(0,0,H,$,0,0,H,$,et,n.NEAREST),l===!0&&(it.length=0,L.length=0,it.push(n.COLOR_ATTACHMENT0+ut),A.depthBuffer&&A.resolveDepthBuffer===!1&&(it.push(J),L.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,L)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,it))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pt)for(let ut=0;ut<w.length;ut++){e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,yt.__webglColorRenderbuffer[ut]);let Qt=i.get(w[ut]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.TEXTURE_2D,Qt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let w=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function st(A){return Math.min(s.maxSamples,A.samples)}function gt(A){let w=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ht(A){let w=o.render.frame;h.get(A)!==w&&(h.set(A,w),A.update())}function Rt(A,w){let H=A.colorSpace,$=A.format,et=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==$s&&H!==Si&&(ae.getTransfer(H)===ve?($!==Fn||et!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),w}function vt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=k,this.setTexture2D=Y,this.setTexture2DArray=V,this.setTexture3D=G,this.setTextureCube=N,this.rebindTextures=Dt,this.setupRenderTarget=Gt,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=gt}function Yx(n,t){function e(i,s=Si){let r,o=ae.getTransfer(s);if(i===ci)return n.UNSIGNED_BYTE;if(i===ch)return n.UNSIGNED_SHORT_4_4_4_4;if(i===hh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Td)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===wd)return n.BYTE;if(i===Ed)return n.SHORT;if(i===Rr)return n.UNSIGNED_SHORT;if(i===lh)return n.INT;if(i===$i)return n.UNSIGNED_INT;if(i===Xn)return n.FLOAT;if(i===qr)return n.HALF_FLOAT;if(i===Ad)return n.ALPHA;if(i===Rd)return n.RGB;if(i===Fn)return n.RGBA;if(i===Cd)return n.LUMINANCE;if(i===Pd)return n.LUMINANCE_ALPHA;if(i===Ds)return n.DEPTH_COMPONENT;if(i===zs)return n.DEPTH_STENCIL;if(i===uh)return n.RED;if(i===dh)return n.RED_INTEGER;if(i===Ld)return n.RG;if(i===fh)return n.RG_INTEGER;if(i===ph)return n.RGBA_INTEGER;if(i===$o||i===Yo||i===jo||i===Zo)if(o===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===$o)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===$o)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===jo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Zo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Zl||i===Jl||i===Kl||i===Ql)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Zl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===tc||i===ec||i===nc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===tc||i===ec)return o===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===nc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ic||i===sc||i===rc||i===oc||i===ac||i===lc||i===cc||i===hc||i===uc||i===dc||i===fc||i===pc||i===mc||i===gc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ic)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===sc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===rc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===oc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ac)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===lc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===cc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===hc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===uc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===dc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===pc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===mc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===gc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Jo||i===_c||i===xc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Jo)return o===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===_c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Id||i===vc||i===yc||i===bc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Jo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===yc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ks?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Bc=class extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ue=class extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}},jx={type:"move"},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,i),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ue;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Zx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jx=`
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

}`,Oc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new dn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new $n({vertexShader:Zx,fragmentShader:Jx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new Zi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kc=class extends hi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,_=new Oc,g=e.getContextAttributes(),p=null,y=null,S=[],v=[],R=new nt,T=null,P=new Je;P.viewport=new De;let I=new Je;I.viewport=new De;let M=[P,I],b=new Bc,C=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let rt=S[j];return rt===void 0&&(rt=new Er,S[j]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(j){let rt=S[j];return rt===void 0&&(rt=new Er,S[j]=rt),rt.getGripSpace()},this.getHand=function(j){let rt=S[j];return rt===void 0&&(rt=new Er,S[j]=rt),rt.getHandSpace()};function z(j){let rt=v.indexOf(j.inputSource);if(rt===-1)return;let wt=S[rt];wt!==void 0&&(wt.update(j.inputSource,j.frame,c||o),wt.dispatchEvent({type:j.type,data:j.inputSource}))}function B(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Y);for(let j=0;j<S.length;j++){let rt=v[j];rt!==null&&(v[j]=null,S[j].disconnect(rt))}C=null,k=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,y=null,Zt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Y),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){let rt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ui(f.framebufferWidth,f.framebufferHeight,{format:Fn,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let rt=null,wt=null,ot=null;g.depth&&(ot=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=g.stencil?zs:Ds,wt=g.stencil?ks:$i);let Ct={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Ct),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new ui(d.textureWidth,d.textureHeight,{format:Fn,type:ci,depthTexture:new la(d.textureWidth,d.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Zt.setContext(s),Zt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Y(j){for(let rt=0;rt<j.removed.length;rt++){let wt=j.removed[rt],ot=v.indexOf(wt);ot>=0&&(v[ot]=null,S[ot].disconnect(wt))}for(let rt=0;rt<j.added.length;rt++){let wt=j.added[rt],ot=v.indexOf(wt);if(ot===-1){for(let Nt=0;Nt<S.length;Nt++)if(Nt>=v.length){v.push(wt),ot=Nt;break}else if(v[Nt]===null){v[Nt]=wt,ot=Nt;break}if(ot===-1)break}let Ct=S[ot];Ct&&Ct.connect(wt)}}let V=new D,G=new D;function N(j,rt,wt){V.setFromMatrixPosition(rt.matrixWorld),G.setFromMatrixPosition(wt.matrixWorld);let ot=V.distanceTo(G),Ct=rt.projectionMatrix.elements,Nt=wt.projectionMatrix.elements,Dt=Ct[14]/(Ct[10]-1),Gt=Ct[14]/(Ct[10]+1),K=(Ct[9]+1)/Ct[5],it=(Ct[9]-1)/Ct[5],L=(Ct[8]-1)/Ct[0],At=(Nt[8]+1)/Nt[0],st=Dt*L,gt=Dt*At,ht=ot/(-L+At),Rt=ht*-L;if(rt.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Rt),j.translateZ(ht),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Ct[10]===-1)j.projectionMatrix.copy(rt.projectionMatrix),j.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{let vt=Dt+ht,A=Gt+ht,w=st-Rt,H=gt+(ot-Rt),$=K*Gt/A*vt,et=it*Gt/A*vt;j.projectionMatrix.makePerspective(w,H,$,et,vt,A),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function Q(j,rt){rt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(rt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let rt=j.near,wt=j.far;_.texture!==null&&(_.depthNear>0&&(rt=_.depthNear),_.depthFar>0&&(wt=_.depthFar)),b.near=I.near=P.near=rt,b.far=I.far=P.far=wt,(C!==b.near||k!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),C=b.near,k=b.far),P.layers.mask=j.layers.mask|2,I.layers.mask=j.layers.mask|4,b.layers.mask=P.layers.mask|I.layers.mask;let ot=j.parent,Ct=b.cameras;Q(b,ot);for(let Nt=0;Nt<Ct.length;Nt++)Q(Ct[Nt],ot);Ct.length===2?N(b,P,I):b.projectionMatrix.copy(P.projectionMatrix),lt(j,b,ot)};function lt(j,rt,wt){wt===null?j.matrix.copy(rt.matrixWorld):(j.matrix.copy(wt.matrixWorld),j.matrix.invert(),j.matrix.multiply(rt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(rt.projectionMatrix),j.projectionMatrixInverse.copy(rt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Cr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let xt=null;function Ot(j,rt){if(h=rt.getViewerPose(c||o),m=rt,h!==null){let wt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let ot=!1;wt.length!==b.cameras.length&&(b.cameras.length=0,ot=!0);for(let Nt=0;Nt<wt.length;Nt++){let Dt=wt[Nt],Gt=null;if(f!==null)Gt=f.getViewport(Dt);else{let it=u.getViewSubImage(d,Dt);Gt=it.viewport,Nt===0&&(t.setRenderTargetTextures(y,it.colorTexture,d.ignoreDepthValues?void 0:it.depthStencilTexture),t.setRenderTarget(y))}let K=M[Nt];K===void 0&&(K=new Je,K.layers.enable(Nt),K.viewport=new De,M[Nt]=K),K.matrix.fromArray(Dt.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Dt.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),Nt===0&&(b.matrix.copy(K.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ot===!0&&b.cameras.push(K)}let Ct=s.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){let Nt=u.getDepthInformation(wt[0]);Nt&&Nt.isValid&&Nt.texture&&_.init(t,Nt,s.renderState)}}for(let wt=0;wt<S.length;wt++){let ot=v[wt],Ct=S[wt];ot!==null&&Ct!==void 0&&Ct.update(ot,rt,c||o)}xt&&xt(j,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),m=null}let Zt=new kd;Zt.setAnimationLoop(Ot),this.setAnimationLoop=function(j){xt=j},this.dispose=function(){}}},Hi=new Qe,Kx=new oe;function Qx(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Od(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,S,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,y,S):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===un&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===un&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p),S=y.envMap,v=y.envMapRotation;S&&(g.envMap.value=S,Hi.copy(v),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),g.envMapRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(Hi)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=S*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===un&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function tv(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,S){let v=S.program;i.uniformBlockBinding(y,v)}function c(y,S){let v=s[y.id];v===void 0&&(m(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",g));let R=S.program;i.updateUBOMapping(y,R);let T=t.render.frame;r[y.id]!==T&&(d(y),r[y.id]=T)}function h(y){let S=u();y.__bindingPointIndex=S;let v=n.createBuffer(),R=y.__size,T=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,R,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let S=s[y.id],v=y.uniforms,R=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let T=0,P=v.length;T<P;T++){let I=Array.isArray(v[T])?v[T]:[v[T]];for(let M=0,b=I.length;M<b;M++){let C=I[M];if(f(C,T,M,R)===!0){let k=C.__offset,z=Array.isArray(C.value)?C.value:[C.value],B=0;for(let Y=0;Y<z.length;Y++){let V=z[Y],G=_(V);typeof V=="number"||typeof V=="boolean"?(C.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,k+B,C.__data)):V.isMatrix3?(C.__data[0]=V.elements[0],C.__data[1]=V.elements[1],C.__data[2]=V.elements[2],C.__data[3]=0,C.__data[4]=V.elements[3],C.__data[5]=V.elements[4],C.__data[6]=V.elements[5],C.__data[7]=0,C.__data[8]=V.elements[6],C.__data[9]=V.elements[7],C.__data[10]=V.elements[8],C.__data[11]=0):(V.toArray(C.__data,B),B+=G.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,S,v,R){let T=y.value,P=S+"_"+v;if(R[P]===void 0)return typeof T=="number"||typeof T=="boolean"?R[P]=T:R[P]=T.clone(),!0;{let I=R[P];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return R[P]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function m(y){let S=y.uniforms,v=0,R=16;for(let P=0,I=S.length;P<I;P++){let M=Array.isArray(S[P])?S[P]:[S[P]];for(let b=0,C=M.length;b<C;b++){let k=M[b],z=Array.isArray(k.value)?k.value:[k.value];for(let B=0,Y=z.length;B<Y;B++){let V=z[B],G=_(V),N=v%R,Q=N%G.boundary,lt=N+Q;v+=Q,lt!==0&&R-lt<G.storage&&(v+=R-lt),k.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=G.storage}}}let T=v%R;return T>0&&(v+=R-T),y.__size=v,y.__cache={},this}function _(y){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=48,S.storage=48):y.isMatrix4?(S.boundary=64,S.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),S}function g(y){let S=y.target;S.removeEventListener("dispose",g);let v=o.indexOf(S.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Gs=class{constructor(t={}){let{canvas:e=sm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),_=new Int32Array(4),g=null,p=null,y=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ze,this.toneMapping=Ti,this.toneMappingExposure=1;let v=this,R=!1,T=0,P=0,I=null,M=-1,b=null,C=new De,k=new De,z=null,B=new Wt(0),Y=0,V=e.width,G=e.height,N=1,Q=null,lt=null,xt=new De(0,0,V,G),Ot=new De(0,0,V,G),Zt=!1,j=new Lr,rt=!1,wt=!1,ot=new oe,Ct=new oe,Nt=new D,Dt=new De,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},K=!1;function it(){return I===null?N:1}let L=i;function At(E,F){return e.getContext(E,F)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),L===null){let F="webgl2";if(L=At(F,E),L===null)throw At(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let st,gt,ht,Rt,vt,A,w,H,$,et,J,yt,pt,ut,Qt,at,Et,Bt,kt,Tt,te,Yt,pe,U;function ft(){st=new g_(L),st.init(),Yt=new Yx(L,st),gt=new h_(L,st,t,Yt),ht=new Xx(L,st),gt.reverseDepthBuffer&&d&&ht.buffers.depth.setReversed(!0),Rt=new v_(L),vt=new Ix,A=new $x(L,st,ht,vt,gt,Yt,Rt),w=new d_(v),H=new m_(v),$=new Tm(L),pe=new l_(L,$),et=new __(L,$,Rt,pe),J=new b_(L,et,$,Rt),kt=new y_(L,gt,A),at=new u_(vt),yt=new Lx(v,w,H,st,gt,pe,at),pt=new Qx(v,vt),ut=new Ux,Qt=new zx(st),Bt=new a_(v,w,H,ht,J,f,l),Et=new Gx(v,J,gt),U=new tv(L,Rt,gt,ht),Tt=new c_(L,st,Rt),te=new x_(L,st,Rt),Rt.programs=yt.programs,v.capabilities=gt,v.extensions=st,v.properties=vt,v.renderLists=ut,v.shadowMap=Et,v.state=ht,v.info=Rt}ft();let q=new kc(v,L);this.xr=q,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let E=st.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=st.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(E){E!==void 0&&(N=E,this.setSize(V,G,!1))},this.getSize=function(E){return E.set(V,G)},this.setSize=function(E,F,W=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=E,G=F,e.width=Math.floor(E*N),e.height=Math.floor(F*N),W===!0&&(e.style.width=E+"px",e.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(V*N,G*N).floor()},this.setDrawingBufferSize=function(E,F,W){V=E,G=F,N=W,e.width=Math.floor(E*W),e.height=Math.floor(F*W),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(xt)},this.setViewport=function(E,F,W,X){E.isVector4?xt.set(E.x,E.y,E.z,E.w):xt.set(E,F,W,X),ht.viewport(C.copy(xt).multiplyScalar(N).round())},this.getScissor=function(E){return E.copy(Ot)},this.setScissor=function(E,F,W,X){E.isVector4?Ot.set(E.x,E.y,E.z,E.w):Ot.set(E,F,W,X),ht.scissor(k.copy(Ot).multiplyScalar(N).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(E){ht.setScissorTest(Zt=E)},this.setOpaqueSort=function(E){Q=E},this.setTransparentSort=function(E){lt=E},this.getClearColor=function(E){return E.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor.apply(Bt,arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha.apply(Bt,arguments)},this.clear=function(E=!0,F=!0,W=!0){let X=0;if(E){let O=!1;if(I!==null){let ct=I.texture.format;O=ct===ph||ct===fh||ct===dh}if(O){let ct=I.texture.type,St=ct===ci||ct===$i||ct===Rr||ct===ks||ct===ch||ct===hh,Pt=Bt.getClearColor(),Lt=Bt.getClearAlpha(),$t=Pt.r,Jt=Pt.g,It=Pt.b;St?(m[0]=$t,m[1]=Jt,m[2]=It,m[3]=Lt,L.clearBufferuiv(L.COLOR,0,m)):(_[0]=$t,_[1]=Jt,_[2]=It,_[3]=Lt,L.clearBufferiv(L.COLOR,0,_))}else X|=L.COLOR_BUFFER_BIT}F&&(X|=L.DEPTH_BUFFER_BIT),W&&(X|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),ut.dispose(),Qt.dispose(),vt.dispose(),w.dispose(),H.dispose(),J.dispose(),pe.dispose(),U.dispose(),yt.dispose(),q.dispose(),q.removeEventListener("sessionstart",ar),q.removeEventListener("sessionend",lr),Qn.stop()};function tt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let E=Rt.autoReset,F=Et.enabled,W=Et.autoUpdate,X=Et.needsUpdate,O=Et.type;ft(),Rt.autoReset=E,Et.enabled=F,Et.autoUpdate=W,Et.needsUpdate=X,Et.type=O}function bt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function qt(E){let F=E.target;F.removeEventListener("dispose",qt),we(F)}function we(E){Ge(E),vt.remove(E)}function Ge(E){let F=vt.get(E).programs;F!==void 0&&(F.forEach(function(W){yt.releaseProgram(W)}),E.isShaderMaterial&&yt.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,W,X,O,ct){F===null&&(F=Gt);let St=O.isMesh&&O.matrixWorld.determinant()<0,Pt=Be(E,F,W,X,O);ht.setMaterial(X,St);let Lt=W.index,$t=1;if(X.wireframe===!0){if(Lt=et.getWireframeAttribute(W),Lt===void 0)return;$t=2}let Jt=W.drawRange,It=W.attributes.position,ue=Jt.start*$t,Se=(Jt.start+Jt.count)*$t;ct!==null&&(ue=Math.max(ue,ct.start*$t),Se=Math.min(Se,(ct.start+ct.count)*$t)),Lt!==null?(ue=Math.max(ue,0),Se=Math.min(Se,Lt.count)):It!=null&&(ue=Math.max(ue,0),Se=Math.min(Se,It.count));let Ee=Se-ue;if(Ee<0||Ee===1/0)return;pe.setup(O,X,Pt,W,Lt);let cn,ge=Tt;if(Lt!==null&&(cn=$.get(Lt),ge=te,ge.setIndex(cn)),O.isMesh)X.wireframe===!0?(ht.setLineWidth(X.wireframeLinewidth*it()),ge.setMode(L.LINES)):ge.setMode(L.TRIANGLES);else if(O.isLine){let Ut=X.linewidth;Ut===void 0&&(Ut=1),ht.setLineWidth(Ut*it()),O.isLineSegments?ge.setMode(L.LINES):O.isLineLoop?ge.setMode(L.LINE_LOOP):ge.setMode(L.LINE_STRIP)}else O.isPoints?ge.setMode(L.POINTS):O.isSprite&&ge.setMode(L.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ge.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))ge.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Ut=O._multiDrawStarts,ti=O._multiDrawCounts,_e=O._multiDrawCount,Cn=Lt?$.get(Lt).bytesPerElement:1,hs=vt.get(X).currentProgram.getUniforms();for(let _n=0;_n<_e;_n++)hs.setValue(L,"_gl_DrawID",_n),ge.render(Ut[_n]/Cn,ti[_n])}else if(O.isInstancedMesh)ge.renderInstances(ue,Ee,O.count);else if(W.isInstancedBufferGeometry){let Ut=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,ti=Math.min(W.instanceCount,Ut);ge.renderInstances(ue,Ee,ti)}else ge.render(ue,Ee)};function ce(E,F,W){E.transparent===!0&&E.side===hn&&E.forceSinglePass===!1?(E.side=un,E.needsUpdate=!0,me(E,F,W),E.side=Ri,E.needsUpdate=!0,me(E,F,W),E.side=hn):me(E,F,W)}this.compile=function(E,F,W=null){W===null&&(W=E),p=Qt.get(W),p.init(F),S.push(p),W.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),E!==W&&E.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let X=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let ct=O.material;if(ct)if(Array.isArray(ct))for(let St=0;St<ct.length;St++){let Pt=ct[St];ce(Pt,W,O),X.add(Pt)}else ce(ct,W,O),X.add(ct)}),S.pop(),p=null,X},this.compileAsync=function(E,F,W=null){let X=this.compile(E,F,W);return new Promise(O=>{function ct(){if(X.forEach(function(St){vt.get(St).currentProgram.isReady()&&X.delete(St)}),X.size===0){O(E);return}setTimeout(ct,10)}st.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let sn=null;function mn(E){sn&&sn(E)}function ar(){Qn.stop()}function lr(){Qn.start()}let Qn=new kd;Qn.setAnimationLoop(mn),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(E){sn=E,q.setAnimationLoop(E),E===null?Qn.stop():Qn.start()},q.addEventListener("sessionstart",ar),q.addEventListener("sessionend",lr),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(F),F=q.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,F,I),p=Qt.get(E,S.length),p.init(F),S.push(p),Ct.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),j.setFromProjectionMatrix(Ct),wt=this.localClippingEnabled,rt=at.init(this.clippingPlanes,wt),g=ut.get(E,y.length),g.init(),y.push(g),q.enabled===!0&&q.isPresenting===!0){let ct=v.xr.getDepthSensingMesh();ct!==null&&Fi(ct,F,-1/0,v.sortObjects)}Fi(E,F,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(Q,lt),K=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,K&&Bt.addToRenderList(g,E),this.info.render.frame++,rt===!0&&at.beginShadows();let W=p.state.shadowsArray;Et.render(W,E,F),rt===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=g.opaque,O=g.transmissive;if(p.setupLights(),F.isArrayCamera){let ct=F.cameras;if(O.length>0)for(let St=0,Pt=ct.length;St<Pt;St++){let Lt=ct[St];dt(X,O,E,Lt)}K&&Bt.render(E);for(let St=0,Pt=ct.length;St<Pt;St++){let Lt=ct[St];po(g,E,Lt,Lt.viewport)}}else O.length>0&&dt(X,O,E,F),K&&Bt.render(E),po(g,E,F);I!==null&&(A.updateMultisampleRenderTarget(I),A.updateRenderTargetMipmap(I)),E.isScene===!0&&E.onAfterRender(v,E,F),pe.resetDefaultState(),M=-1,b=null,S.pop(),S.length>0?(p=S[S.length-1],rt===!0&&at.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Fi(E,F,W,X){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||j.intersectsSprite(E)){X&&Dt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ct);let St=J.update(E),Pt=E.material;Pt.visible&&g.push(E,St,Pt,W,Dt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||j.intersectsObject(E))){let St=J.update(E),Pt=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Dt.copy(E.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Dt.copy(St.boundingSphere.center)),Dt.applyMatrix4(E.matrixWorld).applyMatrix4(Ct)),Array.isArray(Pt)){let Lt=St.groups;for(let $t=0,Jt=Lt.length;$t<Jt;$t++){let It=Lt[$t],ue=Pt[It.materialIndex];ue&&ue.visible&&g.push(E,St,ue,W,Dt.z,It)}}else Pt.visible&&g.push(E,St,Pt,W,Dt.z,null)}}let ct=E.children;for(let St=0,Pt=ct.length;St<Pt;St++)Fi(ct[St],F,W,X)}function po(E,F,W,X){let O=E.opaque,ct=E.transmissive,St=E.transparent;p.setupLightsView(W),rt===!0&&at.setGlobalState(v.clippingPlanes,W),X&&ht.viewport(C.copy(X)),O.length>0&&re(O,F,W),ct.length>0&&re(ct,F,W),St.length>0&&re(St,F,W),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function dt(E,F,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new ui(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?qr:ci,minFilter:qi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));let ct=p.state.transmissionRenderTarget[X.id],St=X.viewport||C;ct.setSize(St.z,St.w);let Pt=v.getRenderTarget();v.setRenderTarget(ct),v.getClearColor(B),Y=v.getClearAlpha(),Y<1&&v.setClearColor(16777215,.5),v.clear(),K&&Bt.render(W);let Lt=v.toneMapping;v.toneMapping=Ti;let $t=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),rt===!0&&at.setGlobalState(v.clippingPlanes,X),re(E,W,X),A.updateMultisampleRenderTarget(ct),A.updateRenderTargetMipmap(ct),st.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let It=0,ue=F.length;It<ue;It++){let Se=F[It],Ee=Se.object,cn=Se.geometry,ge=Se.material,Ut=Se.group;if(ge.side===hn&&Ee.layers.test(X.layers)){let ti=ge.side;ge.side=un,ge.needsUpdate=!0,he(Ee,W,X,cn,ge,Ut),ge.side=ti,ge.needsUpdate=!0,Jt=!0}}Jt===!0&&(A.updateMultisampleRenderTarget(ct),A.updateRenderTargetMipmap(ct))}v.setRenderTarget(Pt),v.setClearColor(B,Y),$t!==void 0&&(X.viewport=$t),v.toneMapping=Lt}function re(E,F,W){let X=F.isScene===!0?F.overrideMaterial:null;for(let O=0,ct=E.length;O<ct;O++){let St=E[O],Pt=St.object,Lt=St.geometry,$t=X===null?St.material:X,Jt=St.group;Pt.layers.test(W.layers)&&he(Pt,F,W,Lt,$t,Jt)}}function he(E,F,W,X,O,ct){E.onBeforeRender(v,F,W,X,O,ct),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(v,F,W,X,E,ct),O.transparent===!0&&O.side===hn&&O.forceSinglePass===!1?(O.side=un,O.needsUpdate=!0,v.renderBufferDirect(W,F,X,O,E,ct),O.side=Ri,O.needsUpdate=!0,v.renderBufferDirect(W,F,X,O,E,ct),O.side=hn):v.renderBufferDirect(W,F,X,O,E,ct),E.onAfterRender(v,F,W,X,O,ct)}function me(E,F,W){F.isScene!==!0&&(F=Gt);let X=vt.get(E),O=p.state.lights,ct=p.state.shadowsArray,St=O.state.version,Pt=yt.getParameters(E,O.state,ct,F,W),Lt=yt.getProgramCacheKey(Pt),$t=X.programs;X.environment=E.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(E.isMeshStandardMaterial?H:w).get(E.envMap||X.environment),X.envMapRotation=X.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,$t===void 0&&(E.addEventListener("dispose",qt),$t=new Map,X.programs=$t);let Jt=$t.get(Lt);if(Jt!==void 0){if(X.currentProgram===Jt&&X.lightsStateVersion===St)return Me(E,Pt),Jt}else Pt.uniforms=yt.getUniforms(E),E.onBeforeCompile(Pt,v),Jt=yt.acquireProgram(Pt,Lt),$t.set(Lt,Jt),X.uniforms=Pt.uniforms;let It=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(It.clippingPlanes=at.uniform),Me(E,Pt),X.needsLights=je(E),X.lightsStateVersion=St,X.needsLights&&(It.ambientLightColor.value=O.state.ambient,It.lightProbe.value=O.state.probe,It.directionalLights.value=O.state.directional,It.directionalLightShadows.value=O.state.directionalShadow,It.spotLights.value=O.state.spot,It.spotLightShadows.value=O.state.spotShadow,It.rectAreaLights.value=O.state.rectArea,It.ltc_1.value=O.state.rectAreaLTC1,It.ltc_2.value=O.state.rectAreaLTC2,It.pointLights.value=O.state.point,It.pointLightShadows.value=O.state.pointShadow,It.hemisphereLights.value=O.state.hemi,It.directionalShadowMap.value=O.state.directionalShadowMap,It.directionalShadowMatrix.value=O.state.directionalShadowMatrix,It.spotShadowMap.value=O.state.spotShadowMap,It.spotLightMatrix.value=O.state.spotLightMatrix,It.spotLightMap.value=O.state.spotLightMap,It.pointShadowMap.value=O.state.pointShadowMap,It.pointShadowMatrix.value=O.state.pointShadowMatrix),X.currentProgram=Jt,X.uniformsList=null,Jt}function ke(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=Fs.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function Me(E,F){let W=vt.get(E);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.batchingColor=F.batchingColor,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.instancingMorph=F.instancingMorph,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function Be(E,F,W,X,O){F.isScene!==!0&&(F=Gt),A.resetTextureUnits();let ct=F.fog,St=X.isMeshStandardMaterial?F.environment:null,Pt=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:$s,Lt=(X.isMeshStandardMaterial?H:w).get(X.envMap||St),$t=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Jt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),It=!!W.morphAttributes.position,ue=!!W.morphAttributes.normal,Se=!!W.morphAttributes.color,Ee=Ti;X.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ee=v.toneMapping);let cn=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ge=cn!==void 0?cn.length:0,Ut=vt.get(X),ti=p.state.lights;if(rt===!0&&(wt===!0||E!==b)){let Mn=E===b&&X.id===M;at.setState(X,E,Mn)}let _e=!1;X.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==ti.state.version||Ut.outputColorSpace!==Pt||O.isBatchedMesh&&Ut.batching===!1||!O.isBatchedMesh&&Ut.batching===!0||O.isBatchedMesh&&Ut.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ut.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ut.instancing===!1||!O.isInstancedMesh&&Ut.instancing===!0||O.isSkinnedMesh&&Ut.skinning===!1||!O.isSkinnedMesh&&Ut.skinning===!0||O.isInstancedMesh&&Ut.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ut.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ut.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ut.instancingMorph===!1&&O.morphTexture!==null||Ut.envMap!==Lt||X.fog===!0&&Ut.fog!==ct||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==at.numPlanes||Ut.numIntersection!==at.numIntersection)||Ut.vertexAlphas!==$t||Ut.vertexTangents!==Jt||Ut.morphTargets!==It||Ut.morphNormals!==ue||Ut.morphColors!==Se||Ut.toneMapping!==Ee||Ut.morphTargetsCount!==ge)&&(_e=!0):(_e=!0,Ut.__version=X.version);let Cn=Ut.currentProgram;_e===!0&&(Cn=me(X,F,O));let hs=!1,_n=!1,cr=!1,Te=Cn.getUniforms(),Vn=Ut.uniforms;if(ht.useProgram(Cn.program)&&(hs=!0,_n=!0,cr=!0),X.id!==M&&(M=X.id,_n=!0),hs||b!==E){ht.buffers.depth.getReversed()?(ot.copy(E.projectionMatrix),om(ot),am(ot),Te.setValue(L,"projectionMatrix",ot)):Te.setValue(L,"projectionMatrix",E.projectionMatrix),Te.setValue(L,"viewMatrix",E.matrixWorldInverse);let mi=Te.map.cameraPosition;mi!==void 0&&mi.setValue(L,Nt.setFromMatrixPosition(E.matrixWorld)),gt.logarithmicDepthBuffer&&Te.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Te.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),b!==E&&(b=E,_n=!0,cr=!0)}if(O.isSkinnedMesh){Te.setOptional(L,O,"bindMatrix"),Te.setOptional(L,O,"bindMatrixInverse");let Mn=O.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),Te.setValue(L,"boneTexture",Mn.boneTexture,A))}O.isBatchedMesh&&(Te.setOptional(L,O,"batchingTexture"),Te.setValue(L,"batchingTexture",O._matricesTexture,A),Te.setOptional(L,O,"batchingIdTexture"),Te.setValue(L,"batchingIdTexture",O._indirectTexture,A),Te.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&Te.setValue(L,"batchingColorTexture",O._colorsTexture,A));let hr=W.morphAttributes;if((hr.position!==void 0||hr.normal!==void 0||hr.color!==void 0)&&kt.update(O,W,Cn),(_n||Ut.receiveShadow!==O.receiveShadow)&&(Ut.receiveShadow=O.receiveShadow,Te.setValue(L,"receiveShadow",O.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Vn.envMap.value=Lt,Vn.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(Vn.envMapIntensity.value=F.environmentIntensity),_n&&(Te.setValue(L,"toneMappingExposure",v.toneMappingExposure),Ut.needsLights&&gn(Vn,cr),ct&&X.fog===!0&&pt.refreshFogUniforms(Vn,ct),pt.refreshMaterialUniforms(Vn,X,N,G,p.state.transmissionRenderTarget[E.id]),Fs.upload(L,ke(Ut),Vn,A)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Fs.upload(L,ke(Ut),Vn,A),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Te.setValue(L,"center",O.center),Te.setValue(L,"modelViewMatrix",O.modelViewMatrix),Te.setValue(L,"normalMatrix",O.normalMatrix),Te.setValue(L,"modelMatrix",O.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Mn=X.uniformsGroups;for(let mi=0,gi=Mn.length;mi<gi;mi++){let iu=Mn[mi];U.update(iu,Cn),U.bind(iu,Cn)}}return Cn}function gn(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function je(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(E,F,W){vt.get(E.texture).__webglTexture=F,vt.get(E.depthTexture).__webglTexture=W;let X=vt.get(E);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||st.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,F){let W=vt.get(E);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,W=0){I=E,T=F,P=W;let X=!0,O=null,ct=!1,St=!1;if(E){let Lt=vt.get(E);if(Lt.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(L.FRAMEBUFFER,null),X=!1;else if(Lt.__webglFramebuffer===void 0)A.setupRenderTarget(E);else if(Lt.__hasExternalTextures)A.rebindTextures(E,vt.get(E.texture).__webglTexture,vt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let It=E.depthTexture;if(Lt.__boundDepthTexture!==It){if(It!==null&&vt.has(It)&&(E.width!==It.image.width||E.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(E)}}let $t=E.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(St=!0);let Jt=vt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Jt[F])?O=Jt[F][W]:O=Jt[F],ct=!0):E.samples>0&&A.useMultisampledRTT(E)===!1?O=vt.get(E).__webglMultisampledFramebuffer:Array.isArray(Jt)?O=Jt[W]:O=Jt,C.copy(E.viewport),k.copy(E.scissor),z=E.scissorTest}else C.copy(xt).multiplyScalar(N).floor(),k.copy(Ot).multiplyScalar(N).floor(),z=Zt;if(ht.bindFramebuffer(L.FRAMEBUFFER,O)&&X&&ht.drawBuffers(E,O),ht.viewport(C),ht.scissor(k),ht.setScissorTest(z),ct){let Lt=vt.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,Lt.__webglTexture,W)}else if(St){let Lt=vt.get(E.texture),$t=F||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Lt.__webglTexture,W||0,$t)}M=-1},this.readRenderTargetPixels=function(E,F,W,X,O,ct,St){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=vt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&St!==void 0&&(Pt=Pt[St]),Pt){ht.bindFramebuffer(L.FRAMEBUFFER,Pt);try{let Lt=E.texture,$t=Lt.format,Jt=Lt.type;if(!gt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!gt.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-X&&W>=0&&W<=E.height-O&&L.readPixels(F,W,X,O,Yt.convert($t),Yt.convert(Jt),ct)}finally{let Lt=I!==null?vt.get(I).__webglFramebuffer:null;ht.bindFramebuffer(L.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(E,F,W,X,O,ct,St){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=vt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&St!==void 0&&(Pt=Pt[St]),Pt){let Lt=E.texture,$t=Lt.format,Jt=Lt.type;if(!gt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!gt.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=E.width-X&&W>=0&&W<=E.height-O){ht.bindFramebuffer(L.FRAMEBUFFER,Pt);let It=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,It),L.bufferData(L.PIXEL_PACK_BUFFER,ct.byteLength,L.STREAM_READ),L.readPixels(F,W,X,O,Yt.convert($t),Yt.convert(Jt),0);let ue=I!==null?vt.get(I).__webglFramebuffer:null;ht.bindFramebuffer(L.FRAMEBUFFER,ue);let Se=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await rm(L,Se,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,It),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ct),L.deleteBuffer(It),L.deleteSync(Se),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,F=null,W=0){E.isTexture!==!0&&(br("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,E=arguments[1]);let X=Math.pow(2,-W),O=Math.floor(E.image.width*X),ct=Math.floor(E.image.height*X),St=F!==null?F.x:0,Pt=F!==null?F.y:0;A.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,W,0,0,St,Pt,O,ct),ht.unbindTexture()},this.copyTextureToTexture=function(E,F,W=null,X=null,O=0){E.isTexture!==!0&&(br("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,E=arguments[1],F=arguments[2],O=arguments[3]||0,W=null);let ct,St,Pt,Lt,$t,Jt,It,ue,Se,Ee=E.isCompressedTexture?E.mipmaps[O]:E.image;W!==null?(ct=W.max.x-W.min.x,St=W.max.y-W.min.y,Pt=W.isBox3?W.max.z-W.min.z:1,Lt=W.min.x,$t=W.min.y,Jt=W.isBox3?W.min.z:0):(ct=Ee.width,St=Ee.height,Pt=Ee.depth||1,Lt=0,$t=0,Jt=0),X!==null?(It=X.x,ue=X.y,Se=X.z):(It=0,ue=0,Se=0);let cn=Yt.convert(F.format),ge=Yt.convert(F.type),Ut;F.isData3DTexture?(A.setTexture3D(F,0),Ut=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(A.setTexture2DArray(F,0),Ut=L.TEXTURE_2D_ARRAY):(A.setTexture2D(F,0),Ut=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);let ti=L.getParameter(L.UNPACK_ROW_LENGTH),_e=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Cn=L.getParameter(L.UNPACK_SKIP_PIXELS),hs=L.getParameter(L.UNPACK_SKIP_ROWS),_n=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ee.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ee.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Lt),L.pixelStorei(L.UNPACK_SKIP_ROWS,$t),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Jt);let cr=E.isDataArrayTexture||E.isData3DTexture,Te=F.isDataArrayTexture||F.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let Vn=vt.get(E),hr=vt.get(F),Mn=vt.get(Vn.__renderTarget),mi=vt.get(hr.__renderTarget);ht.bindFramebuffer(L.READ_FRAMEBUFFER,Mn.__webglFramebuffer),ht.bindFramebuffer(L.DRAW_FRAMEBUFFER,mi.__webglFramebuffer);for(let gi=0;gi<Pt;gi++)cr&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,vt.get(E).__webglTexture,O,Jt+gi),E.isDepthTexture?(Te&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,vt.get(F).__webglTexture,O,Se+gi),L.blitFramebuffer(Lt,$t,ct,St,It,ue,ct,St,L.DEPTH_BUFFER_BIT,L.NEAREST)):Te?L.copyTexSubImage3D(Ut,O,It,ue,Se+gi,Lt,$t,ct,St):L.copyTexSubImage2D(Ut,O,It,ue,Se+gi,Lt,$t,ct,St);ht.bindFramebuffer(L.READ_FRAMEBUFFER,null),ht.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Te?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(Ut,O,It,ue,Se,ct,St,Pt,cn,ge,Ee.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(Ut,O,It,ue,Se,ct,St,Pt,cn,Ee.data):L.texSubImage3D(Ut,O,It,ue,Se,ct,St,Pt,cn,ge,Ee):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,O,It,ue,ct,St,cn,ge,Ee.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,O,It,ue,Ee.width,Ee.height,cn,Ee.data):L.texSubImage2D(L.TEXTURE_2D,O,It,ue,ct,St,cn,ge,Ee);L.pixelStorei(L.UNPACK_ROW_LENGTH,ti),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,_e),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Cn),L.pixelStorei(L.UNPACK_SKIP_ROWS,hs),L.pixelStorei(L.UNPACK_SKIP_IMAGES,_n),O===0&&F.generateMipmaps&&L.generateMipmap(Ut),ht.unbindTexture()},this.copyTextureToTexture3D=function(E,F,W=null,X=null,O=0){return E.isTexture!==!0&&(br("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,E=arguments[2],F=arguments[3],O=arguments[4]||0),br('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,F,W,X,O)},this.initRenderTarget=function(E){vt.get(E).__webglFramebuffer===void 0&&A.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?A.setTextureCube(E,0):E.isData3DTexture?A.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?A.setTexture2DArray(E,0):A.setTexture2D(E,0),ht.unbindTexture()},this.resetState=function(){T=0,P=0,I=null,ht.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var ca=class extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qe,this.environmentIntensity=1,this.environmentRotation=new Qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},zc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Sc,this.updateRanges=[],this.version=0,this.uuid=qn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},an=new D,ha=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Un(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=xe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Un(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Un(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Un(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Un(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array),s=xe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array),s=xe(s,this.array),r=xe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ke(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ir=class extends fi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Es,mr=new D,Ts=new D,As=new D,Rs=new nt,gr=new nt,Wd=new oe,No=new D,_r=new D,Bo=new D,sd=new nt,Pl=new nt,rd=new nt,ua=class extends Le{constructor(t=new Ir){if(super(),this.isSprite=!0,this.type="Sprite",Es===void 0){Es=new de;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new zc(e,5);Es.setIndex([0,1,2,0,2,3]),Es.setAttribute("position",new ha(i,3,0,!1)),Es.setAttribute("uv",new ha(i,2,3,!1))}this.geometry=Es,this.material=t,this.center=new nt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ts.setFromMatrixScale(this.matrixWorld),Wd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),As.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ts.multiplyScalar(-As.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Oo(No.set(-.5,-.5,0),As,o,Ts,s,r),Oo(_r.set(.5,-.5,0),As,o,Ts,s,r),Oo(Bo.set(.5,.5,0),As,o,Ts,s,r),sd.set(0,0),Pl.set(1,0),rd.set(1,1);let a=t.ray.intersectTriangle(No,_r,Bo,!1,mr);if(a===null&&(Oo(_r.set(-.5,.5,0),As,o,Ts,s,r),Pl.set(0,1),a=t.ray.intersectTriangle(No,Bo,_r,!1,mr),a===null))return;let l=t.ray.origin.distanceTo(mr);l<t.near||l>t.far||e.push({distance:l,point:mr.clone(),uv:wi.getInterpolation(mr,No,_r,Bo,sd,Pl,rd,new nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Oo(n,t,e,i,s,r){Rs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(gr.x=r*Rs.x-s*Rs.y,gr.y=s*Rs.x+r*Rs.y):gr.copy(Rs),n.copy(t),n.x+=gr.x,n.y+=gr.y,n.applyMatrix4(Wd)}var Hc=class extends dn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=yn,h=yn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var da=class extends Ke{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Cs=new oe,od=new oe,ko=[],ad=new di,ev=new oe,xr=new ie,vr=new Ci,fa=class extends ie{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new da(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ev)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Cs),ad.copy(t.boundingBox).applyMatrix4(Cs),this.boundingBox.union(ad)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ci),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Cs),vr.copy(t.boundingSphere).applyMatrix4(Cs),this.boundingSphere.union(vr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(xr.geometry=this.geometry,xr.material=this.material,xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vr.copy(this.boundingSphere),vr.applyMatrix4(i),t.ray.intersectsSphere(vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Cs),od.multiplyMatrices(i,Cs),xr.matrixWorld=od,xr.raycast(t,ko);for(let o=0,a=ko.length;o<a;o++){let l=ko[o];l.instanceId=r,l.object=this,e.push(l)}ko.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new da(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Hc(new Float32Array(s*this.count),s,this.count,uh,Xn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Nn=class extends fi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},pa=new D,ma=new D,ld=new oe,yr=new Yi,zo=new Ci,Ll=new D,cd=new D,Bn=class extends Le{constructor(t=new de,e=new Nn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)pa.fromBufferAttribute(e,s-1),ma.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=pa.distanceTo(ma);t.setAttribute("lineDistance",new Xt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),zo.copy(i.boundingSphere),zo.applyMatrix4(s),zo.radius+=r,t.ray.intersectsSphere(zo)===!1)return;ld.copy(s).invert(),yr.copy(t.ray).applyMatrix4(ld);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=c){let p=h.getX(_),y=h.getX(_+1),S=Ho(this,t,yr,l,p,y);S&&e.push(S)}if(this.isLineLoop){let _=h.getX(m-1),g=h.getX(f),p=Ho(this,t,yr,l,_,g);p&&e.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=c){let p=Ho(this,t,yr,l,_,_+1);p&&e.push(p)}if(this.isLineLoop){let _=Ho(this,t,yr,l,m-1,f);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ho(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(pa.fromBufferAttribute(o,s),ma.fromBufferAttribute(o,r),e.distanceSqToSegment(pa,ma,Ll,cd)>i)return;Ll.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Ll);if(!(l<t.near||l>t.far))return{distance:l,point:cd.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var hd=new D,ud=new D,Dr=class extends Bn{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)hd.fromBufferAttribute(e,s),ud.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+hd.distanceTo(ud);t.setAttribute("lineDistance",new Xt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ga=class extends dn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new nt:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new D,s=[],r=[],o=[],a=new D,l=new oe;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(We(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(We(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ur=class extends En{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new nt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Vc=class extends Ur{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function _h(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Vo=new D,Il=new _h,Dl=new _h,Ul=new _h,Fr=class extends En{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Vo.subVectors(s[0],s[1]).add(s[0]),c=Vo);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Vo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Vo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Il.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,_,g),Dl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,_,g),Ul.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(Il.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Dl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ul.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Il.calc(l),Dl.calc(l),Ul.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function dd(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function nv(n,t){let e=1-n;return e*e*t}function iv(n,t){return 2*(1-n)*n*t}function sv(n,t){return n*n*t}function Tr(n,t,e,i){return nv(n,t)+iv(n,e)+sv(n,i)}function rv(n,t){let e=1-n;return e*e*e*t}function ov(n,t){let e=1-n;return 3*e*e*n*t}function av(n,t){return 3*(1-n)*n*n*t}function lv(n,t){return n*n*n*t}function Ar(n,t,e,i,s){return rv(n,t)+ov(n,e)+av(n,i)+lv(n,s)}var _a=class extends En{constructor(t=new nt,e=new nt,i=new nt,s=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new nt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ar(t,s.x,r.x,o.x,a.x),Ar(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Gc=class extends En{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ar(t,s.x,r.x,o.x,a.x),Ar(t,s.y,r.y,o.y,a.y),Ar(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xa=class extends En{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wc=class extends En{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},va=class extends En{constructor(t=new nt,e=new nt,i=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new nt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Tr(t,s.x,r.x,o.x),Tr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ya=class extends En{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Tr(t,s.x,r.x,o.x),Tr(t,s.y,r.y,o.y),Tr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ba=class extends En{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(dd(a,l.x,c.x,h.x,u.x),dd(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new nt().fromArray(s))}return this}},Ma=Object.freeze({__proto__:null,ArcCurve:Vc,CatmullRomCurve3:Fr,CubicBezierCurve:_a,CubicBezierCurve3:Gc,EllipseCurve:Ur,LineCurve:xa,LineCurve3:Wc,QuadraticBezierCurve:va,QuadraticBezierCurve3:ya,SplineCurve:ba}),Xc=class extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ma[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Ma[s.type]().fromJSON(s))}return this}},Nr=class extends Xc{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new xa(this.currentPoint.clone(),new nt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new va(this.currentPoint.clone(),new nt(t,e),new nt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new _a(this.currentPoint.clone(),new nt(t,e),new nt(i,s),new nt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ba(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Ur(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},qc=class n extends de{constructor(t=[new nt(0,-.5),new nt(.5,0),new nt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=We(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new D,d=new nt,f=new D,m=new D,_=new D,g=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-g,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(m)}for(let y=0;y<=e;y++){let S=i+y*h*s,v=Math.sin(S),R=Math.cos(S);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*v,u.y=t[T].y,u.z=t[T].x*R,o.push(u.x,u.y,u.z),d.x=y/e,d.y=T/(t.length-1),a.push(d.x,d.y);let P=l[3*T+0]*v,I=l[3*T+1],M=l[3*T+0]*R;c.push(P,I,M)}}for(let y=0;y<e;y++)for(let S=0;S<t.length-1;S++){let v=S+y*t.length,R=v,T=v+t.length,P=v+t.length+1,I=v+1;r.push(R,T,I),r.push(P,I,T)}this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("uv",new Xt(a,2)),this.setAttribute("normal",new Xt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},Ji=class n extends qc{constructor(t=1,e=1,i=4,s=8){let r=new Nr;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}},Sa=class n extends de{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new D,h=new nt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(a,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Br=class n extends de{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,_=[],g=i/2,p=0;y(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(f,2));function y(){let v=new D,R=new D,T=0,P=(e-t)/i;for(let I=0;I<=r;I++){let M=[],b=I/r,C=b*(e-t)+t;for(let k=0;k<=s;k++){let z=k/s,B=z*l+a,Y=Math.sin(B),V=Math.cos(B);R.x=C*Y,R.y=-b*i+g,R.z=C*V,u.push(R.x,R.y,R.z),v.set(Y,P,V).normalize(),d.push(v.x,v.y,v.z),f.push(z,1-b),M.push(m++)}_.push(M)}for(let I=0;I<s;I++)for(let M=0;M<r;M++){let b=_[M][I],C=_[M+1][I],k=_[M+1][I+1],z=_[M][I+1];(t>0||M!==0)&&(h.push(b,C,z),T+=3),(e>0||M!==r-1)&&(h.push(C,k,z),T+=3)}c.addGroup(p,T,0),p+=T}function S(v){let R=m,T=new nt,P=new D,I=0,M=v===!0?t:e,b=v===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,g*b,0),d.push(0,b,0),f.push(.5,.5),m++;let C=m;for(let k=0;k<=s;k++){let B=k/s*l+a,Y=Math.cos(B),V=Math.sin(B);P.x=M*V,P.y=g*b,P.z=M*Y,u.push(P.x,P.y,P.z),d.push(0,b,0),T.x=Y*.5+.5,T.y=V*.5*b+.5,f.push(T.x,T.y),m++}for(let k=0;k<s;k++){let z=R+k,B=C+k;v===!0?h.push(B,B+1,z):h.push(B+1,B,z),I+=3}c.addGroup(p,I,v===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var pi=class extends Nr{constructor(t){super(t),this.uuid=qn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Nr().fromJSON(s))}return this}},cv={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Xd(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(i&&(r=pv(n,t,r,e)),n.length>80*e){a=c=n[0],l=h=n[1];for(let m=e;m<s;m+=e)u=n[m],d=n[m+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Or(r,o,e,a,l,f,0),o}};function Xd(n,t,e,i,s){let r,o;if(s===Ev(n,t,e,i)>0)for(r=t;r<e;r+=i)o=fd(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=fd(r,n[r],n[r+1],o);return o&&Ba(o,o.next)&&(zr(o),o=o.next),o}function Ki(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ba(e,e.next)||Pe(e.prev,e,e.next)===0)){if(zr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Or(n,t,e,i,s,r,o){if(!n)return;!o&&r&&vv(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?uv(n,i,s,r):hv(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),zr(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=dv(Ki(n),t,e),Or(n,t,e,i,s,r,2)):o===2&&fv(n,t,e,i,s,r):Or(Ki(n),t,e,i,s,r,1);break}}}function hv(n){let t=n.prev,e=n,i=n.next;if(Pe(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Ls(s,a,r,l,o,c,m.x,m.y)&&Pe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function uv(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Pe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,_=a>l?a>c?a:c:l>c?l:c,g=h>u?h>d?h:d:u>d?u:d,p=$c(f,m,t,e,i),y=$c(_,g,t,e,i),S=n.prevZ,v=n.nextZ;for(;S&&S.z>=p&&v&&v.z<=y;){if(S.x>=f&&S.x<=_&&S.y>=m&&S.y<=g&&S!==s&&S!==o&&Ls(a,h,l,u,c,d,S.x,S.y)&&Pe(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Ls(a,h,l,u,c,d,v.x,v.y)&&Pe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=p;){if(S.x>=f&&S.x<=_&&S.y>=m&&S.y<=g&&S!==s&&S!==o&&Ls(a,h,l,u,c,d,S.x,S.y)&&Pe(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Ls(a,h,l,u,c,d,v.x,v.y)&&Pe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function dv(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Ba(s,r)&&qd(s,i,i.next,r)&&kr(s,r)&&kr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),zr(i),zr(i.next),i=n=r),i=i.next}while(i!==n);return Ki(i)}function fv(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Mv(o,a)){let l=$d(o,a);o=Ki(o,o.next),l=Ki(l,l.next),Or(o,t,e,i,s,r,0),Or(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function pv(n,t,e,i){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Xd(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(bv(c));for(s.sort(mv),r=0;r<s.length;r++)e=gv(s[r],e);return e}function mv(n,t){return n.x-t.x}function gv(n,t){let e=_v(n,t);if(!e)return t;let i=$d(e,n);return Ki(i,i.next),Ki(e,e.next)}function _v(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>i&&(i=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Ls(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),kr(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&xv(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function xv(n,t){return Pe(n.prev,n,t.prev)<0&&Pe(t.next,n,n.next)<0}function vv(n,t,e,i){let s=n;do s.z===0&&(s.z=$c(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,yv(s)}function yv(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function $c(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function bv(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ls(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Mv(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Sv(n,t)&&(kr(n,t)&&kr(t,n)&&wv(n,t)&&(Pe(n.prev,n,t.prev)||Pe(n,t.prev,t))||Ba(n,t)&&Pe(n.prev,n,n.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ba(n,t){return n.x===t.x&&n.y===t.y}function qd(n,t,e,i){let s=Wo(Pe(n,t,e)),r=Wo(Pe(n,t,i)),o=Wo(Pe(e,i,n)),a=Wo(Pe(e,i,t));return!!(s!==r&&o!==a||s===0&&Go(n,e,t)||r===0&&Go(n,i,t)||o===0&&Go(e,n,i)||a===0&&Go(e,t,i))}function Go(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Wo(n){return n>0?1:n<0?-1:0}function Sv(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&qd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function kr(n,t){return Pe(n.prev,n,n.next)<0?Pe(n,t,n.next)>=0&&Pe(n,n.prev,t)>=0:Pe(n,t,n.prev)<0||Pe(n,n.next,t)<0}function wv(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function $d(n,t){let e=new Yc(n.i,n.x,n.y),i=new Yc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function fd(n,t,e,i){let s=new Yc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function zr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Yc(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ev(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Ai=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];pd(t),md(i,t);let o=t.length;e.forEach(pd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,md(i,e[l]);let a=cv.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function pd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function md(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var wa=class n extends de{constructor(t=new pi([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Xt(s,3)),this.setAttribute("uv",new Xt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Tv,S,v=!1,R,T,P,I;p&&(S=p.getSpacedPoints(h),v=!0,d=!1,R=p.computeFrenetFrames(h,!1),T=new D,P=new D,I=new D),d||(g=0,f=0,m=0,_=0);let M=a.extractPoints(c),b=M.shape,C=M.holes;if(!Ai.isClockWise(b)){b=b.reverse();for(let K=0,it=C.length;K<it;K++){let L=C[K];Ai.isClockWise(L)&&(C[K]=L.reverse())}}let z=Ai.triangulateShape(b,C),B=b;for(let K=0,it=C.length;K<it;K++){let L=C[K];b=b.concat(L)}function Y(K,it,L){return it||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(it,L)}let V=b.length,G=z.length;function N(K,it,L){let At,st,gt,ht=K.x-it.x,Rt=K.y-it.y,vt=L.x-K.x,A=L.y-K.y,w=ht*ht+Rt*Rt,H=ht*A-Rt*vt;if(Math.abs(H)>Number.EPSILON){let $=Math.sqrt(w),et=Math.sqrt(vt*vt+A*A),J=it.x-Rt/$,yt=it.y+ht/$,pt=L.x-A/et,ut=L.y+vt/et,Qt=((pt-J)*A-(ut-yt)*vt)/(ht*A-Rt*vt);At=J+ht*Qt-K.x,st=yt+Rt*Qt-K.y;let at=At*At+st*st;if(at<=2)return new nt(At,st);gt=Math.sqrt(at/2)}else{let $=!1;ht>Number.EPSILON?vt>Number.EPSILON&&($=!0):ht<-Number.EPSILON?vt<-Number.EPSILON&&($=!0):Math.sign(Rt)===Math.sign(A)&&($=!0),$?(At=-Rt,st=ht,gt=Math.sqrt(w)):(At=ht,st=Rt,gt=Math.sqrt(w/2))}return new nt(At/gt,st/gt)}let Q=[];for(let K=0,it=B.length,L=it-1,At=K+1;K<it;K++,L++,At++)L===it&&(L=0),At===it&&(At=0),Q[K]=N(B[K],B[L],B[At]);let lt=[],xt,Ot=Q.concat();for(let K=0,it=C.length;K<it;K++){let L=C[K];xt=[];for(let At=0,st=L.length,gt=st-1,ht=At+1;At<st;At++,gt++,ht++)gt===st&&(gt=0),ht===st&&(ht=0),xt[At]=N(L[At],L[gt],L[ht]);lt.push(xt),Ot=Ot.concat(xt)}for(let K=0;K<g;K++){let it=K/g,L=f*Math.cos(it*Math.PI/2),At=m*Math.sin(it*Math.PI/2)+_;for(let st=0,gt=B.length;st<gt;st++){let ht=Y(B[st],Q[st],At);ot(ht.x,ht.y,-L)}for(let st=0,gt=C.length;st<gt;st++){let ht=C[st];xt=lt[st];for(let Rt=0,vt=ht.length;Rt<vt;Rt++){let A=Y(ht[Rt],xt[Rt],At);ot(A.x,A.y,-L)}}}let Zt=m+_;for(let K=0;K<V;K++){let it=d?Y(b[K],Ot[K],Zt):b[K];v?(P.copy(R.normals[0]).multiplyScalar(it.x),T.copy(R.binormals[0]).multiplyScalar(it.y),I.copy(S[0]).add(P).add(T),ot(I.x,I.y,I.z)):ot(it.x,it.y,0)}for(let K=1;K<=h;K++)for(let it=0;it<V;it++){let L=d?Y(b[it],Ot[it],Zt):b[it];v?(P.copy(R.normals[K]).multiplyScalar(L.x),T.copy(R.binormals[K]).multiplyScalar(L.y),I.copy(S[K]).add(P).add(T),ot(I.x,I.y,I.z)):ot(L.x,L.y,u/h*K)}for(let K=g-1;K>=0;K--){let it=K/g,L=f*Math.cos(it*Math.PI/2),At=m*Math.sin(it*Math.PI/2)+_;for(let st=0,gt=B.length;st<gt;st++){let ht=Y(B[st],Q[st],At);ot(ht.x,ht.y,u+L)}for(let st=0,gt=C.length;st<gt;st++){let ht=C[st];xt=lt[st];for(let Rt=0,vt=ht.length;Rt<vt;Rt++){let A=Y(ht[Rt],xt[Rt],At);v?ot(A.x,A.y+S[h-1].y,S[h-1].x+L):ot(A.x,A.y,u+L)}}}j(),rt();function j(){let K=s.length/3;if(d){let it=0,L=V*it;for(let At=0;At<G;At++){let st=z[At];Ct(st[2]+L,st[1]+L,st[0]+L)}it=h+g*2,L=V*it;for(let At=0;At<G;At++){let st=z[At];Ct(st[0]+L,st[1]+L,st[2]+L)}}else{for(let it=0;it<G;it++){let L=z[it];Ct(L[2],L[1],L[0])}for(let it=0;it<G;it++){let L=z[it];Ct(L[0]+V*h,L[1]+V*h,L[2]+V*h)}}i.addGroup(K,s.length/3-K,0)}function rt(){let K=s.length/3,it=0;wt(B,it),it+=B.length;for(let L=0,At=C.length;L<At;L++){let st=C[L];wt(st,it),it+=st.length}i.addGroup(K,s.length/3-K,1)}function wt(K,it){let L=K.length;for(;--L>=0;){let At=L,st=L-1;st<0&&(st=K.length-1);for(let gt=0,ht=h+g*2;gt<ht;gt++){let Rt=V*gt,vt=V*(gt+1),A=it+At+Rt,w=it+st+Rt,H=it+st+vt,$=it+At+vt;Nt(A,w,H,$)}}}function ot(K,it,L){l.push(K),l.push(it),l.push(L)}function Ct(K,it,L){Dt(K),Dt(it),Dt(L);let At=s.length/3,st=y.generateTopUV(i,s,At-3,At-2,At-1);Gt(st[0]),Gt(st[1]),Gt(st[2])}function Nt(K,it,L,At){Dt(K),Dt(it),Dt(At),Dt(it),Dt(L),Dt(At);let st=s.length/3,gt=y.generateSideWallUV(i,s,st-6,st-3,st-2,st-1);Gt(gt[0]),Gt(gt[1]),Gt(gt[3]),Gt(gt[1]),Gt(gt[2]),Gt(gt[3])}function Dt(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function Gt(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Av(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ma[s.type]().fromJSON(s)),new n(i,t.options)}},Tv={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new nt(r,o),new nt(a,l),new nt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],m=t[s*3+2],_=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new nt(o,1-l),new nt(c,1-u),new nt(d,1-m),new nt(_,1-p)]:[new nt(a,1-l),new nt(h,1-u),new nt(f,1-m),new nt(g,1-p)]}};function Av(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ea=class n extends de{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new D,m=new nt;for(let _=0;_<=s;_++){for(let g=0;g<=i;g++){let p=r+g/i*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let _=0;_<s;_++){let g=_*(i+1);for(let p=0;p<i;p++){let y=p+g,S=y,v=y+i+1,R=y+i+2,T=y+1;a.push(S,v,T),a.push(v,R,T)}}this.setIndex(a),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Hr=class n extends de{constructor(t=new pi([new nt(0,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Xt(s,3)),this.setAttribute("normal",new Xt(r,3)),this.setAttribute("uv",new Xt(o,2));function c(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,m=d.holes;Ai.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){let y=m[g];Ai.isClockWise(y)===!0&&(m[g]=y.reverse())}let _=Ai.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){let y=m[g];f=f.concat(y)}for(let g=0,p=f.length;g<p;g++){let y=f[g];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let g=0,p=_.length;g<p;g++){let y=_[g],S=y[0]+u,v=y[1]+u,R=y[2]+u;i.push(S,v,R),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Rv(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function Rv(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Tn=class n extends de{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new D,d=new D,f=[],m=[],_=[],g=[];for(let p=0;p<=i;p++){let y=[],S=p/i,v=0;p===0&&o===0?v=.5/e:p===i&&l===Math.PI&&(v=-.5/e);for(let R=0;R<=e;R++){let T=R/e;u.x=-t*Math.cos(s+T*r)*Math.sin(o+S*a),u.y=t*Math.cos(o+S*a),u.z=t*Math.sin(s+T*r)*Math.sin(o+S*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(T+v,1-S),y.push(c++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<e;y++){let S=h[p][y+1],v=h[p][y],R=h[p+1][y],T=h[p+1][y+1];(p!==0||o>0)&&f.push(S,v,T),(p!==i-1||l<Math.PI)&&f.push(v,R,T)}this.setIndex(f),this.setAttribute("position",new Xt(m,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ta=class n extends de{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new D,u=new D,d=new D;for(let f=0;f<=i;f++)for(let m=0;m<=s;m++){let _=m/s*r,g=f/i*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(_),u.y=(t+e*Math.cos(g))*Math.sin(_),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=s;m++){let _=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,y=(s+1)*f+m;o.push(_,g,y),o.push(g,p,y)}this.setIndex(o),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(l,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Aa=class n extends de{constructor(t=new ya(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new nt,h=new D,u=[],d=[],f=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(f,2));function _(){for(let S=0;S<e;S++)g(S);g(r===!1?e:0),y(),p()}function g(S){h=t.getPointAt(S/e,h);let v=o.normals[S],R=o.binormals[S];for(let T=0;T<=s;T++){let P=T/s*Math.PI*2,I=Math.sin(P),M=-Math.cos(P);l.x=M*v.x+I*R.x,l.y=M*v.y+I*R.y,l.z=M*v.z+I*R.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let S=1;S<=e;S++)for(let v=1;v<=s;v++){let R=(s+1)*(S-1)+(v-1),T=(s+1)*S+(v-1),P=(s+1)*S+v,I=(s+1)*(S-1)+v;m.push(R,T,I),m.push(T,P,I)}}function y(){for(let S=0;S<=e;S++)for(let v=0;v<=s;v++)c.x=S/e,c.y=v/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Ma[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var On=class extends fi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dd,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Vr=class extends Nn{static get type(){return"LineDashedMaterial"}constructor(t){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function Xo(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Cv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ws=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},jc=class extends Ws{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lu,endingEnd:lu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case cu:r=t,a=2*e-i;break;case hu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case cu:o=t,l=2*i-e;break;case hu:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-e)/(s-e),_=m*m,g=_*m,p=-d*g+2*d*_-d*m,y=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*m+1,S=(-1-f)*g+(1.5+f)*_+.5*m,v=f*g-f*_;for(let R=0;R!==a;++R)r[R]=p*o[h+R]+y*o[c+R]+S*o[l+R]+v*o[u+R];return r}},Zc=class extends Ws{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Jc=class extends Ws{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},kn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xo(e,this.TimeBufferType),this.values=Xo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Xo(t.times,Array),values:Xo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Jc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Zc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ko:e=this.InterpolantFactoryMethodDiscrete;break;case Mc:e=this.InterpolantFactoryMethodLinear;break;case il:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ko;case this.InterpolantFactoryMethodLinear:return Mc;case this.InterpolantFactoryMethodSmooth:return il}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Cv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===il,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let _=e[u+m];if(_!==e[d+m]||_!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=Mc;var Qi=class extends kn{constructor(t,e,i){super(t,e,i)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Ko;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Kc=class extends kn{};Kc.prototype.ValueTypeName="color";var Qc=class extends kn{};Qc.prototype.ValueTypeName="number";var th=class extends Ws{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)He.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ra=class extends kn{InterpolantFactoryMethodLinear(t){return new th(this.times,this.values,this.getValueSize(),t)}};Ra.prototype.ValueTypeName="quaternion";Ra.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends kn{constructor(t,e,i){super(t,e,i)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Ko;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var eh=class extends kn{};eh.prototype.ValueTypeName="vector";var nh=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},Pv=new nh,ih=class{constructor(t){this.manager=t!==void 0?t:Pv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ih.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ca=class extends Le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Pa=class extends Ca{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Fl=new oe,gd=new D,_d=new D,sh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lr,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;gd.setFromMatrixPosition(t.matrixWorld),e.position.copy(gd),_d.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_d),e.updateMatrixWorld(),Fl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Fl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var rh=class extends sh{constructor(){super(new Vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xs=class extends Ca{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new rh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var xh="\\[\\]\\.:\\/",Lv=new RegExp("["+xh+"]","g"),vh="[^"+xh+"]",Iv="[^"+xh.replace("\\.","")+"]",Dv=/((?:WC+[\/:])*)/.source.replace("WC",vh),Uv=/(WCOD+)?/.source.replace("WCOD",Iv),Fv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vh),Nv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vh),Bv=new RegExp("^"+Dv+Uv+Fv+Nv+"$"),Ov=["material","materials","bones","map"],oh=class{constructor(t,e,i){let s=i||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ae=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Lv,"")}static parseTrackName(t){let e=Bv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ov.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=oh;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ky=new Float32Array(1);var xd=new oe,La=class{constructor(t,e,i=0,s=1/0){this.ray=new Yi(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Pr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return xd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xd),this}intersectObject(t,e=!0,i=[]){return ah(t,this,i,e),i.sort(vd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)ah(t[s],this,i,e);return i.sort(vd),i}};function vd(n,t){return n.distance-t.distance}function ah(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)ah(r[o],t,e,!0)}}var Gr=class{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(We(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ia=class extends Dr{constructor(t=10,e=10,i=4473924,s=8947848){i=new Wt(i),s=new Wt(s);let r=e/2,o=t/e,a=t/2,l=[],c=[];for(let d=0,f=0,m=-a;d<=e;d++,m+=o){l.push(-a,0,m,a,0,m),l.push(m,0,-a,m,0,a);let _=d===r?i:s;_.toArray(c,f),f+=3,_.toArray(c,f),f+=3,_.toArray(c,f),f+=3,_.toArray(c,f),f+=3}let h=new de;h.setAttribute("position",new Xt(l,3)),h.setAttribute("color",new Xt(c,3));let u=new Nn({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var yd=new D,qo,Nl,qs=class extends Le{constructor(t=new D(0,0,1),e=new D(0,0,0),i=1,s=16776960,r=i*.2,o=r*.2){super(),this.type="ArrowHelper",qo===void 0&&(qo=new de,qo.setAttribute("position",new Xt([0,0,0,0,1,0],3)),Nl=new Br(0,.5,1,5,1),Nl.translate(0,-.5,0)),this.position.copy(e),this.line=new Bn(qo,new Nn({color:s,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new ie(Nl,new wn({color:s,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(i,r,o)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{yd.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(yd,e)}}setLength(t,e=t*.2,i=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(i,e,i),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}};var Da=class extends hi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Yn={upperArm:.186,forearm:.146,hand:.108,thigh:.245,shank:.246,footLen:.152,ankleH:.039,trunk:.288,shoulderW:.259,pelvisW:.191},bn={head:.081,thorax:.216,abdomen:.139,pelvis:.142,upperArm:.028,forearm:.016,hand:.006,thigh:.1,shank:.0465,foot:.0145};function $r(n=180,t=80){let e=n/100;return{height:n,weight:t,upperArm:+(Yn.upperArm*e*100).toFixed(1),forearm:+(Yn.forearm*e*100).toFixed(1),thigh:+(Yn.thigh*e*100).toFixed(1),shank:+(Yn.shank*e*100).toFixed(1),trunk:+(Yn.trunk*e*100).toFixed(1),shoulderW:+(Yn.shoulderW*e*100).toFixed(1),pelvisW:+(Yn.pelvisW*e*100).toFixed(1)}}function Yd(n){let t=n.height/100,e=n.trunk/100,i={H:t,mass:n.weight,Lu:n.upperArm/100,Lf:n.forearm/100,Lh:Yn.hand*t,L1:n.thigh/100,L2:n.shank/100,footLen:Yn.footLen*t+.02,ankleH:Yn.ankleH*t+.015,sw:n.shoulderW/100,pw:n.pelvisW/100,trunk:e};i.hjc=.52*i.pw,i.pelvisToL5=.19*e,i.Ll=.31*e,i.Lth=e-i.pelvisToL5-i.Ll,i.Ln=.05*t,i.headR=.06*t,i.ghHalf=i.sw/2-.035,i.heel=.18*i.footLen,i.mtp=.72*i.footLen-i.heel,i.toe=i.footLen-i.heel;let s=n.weight/(t*t),r=80/(1.8*1.8);return i.girth=Math.sqrt(s/r)*(t/1.8),i.ballR=.0368,i}var yh={set:{tStart:-1150,tLift:-950,tMKH:-620,tHS:-500,legLift:1,label:"\u30BB\u30C3\u30C8\u30DD\u30B8\u30B7\u30E7\u30F3"},windup:{tStart:-2e3,tLift:-1050,tMKH:-650,tHS:-500,legLift:1.1,label:"\u30EF\u30A4\u30F3\u30C9\u30A2\u30C3\u30D7"},quick:{tStart:-700,tLift:-600,tMKH:-430,tHS:-380,legLift:.45,label:"\u30AF\u30A4\u30C3\u30AF\u30E2\u30FC\u30B7\u30E7\u30F3"}},Oa={over:{latBR:33,abdBR:100,fwdBR:36,hzBR:8,pronBR:10,label:"\u30AA\u30FC\u30D0\u30FC\u30CF\u30F3\u30C9"},tq:{latBR:22,abdBR:100,fwdBR:32,hzBR:8,pronBR:15,label:"\u30B9\u30EA\u30FC\u30AF\u30A9\u30FC\u30BF\u30FC"},side:{latBR:0,abdBR:100,fwdBR:24,hzBR:10,pronBR:25,label:"\u30B5\u30A4\u30C9\u30CF\u30F3\u30C9"},under:{latBR:-26,abdBR:108,fwdBR:50,hzBR:14,pronBR:35,label:"\u30A2\u30F3\u30C0\u30FC\u30CF\u30F3\u30C9"}},bh={slot:"tq",pronBR:15,hzBR:8,strideRatio:80,kneeFC:48,tKE:60,kneeBR:27,pivotSink:40,pelvisShift:24,pivotDrag:.4,fwdFC:-5,fwdBR:39,latFC:-15,latBR:22,abdBR:104,elbowFC:90,legLift:1.3};function Zs(){return{hand:"R",style:"set",slot:"over",env:"mound",body:$r(180,80),...kv(yh.set,["tStart","tLift","tMKH","tHS","legLift"]),tPS:-150,tPP:28,pelvisVp:650,tTS:0,tTP:52,trunkVp:1150,tMER:115,tBR:145,irVp:6800,irFall:10,tES:92,tEP:141,elbowVp:2700,tKE:35,followMs:600,strideRatio:83,strideLateral:8,footAngle:15,pivotSink:30,kneeFC:48,kneeBR:38,pelvisShift:0,pivotDrag:1,pelvisCoil:-10,trunkCoil:-18,pelvisFinal:110,trunkFinal:128,fwdFC:0,latFC:-6,fwdBR:36,latBR:33,takeback:1,armCircle:1,abdFC:90,erFC:50,elbowFC:95,hzFC:-20,MER:175,abdBR:100,hzBR:8,pronBR:10,elbowEnd:18,releaseFwd:0,gloveTuck:1,grf:{pivotVert:1,pivotAP:.35,strideVert:1.5,strideBrake:.72,strideML:.15,scale:.35},edits:[],linkTiming:!0}}function kv(n,t){let e={};for(let i of t)e[i]=n[i];return e}var jd=[["MER","\u80A9\u95A2\u7BC0\u6700\u5927\u5916\u65CB\u89D2\u5EA6","deg","\u2461","Dillman et al. 1993\uFF08\u30A8\u30EA\u30FC\u30C8\u6295\u624B29\u540D\u3067\u7D04175\xB0\uFF09"],["irVp","\u80A9\u95A2\u7BC0\u5185\u65CB\u30D4\u30FC\u30AF\u89D2\u901F\u5EA6","deg/s","\u2461","Dillman et al. 1993\uFF08\u7D047000\xB0/s\uFF09"],["tMER","MER\u6642\u523B\uFF08BR\u524D\u7D0430ms\uFF09","ms","\u2461","Dillman et al. 1993\uFF08\u30EA\u30EA\u30FC\u30B9\u7D0430ms\u524D\u304B\u3089\u7D0480\xB0\u5185\u65CB\uFF09"],["grf.pivotAP","\u8EF8\u811A\u306E\u6295\u7403\u65B9\u5411\u305B\u3093\u65AD\u529B","BW","\u2461","MacWilliams et al. 1998\uFF080.35 BW\uFF09"],["grf.strideBrake","\u8E0F\u307F\u8FBC\u307F\u811A\u306E\u5236\u52D5\u529B","BW","\u2461","MacWilliams et al. 1998\uFF080.72 BW\uFF09"],["grf.strideVert","\u8E0F\u307F\u8FBC\u307F\u811A\u306E\u925B\u76F4\u529B\u30D4\u30FC\u30AF","BW","\u2464","\u4EEE\u5B9A\u5024\u3002Guido & Werner 2012\u306F\u7D042.0 BW\u3092\u5831\u544A\uFF08\u5225\u6A19\u672C\u306E\u305F\u3081\u6DF7\u5728\u3055\u305B\u306A\u3044\uFF09"],["strideRatio","\u30B9\u30C6\u30C3\u30D7\u9577\u8EAB\u9577\u6BD4","%","\u2464","\u6587\u732E\u3067\u5831\u544A\u3055\u308C\u308B80\u301C85%\u524D\u5F8C\u3092\u53C2\u8003\u306B\u8A2D\u5B9A"],["kneeFC","\u63A5\u5730\u6642\u8E0F\u307F\u8FBC\u307F\u811A\u819D\u5C48\u66F2","deg","\u2464","\u6587\u732E\u306E\u5831\u544A\u7BC4\u56F2\u3092\u53C2\u8003\u306B\u8A2D\u5B9A"],["kneeBR","\u30EA\u30EA\u30FC\u30B9\u6642\u8E0F\u307F\u8FBC\u307F\u811A\u819D\u5C48\u66F2","deg","\u2464","\u540C\u4E0A"],["pelvisVp","\u9AA8\u76E4\u6700\u5927\u56DE\u65CB\u89D2\u901F\u5EA6","deg/s","\u2464","\u540C\u4E0A"],["trunkVp","\u80F8\u90ED\u6700\u5927\u56DE\u65CB\u89D2\u901F\u5EA6","deg/s","\u2464","\u540C\u4E0A"],["elbowVp","\u8098\u6700\u5927\u4F38\u5C55\u89D2\u901F\u5EA6","deg/s","\u2464","\u540C\u4E0A"],["abdFC","\u63A5\u5730\u6642\u80A9\u5916\u8EE2","deg","\u2464","\u540C\u4E0A"],["erFC","\u63A5\u5730\u6642\u80A9\u5916\u65CB","deg","\u2464","\u540C\u4E0A"],["elbowFC","\u63A5\u5730\u6642\u8098\u5C48\u66F2","deg","\u2464","\u540C\u4E0A"],["fwdBR","\u30EA\u30EA\u30FC\u30B9\u6642\u4F53\u5E79\u524D\u50BE","deg","\u2464","\u540C\u4E0A"],["latBR","\u30EA\u30EA\u30FC\u30B9\u6642\u4F53\u5E79\u5074\u5C48\uFF08\u30B0\u30ED\u30FC\u30D6\u5074\uFF09","deg","\u2464","\u540C\u4E0A"],["body.*","\u8EAB\u4F53\u5BF8\u6CD5\uFF08\u8EAB\u9577\u6BD4\uFF09","cm","\u2464","Drillis & Contini 1966 / Winter 2009 \u306E\u8EAB\u9577\u6BD4"]];var tn={_note:"\u5229\u7528\u8005\u63D0\u4F9B\u306E\u6295\u7403\u52D5\u753B\uFF08\u53F3\u6295\u624B\u30FB\u30BB\u30C3\u30C8\u30DD\u30B8\u30B7\u30E7\u30F3\u30011280x720\u3001\u7D0460\u30B3\u30DE/\u79D2\u306E\u30B9\u30ED\u30FC\u6620\u50CF\u3001\u5DE6\uFF1A\u4E09\u5841\u5074\u306E\u5074\u65B9\u3001\u53F3\uFF1A\u6355\u624B\u5074\u5BC4\u308A\u306E\u659C\u3081\u524D\u65B9\uFF09\u3092 MediaPipe Pose Landmarker (heavy) \u30672D\u63A8\u5B9A\u3057\u3001\xB12\u30B3\u30DE\u3067\u5E73\u6ED1\u5316\u3057\u305F\u5024\u3002\u6642\u523B\u306F\u8E0F\u307F\u8FBC\u307F\u811A\u63A5\u5730(FC)=0%\u3001\u30DC\u30FC\u30EB\u30EA\u30EA\u30FC\u30B9(BR)=100%\u306B\u6B63\u898F\u5316\uFF08\u52D5\u753B\u306E\u30B9\u30ED\u30FC\u500D\u7387\u304C\u4E0D\u660E\u306A\u305F\u3081\u5B9F\u6642\u9593[ms]\u306F\u4F7F\u308F\u306A\u3044\uFF09\u3002FC\u30FBBR\u306F\u30B3\u30DE\u3092\u76EE\u8996\u3067\u7279\u5B9A\uFF08\u5074\u65B9\uFF1AFC=582, BR=745\uFF0F\u659C\u3081\u524D\u65B9\uFF1AFC=577, BR=740\uFF09\u3002\u89D2\u5EA6\u306F\u753B\u50CF\u5E73\u9762\u4E0A\u306E2D\u89D2\u5EA6\u3067\u30013\u6B21\u5143\u306E\u95A2\u7BC0\u89D2\u5EA6\u3067\u306F\u306A\u3044\u3002",source:"user-video-2D-pose-estimate",pct:[-20,-10,0,10,20,30,40,50,60,70,80,90,100,110,120,130],side:{leadKnee:[5,13,27,39,49,47,49,52,54,49,41,33,29,21,22,20],pivotKnee:[2,7,17,28,32,35,35,35,34,41,49,56,62,65,61,60],trunkTilt:[-12,-8,-7,-5,-3,-2,2,8,14,19,27,33,40,44,45,46],elbowAtFC:13,strideOverLeg:1.84,pivotKneeMaxBeforeFC:26,leadLegIncl:[59,59,57,56,54,53,53,51,49,47,45,43,42,40,38,36],pivotLegIncl:[-51,-54,-56,-58,-60,-62,-64,-64,-65,-65,-63,-61,-59,-57,-55,-56]},front:{trunkLat:[-16,-16,-12,-6,0,1,5,5,8,11,13,16,20,24,33,32],armAngleBR:27},mkh:{thighAboveHorizontal:16,leadKneeFlex:118},_note2:"leadLegIncl/pivotLegIncl\uFF1A\u5074\u65B9\u6620\u50CF\u3067\u306E\u9AA8\u76E4\u4E2D\u5FC3\u2192\u5404\u8DB3\u95A2\u7BC0\u306E\u7DDA\u306E\u925B\u76F4\u304B\u3089\u306E\u89D2\u5EA6\uFF08+\uFF1D\u672C\u5841\u65B9\u5411\uFF09\u3002\u8DDD\u96E2\u6BD4\uFF08strideOverLeg\uFF09\u306F\u811A\u306E2D\u9577\u306E\u63A8\u5B9A\u8AA4\u5DEE\u306E\u5F71\u97FF\u3092\u53D7\u3051\u308B\uFF08FC\u6642\u306E\u9AA8\u76E4\u2013\u8E0F\u307F\u8FBC\u307F\u8DB3\u95A2\u7BC0\u8DDD\u96E2\u304C\u811A\u9577\u3092\u7D0413%\u8D85\u3048\u3066\u304A\u308A\u3001\u811A\u9577\u304C\u904E\u5C0F\u8A55\u4FA1\u3055\u308C\u3066\u3044\u308B\uFF09\u305F\u3081\u91CD\u307F\u3092\u5C0F\u3055\u304F\u3057\u3066\u3044\u308B\u3002"};var Yr=180/Math.PI,Ve=n=>[n.x,n.y],Mh=n=>[-n.z,n.y],jr=(n,t)=>[n[0]-t[0],n[1]-t[1]],ka=(n,t,e)=>{let i=jr(n,t),s=jr(e,t);return 180-Math.acos((i[0]*s[0]+i[1]*s[1])/(Math.hypot(...i)*Math.hypot(...s)))*Yr},Sh=(n,t)=>[(n[0]+t[0])/2,(n[1]+t[1])/2],Zd=(n,t)=>{let e=Sh(t(n.hipL),t(n.hipR)),i=Sh(t(n.shL),t(n.shR));return Math.atan2(i[0]-e[0],i[1]-e[1])*Yr};function wh(n){let t=n.M.tBR,e=u=>n.poses[n.idx(u/100*t)].j,i={side:{leadKnee:[],pivotKnee:[],trunkTilt:[],leadLegIncl:[],pivotLegIncl:[]},front:{trunkLat:[]}},s=(u,d)=>{let f=Sh(Ve(u.hipL),Ve(u.hipR)),m=Ve(u[d]);return Math.atan2(m[0]-f[0],f[1]-m[1])*Yr};for(let u of tn.pct){let d=e(u);i.side.leadKnee.push(ka(Ve(d.hipL),Ve(d.kneeL),Ve(d.ankleL))),i.side.pivotKnee.push(ka(Ve(d.hipR),Ve(d.kneeR),Ve(d.ankleR))),i.side.trunkTilt.push(Zd(d,Ve)),i.front.trunkLat.push(Zd(d,Mh)),i.side.leadLegIncl.push(s(d,"ankleL")),i.side.pivotLegIncl.push(s(d,"ankleR"))}let r=e(0);i.side.elbowAtFC=ka(Ve(r.shR),Ve(r.elR),Ve(r.wrR));let o=u=>["L","R"].reduce((d,f)=>d+Math.hypot(...jr(Ve(u["hip"+f]),Ve(u["knee"+f])))+Math.hypot(...jr(Ve(u["knee"+f]),Ve(u["ankle"+f]))),0)/2;i.side.strideOverLeg=Math.abs(r.ankleL.x-r.ankleR.x)/o(r);let a=0;for(let u=n.ev.mkh;u<-40;u+=4){let d=n.poses[n.idx(u)].j;a=Math.max(a,ka(Ve(d.hipR),Ve(d.kneeR),Ve(d.ankleR)))}i.side.pivotKneeMaxBeforeFC=a;let l=e(100),c=jr(Mh(l.wrR),Mh(l.shR));i.front.armAngleBR=Math.atan2(c[1],-c[0])*Yr;let h=n.poses[n.idx(n.ev.mkh)].j;return i.mkh={thighAboveHorizontal:Math.atan2(h.kneeL.y-h.hipL.y,Math.hypot(h.kneeL.x-h.hipL.x,h.kneeL.z-h.hipL.z))*Yr,leadKneeFlex:n.meas[n.idx(n.ev.mkh)].kneeL},i.qcNG=n.qc.filter(u=>!u.ok).map(u=>u.id),i.warn=n.M.warn,i.slot=n.stat.slot,i.strideRatio=n.stat.strideRatio,i}var An={incl:4,leadKnee:6,pivotKnee:8,trunkTilt:6,trunkLat:6,elbowAtFC:15,strideOverLeg:.06,pivotKneeMaxBeforeFC:6,armAngleBR:5,thigh:8,mkhKnee:10},zv=60;function Eh(n){let t=0,e=(i,s,r)=>((i-s)/r)**2;return tn.pct.forEach((i,s)=>{i>=0&&i<=130&&(t+=e(n.side.leadKnee[s],tn.side.leadKnee[s],An.leadKnee),t+=e(n.side.trunkTilt[s],tn.side.trunkTilt[s],An.trunkTilt)),i>=-10&&i<=110&&(t+=e(n.side.pivotKnee[s],tn.side.pivotKnee[s],An.pivotKnee)),i>=0&&i<=110&&(t+=e(n.side.leadLegIncl[s],tn.side.leadLegIncl[s],An.incl)+e(n.side.pivotLegIncl[s],tn.side.pivotLegIncl[s],An.incl)),i>=zv&&i<=120&&(t+=e(n.front.trunkLat[s],tn.front.trunkLat[s],An.trunkLat))}),t+=e(n.side.elbowAtFC,tn.side.elbowAtFC,An.elbowAtFC)+e(n.side.strideOverLeg,tn.side.strideOverLeg,An.strideOverLeg)*.3,t+=e(n.side.pivotKneeMaxBeforeFC,tn.side.pivotKneeMaxBeforeFC,An.pivotKneeMaxBeforeFC)*.1,t+=e(n.front.armAngleBR,tn.front.armAngleBR,An.armAngleBR)*3,t+=e(n.mkh.thighAboveHorizontal,tn.mkh.thighAboveHorizontal,An.thigh)+e(n.mkh.leadKneeFlex,tn.mkh.leadKneeFlex,An.mkhKnee),(n.qcNG.length||n.warn.length)&&(t+=1e3),t}var le=Math.PI/180,Re=180/Math.PI,fe=(n,t,e)=>Math.max(t,Math.min(e,n)),Js=(n,t,e)=>n+(t-n)*e,Jd=n=>(n=fe(n,0,1),n*n*(3-2*n));function is(n){let t=[...n].sort((c,h)=>c[0]-h[0]),e=[],i=[];for(let[c,h]of t){if(e.length&&Math.abs(c-e[e.length-1])<1e-9){i[i.length-1]=h;continue}e.push(c),i.push(h)}let s=e.length;if(s===0)return()=>0;if(s===1)return()=>i[0];let r=[],o=[];for(let c=0;c<s-1;c++)r[c]=e[c+1]-e[c],o[c]=(i[c+1]-i[c])/r[c];let a=new Array(s).fill(0);for(let c=1;c<s-1;c++)if(o[c-1]*o[c]<=0)a[c]=0;else{let h=2*r[c]+r[c-1],u=r[c]+2*r[c-1];a[c]=(h+u)/(h/o[c-1]+u/o[c])}let l=c=>{if(c<=e[0])return i[0];if(c>=e[s-1])return i[s-1];let h=0,u=s-1;for(;u-h>1;){let g=h+u>>1;e[g]>c?u=g:h=g}let d=r[h],f=(c-e[h])/d,m=f*f,_=m*f;return(2*_-3*m+1)*i[h]+(_-2*m+f)*d*a[h]+(-2*_+3*m)*i[h+1]+(_-m)*d*a[h+1]};return l.keys=e.map((c,h)=>[c,i[h]]),l}function Ks(n,t,e,i){let s=e/1e3,r=i<0?-1:1;i=Math.abs(i);let o=Math.max(2,t-n),a=2*i/s-o,l=null;a<4&&(a=4,s=2*i/(o+a),l="peak");let c=t+a,h=s*o/2,u=d=>{let f;if(d<=n)f=0;else if(d<t){let m=(d-n)/o;f=s*o*(m/2-Math.sin(Math.PI*m)/(2*Math.PI))}else if(d<c){let m=(d-t)/a;f=h+s*a*(m/2+Math.sin(Math.PI*m)/(2*Math.PI))}else f=i;return r*f};return u.te=c,u.tp=n+o,u.vp=s*1e3,u.warn=l,u}var Th=n=>Math.abs(n)>=1?0:Math.cos(Math.PI*n/2)**2;var Ft=(n,t=1)=>Number.isFinite(n)?n.toFixed(t):"\u2014";var jt=D,za=He,tr=-.254,ss=18.44,Hv=new jt(0,1,0);function er(n,t){let e=n<=.1524?0:-(n-.1524)/12,i=fe(n,-.61,.1524),s=fe(t,-.76,.76),r=Math.hypot(n<.1524?n-i:0,t-s);return e=Math.min(e,tr*Jd(r/1.9)),Math.max(tr,e)}var Vv=()=>0,Qd=n=>n==="mound"?er:Vv,tf=n=>n==="mound"?tr:0,Rh=(n,t,e,i)=>new za().setFromAxisAngle(new jt(n,t,e),i*le),Qs=n=>Rh(1,0,0,n),zn=n=>Rh(0,1,0,n),Zr=n=>Rh(0,0,1,n),Ha=(n,t,e)=>new za().setFromEuler(new Qe(n*le,t*le,e*le,"YZX")),Ce=(n,t,e)=>e.clone().applyQuaternion(t).add(n);function Ah(n,t){let e=n.clone().normalize(),i=t.clone().sub(e.clone().multiplyScalar(t.dot(e)));i.lengthSq()<1e-10&&i.set(0,0,1).sub(e.clone().multiplyScalar(e.z)),i.normalize();let s=new jt().crossVectors(e,i);return new za().setFromRotationMatrix(new oe().makeBasis(s,e,i))}function Jr(n,t,e,i,s){let r=n[t+".x"](e),o=n[t+".z"](e),a=Math.max(0,n[t+".hy"](e)),l=n[t+".yaw"](e),c=n[t+".pitch"](e),h=zn(l),u=h.clone().multiply(Qs(c)),d=-i.ankleH,f=s(r,o),m=Ce(new jt(r,f,o),h,new jt(0,0,i.mtp)),_=Ce(m,u,new jt(0,-d,-i.mtp));_.y+=a;let g=a<.02?fe(c,0,65):fe(c*.35,-10,30),p=u.clone().multiply(Qs(-g)),y=()=>{let R=Ce(_,u,new jt(0,d,-i.heel)),T=Ce(_,u,new jt(0,d,i.mtp)),P=Ce(_,u,new jt(0,d*.45,i.mtp)),I=Ce(P,p,new jt(0,d*.55,i.toe-i.mtp));return{heel:R,mtp:T,mtpJ:P,toe:I}},S=y(),v=0;for(let R of["heel","mtp","toe"])v=Math.max(v,s(S[R].x,S[R].z)-S[R].y);return v>0&&(_.y+=v,S=y()),{ankle:_,q:u,toeQ:p,yaw:l,pitch:c,hy:a,contact:a<=.002,...S}}function Kd(n,t,e,i,s){let r=t.clone().sub(n),o=r.length(),a=e+i-1e-5,l=Math.abs(e-i)+1e-4,c=o;o=fe(o,l,a);let h=r.normalize(),u=fe((e*e+o*o-i*i)/(2*e*o),-1,1),d=s.clone().sub(h.clone().multiplyScalar(s.dot(h)));d.lengthSq()<1e-10&&d.set(0,0,1),d.normalize();let f=n.clone().add(h.clone().multiplyScalar(e*u)).add(d.multiplyScalar(e*Math.sqrt(1-u*u))),m=n.clone().add(h.clone().multiplyScalar(o));return{M:f,W:m,over:c>a+1e-6?c-a:0}}var ef=(n,t)=>Math.sqrt(n.L1**2+n.L2**2+2*n.L1*n.L2*Math.cos(t*le));function Gv(n,t,e,i){return n==="R"?zn(t).multiply(Zr(-e)).multiply(zn(-i)):zn(-t).multiply(Zr(e)).multiply(zn(i))}function fn(n,t){let{A:e,C:i}=n,s=n.gfn,r={t,seg:{},j:{},flag:{}},o=(G,N,Q)=>{r.seg[G]={p:N.clone(),q:Q.clone()}},a=r.j,l=new jt(i["pelvis.x"](t),i["pelvis.y"](t),i["pelvis.z"](t)),c=Ha(i["pelvis.tilt"](t),i["pelvis.open"](t),i["pelvis.obl"](t));o("pelvis",l,c),a.pelvis=l.clone(),a.hipL=Ce(l,c,new jt(e.hjc/2,0,0)),a.hipR=Ce(l,c,new jt(-e.hjc/2,0,0));let h=Ce(l,c,new jt(0,e.pelvisToL5,-.02)),u=i["trunk.fwd"](t),d=i["trunk.lat"](t),f=i["trunk.open"](t),m=new jt(Math.tan(fe(u,-80,80)*le),1,-Math.tan(fe(d,-80,80)*le)).normalize(),_=new za().setFromUnitVectors(Hv,m).multiply(zn(f)),g=c.clone().slerp(_,.5),p=Ce(h,g,new jt(0,e.Ll,0));o("lumbar",h,g),o("thorax",p,_),a.L5=h,a.T12=p;let y=Ce(p,_,new jt(0,e.Lth+.03,-.035));a.C7=y;let S=new jt(ss,n.field+.8,0),v=y.clone().add(new jt(0,.15,0)),R=S.clone().sub(v).normalize().applyQuaternion(_.clone().invert()),T=fe(Math.atan2(R.x,R.z)/le,-85,85),P=fe(Math.asin(fe(-R.y,-1,1))/le+0,-35,40),I=_.clone().multiply(zn(T)).multiply(Qs(P)),M=_.clone().slerp(I,.5),b=Ce(y,M,new jt(0,e.Ln,0));o("neck",y,M),o("head",b,I),a.head=Ce(b,I,new jt(0,e.headR*.95,.01));let C=i["hands.w"](t);for(let G of["R","L"]){let N=G==="R"?-1:1,Q=G==="R"?"rArm":"lArm",lt=i[Q+".scapPro"](t),xt=i[Q+".scapUp"](t),Ot=i[Q+".scapTilt"](t),Zt=Ce(p,_,new jt(N*.02,e.Lth-.025,.05)),j=zn(-N*lt).multiply(Zr(N*xt*.3)),rt=Ce(Zt,_.clone().multiply(j),new jt(N*(e.ghHalf-.02),-.005,-.06));o("scap"+G,rt,_.clone().multiply(zn(-N*lt)).multiply(Zr(N*xt)).multiply(Qs(-Ot))),a["sh"+G]=rt;let wt=_.clone().multiply(Gv(G,i[Q+".hz"](t),i[Q+".abd"](t),i[Q+".er"](t))),ot=i[Q+".elbow"](t);if(C>.001){let At=new jt(i["hands.tx"](t),i["hands.ty"](t),i["hands.tz"](t)),st=G==="R"?new jt(-.03,-.01,-.025):new jt(.05,-.025,.005),gt=Ce(p,_,At.add(st)),ht=new jt(N*.8,-1,-.35).applyQuaternion(_),Rt=Kd(rt,gt,e.Lu,e.Lf,ht),vt=Ah(rt.clone().sub(Rt.M),Rt.W.clone().sub(Rt.M)),A=180-rt.clone().sub(Rt.M).angleTo(Rt.W.clone().sub(Rt.M))/le;wt=wt.slerp(vt,C),ot=ot+(A-ot)*C}let Ct=Ce(rt,wt,new jt(0,-e.Lu,0)),Nt=i[Q+".pron"](t),Dt=i[Q+".wflex"](t),Gt=i[Q+".wdev"](t),K=wt.clone().multiply(Qs(-ot)).multiply(zn(-N*(Nt+90))),it=Ce(Ct,K,new jt(0,-e.Lf,0)),L=K.clone().multiply(Qs(-Dt)).multiply(Zr(N*Gt));o("hum"+G,rt,wt),o("fa"+G,Ct,K),o("hand"+G,it,L),a["el"+G]=Ct,a["wr"+G]=it,a["hand"+G]=Ce(it,L,new jt(0,-.3*e.Lh,0)),r["grip"+G]=i[Q+".grip"]?i[Q+".grip"](t):1}let k=new jt(0,-.52*e.Lh,.038);if(a.ballInHand=Ce(a.wrR,r.seg.handR.q,k),n.release&&t>n.tBR){let G=(t-n.tBR)/1e3,N=n.release;a.ball=N.p.clone().add(N.v.clone().multiplyScalar(G)).add(new jt(0,-4.905*G*G,0)),a.ball.y<n.field+e.ballR&&(a.ball.y=n.field+e.ballR),r.flag.released=!0}else a.ball=a.ballInHand.clone();a.glove=Ce(a.wrL,r.seg.handL.q,new jt(0,-.075,.035));let z={R:"piv",L:"str"};for(let G of["R","L"]){let N=Jr(i,z[G],t,e,s),Q=a["hip"+G],lt=N.ankle.clone(),xt=e.L1+e.L2-2e-4,Ot=0,Zt=lt.clone().sub(Q);if(Zt.length()>xt){let Gt=new jt;if(G==="R"){let it=new jt(Q.x-lt.x,0,Q.z-lt.z),L=it.length(),At=lt.y-Q.y,st=Math.hypot(Zt.x,Zt.z),gt=Math.sqrt(Math.max(0,xt*xt-At*At));L>1e-6&&(Ot=Math.max(0,st-gt),Gt.add(it.divideScalar(L).multiplyScalar(Ot)))}let K=lt.clone().add(Gt).sub(Q);if(K.length()>xt){let it=K.length()-xt;Gt.add(K.normalize().multiplyScalar(-it)),Ot+=it}lt.add(Gt);for(let it of["heel","mtp","mtpJ","toe"])N[it].add(Gt)}r.flag["drag"+G]=Ot;let j=i[z[G]+".swivel"](t),rt=new jt(0,0,1).applyQuaternion(zn(N.yaw)),ot=new jt(0,0,1).applyQuaternion(c).multiplyScalar(.55).add(rt.multiplyScalar(.45)).add(new jt(0,.15,0)).normalize(),Ct=lt.clone().sub(Q).normalize();ot.applyAxisAngle(Ct,(G==="R"?-1:1)*j*le);let Nt=Kd(Q,lt,e.L1,e.L2,ot),Dt=Nt.M;o("thigh"+G,Q,Ah(Q.clone().sub(Dt),ot)),o("shank"+G,Dt,Ah(Dt.clone().sub(lt),ot)),o("foot"+G,lt,N.q),o("toe"+G,N.mtpJ,N.toeQ),a["knee"+G]=Dt,a["ankle"+G]=lt,a["heel"+G]=N.heel,a["mtp"+G]=N.mtp,a["toe"+G]=N.toe,r.flag["contact"+G]=N.contact,r.flag["over"+G]=Nt.over}let B=n.massTable,Y=new jt,V=(G,N)=>Y.add(N.clone().multiplyScalar(G));V(B.head,a.head),V(B.thorax,Ce(p,_,new jt(0,.5*e.Lth,0))),V(B.abdomen,Ce(h,g,new jt(0,.5*e.Ll,0))),V(B.pelvis,Ce(l,c,new jt(0,.03,0)));for(let G of["R","L"])V(B.upperArm,a["sh"+G].clone().lerp(a["el"+G],.436)),V(B.forearm,a["el"+G].clone().lerp(a["wr"+G],.43)),V(B.hand,a["hand"+G]),V(B.thigh,a["hip"+G].clone().lerp(a["knee"+G],.433)),V(B.shank,a["knee"+G].clone().lerp(a["ankle"+G],.433)),V(B.foot,a["heel"+G].clone().lerp(a["toe"+G],.45).add(new jt(0,e.ankleH*.5,0)));return a.com=Y.divideScalar(B.total),r}var Kr=D,Vt=n=>is(n.filter(t=>Number.isFinite(t[0])&&Number.isFinite(t[1])));function Ch(n,t=null){let e=Yd(n.body),i=Qd(n.env),s=tf(n.env),r=[],o=e.H,a=n.tStart,l=n.tLift,c=n.tMKH,h=n.tHS,u=n.tBR,d=n.tMER,f=u+n.followMs,m=h+.38*(0-h),_=h+.72*(0-h),g=n.style==="windup",p=n.style==="quick",y={},S=.05,v=0,R=n.pivotDrag??1,T=n.strideRatio/100*o,P=n.strideLateral/100,I=S+Math.sqrt(Math.max(.01,T*T-P*P)),M=v+P,b=90-n.footAngle,C=u+Math.min(450,n.followMs*.75),k=I-.05,z=M-.55;y["piv.x"]=Vt([[a,g?-.03:S],[a+(g?380:0),S],[n.tFC??0,S],[40,S],[u,S+.28*R],[u+60,S+.42*R],[u+220,Js(S,k,.6)],[C,k],[f,k]]),y["piv.z"]=Vt([[a,v],[40,v],[u,v-.03],[u+220,Js(v,z,.6)],[C,z],[f,z]]),y["piv.hy"]=Vt(g?[[a,0],[a+120,0],[a+230,.035],[a+360,0],[u+40,0],[u+230,.28],[C-60,.03],[C,0],[f,0]]:[[a,0],[u+40,0],[u+230,.28],[C-60,.03],[C,0],[f,0]]),y["piv.yaw"]=Vt([[a,g?90:0],[a+(g?360:0),0],[-40,0],[0,15],[u,65],[u+200,95],[C,100],[f,100]]),y["piv.pitch"]=Vt([[a,0],[-90,0],[0,28],[60,50],[u,62],[u+150,35],[C-30,5],[C,0],[f,0]]),y["piv.swivel"]=Vt([[a,0],[f,0]]);let B=.4*n.legLift*(o/1.8),Y=g?0:.5,V=g?-.27:0,G=g?90:0,N=[];N.push({t:a,x:Y,z:V,hy:0,yaw:G,p:0}),g&&(N.push({t:a+160,x:-.15,z:-.24,hy:.06,yaw:70,p:10}),N.push({t:a+330,x:-.32,z:-.2,hy:0,yaw:45,p:20})),N.push({t:l,x:g?-.32:Y,z:g?-.2:V,hy:0,yaw:g?45:G,p:g?20:0}),N.push({t:c,x:p?.36:.16,z:.12,hy:B,yaw:18,p:35*Math.min(1,n.legLift)}),N.push({t:c*.5,x:p?.6:.48,z:.1,hy:B*.72,yaw:40,p:15}),N.push({t:-120,x:I-.28,z:M*.8,hy:.1,yaw:68,p:-4}),N.push({t:-30,x:I-.03,z:M,hy:.018,yaw:b,p:-8}),N.push({t:0,x:I,z:M,hy:0,yaw:b,p:0}),N.push({t:f,x:I,z:M,hy:0,yaw:b,p:0}),y["str.x"]=Vt(N.map(dt=>[dt.t,dt.x])),y["str.z"]=Vt(N.map(dt=>[dt.t,dt.z])),y["str.hy"]=Vt(N.map(dt=>[dt.t,dt.hy])),y["str.yaw"]=Vt(N.map(dt=>[dt.t,dt.yaw])),y["str.pitch"]=Vt(N.map(dt=>[dt.t,dt.p])),y["str.swivel"]=Vt([[a,0],[c,-8],[0,0],[f,0]]);let Q=Ks(n.tPS,n.tPP,n.pelvisVp,n.pelvisFinal-n.pelvisCoil);Q.warn&&r.push("\u9AA8\u76E4\uFF1A\u6307\u5B9A\u306E\u30D4\u30FC\u30AF\u89D2\u901F\u5EA6\u30FB\u6642\u523B\u306E\u7D44\u307F\u5408\u308F\u305B\u3067\u306F\u56DE\u65CB\u91CF\u304C\u4E0D\u8DB3\u3059\u308B\u305F\u3081\u3001\u30D4\u30FC\u30AF\u89D2\u901F\u5EA6\u3092\u81EA\u52D5\u3067\u4E0B\u3052\u307E\u3057\u305F\u3002");let lt=Vt(g?[[a,90],[a+450,60],[a+800,0],[c,n.pelvisCoil],[n.tPS,n.pelvisCoil]]:[[a,0],[c,n.pelvisCoil],[n.tPS,n.pelvisCoil]]);y["pelvis.open"]=dt=>dt<n.tPS?lt(dt):n.pelvisCoil+Q(dt);let xt=Ks(n.tTS,n.tTP,n.trunkVp,n.trunkFinal-n.trunkCoil);xt.warn&&r.push("\u80F8\u90ED\uFF1A\u6307\u5B9A\u306E\u30D4\u30FC\u30AF\u89D2\u901F\u5EA6\u30FB\u6642\u523B\u306E\u7D44\u307F\u5408\u308F\u305B\u3067\u306F\u56DE\u65CB\u91CF\u304C\u4E0D\u8DB3\u3059\u308B\u305F\u3081\u3001\u30D4\u30FC\u30AF\u89D2\u901F\u5EA6\u3092\u81EA\u52D5\u3067\u4E0B\u3052\u307E\u3057\u305F\u3002");let Ot=Vt(g?[[a,90],[a+450,60],[a+800,0],[c,n.trunkCoil],[n.tTS,n.trunkCoil]]:[[a,0],[c,n.trunkCoil],[n.tTS,n.trunkCoil]]);y["trunk.open"]=dt=>dt<n.tTS?Ot(dt):n.trunkCoil+xt(dt),y["pelvis.tilt"]=Vt([[a,8],[c,6],[0,12],[u,22],[f,30]]),y["pelvis.obl"]=Vt([[a,0],[c,5],[0,-2],[u,6],[f,4]]);let Zt=n.fwdBR+n.releaseFwd*.25;y["trunk.fwd"]=Vt([[a,4],[c,-3],[c*.4,-4],[0,n.fwdFC],[d,(n.fwdFC+Zt)/2+4],[u,Zt],[u+90,Zt+12],[f,Zt+16]]),y["trunk.lat"]=Vt([[a,0],[c,1],[0,n.latFC],[d,n.latBR*.75],[u,n.latBR],[u+100,n.latBR*.8],[f,n.latBR*.45]]);let j=n.takeback,rt=n.armCircle;y["rArm.abd"]=Vt([[a,25],[h,30],[m,45+10*j],[_,80],[0,n.abdFC],[d,n.abdBR],[u,n.abdBR],[u+60,n.abdBR+2],[f,62]]),y["rArm.hz"]=Vt([[a,50],[h,32],[m,-30*j],[_,-38*j],[0,n.hzFC],[d,0],[u,n.hzBR],[u+60,32],[f,82]]);let wt=Vt([[a,45],[h,25],[m,-20*j],[_,10],[0,n.erFC],[d-50,n.erFC+.62*(n.MER-n.erFC)],[d,n.MER],[d+30,n.MER-30]]),ot=Math.max(5,u+5-d),Ct=n.irVp/1e3*(ot+n.irFall)/2,Nt=Ks(d,d+ot,n.irVp,Ct),Dt=Ks(d+20,u+15,600,12),Gt=Math.max(Nt.te,Dt.te),K=n.MER-Ct-12,it=Vt([[Gt-12,K+6],[Gt,K],[f,30]]);y["rArm.er"]=dt=>dt<=d?wt(dt):dt<=Gt?n.MER-Nt(dt)-Dt(dt):it(dt);let L=n.elbowFC,At=Vt([[a,100],[h,85],[m,25+(1-rt)*40],[_,70],[0,L],[n.tES,L+4],[n.tES+20,L]]),st=L+4,gt=Ks(n.tES,n.tEP,n.elbowVp,st-n.elbowEnd);gt.warn&&r.push("\u8098\uFF1A\u6307\u5B9A\u306E\u30D4\u30FC\u30AF\u89D2\u901F\u5EA6\u3068\u30BF\u30A4\u30DF\u30F3\u30B0\u3067\u306F\u4F38\u5C55\u91CF\u304C\u4E0D\u8DB3\u3059\u308B\u305F\u3081\u3001\u30D4\u30FC\u30AF\u89D2\u901F\u5EA6\u3092\u81EA\u52D5\u3067\u4E0B\u3052\u307E\u3057\u305F\u3002");let ht=Vt([[gt.te,n.elbowEnd],[gt.te+15,n.elbowEnd+.5],[f,35]]);y["rArm.elbow"]=dt=>dt<=n.tES?At(dt):dt<=gt.te?st-gt(dt):ht(dt),y["rArm.pron"]=Vt([[a,0],[h,10],[m,60*j],[_,20],[0,-10],[d,-15],[u,n.pronBR],[u+60,65],[f,55]]),y["rArm.wflex"]=Vt([[a,0],[m,10],[0,-20],[d,-45],[u,0],[u+40,22],[f,20]]),y["rArm.wdev"]=Vt([[a,0],[d,-5],[u,5],[f,0]]),y["rArm.scapPro"]=Vt([[a,5],[_,-15],[0,-20],[d,-14],[u,6],[u+80,20],[f,15]]),y["rArm.scapUp"]=Vt([[a,5],[_,25],[0,30],[d,40],[u,45],[f,20]]),y["rArm.scapTilt"]=Vt([[a,0],[d,-10],[u,0],[f,5]]),y["rArm.grip"]=Vt([[a,1],[u,1],[u+45,.25],[f,.3]]);let Rt=n.gloveTuck;y["lArm.abd"]=Vt([[a,25],[h,35],[m,70],[_,85],[0,85],[d,72],[u,60],[f,42]]),y["lArm.hz"]=Vt([[a,50],[h,30],[m,6],[_,0],[0,4],[d,22+8*Rt],[u,30+25*Rt],[f,40+25*Rt]]),y["lArm.er"]=Vt([[a,30],[m,-30],[0,-40],[d,-15],[u,5],[f,15]]),y["lArm.elbow"]=Vt([[a,100],[h,80],[m,50],[0,45],[d,70+10*Rt],[u,85+20*Rt],[f,95+20*Rt]]),y["lArm.pron"]=Vt([[a,0],[0,40],[u,0],[f,0]]),y["lArm.wflex"]=Vt([[a,0],[f,0]]),y["lArm.wdev"]=Vt([[a,0],[f,0]]),y["lArm.scapPro"]=Vt([[a,5],[0,12],[u,-12],[f,-8]]),y["lArm.scapUp"]=Vt([[a,5],[0,25],[u,15],[f,10]]),y["lArm.scapTilt"]=Vt([[a,0],[f,0]]);let vt=.42*e.Lth,A=.22;y["hands.w"]=Vt([[a,1],[h-30,1],[h+90,0],[f,0]]),y["hands.tx"]=Vt([[a,0],[f,0]]),y["hands.ty"]=Vt(g?[[a,vt],[a+400,e.Lth+.32],[l+100,e.Lth+.3],[c-40,vt],[f,vt]]:[[a,vt],[f,vt]]),y["hands.tz"]=Vt(g?[[a,A],[a+400,.17],[l+100,.17],[c-40,A],[f,A]]:[[a,A],[f,A]]);let w={A:e,C:y,gfn:i,field:s},H={R:"piv",L:"str"},$=(dt,re,he,me,ke)=>{let Me=Ha(y["pelvis.tilt"](dt),y["pelvis.open"](dt),y["pelvis.obl"](dt)),Be=new Kr((me==="L"?1:-1)*e.hjc/2,0,0).applyQuaternion(Me),gn=Jr(y,H[me],dt,e,i),je=Math.hypot(re+Be.x-gn.ankle.x,he+Be.z-gn.ankle.z),E=ef(e,ke);return je>=E?{y:gn.ankle.y-Be.y+.05,ok:!1,back:null}:{y:gn.ankle.y-Be.y+Math.sqrt(E*E-je*je),ok:!0}},et=(dt,re,he,me)=>{let ke=Ha(y["pelvis.tilt"](dt),y["pelvis.open"](dt),y["pelvis.obl"](dt)),Me=new Kr(-e.hjc/2,0,0).applyQuaternion(ke),Be=Jr(y,"piv",dt,e,i);return new Kr(re+Me.x,he+Me.y,me+Me.z).distanceTo(Be.ankle)},J=(dt,re,he,me)=>Math.min($(dt,re,he,"R",me).y,$(dt,re,he,"L",me).y),yt=[],pt=(dt,re)=>Jr(y,H[dt],re,e,i).ankle,ut=pt("R",a),Qt=pt("L",a);{let dt=(ut.x+Qt.x)/2,re=(ut.z+Qt.z)/2;if(yt.push([a,dt,J(a,dt,re,8),re]),g){let he=(ut.x-.2)/2+.02;yt.push([a+330,he,J(a+330,he,-.1,18),-.1]),yt.push([l,ut.x-.04,J(l,ut.x-.04,-.03,16),-.03])}else yt.push([l,ut.x+.1,J(l,ut.x+.1,0,9),0])}yt.push([c,ut.x+.03,$(c,ut.x+.03,.02,"R",14).y,.02]);let at=c*.5,Et=c*.2;yt.push([at,ut.x+.24,$(at,ut.x+.24,.02,"R",n.pivotSink).y,.02]),yt.push([Et,ut.x+.5,$(Et,ut.x+.5,M*.2,"R",n.pivotSink*.8).y,M*.2]);let Bt=pt("L",0),kt=M*.4,Tt=n.pelvisShift/100,te=.45,Yt=!0,pe=dt=>{let re=Bt.x-dt-Tt,he=$(0,re,kt,"L",n.kneeFC);return{x:re,y:he.y,ok:he.ok,reach:et(0,re,he.y,kt)}},U=.985*(e.L1+e.L2),ft=pe(te);if(ft.reach>U){let dt=te,re=.95;if(pe(re).reach>U)te=re,Yt=!1;else{for(let he=0;he<30;he++){let me=(dt+re)/2;pe(me).reach>U?dt=me:re=me}te=re}ft=pe(te)}Yt||r.push("\u30B9\u30C6\u30C3\u30D7\u9577\u306B\u5BFE\u3057\u3066\u8EF8\u811A\u304C\u5C4A\u304B\u306A\u3044\u305F\u3081\u3001\u63A5\u5730\u6642\u306B\u8EF8\u8DB3\u304C\u524D\u65B9\u3078\u5F15\u304D\u305A\u3089\u308C\u307E\u3059\uFF08\u5230\u9054\u4E0D\u53EF\u80FD\u306A\u59FF\u52E2\u306E\u8B66\u544A\uFF09\u3002"),ft.ok||r.push("\u8E0F\u307F\u8FBC\u307F\u811A\uFF1A\u6307\u5B9A\u3057\u305F\u819D\u89D2\u5EA6\u3067\u306F\u9AA8\u76E4\u4F4D\u7F6E\u3092\u6C7A\u5B9A\u3067\u304D\u307E\u305B\u3093\u3002"),yt.push([0,ft.x,ft.y,kt]);let q=Bt.x-.3-Tt-n.releaseFwd/100,tt=Js(ft.x,q,.35),Mt=$(n.tKE,tt,Js(kt,M*.6,.35),"L",n.kneeFC+3);yt.push([n.tKE,tt,Mt.y,Js(kt,M*.6,.35)]);let bt=$(u,q,M*.6,"L",n.kneeBR);bt.ok||r.push("\u30EA\u30EA\u30FC\u30B9\u6642\uFF1A\u6307\u5B9A\u3057\u305F\u819D\u89D2\u5EA6\u3068\u9AA8\u76E4\u4F4D\u7F6E\u306E\u7D44\u307F\u5408\u308F\u305B\u304C\u5230\u9054\u4E0D\u53EF\u80FD\u3067\u3059\u3002"),yt.push([u,q,bt.y,M*.6]);let qt=Bt.x-.06,we=M-.22;yt.push([f,qt,$(f,qt,we,"L",38).y,we]),y["pelvis.x"]=Vt(yt.map(dt=>[dt[0],dt[1]])),y["pelvis.y"]=Vt(yt.map(dt=>[dt[0],dt[2]])),y["pelvis.z"]=Vt(yt.map(dt=>[dt[0],dt[3]]));{let dt=[["trunk.fwd",0,n.fwdFC,"fwd"],["trunk.lat",0,n.latFC,"lat"],["trunk.fwd",u,Zt,"fwd"],["trunk.lat",u,n.latBR,"lat"]],re=dt.map(()=>0),he={fwd:y["trunk.fwd"],lat:y["trunk.lat"]},me=Me=>Be=>{let gn=he[Me](Be);return dt.forEach((je,E)=>{je[3]===Me&&(gn+=re[E]*Th((Be-je[1])/110))}),gn};y["trunk.fwd"]=me("fwd"),y["trunk.lat"]=me("lat");let ke={A:e,C:y,gfn:i,field:s,tBR:u,massTable:{...bn,total:1}};for(let Me=0;Me<4;Me++)dt.forEach((Be,gn)=>{let je=fn(ke,Be[1]).j,E=je.hipR.clone().add(je.hipL).multiplyScalar(.5),F=je.shR.clone().add(je.shL).multiplyScalar(.5),W=F.sub(E),X=Be[3]==="fwd"?Math.atan2(W.x,W.y)/le:Math.atan2(-W.z,W.y)/le;re[gn]+=Be[2]-X})}if(t)for(let[dt,re]of Object.entries(t)){let he=re.map(ke=>ke[0]),me=re.map(ke=>ke[1]);y[dt]=ke=>{if(ke<=he[0])return me[0];if(ke>=he[he.length-1])return me[me.length-1];let Me=0,Be=he.length-1;for(;Be-Me>1;){let je=Me+Be>>1;he[je]>ke?Be=je:Me=je}let gn=(ke-he[Me])/(he[Be]-he[Me]);return me[Me]+(me[Be]-me[Me])*gn}}let Ge={...y};for(let dt of Object.keys(y)){let re=(n.edits||[]).filter(me=>me.ch===dt);if(!re.length)continue;let he=Ge[dt];y[dt]=me=>{let ke=he(me);for(let Me of re)ke+=Me.d*Th((me-Me.t)/Me.w);return ke}}let ce={...bn,total:0};ce.total=bn.head+bn.thorax+bn.abdomen+bn.pelvis+2*(bn.upperArm+bn.forearm+bn.hand+bn.thigh+bn.shank+bn.foot);let sn={P:n,A:e,C:y,base:Ge,gfn:i,field:s,env:n.env,tStart:a,tEnd:f,tBR:u,tFC:0,tMKHdef:c,tHSdef:h,warn:r,massTable:ce,legs:H,sx:I,sz:M,pivX:S,pivZ:v,stride:T,lateral:P};sn.release=null;let mn=fn(sn,u).j.ballInHand,ar=new Kr(ss,s+.75,0),lr=38.9,Qn=ar.distanceTo(mn),Fi=Qn/lr,po=ar.clone().sub(mn).add(new Kr(0,4.905*Fi*Fi,0)).divideScalar(Fi);return sn.release={p:mn,v:po,speedAssumed:lr},sn}function nf(n,t,e,i,s,r,o,a=5){let l=n.edits.filter(g=>!(g.ch===t&&Math.abs(g.t-e)<1)),c=n.edits.find(g=>g.ch===t&&Math.abs(g.t-e)<1),h=c?c.d:0,u=g=>{n.edits=[...l,{ch:t,t:e,d:g,w:i}];let p=o();return s(fn(p,e))-r},d=h+a,f=u(h),m=u(d);for(let g=0;g<12&&Math.abs(m)>.05;g++){let p=m-f;if(Math.abs(p)<1e-9)break;let y=d-m*(d-h)/p;y=fe(y,d-24*a,d+24*a),h=d,f=m,d=y,m=u(d)}let _=Math.abs(m)<.5;return _?n.edits=[...l,{ch:t,t:e,d,w:i}].filter(g=>Math.abs(g.d)>1e-6):(n.edits=c?[...l,c]:l,o()),_}var Hn=D,Qr=He,Dh=new Hn(0,1,0),en=2,Ga=1e3/en,Ph=(n,t)=>n.angleTo(t)*Re,Lh=n=>2*Math.atan2(n.y,n.w)*Re,Va=n=>((n+180)%360+360)%360-180,sf=n=>{let t=new Hn().crossVectors(Dh,n);return Math.atan2(t.x,t.z)*Re};function ir(n,t){let e=n.seg,i=n.j,s={},r=e.pelvis.q,o=e.thorax.q;s.pelvisOpen=sf(i.hipR.clone().sub(i.hipL)),s.trunkOpen=sf(new Hn(-1,0,0).applyQuaternion(o)),s.sep=s.pelvisOpen-s.trunkOpen;let a=i.hipR.clone().add(i.hipL).multiplyScalar(.5),c=i.shR.clone().add(i.shL).multiplyScalar(.5).clone().sub(a);s.trunkFwd=Math.atan2(c.x,c.y)*Re,s.trunkLat=Math.atan2(-c.z,c.y)*Re;let h=new Qe().setFromQuaternion(r,"YZX");s.pelvisTilt=h.x*Re,s.pelvisObl=h.z*Re;let u=r.clone().invert().multiply(o);s.trunkRel=new Qe().setFromQuaternion(u,"YZX").y*Re;for(let m of["R","L"]){let _=m==="R"?-1:1,g=o.clone().invert().multiply(e["hum"+m].q),p=new Hn(0,-1,0).applyQuaternion(g),y=Math.acos(fe(-p.y,-1,1))*Re,S=m==="R"?Math.atan2(p.z,-p.x)*Re:Math.atan2(p.z,p.x)*Re,R=(m==="R"?new Qr().setFromAxisAngle(Dh,S*le).multiply(new Qr().setFromAxisAngle(new Hn(0,0,1),-y*le)):new Qr().setFromAxisAngle(Dh,-S*le).multiply(new Qr().setFromAxisAngle(new Hn(0,0,1),y*le))).invert().multiply(g),T=Va(m==="R"?-Lh(R):Lh(R));T<-100&&(T+=360),s["abd"+m]=y,s["hz"+m]=S,s["er"+m]=T,s["shFlex"+m]=Math.asin(Math.max(-1,Math.min(1,p.clone().normalize().z)))*Re,s["elbow"+m]=Ph(i["el"+m].clone().sub(i["sh"+m]),i["wr"+m].clone().sub(i["el"+m]));let P=new Qr().setFromAxisAngle(new Hn(1,0,0),-s["elbow"+m]*le),I=e["hum"+m].q.clone().multiply(P).invert().multiply(e["fa"+m].q),M=Va(Lh(I));s["pron"+m]=Va(m==="R"?M-90:-M-90);let b=new Qe().setFromQuaternion(e["fa"+m].q.clone().invert().multiply(e["hand"+m].q),"XZY");s["wflex"+m]=-b.x*Re,s["wdev"+m]=_*b.z*Re;let C=new Qe().setFromQuaternion(r.clone().invert().multiply(e["thigh"+m].q),"XZY");s["hipFlex"+m]=-C.x*Re,s["hipAbd"+m]=(m==="R"?-1:1)*C.z*Re,s["hipRot"+m]=(m==="R"?1:-1)*C.y*Re,s["knee"+m]=Ph(i["knee"+m].clone().sub(i["hip"+m]),i["ankle"+m].clone().sub(i["knee"+m]));let k=new Hn(0,0,1).applyQuaternion(e["foot"+m].q);s["ankle"+m]=Ph(i["ankle"+m].clone().sub(i["knee"+m]),k)-90,s["footDir"+m]=Math.atan2(k.z,k.x)*Re}let d=i.glove.clone().sub(e.thorax.p).applyQuaternion(o.clone().invert());s.gloveX=d.x*100,s.gloveY=d.y*100,s.gloveZ=d.z*100;let f=i.ballInHand.clone().sub(i.shR);return s.slot=Math.atan2(f.y,Math.abs(f.z))*Re,s.com=i.com.clone(),s.ankleDist=i.ankleL.clone().sub(i.ankleR).setY(0).length()*100,s}var Wv=n=>{for(let t=1;t<n.length;t++){let e=n[t]-n[t-1];for(;e>180;)n[t]-=360,e-=360;for(;e<-180;)n[t]+=360,e+=360}return n},Ih=n=>n.map((t,e)=>{let i=n[Math.max(0,e-1)],s=n[Math.min(n.length-1,e+1)],r=(Math.min(n.length-1,e+1)-Math.max(0,e-1))*en;return(s-i)/r*1e3}),Uh=[{id:"start",no:1,jp:"\u6295\u7403\u52D5\u4F5C\u958B\u59CB",en:"Start",ab:"Start"},{id:"mkh",no:2,jp:"\u8E0F\u307F\u8FBC\u307F\u811A\u306E\u819D\u6700\u5927\u6319\u4E0A",en:"Maximum Knee Height",ab:"MKH"},{id:"hs",no:3,jp:"\u4E21\u624B\u306E\u5206\u96E2",en:"Hand Separation",ab:"HS"},{id:"fc",no:4,jp:"\u8E0F\u307F\u8FBC\u307F\u811A\u63A5\u5730",en:"Foot Contact",ab:"FC"},{id:"ppv",no:5,jp:"\u9AA8\u76E4\u6700\u5927\u56DE\u65CB\u89D2\u901F\u5EA6",en:"Peak Pelvis Angular Velocity",ab:"PPV"},{id:"mhss",no:6,jp:"\u9AA8\u76E4\u3068\u80F8\u90ED\u306E\u6700\u5927\u56DE\u65CB\u89D2\u5EA6\u5DEE",en:"Maximum Hip-Shoulder Separation",ab:"MHSS"},{id:"ptv",no:7,jp:"\u4E0A\u80F4\u6700\u5927\u56DE\u65CB\u89D2\u901F\u5EA6",en:"Peak Upper Trunk Angular Velocity",ab:"PTV"},{id:"mer",no:8,jp:"\u6295\u7403\u5074\u80A9\u95A2\u7BC0\u6700\u5927\u5916\u65CB",en:"Maximum External Rotation",ab:"MER"},{id:"pev",no:9,jp:"\u8098\u95A2\u7BC0\u6700\u5927\u4F38\u5C55\u89D2\u901F\u5EA6",en:"Peak Elbow Extension Velocity",ab:"PEV"},{id:"br",no:10,jp:"\u30DC\u30FC\u30EB\u30EA\u30EA\u30FC\u30B9",en:"Ball Release",ab:"BR"},{id:"pirv",no:11,jp:"\u80A9\u95A2\u7BC0\u6700\u5927\u5185\u65CB\u89D2\u901F\u5EA6",en:"Peak Shoulder Internal Rotation Velocity",ab:"PIRV"},{id:"mir",no:12,jp:"\u6295\u7403\u5074\u80A9\u95A2\u7BC0\u6700\u5927\u5185\u65CB",en:"Maximum Internal Rotation",ab:"MIR"},{id:"ft",no:13,jp:"\u30D5\u30A9\u30ED\u30FC\u30B9\u30EB\u30FC\u7D42\u4E86",en:"Follow-through",ab:"FT"}],nr=[{id:"windup",jp:"\u30EF\u30A4\u30F3\u30C9\u30A2\u30C3\u30D7\u671F",en:"Wind-up Phase",from:"start",to:"mkh",color:"#8FA3BF"},{id:"stride",jp:"\u30B9\u30C8\u30E9\u30A4\u30C9\u671F",en:"Stride Phase",from:"mkh",to:"fc",color:"#4F7CAC"},{id:"cock",jp:"\u30A2\u30FC\u30E0\u30B3\u30C3\u30AD\u30F3\u30B0\u671F",en:"Arm Cocking Phase",from:"fc",to:"mer",color:"#E8C66A"},{id:"accel",jp:"\u30A2\u30FC\u30E0\u30A2\u30AF\u30BB\u30EC\u30EC\u30FC\u30B7\u30E7\u30F3\u671F",en:"Arm Acceleration Phase",from:"mer",to:"br",color:"#D9534F"},{id:"decel",jp:"\u30A2\u30FC\u30E0\u30C7\u30A3\u30BB\u30EC\u30EC\u30FC\u30B7\u30E7\u30F3\u671F",en:"Arm Deceleration Phase",from:"br",to:"mir",color:"#8E5BA8"},{id:"ft",jp:"\u30D5\u30A9\u30ED\u30FC\u30B9\u30EB\u30FC\u671F",en:"Follow-through Phase",from:"mir",to:"ft",color:"#3C9D8F"}];function Fh(n){let t=n.tStart,e=n.tEnd,i=Math.floor((e-t)/en)+1,s=new Float64Array(i),r=new Array(i),o=new Array(i);for(let M=0;M<i;M++){let b=t+M*en;s[M]=b,r[M]=fn(n,b),o[M]=ir(r[M],n)}let a={};for(let M of Object.keys(o[0]))typeof o[0][M]=="number"&&(a[M]=o.map(b=>b[M]));for(let M of["pelvisOpen","trunkOpen","erR","erL","hzR","hzL","pronR","pronL","footDirR","footDirL"])Wv(a[M]);a.sep=a.pelvisOpen.map((M,b)=>M-a.trunkOpen[b]);let l=M=>r.map((b,C)=>{let k=r[Math.max(0,C-1)].seg[M].q,B=r[Math.min(i-1,C+1)].seg[M].q.clone().multiply(k.clone().invert());B.w<0&&(B.x*=-1,B.y*=-1,B.z*=-1,B.w*=-1);let Y=Math.sqrt(B.x*B.x+B.y*B.y+B.z*B.z),V=2*Math.atan2(Y,B.w),G=Y>1e-12?new Hn(B.x/Y,B.y/Y,B.z/Y):new Hn,N=new Hn(0,1,0).applyQuaternion(r[C].seg[M].q),Q=(Math.min(i-1,C+1)-Math.max(0,C-1))*en/1e3;return V*G.dot(N)/Q*Re}),c={pelvis:l("pelvis"),trunk:l("thorax"),ir:Ih(a.erR).map(M=>-M),elbowExt:Ih(a.elbowR).map(M=>-M)};c.knee=Ih(a.kneeL).map(M=>-M);let h=M=>fe(Math.round((M-t)/en),0,i-1),u=(M,b,C,k=1)=>{let z=h(b),B=-1/0;for(let Y=h(b);Y<=h(C);Y++){let V=k*M[Y];V>B&&(B=V,z=Y)}return z},d={},f=n.tBR,m=r.map(M=>M.j.kneeL.y);d.start=t,d.fc=0,d.br=f,d.ft=e,d.mkh=s[u(m,t,-50)],d.hs=null;for(let M=h(n.tMKHdef-300);M<h(0);M++)if(r[M].j.ballInHand.distanceTo(r[M].j.glove)>.15){d.hs=s[M];break}d.hs===null&&(d.hs=n.tHSdef),d.ppv=s[u(c.pelvis,-250,f)],d.mhss=s[u(a.sep,-250,f)],d.ptv=s[u(c.trunk,-150,f+40)],d.mer=s[u(a.erR,0,f)],d.pev=s[u(c.elbowExt,0,f+30)],d.pirv=s[u(c.ir,d.mer,f+80)],d.mir=s[u(a.erR,f,Math.min(e,f+200),-1)];let _=Uh.map(M=>({...M,t:d[M.id],detected:!["start","fc","br","ft"].includes(M.id)})),g={pelvis:{t:d.ppv,v:c.pelvis[h(d.ppv)]},trunk:{t:d.ptv,v:c.trunk[h(d.ptv)]},elbowExt:{t:d.pev,v:c.elbowExt[h(d.pev)]},ir:{t:d.pirv,v:c.ir[h(d.pirv)]}},p=r[h(0)],y=r[h(f)],S=r[0],v=r[h(d.mkh)].j.ankleR,R=p.j.ankleL,T={strideLen:(R.x-v.x)*100,strideLat:(R.z-v.z)*100};T.strideRatio=T.strideLen/(n.A.H*100)*100,T.strideDir=Math.atan2(T.strideLat,T.strideLen)*Re;let P=y.j.ballInHand;T.relHeight=(P.y-n.field)*100,T.relSide=P.z*100,T.extension=P.x*100,T.slot=o[h(f)].slot,T.handSpeed=(()=>{let M=r[h(f)-1].j.ballInHand,b=r[h(f)+1].j.ballInHand;return M.distanceTo(b)/(2*en/1e3)})();let I={M:n,n:i,t0:t,t1:e,times:s,poses:r,meas:o,series:a,vel:c,events:_,ev:d,peaks:g,stat:T,idx:h};return I.qc=Xv(I),I}function rf(n,t){let e=n.ev;for(let i of nr)if(t>=e[i.from]&&t<e[i.to])return i;return t>=e.ft?nr[5]:nr[0]}function Xv(n){let{poses:t,M:e,meas:i,ev:s}=n,r=e.A,o=[],a=(b,C)=>b.distanceTo(C),l=0;for(let b of t){let C=b.j;for(let k of["R","L"])l=Math.max(l,Math.abs(a(C["sh"+k],C["el"+k])-r.Lu),Math.abs(a(C["el"+k],C["wr"+k])-r.Lf),Math.abs(a(C["hip"+k],C["knee"+k])-r.L1),Math.abs(a(C["knee"+k],C["ankle"+k])-r.L2))}o.push({id:"seg",jp:"\u95A2\u7BC0\u306E\u63A5\u7D9A\u30FB\u30BB\u30B0\u30E1\u30F3\u30C8\u9577\u304C\u4E00\u5B9A",ok:l<.001,val:`\u6700\u5927\u8AA4\u5DEE ${(l*1e3).toFixed(3)} mm`});let c=0;for(let b of t)for(let C of["R","L"])for(let k of["heel","mtp","toe"]){let z=b.j[k+C];c=Math.max(c,e.gfn(z.x,z.z)-z.y)}o.push({id:"pen",jp:"\u8DB3\u90E8\u304C\u5730\u9762\u306B\u57CB\u307E\u3089\u306A\u3044",ok:c<.002,val:`\u6700\u5927\u3081\u308A\u8FBC\u307F ${(Math.max(0,c)*1e3).toFixed(1)} mm`});let h=0,u=n.idx(0),d=t[u].j.ankleL.clone();for(let b=u;b<t.length;b++)h=Math.max(h,t[b].j.ankleL.clone().setY(0).distanceTo(d.clone().setY(0)));let f=0,m=t[0].j.mtpR.clone(),_=e.P.style==="windup"?n.idx(e.tStart+420):0;m.copy(t[_].j.mtpR);for(let b=_;b<n.idx(-60);b++)t[b].flag.contactR&&(f=Math.max(f,t[b].j.mtpR.clone().setY(0).distanceTo(m.clone().setY(0))));let g=h<.003&&f<.005;o.push({id:"slip",jp:"\u63A5\u5730\u4E2D\u306E\u8DB3\u90E8\u304C\u6ED1\u3089\u306A\u3044",ok:g,val:`\u8E0F\u8FBC\u8DB3 ${(h*1e3).toFixed(1)} mm\uFF0F\u8EF8\u8DB3(FC\u524D) ${(f*1e3).toFixed(1)} mm`});let p=Math.max(...t.filter(b=>b.t<0).map(b=>b.flag.dragR));o.push({id:"reach",jp:"\u5230\u9054\u53EF\u80FD\u306A\u59FF\u52E2\uFF08FC\u524D\u306B\u8EF8\u8DB3\u304C\u5F15\u304D\u305A\u3089\u308C\u306A\u3044\uFF09",ok:p<.01,val:`\u6700\u5927\u5F15\u304D\u305A\u308A ${(p*100).toFixed(1)} cm`});let y=1/0;for(let b of t){let C=b.j.glove.clone().sub(b.seg.thorax.p).applyQuaternion(b.seg.thorax.q.clone().invert()),k=C.y/(r.Lth+.05);if(k<-.1||k>.95)continue;let z=Math.hypot(C.x/(.16*r.girth+.05),C.z/(.115*r.girth+.05));y=Math.min(y,z)}o.push({id:"glove",jp:"\u30B0\u30ED\u30FC\u30D6\u304C\u4F53\u5E79\u3092\u8CAB\u901A\u3057\u306A\u3044",ok:y>=1,val:`\u4F53\u5E79\u6955\u5186\u306B\u5BFE\u3059\u308B\u6700\u5C0F\u6BD4 ${y.toFixed(2)}\uFF08\u22651\u3067\u975E\u8CAB\u901A\uFF09`});let S=0;for(let b of t)b.t<=e.tBR&&(S=Math.max(S,b.j.ball.distanceTo(b.j.ballInHand)));let v=t[Math.min(t.length-1,n.idx(e.tBR+20))];o.push({id:"ball",jp:"\u30EA\u30EA\u30FC\u30B9\u307E\u3067\u30DC\u30FC\u30EB\u304C\u624B\u6307\u304B\u3089\u96E2\u308C\u305A\u3001\u30EA\u30EA\u30FC\u30B9\u5F8C\u306B\u5206\u96E2",ok:S<1e-6&&v.j.ball.distanceTo(v.j.ballInHand)>.05,val:`BR\u524D\u306E\u6700\u5927\u4E56\u96E2 ${(S*1e3).toFixed(2)} mm\uFF0FBR+20ms ${(v.j.ball.distanceTo(v.j.ballInHand)*100).toFixed(1)} cm`});let R=(b,C,k)=>i.every(z=>z[b]>=C&&z[b]<=k),T=R("elbowR",-2,150)&&R("elbowL",-2,150)&&R("kneeR",-2,150)&&R("kneeL",-2,150)&&R("erR",-90,190)&&R("abdR",0,180);o.push({id:"lim",jp:"\u80A9\u30FB\u8098\u30FB\u819D\u304C\u89E3\u5256\u5B66\u7684\u306B\u4E0D\u81EA\u7136\u306A\u7BC4\u56F2\u306B\u56DE\u8EE2\u3057\u306A\u3044",ok:T,val:"\u8098\u30FB\u819D \u22122\u301C150\xB0\u3001\u80A9\u5916\u65CB \u221290\u301C190\xB0\u3001\u5916\u8EE2 0\u301C180\xB0"});let P=0;for(let b=1;b<t.length;b++)for(let C of["wrR","wrL","ankleL","ankleR","head","kneeL"])P=Math.max(P,t[b].j[C].distanceTo(t[b-1].j[C])/(en/1e3));o.push({id:"cont",jp:"\u52D5\u4F5C\u306E\u9023\u7D9A\u6027\uFF08\u95A2\u7BC0\u4E2D\u5FC3\u306E\u901F\u5EA6\u304C\u7269\u7406\u7684\u306B\u59A5\u5F53\uFF09",ok:P<45,val:`\u6700\u5927\u901F\u5EA6 ${P.toFixed(1)} m/s\uFF082ms\u30B5\u30F3\u30D7\u30EA\u30F3\u30B0\uFF09`});let I=Math.abs(n.series.erR[n.idx(s.mer)]-e.P.MER),M=Math.abs(n.series.elbowR[n.idx(0)]-e.P.elbowFC);return o.push({id:"match",jp:"\u6570\u5024\u8868\u793A\u30683D\u30E2\u30C7\u30EB\u306E\u59FF\u52E2\u304C\u4E00\u81F4",ok:I<1&&M<1.5&&!e.P.edits.length||I<30,val:`MER \u6307\u5B9A${e.P.MER}\xB0 / \u5EA7\u6A19\u304B\u3089\u7B97\u51FA ${n.series.erR[n.idx(s.mer)].toFixed(1)}\xB0\u3001FC\u8098 \u6307\u5B9A${e.P.elbowFC}\xB0 / \u7B97\u51FA ${n.series.elbowR[n.idx(0)].toFixed(1)}\xB0`}),o.push({id:"speed",jp:"\u518D\u751F\u901F\u5EA6\u3092\u5909\u3048\u3066\u3082\u8A08\u7B97\u5024\u304C\u5909\u5316\u3057\u306A\u3044",ok:!0,val:`\u89E3\u6790\u306F\u518D\u751F\u3068\u72EC\u7ACB\u306B ${Ga} Hz \u3067\u56FA\u5B9A\u30B5\u30F3\u30D7\u30EA\u30F3\u30B0`}),o}var of={type:"change"},Bh={type:"start"},lf={type:"end"},Wa=new Yi,af=new Dn,qv=Math.cos(70*Fd.DEG2RAD),$e=new D,pn=2*Math.PI,ye={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Nh=1e-6,Xa=class extends Da{constructor(t,e=null){super(t,e),this.state=ye.NONE,this.enabled=!0,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:es.ROTATE,MIDDLE:es.DOLLY,RIGHT:es.PAN},this.touches={ONE:ns.ROTATE,TWO:ns.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new He,this._lastTargetPosition=new D,this._quat=new He().setFromUnitVectors(t.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Gr,this._sphericalDelta=new Gr,this._scale=1,this._panOffset=new D,this._rotateStart=new nt,this._rotateEnd=new nt,this._rotateDelta=new nt,this._panStart=new nt,this._panEnd=new nt,this._panDelta=new nt,this._dollyStart=new nt,this._dollyEnd=new nt,this._dollyDelta=new nt,this._dollyDirection=new D,this._mouse=new nt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Yv.bind(this),this._onPointerDown=$v.bind(this),this._onPointerUp=jv.bind(this),this._onContextMenu=ny.bind(this),this._onMouseWheel=Kv.bind(this),this._onKeyDown=Qv.bind(this),this._onTouchStart=ty.bind(this),this._onTouchMove=ey.bind(this),this._onMouseDown=Zv.bind(this),this._onMouseMove=Jv.bind(this),this._interceptControlDown=iy.bind(this),this._interceptControlUp=sy.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(of),this.update(),this.state=ye.NONE}update(t=null){let e=this.object.position;$e.copy(e).sub(this.target),$e.applyQuaternion(this._quat),this._spherical.setFromVector3($e),this.autoRotate&&this.state===ye.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=pn:i>Math.PI&&(i-=pn),s<-Math.PI?s+=pn:s>Math.PI&&(s-=pn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if($e.setFromSpherical(this._spherical),$e.applyQuaternion(this._quatInverse),e.copy(this.target).add($e),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=$e.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=$e.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Wa.origin.copy(this.object.position),Wa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Wa.direction))<qv?this.object.lookAt(this.target):(af.setFromNormalAndCoplanarPoint(this.object.up,this.target),Wa.intersectPlane(af,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Nh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Nh||this._lastTargetPosition.distanceToSquared(this.target)>Nh?(this.dispatchEvent(of),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?pn/60*this.autoRotateSpeed*t:pn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){$e.setFromMatrixColumn(e,0),$e.multiplyScalar(-t),this._panOffset.add($e)}_panUp(t,e){this.screenSpacePanning===!0?$e.setFromMatrixColumn(e,1):($e.setFromMatrixColumn(e,0),$e.crossVectors(this.object.up,$e)),$e.multiplyScalar(t),this._panOffset.add($e)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;$e.copy(s).sub(this.target);let r=$e.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(pn*this._rotateDelta.x/e.clientHeight),this._rotateUp(pn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(pn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-pn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(pn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-pn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(pn*this._rotateDelta.x/e.clientHeight),this._rotateUp(pn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new nt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function $v(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function Yv(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function jv(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(lf),this.state=ye.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Zv(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case es.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ye.DOLLY;break;case es.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ye.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ye.ROTATE}break;case es.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ye.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ye.PAN}break;default:this.state=ye.NONE}this.state!==ye.NONE&&this.dispatchEvent(Bh)}function Jv(n){switch(this.state){case ye.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ye.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ye.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Kv(n){this.enabled===!1||this.enableZoom===!1||this.state!==ye.NONE||(n.preventDefault(),this.dispatchEvent(Bh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(lf))}function Qv(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function ty(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ns.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ye.TOUCH_ROTATE;break;case ns.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ye.TOUCH_PAN;break;default:this.state=ye.NONE}break;case 2:switch(this.touches.TWO){case ns.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ye.TOUCH_DOLLY_PAN;break;case ns.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ye.TOUCH_DOLLY_ROTATE;break;default:this.state=ye.NONE}break;default:this.state=ye.NONE}this.state!==ye.NONE&&this.dispatchEvent(Bh)}function ey(n){switch(this._trackPointer(n),this.state){case ye.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ye.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ye.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ye.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ye.NONE}}function ny(n){this.enabled!==!1&&n.preventDefault()}function iy(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function sy(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var jn=D,ry={A:{upper:15593458,lower:1977162,joint:3883081,shoe:1447965,sole:13225686,glove:8015405,pocket:5912352},B:{upper:16045782,lower:8003371,joint:4861491,shoe:2757656,sole:14206150,glove:9062957,pocket:6172188}},oy=15255146;function Oh(n){let t=n.length,e=n[0].length,i=[],s=[];for(let a of n)for(let l of a)i.push(l.x,l.y,l.z);for(let a=0;a<t-1;a++)for(let l=0;l<e;l++){let c=a*e+l,h=a*e+(l+1)%e,u=(a+1)*e+l,d=(a+1)*e+(l+1)%e;s.push(c,u,h,h,u,d)}let r=(a,l)=>{let c=new jn;for(let _ of n[a])c.add(_);c.divideScalar(e);let h=i.length/3;for(let _ of n[a])i.push(_.x,_.y,_.z);let u=n[Math.max(0,Math.min(t-1,a+(l?-1:1)))][0],d=new jn().subVectors(n[a][0],u).normalize(),f=0;for(let _ of n[a])f=Math.max(f,_.distanceTo(c));let m=i.length/3;i.push(c.x+d.x*f*.15,c.y+d.y*f*.15,c.z+d.z*f*.15);for(let _=0;_<e;_++){let g=h+_,p=h+(_+1)%e;l?s.push(m,p,g):s.push(m,g,p)}};r(0,!1),r(t-1,!0);let o=new de;return o.setAttribute("position",new Xt(i,3)),o.setIndex(s),o.computeVertexNormals(),o}var ay=(n,t)=>{let e=n-t;for(;e>Math.PI;)e-=2*Math.PI;for(;e<-Math.PI;)e+=2*Math.PI;return e},df=(n,t,e,i)=>{let s=0;for(let r of n){let o=(i==="L"?-1:1)*r.th*le;s+=r.a*Math.exp(-(((t-r.v)/r.bw)**2))*Math.exp(-((ay(e,o)/((r.tw||60)*le))**2))}return s};function to(n,t,{ex:e=1,ez:i=1,bumps:s=[],side:r="R",g:o=1,cap:a=.08,rs:l=40,ls:c=44,dir:h=-1}={}){let u=is(t),d=[],f=[],m=6;for(let _=m;_>=1;_--)f.push(-a*(_/m));for(let _=0;_<=c;_++)f.push(_/c);for(let _=1;_<=m;_++)f.push(1+a*(_/m));for(let _ of f){let g=Math.min(1,Math.max(0,_)),p=u(g)*o;_<0&&(p*=Math.sqrt(Math.max(4e-4,1-(_/a)**2))),_>1&&(p*=Math.sqrt(Math.max(4e-4,1-((_-1)/a)**2)));let y=[];for(let S=0;S<l;S++){let v=S/l*Math.PI*2,R=p*(1+df(s,g,v,r));y.push(new jn(R*Math.sin(v)*e,h*_*n,R*Math.cos(v)*i))}d.push(y)}return h<0&&d.reverse(),Oh(d)}function eo(n,t,e,i,{n:s=2.6,bumps:r=[],g:o=1,rs:a=56,ls:l=40,front:c=null}={}){let h=is(e),u=is(i),d=c?is(c):null,f=[];for(let m=0;m<=l;m++){let _=m/l,g=n+(t-n)*_,p=h(_)*o,y=u(_)*o,S=d?d(_)*o:y,v=[];for(let R=0;R<a;R++){let T=R/a*Math.PI*2,P=Math.sin(T),I=Math.cos(T),M=1+df(r,_,T,"R"),b=I>0?S:y;v.push(new jn(p*Math.sign(P)*Math.abs(P)**(2/s)*M,g,b*Math.sign(I)*Math.abs(I)**(2/s)*M))}f.push(v)}return Oh(f)}function ly(n){let t=new Tn(1,48,36),e=t.attributes.position;for(let i=0;i<e.count;i++){let s=e.getX(i),r=e.getY(i),o=e.getZ(i),a=.077,l=.112,c=.096;if(r<0){let h=-r;a*=1-.28*h*h,c*=1-.1*h*h,o>0&&(c*=1-.12*h)}o<0&&r>-.3&&(c*=1.06),o>.3&&r>-.2&&r<.5&&(c*=1.02),e.setXYZ(i,s*a*n.H/1.8,r*l*n.H/1.8,o*c*n.H/1.8)}return t.computeVertexNormals(),t}function cf(n,t){let e=n.ankleH,i=-e+.008,s=[],r=36,o=(a,l,c,h,u=3.2)=>{let d=[],f=(c+h)/2,m=(h-c)/2;for(let _=0;_<r;_++){let g=_/r*Math.PI*2,p=Math.sin(g),y=Math.cos(g);d.push(new jn(l*Math.sign(p)*Math.abs(p)**(2/u),f+m*Math.sign(y)*Math.abs(y)**(2/u),a))}return d};if(t==="rear"){let a=-n.heel-.012,l=n.mtp+.004,c=26;for(let h=0;h<=c;h++){let u=h/c,d=a+(l-a)*u,f=Math.min(1,Math.sqrt(Math.max(.02,u/.12))),m=(.034+.013*u)*f*n.H/1.8,_=d<0?-.42*e+.3*e*((d-a)/(0-a)):-.12*e-.43*e*(d/l);s.push(o(d,m,i,_-(1-f)*.01))}}else{let a=n.toe-n.mtp+.014,l=18,c=-n.ankleH*.45;for(let h=0;h<=l;h++){let u=h/l,d=-.006+a*u,f=Math.sqrt(Math.max(.03,1-Math.max(0,(u-.62)/.38)**2)),m=.046*(1-.22*u)*f*n.H/1.8;s.push(o(d,m,i-c,-.55*e-.25*e*u-c,3))}}return Oh(s)}function hf(n,t){let e=n.ankleH,i=-e,s=-e+.012,r=new pi,o=[];if(t==="rear"){let l=-n.heel-.014,c=n.mtp+.004;for(let h=0;h<=12;h++){let u=h/12,d=l+(c-l)*u,f=Math.min(1,Math.sqrt(Math.max(.05,u/.12)));o.push([(.037+.013*u)*f*n.H/1.8,d])}}else{let l=n.toe-n.mtp+.016;for(let c=0;c<=12;c++){let h=c/12,u=Math.sqrt(Math.max(.05,1-Math.max(0,(h-.6)/.4)**2));o.push([.05*(1-.2*h)*u*n.H/1.8,-.006+l*h])}}r.moveTo(o[0][0],o[0][1]);for(let l of o)r.lineTo(l[0],l[1]);for(let l=o.length-1;l>=0;l--)r.lineTo(-o[l][0],o[l][1]);let a=new wa(r,{depth:s-i,bevelEnabled:!1,curveSegments:4});return a.rotateX(Math.PI/2),a.translate(0,s-(t==="toe"?-n.ankleH*.45:0),0),a}function cy(n){let t=new Ue;t.add(new ie(new Tn(n,32,24),new On({color:16250351,roughness:.6})));let e=[];for(let s=0;s<=160;s++){let r=s/160*Math.PI*2,o=.44,a=Math.cos(r)*(1-o)+o*Math.cos(3*r)*0,l=Math.sin(r),c=o*Math.sin(2*r)*1.1;e.push(new jn(a,c,l).normalize().multiplyScalar(n*1.005))}let i=new Fr(e,!0);return t.add(new ie(new Aa(i,160,n*.045,6,!0),new On({color:13111342,roughness:.5}))),t}function hy(n,t,e){let i=t==="R"?-1:1,s=n.H/1.8,r=new Ue,o=eo(-.02*s,-.2*s,[[0,.045],[.25,.07],[.6,.078],[1,.05]],[[0,.04],[.5,.045],[1,.03]],{n:2.4,g:1,rs:40,ls:24}),a=new ie(o,e.glove);a.position.set(0,0,.022*s),r.add(a),[.042,.015,-.013,-.04].forEach((f,m)=>{let _=(.12-Math.abs(m-1.3)*.012)*s,g=new ie(new Ji(.019*s,_,4,12),e.glove);g.position.set(i*f*s*1.1,(-.2-_/2+.03)*s,.03*s),g.rotation.z=i*(f*2.2),g.scale.set(1,1,.8),r.add(g)});let c=new ie(new Ji(.02*s,.12*s,4,12),e.glove);c.position.set(i*.07*s,-.12*s,.045*s),c.rotation.z=i*.55,c.rotation.x=-.2,r.add(c);let h=new ie(new Tn(.05*s,20,14),e.pocket);h.scale.set(.9,1.3,.35),h.position.set(i*.066*s,-.235*s,.05*s),r.add(h);let u=new ie(new Tn(.06*s,24,16),e.pocket);u.scale.set(1.05,1.5,.35),u.position.set(i*.01*s,-.15*s,.07*s),r.add(u);let d=new ie(new Ta(.043*s,.012*s,8,24),e.pocket);return d.rotation.x=Math.PI/2,d.position.set(0,-.03*s,.015*s),d.scale.set(1.1,.85,1),r.add(d),r}var uy=[{x:.026,L:[.043,.026,.021],r:.0093},{x:.009,L:[.047,.03,.022],r:.0095},{x:-.009,L:[.044,.028,.021],r:.009},{x:-.025,L:[.035,.021,.019],r:.008}],dy=[[45,55,25],[45,55,25],[75,95,55],[80,95,55]],uf=[[12,10,5],[10,8,5],[14,12,6],[16,14,8]],fy=[[30,35,15],[32,38,16],[36,40,18],[40,42,20]];function py(n,t,e,i,s){let r=t==="R"?-1:1,o=n.Lh/.194,a=new Ue,l=to(.094*o,[[0,.025],[.3,.031],[.75,.034],[1,.032]],{ex:1.25,ez:.5,side:t,cap:.12,rs:28,ls:16});a.add(new ie(l,e));let c=[];if(s){uy.forEach(d=>{let f=new Le;f.position.set(-r*d.x*o,-.092*o,.002),a.add(f);let m=[];d.L.forEach((_,g)=>{let p=g===0?f:new Le;g>0&&(p.position.set(0,-d.L[g-1]*o,0),m[g-1].add(p));let y=d.r*o*(1-g*.08),S=new ie(new Ji(y,_*o-y*1.2,3,10),e);S.position.y=-_*o/2,p.add(S),m.push(p)}),c.push(m)});let h=new Le;h.position.set(-r*.03*o,-.022*o,.012*o),h.rotation.set(-.5,0,r*.55),a.add(h);let u=[h];[.042,.032,.026].forEach((d,f)=>{let m=f===0?h:new Le;f>0&&(m.position.set(0,-[.042,.032][f-1]*o,0),u[f-1].add(m),u.push(m));let _=.0115*o*(1-f*.1),g=new ie(new Ji(_,d*o-_,3,10),e);g.position.y=-d*o/2,m.add(g)}),c.push(u)}return a.userData.fingers=c,a.userData.setGrip=(h,u=!1)=>{let d=u?fy:null;c.forEach((f,m)=>{m<4?f.forEach((_,g)=>{let p=d?d[m][g]:uf[m][g]+(dy[m][g]-uf[m][g])*h;_.rotation.x=-p*le}):f.forEach((_,g)=>{g>0&&(_.rotation.x=-(d?20:10+30*h)*le)})})},a}function kh(n,t="A",{ghost:e=!1,opacity:i=1}={}){let s=ry[t],r=(v,R={})=>new On({color:v,roughness:.72,metalness:0,...R,...e||i<1?{transparent:!0,opacity:i,depthWrite:!e}:{}}),o={upper:r(s.upper),lower:r(s.lower),joint:r(s.joint,{roughness:.5}),shoe:r(s.shoe,{roughness:.45}),sole:r(s.sole),glove:r(s.glove,{roughness:.6}),pocket:r(s.pocket,{roughness:.7}),spike:r(10134445,{metalness:.8,roughness:.3})},a=n.girth,l=new Ue,c=[],h=(v,R,T,P={})=>{let I=new ie(R,T);return I.matrixAutoUpdate=!1,I.castShadow=!e,I.receiveShadow=!e,l.add(I),c.push({seg:v,obj:I,...P}),I};h("pelvis",eo(-.115*n.H/1.8,.115*n.H/1.8,[[0,.115],[.3,.158],[.55,.165],[.8,.15],[1,.138]],[[0,.085],[.4,.1],[.7,.105],[1,.1]],{n:2.3,g:a,bumps:[{v:.4,bw:.25,th:160,tw:30,a:.16},{v:.4,bw:.25,th:-160,tw:30,a:.16}]}),o.lower),h("lumbar",eo(-.06,n.Ll+.06,[[0,.142],[.5,.13],[1,.138]],[[0,.1],[.5,.098],[1,.105]],{n:2.5,g:a,front:[[0,.104],[.5,.106],[1,.11]],bumps:[{v:.5,bw:.4,th:75,tw:25,a:.05},{v:.5,bw:.4,th:-75,tw:25,a:.05},{v:.5,bw:.6,th:180,tw:10,a:-.05}]}),o.upper);let u=n.Lth+.06;h("thorax",eo(-.03,u,[[0,.135],[.25,.145],[.55,.165],[.75,.168],[.86,.15],[.94,.105],[1,.06]],[[0,.1],[.4,.108],[.7,.112],[.88,.095],[1,.055]],{n:2.5,g:a,front:[[0,.11],[.4,.118],[.68,.13],[.85,.11],[1,.06]],bumps:[{v:.68,bw:.12,th:38,tw:26,a:.07},{v:.68,bw:.12,th:-38,tw:26,a:.07},{v:.5,bw:.25,th:118,tw:22,a:.06},{v:.5,bw:.25,th:-118,tw:22,a:.06},{v:.74,bw:.12,th:152,tw:16,a:.05},{v:.74,bw:.12,th:-152,tw:16,a:.05},{v:.5,bw:.7,th:180,tw:7,a:-.05},{v:.35,bw:.3,th:0,tw:6,a:-.025}]}),o.upper),h("neck",eo(-.02,n.Ln+.03,[[0,.06],[.5,.052],[1,.05]],[[0,.06],[1,.05]],{n:2.2,g:Math.sqrt(a)}),o.upper);let d=h("head",ly(n),o.upper,{offset:new jn(0,n.headR*.95,.01)});for(let v of["R","L"]){h("hum"+v,to(n.Lu,[[0,.05],[.12,.054],[.45,.044],[.8,.037],[1,.034]],{side:v,g:a,bumps:[{v:.12,bw:.18,th:-95,tw:55,a:.22},{v:.15,bw:.14,th:-25,tw:35,a:.12},{v:.55,bw:.2,th:5,tw:40,a:.14},{v:.35,bw:.25,th:175,tw:45,a:.12}]}),o.upper),h("fa"+v,to(n.Lf,[[0,.04],[.2,.044],[.6,.031],[1,.024]],{side:v,g:a,ex:1.12,ez:.86,bumps:[{v:.18,bw:.18,th:-60,tw:40,a:.16},{v:.22,bw:.22,th:80,tw:40,a:.1}]}),o.upper);let R=py(n,v,o.upper,o.joint,!e&&v==="R"||!e&&v==="L");if(R.matrixAutoUpdate=!1,l.add(R),c.push({seg:"hand"+v,obj:R,hand:v}),R.traverse(T=>{T.isMesh&&(T.castShadow=!e)}),v==="L"){let T=hy(n,v,o);R.add(T),T.traverse(P=>{P.isMesh&&(P.castShadow=!e)}),R.userData.fingers.forEach(P=>P[0].visible=!1)}if(h("thigh"+v,to(n.L1,[[0,.088],[.12,.09],[.5,.074],[.85,.054],[1,.05]],{side:v,g:a,bumps:[{v:.48,bw:.3,th:0,tw:40,a:.1},{v:.5,bw:.28,th:-75,tw:35,a:.1},{v:.82,bw:.1,th:55,tw:30,a:.14},{v:.4,bw:.3,th:180,tw:40,a:.08},{v:.2,bw:.25,th:100,tw:35,a:.08}]}),o.lower),h("shank"+v,to(n.L2,[[0,.052],[.25,.056],[.7,.036],[1,.031]],{side:v,g:a,bumps:[{v:.27,bw:.14,th:150,tw:30,a:.24},{v:.25,bw:.13,th:-150,tw:28,a:.18},{v:.3,bw:.25,th:-18,tw:20,a:.05}]}),o.lower),h("foot"+v,cf(n,"rear"),o.shoe),h("foot"+v,hf(n,"rear"),o.sole),h("toe"+v,cf(n,"toe"),o.shoe),h("toe"+v,hf(n,"toe"),o.sole),!e){let T=new Br(.004,.006,.01,6);for(let[P,I]of[[.025,-.03],[-.025,-.03],[0,-.055]]){let M=h("foot"+v,T,o.spike);M.userData.local=new jn(P,-n.ankleH-.004,I)}for(let[P,I]of[[.03,.02],[-.03,.02],[0,.05]]){let M=h("toe"+v,T,o.spike);M.userData.local=new jn(P,-n.ankleH+n.ankleH*.45-.004,I)}}}let f={},m={shR:.044,shL:.044,elR:.031,elL:.031,wrR:.022,wrL:.022,hipR:.058,hipL:.058,kneeR:.046,kneeL:.046,ankleR:.033,ankleL:.033,C7:.038,T12:.06,pelvis:.03};for(let[v,R]of Object.entries(m)){let T=new ie(new Tn(R*(v.startsWith("hip")||v==="T12"?1:Math.sqrt(a))*n.H/1.8,28,20),o.joint.clone());T.castShadow=!e,T.matrixAutoUpdate=!1,T.userData.joint=v,v==="T12"&&T.scale.set(2.05,.55,1.5),(v==="pelvis"||v==="T12")&&(T.material.visible=!1),l.add(T),f[v]=T}let _=cy(n.ballR);_.traverse(v=>{v.isMesh&&(v.castShadow=!e)}),l.add(_),e&&(_.visible=!1);let g=new oe,p=new He,y=new jn(1,1,1);return{root:l,parts:c,joints:f,ball:_,mats:o,theme:t,update(v){for(let R of c){let T=v.seg[R.seg];if(T){if(R.obj.userData.local){let P=R.obj.userData.local.clone().applyQuaternion(T.q).add(T.p);R.obj.matrix.compose(P,T.q,y)}else R.obj.matrix.compose(T.p,T.q,y);R.offset&&R.obj.matrix.compose(R.offset.clone().applyQuaternion(T.q).add(T.p),T.q,y),R.hand&&R.obj.userData.setGrip&&R.obj.userData.setGrip(R.hand==="R"?v.gripR:0,R.hand==="L"),R.obj.matrixWorldNeedsUpdate=!0}}for(let[R,T]of Object.entries(f)){let P=v.j[R];if(!P)continue;let I=R==="T12"?v.seg.lumbar.q:v.seg.thorax.q;T.matrix.compose(P,I,T.scale),T.matrixWorldNeedsUpdate=!0}_.position.copy(v.j.ball),_.quaternion.copy(v.seg.handR.q)},setSelected(v){for(let[R,T]of Object.entries(f))(R==="T12"||R==="pelvis")&&(T.material.visible=R===v),T.material.color.setHex(R===v?oy:s.joint),T.material.emissive.setHex(R===v?3811840:0)},setOpacity(v){for(let R of Object.values(o))R.transparent=v<1,R.opacity=v,R.depthWrite=v>=1||!e,R.needsUpdate=!0;for(let R of Object.values(f))R.material.transparent=v<1,R.material.opacity=v,R.material.needsUpdate=!0},dispose(){l.traverse(v=>{v.geometry&&v.geometry.dispose(),v.material&&v.material.dispose?.()})}}}var Ie=D;function mf(n,{color:t="#07152E",bg:e="rgba(255,255,255,0.92)",size:i=34,border:s="#E8C66A"}={}){let r=document.createElement("canvas"),o=r.getContext("2d");o.font=`600 ${i}px Inter, "Noto Sans JP", sans-serif`;let a=Math.ceil(o.measureText(n).width)+28,l=i+22;r.width=a,r.height=l,o.font=`600 ${i}px Inter, "Noto Sans JP", sans-serif`,o.fillStyle=e,o.strokeStyle=s,o.lineWidth=4;let c=12;o.beginPath(),o.roundRect(2,2,a-4,l-4,c),o.fill(),o.stroke(),o.fillStyle=t,o.textBaseline="middle",o.fillText(n,14,l/2+1);let h=new ga(r);h.colorSpace=Ze,h.anisotropy=4;let u=new ua(new Ir({map:h,depthTest:!1,transparent:!0,sizeAttenuation:!1}));return u.renderOrder=999,u.userData.aspect=a/l,u.scale.set(.026*a/l,.026,1),u}var qa=class{constructor(t){this.canvas=t,this.renderer=new Gs({canvas:t,antialias:!0,alpha:!0,preserveDrawingBuffer:!1}),this.renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Wr,this.renderer.toneMapping=Xr,this.renderer.outputColorSpace=Ze,this.scene=new ca,this.bg=new Wt(15856630),this.scene.background=this.bg,this.persp=new Je(35,1,.05,200),this.ortho=new Vs(-2,2,2,-2,-50,200),this.camera=this.persp,this.persp.position.set(1.2,1.4,-6.2),this.controls=new Xa(this.persp,t),this.controls.target.set(.9,.85,0),this.controls.enableDamping=!0,this.controls.dampingFactor=.12,this.controls.screenSpacePanning=!0,this.controls.update(),this.setupLights(),this.env=new Ue,this.scene.add(this.env),this.models=new Ue,this.scene.add(this.models)}setupLights(){let t=this.scene;t.add(new Pa(16777215,11450050,1.25));let e=new Xs(16777215,2.3);e.position.set(4,7,-5),e.castShadow=!0,e.shadow.mapSize.set(2048,2048),Object.assign(e.shadow.camera,{left:-3.5,right:4.5,top:3.5,bottom:-3.5,near:.5,far:25}),e.shadow.camera.updateProjectionMatrix(),e.shadow.bias=-4e-4,e.shadow.normalBias=.02,e.target.position.set(.9,0,0),t.add(e.target),t.add(e),this.key=e;let i=new Xs(14673909,.8);i.position.set(-5,3,4),t.add(i);let s=new Xs(16777215,.9);s.position.set(-3,5,-6),t.add(s)}buildEnv(t){let e=this.env;for(;e.children.length;)e.children.pop().traverse(p=>{p.geometry?.dispose(),p.material?.dispose?.()});let i=t==="mound"?tr:0;this.envItems={};let s=new ie(new Zi(60,60),new On({color:15198958,roughness:1}));s.rotation.x=-Math.PI/2,s.position.set(6,i-.001,0),s.receiveShadow=!0,e.add(s),this.envItems.ground=s;let r=new Ia(24,48,12042960,13884131);if(r.position.set(6,i+.001,0),e.add(r),this.envItems.grid=r,t==="mound"){let S=new Sa(2.74,120,0,Math.PI*2),v=new Zi(2*2.74,2*2.74,140,140),R=v.attributes.position,T=[],P=[];for(let b=0;b<R.count;b++){let C=R.getX(b)+.457,k=-R.getY(b),B=Math.hypot(C-.457,k)>2.74?tr-.002:er(C,k);R.setXYZ(b,C,B+5e-4,k)}v.computeVertexNormals();let I=new ie(v,new On({color:13482394,roughness:1}));I.receiveShadow=!0,I.material.onBeforeCompile=b=>{};let M=[];for(let b=0;b<R.count;b++){let C=R.getX(b),k=R.getZ(b),B=Math.hypot(C-.457,k)>2.74?0:1;M.push(B?.8:.906,B?.725:.918,B?.6:.933)}v.setAttribute("color",new Xt(M,3)),I.material.vertexColors=!0,I.material.color.set(16777215),e.add(I),this.envItems.mound=I,S.dispose()}let o=0,a=new ie(new ji(.152,.03,.61),new On({color:16777215,roughness:.5}));a.position.set(-.076,o-.012,0),a.receiveShadow=!0,e.add(a),this.envItems.rubber=a;let l=new pi,c=.216;l.moveTo(0,0),l.lineTo(-c,.216),l.lineTo(-.432,.216),l.lineTo(-.432,-.216),l.lineTo(-c,-.216),l.lineTo(0,0);let h=new ie(new Hr(l),new On({color:16777215}));h.rotation.x=-Math.PI/2,h.position.set(ss+.432,i+.004,0),e.add(h),this.envItems.plate=h;let u=new Vr({color:464174,dashSize:.18,gapSize:.12,transparent:!0,opacity:.55}),d=new Bn(new de().setFromPoints([new Ie(0,o+.003,0),new Ie(3.4,(t==="mound"?er(3.4,0):0)+.003,0),new Ie(ss,i+.003,0)]),u);d.computeLineDistances(),e.add(d),this.envItems.pitchLine=d;let f=new qs(new Ie(1,0,0),new Ie(2.2,(t==="mound"?er(2.2,0):0)+.01,-.9),.7,464174,.16,.08);e.add(f),this.envItems.pitchArrow=f;let m=mf("\u6295\u7403\u65B9\u5411 \u2192 \u672C\u5841",{size:28,border:"#CBD5E1"});m.position.set(2.55,(t==="mound"?er(2.5,0):0)+.18,-.9),e.add(m),this.envItems.pitchLabel=m;let _=new ie(new Ea(.12,.16,32),new wn({color:15255146,side:hn}));_.position.set(ss,i+.75,0),_.rotation.y=Math.PI/2,e.add(_),this.envItems.target=_}setProjection(t){let e=this.camera,i=t?this.ortho:this.persp;if(e!==i){if(i.position.copy(e.position),i.quaternion.copy(e.quaternion),t){let s=e.position.distanceTo(this.controls.target);this.ortho.zoom=1,this.orthoH=s*Math.tan(this.persp.fov*le/2)}this.camera=i,this.controls.object=i,this.resize(),this.controls.update()}}resize(t,e){if(t&&(this.w=t,this.h=e),t=this.w,e=this.h,!t)return;this.renderer.setSize(t,e,!1);let i=t/e;this.persp.aspect=i,this.persp.updateProjectionMatrix();let s=this.orthoH||2;Object.assign(this.ortho,{left:-s*i,right:s*i,top:s,bottom:-s}),this.ortho.updateProjectionMatrix()}view(t,e){let i=new Ie(.85,.95,0),s=e==="L"?-1:1,r={"1b":[.85,1.1,-5],"3b":[.85,1.1,5],catcher:[6.6,1.25,0],second:[-4.8,1.4,0],top:[.9,6.6,.001],arm:[.85,1.1,5*s],glove:[.85,1.1,-5*s],frontObl:[4.4,1.55,3.3*s],backObl:[-3.2,1.8,3.3*s]}[t];r&&this.tween(new Ie(...r),i)}tween(t,e,i=450){let s=this.camera,r=s.position.clone(),o=this.controls.target.clone(),a=performance.now(),l=()=>{let c=fe((performance.now()-a)/i,0,1),h=c*c*(3-2*c);if(s.position.lerpVectors(r,t,h),this.controls.target.lerpVectors(o,e,h),this.controls.update(),this.camera.isOrthographicCamera){let u=s.position.distanceTo(this.controls.target);this.orthoH=u*Math.tan(this.persp.fov*le/2),this.resize()}c<1&&requestAnimationFrame(l)};l()}},rs=[["com","\u8EAB\u4F53\u91CD\u5FC3",464174],["head","\u982D\u90E8",6583435],["pelvis","\u9AA8\u76E4\u4E2D\u5FC3",1981066],["shR","\u6295\u7403\u5074\u80A9",959977],["shL","\u975E\u6295\u7403\u5074\u80A9",1357990],["elR","\u8098",16096779],["wrR","\u624B\u95A2\u7BC0",15680580],["ball","\u30DC\u30FC\u30EB",13111342],["kneeL","\u8E0F\u307F\u8FBC\u307F\u811A\u819D",9133302],["ankleL","\u8E0F\u307F\u8FBC\u307F\u811A\u8DB3\u95A2\u7BC0",6514417],["ankleR","\u8EF8\u811A\u8DB3\u95A2\u7BC0",2278750]];var ff=[["pelvis","L5"],["L5","T12"],["T12","C7"],["C7","head"],["hipR","hipL"],["shR","shL"],["shR","elR"],["elR","wrR"],["wrR","handR"],["shL","elL"],["elL","wrL"],["wrL","handL"],["hipR","kneeR"],["kneeR","ankleR"],["ankleR","heelR"],["ankleR","mtpR"],["mtpR","toeR"],["hipL","kneeL"],["kneeL","ankleL"],["ankleL","heelL"],["ankleL","mtpL"],["mtpL","toeL"]],pf=["head","C7","T12","L5","pelvis","shR","shL","elR","elL","wrR","wrL","hipR","hipL","kneeR","kneeL","ankleR","ankleL","mtpR","mtpL"],no=class{constructor(t,e="A"){this.stage=t,this.theme=e,this.root=new Ue,t.models.add(this.root),this.helpers=new Ue,this.root.add(this.helpers),this.ghostGroup=new Ue,this.root.add(this.ghostGroup),this.ghosts=[],this.trails={},this.opts={},this.labels=new Ue,this.root.add(this.labels),this.labelCache=new Map,this.buildHelpers()}setHand(t){this.root.scale.z=t==="L"?-1:1}setBody(t,e=1){this.body&&(this.root.remove(this.body.root),this.body.dispose()),this.A=t,this.body=kh(t,this.theme,{opacity:e}),this.root.add(this.body.root),this.clearGhosts()}clearGhosts(){for(let t of this.ghosts)this.ghostGroup.remove(t.root),t.dispose();this.ghosts=[]}ensureGhosts(t,e){if(this.ghosts.length!==t||this.ghostOpacity!==e){this.clearGhosts();for(let i=0;i<t;i++){let s=kh(this.A,this.theme,{ghost:!0,opacity:e});this.ghostGroup.add(s.root),this.ghosts.push(s)}this.ghostOpacity=e}}buildHelpers(){let t=this.helpers,e=(a,l=1)=>new Nn({color:a,transparent:l<1,opacity:l,depthTest:!1});this.skel=new Dr(new de,e(464174,.9)),this.skel.renderOrder=10,this.skel.geometry.setAttribute("position",new Xt(new Float32Array(ff.length*6),3)),t.add(this.skel),this.jpts=new fa(new Tn(.016,12,8),new wn({color:15255146,depthTest:!1}),pf.length),this.jpts.renderOrder=11,t.add(this.jpts),this.com=new Ue;let i=new ie(new Tn(.035,20,14),new wn({color:464174,depthTest:!1})),s=new ie(new Tn(.036,20,14,0,Math.PI/2,0,Math.PI/2),new wn({color:15255146,depthTest:!1,side:hn}));i.renderOrder=s.renderOrder=12,this.com.add(i,s),this.comLine=new Bn(new de().setFromPoints([new Ie,new Ie]),new Vr({color:464174,dashSize:.04,gapSize:.03})),t.add(this.com,this.comLine);let r=(a,l=1)=>{let c=new Bn(new de().setFromPoints([new Ie,new Ie]),e(a,l));return c.renderOrder=9,t.add(c),c};this.lines={shoulder:r(959977),pelvis:r(1981066),trunkAxis:r(15255146),vertical:r(6583435,.8),horizontal:r(6583435,.8)},this.contacts=new Ue,t.add(this.contacts),this.axes=new Ue,t.add(this.axes),this.grf=new Ue,t.add(this.grf),this.grfArrows={};let o={v:2450411,ap:1483594,ml:14251782,res:464174};for(let a of["piv","str"])for(let[l,c]of Object.entries(o)){let h=new qs(new Ie(0,1,0),new Ie,.3,c,.07,.04);h.line.material.depthTest=!1,h.cone.material.depthTest=!1,h.renderOrder=20,h.line.renderOrder=20,h.cone.renderOrder=20,l==="res"&&(h.line.material.linewidth=2),this.grf.add(h),this.grfArrows[a+l]=h}for(let[a,,l]of rs){let c=new Bn(new de,new Nn({vertexColors:!0,transparent:!0,depthTest:!0}));c.frustumCulled=!1,c.userData.color=l,t.add(c),this.trails[a]=c}}setTrails(t){this.res=t;let e=t.n;for(let[a,,l]of rs){let c=this.trails[a],h=new Float32Array(e*3),u=new Float32Array(e*3),d=new Wt(14541802),f=new Wt(l);for(let m=0;m<e;m++){let _=t.poses[m].j[a];h.set([_.x,_.y,_.z],m*3);let g=d.clone().lerp(f,Math.pow(m/(e-1),.8));u.set([g.r,g.g,g.b],m*3)}c.geometry.dispose(),c.geometry=new de,c.geometry.setAttribute("position",new Ke(h,3)),c.geometry.setAttribute("color",new Ke(u,3))}let i=this.contacts;for(;i.children.length;){let a=i.children.pop();a.geometry.dispose(),a.material.dispose()}let s=(a,l,c)=>{let h=new pi,u=this.A.footLen;h.absellipse(0,u*.32,.05,u*.55,0,Math.PI*2);let f=new ie(new Hr(h,32),new wn({color:c,transparent:!0,opacity:.35,side:hn,depthWrite:!1}));f.rotation.order="YXZ",f.rotation.y=l*le,f.rotation.x=Math.PI/2,f.position.set(a.x,t.M.gfn(a.x,a.z)+.006,a.z),i.add(f)},r=t.poses[t.idx(0)],o=t.poses[t.idx(t.ev.mkh)];s(o.j.ankleR,t.M.C["piv.yaw"](t.ev.mkh),2278750),s(r.j.ankleL,t.M.C["str.yaw"](0),15255146)}setVisible(t){this.opts=t,this.skel.visible=t.skeleton,this.jpts.visible=t.joints,this.com.visible=t.com,this.comLine.visible=t.com;for(let[e,i]of Object.entries(this.lines))i.visible=!!t[e+"Line"];this.contacts.visible=t.contact,this.grf.visible=!!t.grf;for(let[e]of rs)this.trails[e].visible=!!t["trail_"+e];this.body&&(this.body.root.visible=t.body!==!1)}update(t,e,i="upto"){this.body.update(t);let s=t.j,r=this.skel.geometry.attributes.position;ff.forEach(([d,f],m)=>{r.setXYZ(2*m,s[d].x,s[d].y,s[d].z),r.setXYZ(2*m+1,s[f].x,s[f].y,s[f].z)}),r.needsUpdate=!0,this.skel.geometry.computeBoundingSphere();let o=new oe;pf.forEach((d,f)=>{o.makeTranslation(s[d].x,s[d].y,s[d].z),this.jpts.setMatrixAt(f,o)}),this.jpts.instanceMatrix.needsUpdate=!0,this.com.position.copy(s.com);let a=this.res?this.res.M.gfn(s.com.x,s.com.z):0;this.comLine.geometry.setFromPoints([s.com,new Ie(s.com.x,a,s.com.z)]),this.comLine.computeLineDistances();let l=(d,f,m)=>{d.geometry.setFromPoints([f,m])},c=(d,f,m=.35)=>{let _=f.clone().sub(d);return[d.clone().sub(_.clone().multiplyScalar(m)),f.clone().add(_.multiplyScalar(m))]};l(this.lines.shoulder,...c(s.shR,s.shL)),l(this.lines.pelvis,...c(s.hipR,s.hipL,.8));let h=s.hipR.clone().add(s.hipL).multiplyScalar(.5),u=s.shR.clone().add(s.shL).multiplyScalar(.5);if(l(this.lines.trunkAxis,h,u.clone().add(u.clone().sub(h).multiplyScalar(.35))),l(this.lines.vertical,new Ie(h.x,a,h.z),new Ie(h.x,h.y+1.1,h.z)),l(this.lines.horizontal,new Ie(h.x-.8,h.y,h.z),new Ie(h.x+.8,h.y,h.z)),this.res&&e!=null)for(let[d]of rs)this.trails[d].geometry.setDrawRange(0,i==="all"?this.res.n:e+1)}updateGRF(t,e,i){for(let s of["piv","str"]){let r=s==="piv"?"R":"L",o=t[s],a=e.j["heel"+r].clone().lerp(e.j["mtp"+r],.55),l={v:new Ie(0,o.y,0),ap:new Ie(o.x,0,0),ml:new Ie(0,0,o.z),res:o.clone()};for(let[c,h]of Object.entries(l)){let u=this.grfArrows[s+c],d=h.length()*i;u.visible=this.grf.visible&&d>.01&&this.opts["grf_"+c]!==!1,u.visible&&(u.position.copy(a),u.setDirection(h.clone().normalize()),u.setLength(d,Math.min(.08,d*.3),Math.min(.045,d*.18)))}}}label(t,e,i,s){let r=this.labelCache.get(t);return(!r||r.userData.text!==e)&&(r&&(this.labels.remove(r),r.material.map.dispose(),r.material.dispose()),r=mf(e,s),r.userData.text=e,this.labelCache.set(t,r),this.labels.add(r)),r.visible=!0,r.position.copy(i),r}hideLabels(){for(let t of this.labelCache.values())t.visible=!1}clearAxes(){let t=this.axes;for(;t.children.length;){let e=t.children.pop();e.geometry?.dispose(),e.material?.dispose()}}arc(t,e,i,s,r=15255146,o=!0){let a=e.clone().normalize(),l=i.clone().normalize(),c=new Ie().crossVectors(a,l),h=Math.acos(fe(a.dot(l),-1,1));c.lengthSq()<1e-8&&(c=new Ie(0,0,1)),c.normalize();let u=[t.clone()],d=40;for(let y=0;y<=d;y++)u.push(t.clone().add(a.clone().applyAxisAngle(c,h*y/d).multiplyScalar(s)));let f=[];for(let y=1;y<=d;y++)f.push(0,y,y+1);let m=new de().setFromPoints(u);m.setIndex(f);let _=new ie(m,new wn({color:r,transparent:!0,opacity:.28,side:hn,depthTest:!1,depthWrite:!1}));_.renderOrder=30,this.axes.add(_);let g=new Bn(new de().setFromPoints(u.slice(1)),new Nn({color:r,depthTest:!1}));g.renderOrder=31,this.axes.add(g);let p=(y,S)=>{let v=new Bn(new de().setFromPoints([t,t.clone().add(y.clone().multiplyScalar(s*1.6))]),new Nn({color:S,depthTest:!1,transparent:!0,opacity:.9}));v.renderOrder=31,this.axes.add(v)};if(p(a,6583435),p(l,r),o){let y=new qs(c,t.clone().sub(c.clone().multiplyScalar(s*.7)),s*1.4,14242639,s*.25,s*.12);y.line.material.depthTest=!1,y.cone.material.depthTest=!1,y.renderOrder=32,this.axes.add(y)}return{mid:t.clone().add(a.clone().applyAxisAngle(c,h/2).multiplyScalar(s*1.25)),angle:h*Re}}};var sr=[{key:"pelvis",jp:"\u9AA8\u76E4\u56DE\u65CB",color:"#1E3A8A"},{key:"trunk",jp:"\u80F8\u90ED\u56DE\u65CB",color:"#0EA5E9"},{key:"elbowExt",jp:"\u8098\u4F38\u5C55",color:"#E8A21A"},{key:"ir",jp:"\u80A9\u5185\u65CB",color:"#D9534F"}];function gf(n,t,{t:e,mode:i="ms",range:s="focus",resB:r=null,offB:o=0,visible:a={}}={}){let l=Math.min(2,window.devicePixelRatio||1),c=n.clientWidth,h=n.clientHeight;if(!c||!h)return null;n.width=c*l,n.height=h*l;let u=n.getContext("2d");u.setTransform(l,0,0,l,0,0),u.clearRect(0,0,c,h);let d={l:52,r:12,t:12,b:30},f=t.M.tBR,m=s==="focus"?-250:t.t0,_=s==="focus"?f+150:t.t1,g=0;for(let M of sr)if(a[M.key]!==!1)for(let b=t.idx(m);b<=t.idx(_);b++)g=Math.max(g,t.vel[M.key][b]);g=Math.ceil(g/1e3)*1e3||1e3;let p=-1e3,y=M=>d.l+(M-m)/(_-m)*(c-d.l-d.r),S=M=>d.t+(1-(M-p)/(g-p))*(h-d.t-d.b);u.font='11px Inter, "Noto Sans JP", sans-serif',u.strokeStyle="#E2E8F0",u.fillStyle="#64748B",u.lineWidth=1;for(let M=0;M<=g;M+=g>4e3?2e3:1e3)u.beginPath(),u.moveTo(d.l,S(M)),u.lineTo(c-d.r,S(M)),u.stroke(),u.textAlign="right",u.fillText(M.toLocaleString(),d.l-6,S(M)+4);u.save(),u.translate(12,h/2),u.rotate(-Math.PI/2),u.textAlign="center",u.fillText("\u89D2\u901F\u5EA6 [deg/s]",0,0),u.restore();let v=M=>i==="pct"?M/f*100:M,R=i==="pct"?s==="focus"?50:200:s==="focus"?50:250;u.textAlign="center";let T=v(m),P=v(_);for(let M=Math.ceil(T/R)*R;M<=P;M+=R){let b=i==="pct"?M/100*f:M;u.beginPath(),u.moveTo(y(b),h-d.b),u.lineTo(y(b),h-d.b+4),u.stroke(),u.fillText(i==="pct"?M+"%":M+"",y(b),h-d.b+16)}u.fillText(i==="pct"?"\u6B63\u898F\u5316\u6642\u9593\uFF08FC=0%, BR=100%\uFF09":"\u6642\u9593 [ms]\uFF08FC=0\uFF09",(d.l+c)/2,h-2);for(let[M,b]of[[0,"FC"],[f,"BR"],[t.ev.mer,"MER"]])u.strokeStyle="#CBD5E1",u.setLineDash([3,3]),u.beginPath(),u.moveTo(y(M),d.t),u.lineTo(y(M),h-d.b),u.stroke(),u.setLineDash([]),u.fillStyle="#94A3B8",u.fillText(b,y(M),d.t+9);u.strokeStyle="#CBD5E1",u.beginPath(),u.moveTo(d.l,S(0)),u.lineTo(c-d.r,S(0)),u.stroke();let I=(M,b,C)=>{for(let k of sr){if(a[k.key]===!1)continue;u.strokeStyle=k.color,u.lineWidth=C?1.5:2.2,u.setLineDash(C?[5,4]:[]),u.beginPath();let z=!0;for(let G=0;G<M.n;G++){let N=M.times[G]-b;if(N<m||N>_)continue;let Q=y(N),lt=S(M.vel[k.key][G]);z?(u.moveTo(Q,lt),z=!1):u.lineTo(Q,lt)}u.stroke(),u.setLineDash([]);let B=M.peaks[k.key],Y=y(B.t-b),V=S(B.v);u.fillStyle=C?"#fff":k.color,u.strokeStyle=k.color,u.lineWidth=2,u.beginPath(),u.arc(Y,V,4.5,0,Math.PI*2),u.fill(),u.stroke()}};return r&&I(r,o,!0),I(t,0,!1),u.strokeStyle="#07152E",u.lineWidth=1.5,u.beginPath(),u.moveTo(y(e),d.t),u.lineTo(y(e),h-d.b),u.stroke(),{toTime:M=>m+(M-d.l)/(c-d.l-d.r)*(_-m)}}var io;async function zh(){if(io!==void 0)return io;try{io=window.claude&&typeof window.claude.use=="function"?await Promise.race([window.claude.use("downloads"),new Promise(n=>setTimeout(()=>n(null),4e3))]):null}catch{io=null}return io}async function Pi(n,t,e="application/octet-stream"){let i=await zh();if(i)try{let a=t instanceof Blob?t:new Blob([t],{type:e});return await i.save({filename:n,data:a}),"saved"}catch(a){return a&&a.code?a.code:"error"}let s=t instanceof Blob?t:new Blob([t],{type:e}),r=URL.createObjectURL(s),o=document.createElement("a");return o.href=r,o.download=n,document.body.appendChild(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(r),4e3),"saved"}function _f(n,t,e,i=7){let s=new Map;for(let f of n){let m=f.data;for(let _=0;_<m.length;_+=16){let g=m[_]>>3<<10|m[_+1]>>3<<5|m[_+2]>>3;s.set(g,(s.get(g)||0)+1)}}let r=[...s.entries()].sort((f,m)=>m[1]-f[1]).slice(0,256).map(f=>f[0]);for(;r.length<256;)r.push(0);let o=r.map(f=>[(f>>10&31)*8+4,(f>>5&31)*8+4,(f&31)*8+4]),a=new Int16Array(32768).fill(-1),l=f=>{if(a[f]>=0)return a[f];let m=(f>>10&31)*8+4,_=(f>>5&31)*8+4,g=(f&31)*8+4,p=0,y=1e9;for(let S=0;S<256;S++){let v=o[S],R=(v[0]-m)**2*2+(v[1]-_)**2*4+(v[2]-g)**2*3;R<y&&(y=R,p=S)}return a[f]=p,p},c=[],h=f=>c.push(f&255),u=f=>{c.push(f&255,f>>8&255)},d=f=>{for(let m of f)c.push(m.charCodeAt(0))};d("GIF89a"),u(t),u(e),h(247),h(0),h(0);for(let f of o)c.push(f[0],f[1],f[2]);h(33),h(255),h(11),d("NETSCAPE2.0"),h(3),h(1),u(0),h(0);for(let f of n){h(33),h(249),h(4),h(0),u(i),h(0),h(0),h(44),u(0),u(0),u(t),u(e),h(0);let m=f.data,_=new Uint8Array(t*e);for(let p=0,y=0;y<_.length;p+=4,y++)_[y]=l(m[p]>>3<<10|m[p+1]>>3<<5|m[p+2]>>3);let g=my(_,8);h(8);for(let p=0;p<g.length;p+=255){let y=Math.min(255,g.length-p);h(y);for(let S=0;S<y;S++)c.push(g[p+S])}h(0)}return h(59),new Uint8Array(c)}function my(n,t){let e=1<<t,i=e+1,s=t+1,r=i+1,o=new Map,a=[],l=0,c=0,h=d=>{for(l|=d<<c,c+=s;c>=8;)a.push(l&255),l>>>=8,c-=8};h(e);let u=n[0];for(let d=1;d<n.length;d++){let f=n[d],m=u<<8|f,_=o.get(m);if(_!==void 0){u=_;continue}h(u),r===4096?(h(e),o=new Map,s=t+1,r=i+1):(r>=1<<s&&s++,o.set(m,r++)),u=f}return h(u),h(i),c>0&&a.push(l&255),a}var gy=(()=>{let n=new Uint32Array(256);for(let t=0;t<256;t++){let e=t;for(let i=0;i<8;i++)e=e&1?3988292384^e>>>1:e>>>1;n[t]=e>>>0}return n})(),_y=n=>{let t=4294967295;for(let e=0;e<n.length;e++)t=gy[(t^n[e])&255]^t>>>8;return(t^4294967295)>>>0};function xf(n){let t=new TextEncoder,e=[],i=[],s=0;for(let a of n){let l=t.encode(a.name),c=a.data,h=_y(c),u=new DataView(new ArrayBuffer(30));u.setUint32(0,67324752,!0),u.setUint16(4,20,!0),u.setUint16(6,2048,!0),u.setUint16(8,0,!0),u.setUint32(14,h,!0),u.setUint32(18,c.length,!0),u.setUint32(22,c.length,!0),u.setUint16(26,l.length,!0),e.push(new Uint8Array(u.buffer),l,c);let d=new DataView(new ArrayBuffer(46));d.setUint32(0,33639248,!0),d.setUint16(4,20,!0),d.setUint16(6,20,!0),d.setUint16(8,2048,!0),d.setUint32(16,h,!0),d.setUint32(20,c.length,!0),d.setUint32(24,c.length,!0),d.setUint16(28,l.length,!0),d.setUint32(42,s,!0),i.push(new Uint8Array(d.buffer),l),s+=30+l.length+c.length}let r=i.reduce((a,l)=>a+l.length,0),o=new DataView(new ArrayBuffer(22));return o.setUint32(0,101010256,!0),o.setUint16(8,n.length,!0),o.setUint16(10,n.length,!0),o.setUint32(12,r,!0),o.setUint32(16,s,!0),new Blob([...e,...i,new Uint8Array(o.buffer)],{type:"application/zip"})}var vf=n=>n.map(t=>t.map(e=>typeof e=="number"?Number.isFinite(e)?+e.toFixed(4):"":/[",\n]/.test(String(e))?'"'+String(e).replace(/"/g,'""')+'"':e).join(",")).join(`
`);var yf={start:"\u6295\u7403\u52D5\u4F5C\u306E\u958B\u59CB\u3002\u30BB\u30C3\u30C8\u30DD\u30B8\u30B7\u30E7\u30F3\u3067\u306F\u9759\u6B62\u72B6\u614B\u304B\u3089\u8E0F\u307F\u8FBC\u307F\u811A\u3092\u6319\u4E0A\u3057\u59CB\u3081\u308B\u76F4\u524D\u3001\u30EF\u30A4\u30F3\u30C9\u30A2\u30C3\u30D7\u3067\u306F\u6700\u521D\u306E\u52D5\u4F5C\u306E\u958B\u59CB\u70B9\u3002\u6642\u9593\u6B63\u898F\u5316\u30E2\u30FC\u30C9A\u306E0%\u3002",mkh:"\u8E0F\u307F\u8FBC\u307F\u811A\u306E\u819D\u304C\u6700\u3082\u9AD8\u304F\u306A\u308B\u6642\u70B9\u3002\u8EF8\u811A\u4E00\u672C\u3067\u8EAB\u4F53\u3092\u652F\u3048\u308B\u5C40\u9762\u3067\u3001\u30EF\u30A4\u30F3\u30C9\u30A2\u30C3\u30D7\u671F\u3068\u30B9\u30C8\u30E9\u30A4\u30C9\u671F\u306E\u5883\u754C\u3068\u3057\u3066\u7528\u3044\u3089\u308C\u308B\uFF08Dillman et al., 1993\uFF09\u3002\u819D\u95A2\u7BC0\u4E2D\u5FC3\u306E\u9AD8\u3055\u306E\u6700\u5927\u5024\u304B\u3089\u81EA\u52D5\u691C\u51FA\u3002",hs:"\u30DC\u30FC\u30EB\u3092\u6301\u3064\u624B\u3068\u30B0\u30ED\u30FC\u30D6\u304C\u96E2\u308C\u308B\u6642\u70B9\u3002\u6295\u7403\u8155\u306E\u30C6\u30A4\u30AF\u30D0\u30C3\u30AF\uFF08\u30A2\u30FC\u30E0\u30B5\u30FC\u30AF\u30EB\uFF09\u304C\u59CB\u307E\u308B\u3002\u30DC\u30FC\u30EB\u4E2D\u5FC3\u3068\u30B0\u30ED\u30FC\u30D6\u4E2D\u5FC3\u306E\u8DDD\u96E2\u304C15 cm\u3092\u8D85\u3048\u305F\u6700\u521D\u306E\u6642\u70B9\u3068\u3057\u3066\u81EA\u52D5\u691C\u51FA\u3002",fc:"\u8E0F\u307F\u8FBC\u307F\u811A\u304C\u63A5\u5730\u3057\u305F\u77AC\u9593\u3002\u30A2\u30FC\u30E0\u30B3\u30C3\u30AD\u30F3\u30B0\u671F\u306E\u958B\u59CB\u3002\u63A5\u5730\u6642\u306E\u8DB3\u90E8\u4F4D\u7F6E\u30FB\u5411\u304D\u3001\u80A9\u5916\u8EE2\u30FB\u6C34\u5E73\u5185\u8EE2\u306F\u4E0A\u80A2\u306E\u904B\u52D5\u529B\u5B66\u3068\u95A2\u9023\u3059\u308B\u3068\u5831\u544A\u3055\u308C\u3066\u3044\u308B\uFF08Fortenbaugh et al., 2009\uFF09\u3002\u30E2\u30FC\u30C9B\u306E0%\u3001\u5B9F\u6642\u9593\u8868\u793A\u306E0 ms\u3002",ppv:"\u9AA8\u76E4\u306E\u9577\u8EF8\u307E\u308F\u308A\u306E\u56DE\u65CB\u89D2\u901F\u5EA6\u304C\u6700\u5927\u3068\u306A\u308B\u6642\u70B9\u3002\u904B\u52D5\u9023\u9396\uFF08\u30AD\u30CD\u30DE\u30C6\u30A3\u30C3\u30AF\u30B7\u30FC\u30AF\u30A8\u30F3\u30B9\uFF09\u306E\u8FD1\u4F4D\u5074\u306E\u30D4\u30FC\u30AF\u3067\u3001\u4E00\u822C\u306B\u63A5\u5730\u76F4\u5F8C\u306B\u73FE\u308C\u308B\u3002",mhss:"\u9AA8\u76E4\u56DE\u65CB\u89D2\u5EA6\u3068\u80F8\u90ED\u56DE\u65CB\u89D2\u5EA6\u306E\u5DEE\uFF08\u30D2\u30C3\u30D7\u30FB\u30B7\u30E7\u30EB\u30C0\u30FC\u30FB\u30BB\u30D1\u30EC\u30FC\u30B7\u30E7\u30F3\uFF09\u304C\u6700\u5927\u3068\u306A\u308B\u6642\u70B9\u3002\u9AA8\u76E4\u304C\u5148\u884C\u3057\u80F8\u90ED\u304C\u9045\u308C\u3066\u56DE\u65CB\u3059\u308B\u3053\u3068\u3067\u4F53\u5E79\u304C\u637B\u3089\u308C\u305F\u72B6\u614B\u3002",ptv:"\u80F8\u90ED\uFF08\u4E0A\u80F4\uFF09\u306E\u9577\u8EF8\u307E\u308F\u308A\u306E\u56DE\u65CB\u89D2\u901F\u5EA6\u304C\u6700\u5927\u3068\u306A\u308B\u6642\u70B9\u3002\u901A\u5E38\u306F\u9AA8\u76E4\u306E\u30D4\u30FC\u30AF\u3088\u308A\u5F8C\u306B\u73FE\u308C\u308B\u3002\u9AA8\u76E4\u3068\u80F8\u90ED\u306E\u30D4\u30FC\u30AF\u9806\u5E8F\u304C\u9006\u8EE2\u3057\u305F\u9AD8\u6821\u751F\u6295\u624B\u3067\u306F\u3001\u80A9\u6700\u5927\u5916\u65CB\u89D2\u5EA6\u3068\u80A9\u306E\u8FD1\u4F4D\u65B9\u5411\u306E\u529B\u304C\u5927\u304D\u304B\u3063\u305F\u3068\u5831\u544A\u3055\u308C\u3066\u3044\u308B\uFF08Oyama et al., 2014\uFF09\u3002",mer:"\u6295\u7403\u5074\u80A9\u95A2\u7BC0\u306E\u5916\u65CB\u89D2\u5EA6\u304C\u6700\u5927\u3068\u306A\u308B\u6642\u70B9\uFF08\u30A2\u30FC\u30E0\u30B3\u30C3\u30AD\u30F3\u30B0\u671F\u306E\u7D42\u308F\u308A\uFF09\u3002\u30A8\u30EA\u30FC\u30C8\u6295\u624B\u3067\u7D04175\xB0\u3068\u5831\u544A\u3055\u308C\u3066\u3044\u308B\uFF08Dillman et al., 1993\uFF09\u3002\u3053\u306E\u5024\u306F\u80F8\u90ED\u306B\u5BFE\u3059\u308B\u4E0A\u8155\u306E\u89D2\u5EA6\u3067\u3042\u308A\u3001\u80A9\u7532\u80F8\u90ED\u95A2\u7BC0\u3084\u80F8\u690E\u306E\u904B\u52D5\u3092\u542B\u3080\u3002",pev:"\u8098\u95A2\u7BC0\u306E\u4F38\u5C55\u89D2\u901F\u5EA6\u304C\u6700\u5927\u3068\u306A\u308B\u6642\u70B9\u3002\u30EA\u30EA\u30FC\u30B9\u306E\u76F4\u524D\u306B\u73FE\u308C\u308B\u3002",br:"\u30DC\u30FC\u30EB\u304C\u624B\u304B\u3089\u96E2\u308C\u308B\u77AC\u9593\uFF08\u30A2\u30FC\u30E0\u30A2\u30AF\u30BB\u30EC\u30EC\u30FC\u30B7\u30E7\u30F3\u671F\u306E\u7D42\u308F\u308A\uFF09\u3002\u30E2\u30FC\u30C9B\u306E100%\u3002\u672C\u30E2\u30C7\u30EB\u3067\u306F\u30EA\u30EA\u30FC\u30B9\u307E\u3067\u30DC\u30FC\u30EB\u3092\u624B\u90E8\u306B\u56FA\u5B9A\u3057\u3001\u30EA\u30EA\u30FC\u30B9\u5F8C\u306F\u5206\u96E2\u3057\u3066\u5F3E\u9053\u3092\u63CF\u304F\uFF08\u521D\u901F\u306F\u6559\u80B2\u7528\u306E\u4EEE\u5B9A\u5024\uFF09\u3002",pirv:"\u80A9\u95A2\u7BC0\u306E\u5185\u65CB\u89D2\u901F\u5EA6\u304C\u6700\u5927\u3068\u306A\u308B\u6642\u70B9\u3002\u30EA\u30EA\u30FC\u30B9\u4ED8\u8FD1\u306B\u73FE\u308C\u3001\u7D047000\xB0/s\u306B\u9054\u3059\u308B\u3068\u5831\u544A\u3055\u308C\u3066\u3044\u308B\uFF08Dillman et al., 1993\uFF09\u3002",mir:"\u6295\u7403\u5074\u80A9\u95A2\u7BC0\u304C\u6700\u3082\u5185\u65CB\u3057\u305F\u6642\u70B9\uFF08\u30A2\u30FC\u30E0\u30C7\u30A3\u30BB\u30EC\u30EC\u30FC\u30B7\u30E7\u30F3\u671F\u306E\u7D42\u308F\u308A\uFF09\u3002\u30EA\u30EA\u30FC\u30B9\u5F8C\u3001\u4E0A\u80A2\u306F\u6E1B\u901F\u3057\u306A\u304C\u3089\u4F53\u5E79\u306E\u524D\u3092\u6A2A\u5207\u308B\u3002",ft:"\u30D5\u30A9\u30ED\u30FC\u30B9\u30EB\u30FC\u306E\u7D42\u4E86\u3002\u672C\u30E2\u30C7\u30EB\u3067\u306F\u8EF8\u811A\u304C\u7740\u5730\u3057\u3001\u8EAB\u4F53\u306E\u6E1B\u901F\u304C\u7D42\u308F\u308B\u6642\u70B9\u3068\u3057\u3066\u5B9A\u7FA9\uFF08\u30E2\u30FC\u30C9A\u306E100%\uFF09\u3002"},bf=[{id:"Dillman1993",a:"Dillman CJ, Fleisig GS, Andrews JR",y:1993,t:"Biomechanics of pitching with emphasis upon shoulder kinematics",j:"Journal of Orthopaedic & Sports Physical Therapy, 18(2), 402\u2013408",doi:"10.2519/jospt.1993.18.2.402",use:"\u5C40\u9762\u533A\u5206\u3001MER\u7D04175\xB0\u3001\u30EA\u30EA\u30FC\u30B9\u524D\u7D0430 ms\u306E\u5185\u65CB\u3001\u5185\u65CB\u89D2\u901F\u5EA6\u7D047000\xB0/s\uFF08\u533A\u5206\u2461\uFF09"},{id:"Fleisig1995",a:"Fleisig GS, Andrews JR, Dillman CJ, Escamilla RF",y:1995,t:"Kinetics of baseball pitching with implications about injury mechanisms",j:"American Journal of Sports Medicine, 23(2), 233\u2013239",doi:"10.1177/036354659502300218",use:"\u5C40\u9762\u533A\u5206\u3068\u300CMER\u76F4\u524D\u30FB\u30EA\u30EA\u30FC\u30B9\u76F4\u5F8C\u300D\u304C\u529B\u5B66\u7684\u306B\u91CD\u8981\u306A\u6642\u70B9\u3067\u3042\u308B\u3053\u3068\u306E\u80CC\u666F\uFF08\u904B\u52D5\u529B\u5B66\u5024\u306F\u672C\u30A2\u30D7\u30EA\u3067\u306F\u7B97\u51FA\u3057\u306A\u3044\uFF09"},{id:"Fleisig1999",a:"Fleisig GS, Barrentine SW, Zheng N, Escamilla RF, Andrews JR",y:1999,t:"Kinematic and kinetic comparison of baseball pitching among various levels of development",j:"Journal of Biomechanics, 32(12), 1371\u20131375",doi:"10.1016/s0021-9290(99)00127-x",use:"\u4F4D\u7F6E\u30FB\u6642\u9593\u30D1\u30E9\u30E1\u30FC\u30BF\u304C\u7AF6\u6280\u30EC\u30D9\u30EB\u9593\u3067\u985E\u4F3C\u3057\u3001\u901F\u5EA6\u30D1\u30E9\u30E1\u30FC\u30BF\u304C\u7570\u306A\u308B\u3068\u3044\u3046\u77E5\u898B\uFF08\u521D\u671F\u5024\u306E\u8003\u3048\u65B9\u306E\u80CC\u666F\uFF09"},{id:"Werner1993",a:"Werner SL, Fleisig GS, Dillman CJ, Andrews JR",y:1993,t:"Biomechanics of the elbow during baseball pitching",j:"Journal of Orthopaedic & Sports Physical Therapy, 17(6), 274\u2013278",doi:"10.2519/jospt.1993.17.6.274",use:"\u8098\u95A2\u7BC0\u306E\u904B\u52D5\u5B66\uFF08\u4F38\u5C55\u3068\u30EA\u30EA\u30FC\u30B9\u306E\u95A2\u4FC2\uFF09"},{id:"MacWilliams1998",a:"MacWilliams BA, Choi T, Perezous MK, Chao EY, McFarland EG",y:1998,t:"Characteristic ground-reaction forces in baseball pitching",j:"American Journal of Sports Medicine, 26(1), 66\u201371",doi:"10.1177/03635465980260014101",use:"\u5730\u9762\u53CD\u529B\u306E\u6A21\u5F0F\u56F3\uFF1A\u8EF8\u811A\u306E\u6295\u7403\u65B9\u54110.35 BW\u3001\u8E0F\u307F\u8FBC\u307F\u811A\u306E\u5236\u52D50.72 BW\uFF08\u533A\u5206\u2461\uFF09"},{id:"Guido2012",a:"Guido JA, Werner SL",y:2012,t:"Lower-extremity ground reaction forces in collegiate baseball pitchers",j:"Journal of Strength and Conditioning Research, 26(7), 1782\u20131785",doi:"10.1519/JSC.0b013e31824e1211",use:"\u8E0F\u307F\u8FBC\u307F\u811A\u306E\u925B\u76F4\u529B\uFF08\u7D04202% BW\u3001\u63A5\u5730\u5F8C\u7D0445 ms\uFF09\u306E\u53C2\u8003\u3002\u5225\u6A19\u672C\u306E\u305F\u3081\u521D\u671F\u5024\u306B\u306F\u6DF7\u5728\u3055\u305B\u3066\u3044\u306A\u3044"},{id:"McNally2015",a:"McNally MP, Borstad JD, O\xF1ate JA, Chaudhari AMW",y:2015,t:"Stride leg ground reaction forces predict throwing velocity in adult recreational baseball pitchers",j:"Journal of Strength and Conditioning Research, 29(10), 2708\u20132715",doi:"10.1519/JSC.0000000000000937",use:"\u8E0F\u307F\u8FBC\u307F\u811A\u306E\u5730\u9762\u53CD\u529B\u3068\u7403\u901F\u306E\u95A2\u4FC2\uFF08\u89E3\u8AAC\uFF09"},{id:"Kageyama2014",a:"Kageyama M, Sugiyama T, Takai Y, Kanehisa H, Maeda A",y:2014,t:"Kinematic and kinetic profiles of trunk and lower limbs during baseball pitching in collegiate pitchers",j:"Journal of Sports Science and Medicine, 13(4), 742\u2013750",doi:null,url:"https://pubmed.ncbi.nlm.nih.gov/25435765/",use:"\u4E0B\u80A2\u30FB\u4F53\u5E79\u306E\u904B\u52D5\u5B66\u3068\u5730\u9762\u53CD\u529B\uFF08\u89E3\u8AAC\uFF09"},{id:"Werner2008",a:"Werner SL, Suri M, Guido JA, Meister K, Jones DG",y:2008,t:"Relationships between ball velocity and throwing mechanics in collegiate baseball pitchers",j:"Journal of Shoulder and Elbow Surgery, 17(6), 905\u2013908",doi:"10.1016/j.jse.2008.04.002",use:"\u6295\u7403\u901F\u5EA6\u3068\u52D5\u4F5C\u306E\u95A2\u4FC2\uFF08\u89E3\u8AAC\uFF09"},{id:"Fortenbaugh2009",a:"Fortenbaugh D, Fleisig GS, Andrews JR",y:2009,t:"Baseball pitching biomechanics in relation to injury risk and performance",j:"Sports Health, 1(4), 314\u2013320",doi:"10.1177/1941738109338546",use:"\u63A5\u5730\u6642\u306E\u8DB3\u90E8\u4F4D\u7F6E\u30FB\u5411\u304D\u3001\u80A9\u5916\u8EE2\u3001\u30B9\u30C6\u30C3\u30D7\u9577\u3001\u819D\u4F38\u5C55\u3001\u4F53\u5E79\u524D\u50BE\u3068\u7403\u901F\u30FB\u904B\u52D5\u529B\u5B66\u306E\u95A2\u4FC2\uFF08\u7DCF\u8AAC\uFF09"},{id:"Oyama2014",a:"Oyama S, Yu B, Blackburn JT, Padua DA, Li L, Myers JB",y:2014,t:"Improper trunk rotation sequence is associated with increased maximal shoulder external rotation angle and shoulder joint force in high school baseball pitchers",j:"American Journal of Sports Medicine, 42(9), 2089\u20132094",doi:"10.1177/0363546514536871",use:"\u9AA8\u76E4\u30FB\u80F8\u90ED\u306E\u56DE\u65CB\u9806\u5E8F\uFF08\u89E3\u8AAC\u3001\u6B63\u898F\u5316\u6642\u9593\u306E\xB13.7%\u306E\u5224\u5B9A\u5E45\uFF09"},{id:"Scarborough2020",a:"Scarborough DM, Bassett AJ, Mayer LW, Berkson EM",y:2020,t:"Kinematic sequence patterns in the overhead baseball pitch",j:"Sports Biomechanics, 19(5), 569\u2013586",doi:"10.1080/14763141.2018.1503321",use:"\u30AD\u30CD\u30DE\u30C6\u30A3\u30C3\u30AF\u30B7\u30FC\u30AF\u30A8\u30F3\u30B9\u306E\u591A\u69D8\u6027\uFF08\u5B8C\u5168\u306A\u8FD1\u4F4D\u2192\u9060\u4F4D\u9806\u5E8F\u306F\u5C11\u6570\uFF09"},{id:"Howenstein2019",a:"Howenstein J, Kipp K, Sabick MB",y:2019,t:"Energy flow analysis to investigate youth pitching velocity and efficiency",j:"Medicine & Science in Sports & Exercise, 51(3), 523\u2013531",doi:"10.1249/MSS.0000000000001813",use:"\u904B\u52D5\u9023\u9396\u306E\u30A8\u30CD\u30EB\u30AE\u30FC\u30D5\u30ED\u30FC\uFF08\u89E3\u8AAC\uFF09"},{id:"Crotin2014",a:"Crotin RL, Kozlowski K, Horvath P, Ramsey DK",y:2014,t:"Altered stride length in response to increasing exertion among baseball pitchers",j:"Medicine & Science in Sports & Exercise, 46(3), 565\u2013571",doi:"10.1249/MSS.0b013e3182a79cd9",use:"\u30B9\u30C6\u30C3\u30D7\u9577\u306E\u5909\u66F4\uFF08\xB125%\uFF09\u306E\u5B9F\u9A13\u4F8B\uFF08\u30B9\u30C6\u30C3\u30D7\u5E45\u30D1\u30CD\u30EB\u306E\u89E3\u8AAC\uFF09"},{id:"Wu2002",a:"Wu G, Siegler S, Allard P, et al.",y:2002,t:"ISB recommendation on definitions of joint coordinate system of various joints for the reporting of human joint motion\u2014part I: ankle, hip, and spine",j:"Journal of Biomechanics, 35(4), 543\u2013548",doi:"10.1016/s0021-9290(01)00222-6",use:"\u80A1\u95A2\u7BC0\u30FB\u4F53\u5E79\u306E\u95A2\u7BC0\u5EA7\u6A19\u7CFB\u306E\u53C2\u8003"},{id:"Wu2005",a:"Wu G, van der Helm FCT, Veeger HEJ, et al.",y:2005,t:"ISB recommendation on definitions of joint coordinate systems of various joints for the reporting of human joint motion\u2014Part II: shoulder, elbow, wrist and hand",j:"Journal of Biomechanics, 38(5), 981\u2013992",doi:"10.1016/j.jbiomech.2004.05.042",use:"\u80A9\u95A2\u7BC0\uFF08\u4E0A\u8155\u80F8\u90ED\uFF09\u306E\u56DE\u8EE2\u9806\u5E8F Y\u2013X\u2032\u2013Y\u2033 \u306E\u53C2\u8003"}],Mf=["Winter DA (2009). Biomechanics and Motor Control of Human Movement, 4th ed. Wiley.\uFF08\u8EAB\u4F53\u90E8\u5206\u306E\u9577\u3055\u6BD4\u30FB\u8CEA\u91CF\u6BD4\u30FB\u91CD\u5FC3\u4F4D\u7F6E\u3002\u66F8\u7C4D\u306E\u305F\u3081\u67FB\u8AAD\u4ED8\u304D\u539F\u8457\u8AD6\u6587\u3067\u306F\u306A\u3044\uFF09","Drillis R, Contini R (1966). Body segment parameters. Report 1166-03, New York University.\uFF08\u8EAB\u9577\u6BD4\u306E\u51FA\u5178\u3002\u6280\u8853\u5831\u544A\uFF09","Dempster WT (1955). Space requirements of the seated operator. WADC Technical Report 55-159.\uFF08\u8CEA\u91CF\u6BD4\u306E\u51FA\u5178\u3002\u6280\u8853\u5831\u544A\uFF09","Official Baseball Rules\uFF08\u30DE\u30A6\u30F3\u30C9\u5BF8\u6CD5\uFF1A\u9AD8\u305510\u30A4\u30F3\u30C1\u3001\u6295\u624B\u677F\u524D\u65B96\u30A4\u30F3\u30C1\u304B\u30891\u30D5\u30A3\u30FC\u30C8\u306B\u3064\u304D1\u30A4\u30F3\u30C1\u306E\u50BE\u659C\u3001\u6295\u624B\u677F\u524D\u7E01\u304B\u3089\u672C\u5841\u307E\u306760\u30D5\u30A3\u30FC\u30C86\u30A4\u30F3\u30C1\uFF09"],Sf=[["\u9AA8\u76E4\u56DE\u65CB\u89D2\u5EA6","\u5DE6\u53F3\u80A1\u95A2\u7BC0\u4E2D\u5FC3\u3092\u7D50\u3076\u7DDA\uFF08\u53F3\u2192\u5DE6\uFF09\u304B\u3089\u6C42\u3081\u305F\u9AA8\u76E4\u524D\u65B9\u30D9\u30AF\u30C8\u30EB\u3092\u6C34\u5E73\u9762\u306B\u6295\u5F71\u3057\u305F\u5411\u304D","\u524D\u65B9\u30D9\u30AF\u30C8\u30EB\u304C\u6295\u7403\u65B9\u5411\u306B\u76F4\u4EA4\uFF08\u4E09\u5841\u5074\u3092\u5411\u304F\u5B8C\u5168\u306A\u6A2A\u5411\u304D\uFF09","\u6295\u7403\u65B9\u5411\u3078\u958B\u304F\u5411\u304D\uFF08\u53F3\u6295\u3052\u3092\u4E0A\u304B\u3089\u898B\u3066\u53CD\u6642\u8A08\u56DE\u308A\uFF09","\u6C34\u5E73\u9762\u6295\u5F71"],["\u80F8\u90ED\u56DE\u65CB\u89D2\u5EA6","\u80F8\u90ED\u5EA7\u6A19\u7CFB\u306E\u5DE6\u53F3\u8EF8\u3092\u6C34\u5E73\u9762\u306B\u6295\u5F71\u3057\u305F\u5411\u304D","\u540C\u4E0A","\u540C\u4E0A","\u6C34\u5E73\u9762\u6295\u5F71"],["\u9AA8\u76E4\u3068\u80F8\u90ED\u306E\u56DE\u65CB\u89D2\u5EA6\u5DEE","\u9AA8\u76E4\u56DE\u65CB\u89D2\u5EA6 \u2212 \u80F8\u90ED\u56DE\u65CB\u89D2\u5EA6","0\uFF08\u540C\u3058\u5411\u304D\uFF09","\u9AA8\u76E4\u304C\u80F8\u90ED\u3088\u308A\u958B\u3044\u3066\u3044\u308B","\u2014"],["\u9AA8\u76E4\uFF0F\u80F8\u90ED\u306E\u56DE\u65CB\u89D2\u901F\u5EA6","\u30BB\u30B0\u30E1\u30F3\u30C8\u89D2\u901F\u5EA6\u30D9\u30AF\u30C8\u30EB\u306E\u9577\u8EF8\uFF08Y\u8EF8\uFF09\u6210\u5206\u3002\u96A3\u63A5\u30D5\u30EC\u30FC\u30E0\u306E\u59FF\u52E2\u56DB\u5143\u6570\u306E\u5DEE\u5206\u304B\u3089\u7B97\u51FA","\u2014","\u6295\u7403\u65B9\u5411\u3078\u958B\u304F\u56DE\u65CB","\u4E2D\u5FC3\u5DEE\u5206\uFF08\xB12 ms\uFF09"],["\u4F53\u5E79\u524D\u50BE\u89D2\u5EA6","\u80A1\u95A2\u7BC0\u4E2D\u5FC3\u306E\u4E2D\u70B9\u2192\u5DE6\u53F3\u80A9\u95A2\u7BC0\u4E2D\u5FC3\u306E\u4E2D\u70B9\u306E\u30D9\u30AF\u30C8\u30EB\u3092\u77E2\u72B6\u9762\uFF08X\u2013Y\uFF09\u306B\u6295\u5F71\u3057\u3001\u925B\u76F4\u304B\u3089\u306E\u89D2\u5EA6","\u76F4\u7ACB","\u672C\u5841\u65B9\u5411\u3078\u50BE\u304F","\u6295\u5F71\u89D2"],["\u4F53\u5E79\u5074\u5C48\u89D2\u5EA6","\u540C\u30D9\u30AF\u30C8\u30EB\u3092\u524D\u984D\u9762\uFF08Z\u2013Y\uFF09\u306B\u6295\u5F71\u3057\u3001\u925B\u76F4\u304B\u3089\u306E\u89D2\u5EA6","\u76F4\u7ACB","\u30B0\u30ED\u30FC\u30D6\u5074\uFF08\u975E\u6295\u7403\u5074\uFF09\u3078\u50BE\u304F","\u6295\u5F71\u89D2"],["\u9AA8\u76E4\u524D\u50BE\u30FB\u5074\u65B9\u50BE\u659C","\u9AA8\u76E4\u5EA7\u6A19\u7CFB\u306E\u30AA\u30A4\u30E9\u30FC\u89D2\uFF08Y\u56DE\u65CB\u2192Z\u5074\u65B9\u50BE\u659C\u2192X\u524D\u50BE\uFF09","\u89E3\u5256\u5B66\u7684\u7ACB\u4F4D","\u524D\u50BE\uFF1A\u524D\u65B9\u3078\uFF0F\u5074\u65B9\u50BE\u659C\uFF1A\u975E\u6295\u7403\u5074\u306E\u9AA8\u76E4\u304C\u4E0A\u304C\u308B","Y\u2013Z\u2013X"],["\u80A9\u95A2\u7BC0\u5916\u8EE2\uFF08\u6319\u4E0A\uFF09","\u80F8\u90ED\u306B\u5BFE\u3059\u308B\u4E0A\u8155\u3002ISB\u63A8\u5968\u306E\u4E0A\u8155\u80F8\u90ED\u7CFB Y\u2013X\u2032\u2013Y\u2033\uFF08\u6319\u4E0A\u9762\u2192\u6319\u4E0A\u2192\u8EF8\u56DE\u65CB\uFF09\u306E\u7B2C2\u89D2","\u4E0A\u8155\u304C\u4F53\u5E79\u306B\u6CBF\u3063\u3066\u4E0B\u5782","\u6319\u4E0A","Y\u2013X\u2032\u2013Y\u2033"],["\u80A9\u95A2\u7BC0\u6C34\u5E73\u5185\u8EE2","\u540C\u7B2C1\u89D2\uFF08\u6319\u4E0A\u9762\uFF09\u30020\xB0=\u4E0A\u8155\u304C\u80F8\u90ED\u306E\u524D\u984D\u9762\u5185","\u524D\u984D\u9762","\u524D\u65B9\uFF08\u6C34\u5E73\u5185\u8EE2\uFF09\u3002\u8CA0\u5024\u306F\u6C34\u5E73\u5916\u8EE2","Y\u2013X\u2032\u2013Y\u2033"],["\u80A9\u95A2\u7BC0\u5916\u65CB","\u540C\u7B2C3\u89D2\uFF08\u8EF8\u56DE\u65CB\uFF09","\u5916\u8EE290\xB0\u30FB\u8098\u5C48\u66F290\xB0\u3067\u524D\u8155\u304C\u80F8\u90ED\u524D\u65B9\u3092\u5411\u304F","\u5916\u65CB\uFF08\u524D\u8155\u304C\u5F8C\u65B9\u3078\u5012\u308C\u308B\u5411\u304D\uFF09\u3002\u8CA0\u5024\u306F\u5185\u65CB","Y\u2013X\u2032\u2013Y\u2033"],["\u80A9\u95A2\u7BC0\u5C48\u66F2\uFF08\u6D3E\u751F\u5024\uFF09","\u4E0A\u8155\u9577\u8EF8\u304C\u80F8\u90ED\u306E\u524D\u984D\u9762\u304B\u3089\u524D\u65B9\u3078\u50BE\u304F\u89D2\u5EA6 asin(\u4E0A\u8155\u5358\u4F4D\u30D9\u30AF\u30C8\u30EB\u306E\u80F8\u90ED\u524D\u65B9\u6210\u5206)\u3002\u72EC\u7ACB\u3057\u305F\u81EA\u7531\u5EA6\u3067\u306F\u306A\u304F\u8868\u793A\u306E\u307F\uFF08\u91CD\u8907\u6307\u5B9A\u3092\u907F\u3051\u308B\u305F\u3081\uFF09","\u4E0A\u8155\u304C\u524D\u984D\u9762\u5185","\u524D\u65B9\uFF08\u5C48\u66F2\uFF09","\u5916\u8EE2\u30FB\u6C34\u5E73\u5185\u8EE2\u304B\u3089\u6D3E\u751F"],["\u8098\u95A2\u7BC0\u5C48\u66F2","\u4E0A\u8155\u30D9\u30AF\u30C8\u30EB\uFF08\u80A9\u2192\u8098\uFF09\u3068\u524D\u8155\u30D9\u30AF\u30C8\u30EB\uFF08\u8098\u2192\u624B\u95A2\u7BC0\uFF09\u306E\u306A\u3059\u89D2","\u5B8C\u5168\u4F38\u5C55","\u5C48\u66F2","2\u30D9\u30AF\u30C8\u30EB\u89D2"],["\u524D\u8155\u56DE\u5185","\u4E0A\u8155\u5EA7\u6A19\u7CFB\u306B\u5BFE\u3059\u308B\u524D\u8155\u306E\u9577\u8EF8\u56DE\u65CB","\u4E2D\u9593\u4F4D\uFF08\u6BCD\u6307\u304C\u4E0A\u30FB\u624B\u638C\u304C\u5185\u5074\uFF09","\u56DE\u5185","\u2014"],["\u624B\u95A2\u7BC0\u638C\u5C48\u30FB\u6A48\u5C48","\u524D\u8155\u5EA7\u6A19\u7CFB\u306B\u5BFE\u3059\u308B\u624B\u90E8\u306E\u30AA\u30A4\u30E9\u30FC\u89D2\uFF08X\u2192Z\uFF09","\u4E2D\u9593\u4F4D","\u638C\u5C48\uFF0F\u6A48\u5C48","X\u2013Z\u2013Y"],["\u80A1\u95A2\u7BC0\u5C48\u66F2\u30FB\u5185\u5916\u8EE2\u30FB\u5185\u5916\u65CB","\u9AA8\u76E4\u5EA7\u6A19\u7CFB\u306B\u5BFE\u3059\u308B\u5927\u817F\u306E\u30AA\u30A4\u30E9\u30FC\u89D2\uFF08X\u5C48\u66F2\u2192Z\u5185\u5916\u8EE2\u2192Y\u56DE\u65CB\uFF09","\u89E3\u5256\u5B66\u7684\u7ACB\u4F4D","\u5C48\u66F2\uFF0F\u5916\u8EE2\uFF0F\u5185\u65CB","X\u2013Z\u2013Y\uFF08ISB 2002\u306B\u6E96\u3058\u305F\u9806\u5E8F\uFF09"],["\u819D\u95A2\u7BC0\u5C48\u66F2","\u5927\u817F\u30D9\u30AF\u30C8\u30EB\u3068\u4E0B\u817F\u30D9\u30AF\u30C8\u30EB\u306E\u306A\u3059\u89D2","\u5B8C\u5168\u4F38\u5C55","\u5C48\u66F2","2\u30D9\u30AF\u30C8\u30EB\u89D2"],["\u8DB3\u95A2\u7BC0\u5E95\u80CC\u5C48","\u4E0B\u817F\u9577\u8EF8\u3068\u8DB3\u90E8\u524D\u65B9\u8EF8\u306E\u306A\u3059\u89D2 \u2212 90\xB0","\u4E0B\u817F\u22A5\u8DB3\u5E95","\u5E95\u5C48","2\u30D9\u30AF\u30C8\u30EB\u89D2"],["\u8DB3\u90E8\u306E\u5411\u304D","\u8DB3\u90E8\u524D\u65B9\u8EF8\u3092\u6C34\u5E73\u9762\u306B\u6295\u5F71\u3057\u305F\u3001\u6295\u7403\u65B9\u5411\u304B\u3089\u306E\u89D2\u5EA6","\u6295\u7403\u65B9\u5411","\u6295\u7403\u8155\u5074\uFF08\u30AF\u30ED\u30FC\u30BA\u30C9\uFF09\u3078\u5411\u304F","\u6295\u5F71\u89D2"]],wf=[["\u30B9\u30C6\u30C3\u30D7\u9577 [cm]","MKH\u6642\u306E\u8EF8\u811A\u8DB3\u95A2\u7BC0\u4E2D\u5FC3\u3068FC\u6642\u306E\u8E0F\u307F\u8FBC\u307F\u811A\u8DB3\u95A2\u7BC0\u4E2D\u5FC3\u306E\u6295\u7403\u65B9\u5411\uFF08X\uFF09\u8DDD\u96E2"],["\u30B9\u30C6\u30C3\u30D7\u9577\u8EAB\u9577\u6BD4 [%]","\u30B9\u30C6\u30C3\u30D7\u9577 \xF7 \u8EAB\u9577 \xD7 100"],["\u30B9\u30C6\u30C3\u30D7\u65B9\u5411 [deg]","atan2(\u5DE6\u53F3\u65B9\u5411\u8DDD\u96E2, \u30B9\u30C6\u30C3\u30D7\u9577)\u3002\u6B63\uFF1D\u30A4\u30F3\u30B9\u30C6\u30C3\u30D7\uFF08\u6295\u7403\u8155\u5074\u3078\u8E0F\u307F\u51FA\u3059\uFF09"],["\u8EAB\u4F53\u91CD\u5FC3 [m]","\u03A3(m_i\xB7r_i) \xF7 \u03A3m_i\u3002m_i\u306FDempster/Winter\u306E\u8CEA\u91CF\u6BD4\u3001r_i\u306F\u5404\u30BB\u30B0\u30E1\u30F3\u30C8\u91CD\u5FC3\uFF08\u56DB\u80A2\u306F\u8FD1\u4F4D\u7AEF\u304B\u3089\u306E\u6BD4\u3001\u4F8B\uFF1A\u4E0A\u81550.436\u3001\u5927\u817F0.433\uFF09"],["\u9AA8\u76E4\u30FB\u80F8\u90ED\u56DE\u65CB\u89D2\u5EA6 [deg]","a = Y \xD7 r\uFF08r\u306F\u53F3\u2192\u5DE6\u306E\u5DE6\u53F3\u8EF8\uFF09\u3001\u03B8 = atan2(a_x, a_z)"],["\u56DE\u65CB\u89D2\u901F\u5EA6 [deg/s]","\u03C9 = 2\xB7log(q(t+\u0394t)\xB7q(t\u2212\u0394t)\u207B\xB9) / (2\u0394t)\u3001\u9577\u8EF8\u6210\u5206 \u03C9\xB7\u0177_segment"],["\u80A9\u95A2\u7BC0\u5185\u65CB\u89D2\u901F\u5EA6 [deg/s]","\u2212d(\u5916\u65CB\u89D2\u5EA6)/dt\uFF08\u4E2D\u5FC3\u5DEE\u5206\u3001\u0394t = 2 ms\uFF09"],["\u8098\u95A2\u7BC0\u4F38\u5C55\u89D2\u901F\u5EA6 [deg/s]","\u2212d(\u8098\u5C48\u66F2\u89D2\u5EA6)/dt"],["\u4F53\u5E79\u524D\u50BE [deg]","atan2(\u0394x, \u0394y)\u3001\u0394 = \u80A9\u4E2D\u70B9 \u2212 \u80A1\u95A2\u7BC0\u4E2D\u70B9"],["\u4F53\u5E79\u5074\u5C48 [deg]","atan2(\u2212\u0394z, \u0394y)"],["\u80A9\u95A2\u7BC0\u89D2\u5EA6","R = R_thorax\u207B\xB9\xB7R_humerus \u3092 Ry(\u6C34\u5E73\u5185\u8EE2)\xB7Rz(\u2212\u5916\u8EE2)\xB7Ry(\u2212\u5916\u65CB)\uFF08\u53F3\uFF09\u306B\u5206\u89E3"],["\u30EA\u30EA\u30FC\u30B9\u9AD8 [cm]","BR\u6642\u306E\u30DC\u30FC\u30EB\u4E2D\u5FC3\u306E\u9AD8\u3055 \u2212 \u30D5\u30A3\u30FC\u30EB\u30C9\u9762\uFF08\u30DE\u30A6\u30F3\u30C9\u4F7F\u7528\u6642\u306F\u6295\u624B\u677F\u4E0A\u9762\u221225.4 cm\uFF09"],["\u30EA\u30EA\u30FC\u30B9\u306E\u5DE6\u53F3\u4F4D\u7F6E [cm]","BR\u6642\u306E\u30DC\u30FC\u30EB\u4E2D\u5FC3\u306EZ\u5EA7\u6A19\uFF08\u6295\u7403\u8155\u5074\u3092\u6B63\uFF09"],["\u30A8\u30AF\u30B9\u30C6\u30F3\u30B7\u30E7\u30F3 [cm]","BR\u6642\u306E\u30DC\u30FC\u30EB\u4E2D\u5FC3\u3068\u6295\u624B\u677F\u524D\u7E01\u306E\u6295\u7403\u65B9\u5411\u8DDD\u96E2"],["\u30A2\u30FC\u30E0\u30B9\u30ED\u30C3\u30C8 [deg]","BR\u6642\u306E\u300C\u6295\u7403\u5074\u80A9\u95A2\u7BC0\u4E2D\u5FC3\u2192\u30DC\u30FC\u30EB\u4E2D\u5FC3\u300D\u30D9\u30AF\u30C8\u30EB\u306E\u524D\u984D\u9762\u4E0A\u306E\u6C34\u5E73\u304B\u3089\u306E\u89D2\u5EA6\uFF0890\xB0\uFF1D\u771F\u4E0A\uFF09"]],Ef=["\u672C\u30A2\u30D7\u30EA\u306E\u52D5\u4F5C\u306F\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u306A\u304F\u3001\u6587\u732E\u3067\u5831\u544A\u3055\u308C\u305F\u7BC4\u56F2\u3092\u53C2\u8003\u306B\u30D1\u30E9\u30E1\u30FC\u30BF\u304B\u3089\u751F\u6210\u3057\u305F\u6559\u80B2\u7528\u306E\u5408\u6210\u30E2\u30C7\u30EB\uFF08\u533A\u5206\u2463\u2464\uFF09\u3067\u3042\u308B\u3002\u7279\u5B9A\u306E\u6295\u624B\u3092\u518D\u73FE\u3057\u305F\u3082\u306E\u3067\u306F\u306A\u3044\u3002","\u5404\u95A2\u7BC0\u89D2\u5EA6\u30FB\u89D2\u901F\u5EA6\u30FB\u91CD\u5FC3\u306F\u5408\u6210\u30E2\u30C7\u30EB\u306E\u5EA7\u6A19\u304B\u3089\u8A08\u7B97\u3057\u305F\u5024\u3067\u3042\u308A\u3001\u305D\u306E\u5024\u304B\u3089\u7403\u901F\u30FB\u50B7\u5BB3\u30EA\u30B9\u30AF\u30FB\u95A2\u7BC0\u30C8\u30EB\u30AF\u30FB\u5730\u9762\u53CD\u529B\u3092\u63A8\u5B9A\u30FB\u65AD\u5B9A\u3059\u308B\u3053\u3068\u306F\u3067\u304D\u306A\u3044\u3002","\u5730\u9762\u53CD\u529B\u306F\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3092\u8AAD\u307F\u8FBC\u307E\u306A\u3044\u9650\u308A\u3001\u6587\u732E\u5024\u3092\u76EE\u5B89\u3068\u3057\u305F\u6A21\u5F0F\u56F3\uFF08\u6559\u80B2\u7528\uFF09\u3067\u3042\u308B\u3002\u904B\u52D5\u5B66\u30C7\u30FC\u30BF\u304B\u3089\u63A8\u5B9A\u3057\u305F\u3082\u306E\u3067\u306F\u306A\u3044\u3002","\u30EA\u30EA\u30FC\u30B9\u5F8C\u306E\u30DC\u30FC\u30EB\u306E\u521D\u901F\uFF08140 km/h\uFF09\u3068\u65B9\u5411\u306F\u8868\u793A\u7528\u306E\u4EEE\u5B9A\u5024\u3067\u3001\u30E2\u30C7\u30EB\u306E\u624B\u90E8\u901F\u5EA6\u304B\u3089\u8A08\u7B97\u3057\u305F\u3082\u306E\u3067\u306F\u306A\u3044\u3002","\u30BB\u30B0\u30E1\u30F3\u30C8\u306F\u525B\u4F53\u3067\u3001\u76AE\u819A\u30FB\u7B4B\u306E\u5909\u5F62\u3001\u80A9\u7532\u4E0A\u8155\u30EA\u30BA\u30E0\u3001\u810A\u67F1\u306E\u5206\u7BC0\u904B\u52D5\u3001\u8DB3\u90E8\u306E\u5185\u5916\u53CD\u306F\u7C21\u7565\u5316\u3057\u3066\u3044\u308B\u3002\u80A9\u7532\u9AA8\u306E\u89D2\u5EA6\u306F\u80A9\u95A2\u7BC0\u4E2D\u5FC3\u306E\u4F4D\u7F6E\u3068\u5916\u89B3\u306E\u307F\u306B\u53CD\u6620\u3055\u308C\u3001\u4E0A\u8155\u89D2\u5EA6\u306F\u80F8\u90ED\u57FA\u6E96\uFF08\u4E0A\u8155\u80F8\u90ED\u89D2\uFF09\u3067\u5B9A\u7FA9\u3057\u3066\u3044\u308B\u3002","\u4E21\u624B\u3092\u5408\u308F\u305B\u3066\u3044\u308B\u5C40\u9762\uFF08\u6295\u7403\u958B\u59CB\u301CHS\uFF09\u3067\u306F\u3001\u4E0A\u80A2\u306FIK\u306B\u3088\u308A\u4E21\u624B\u306E\u4F4D\u7F6E\u304B\u3089\u6C7A\u307E\u308B\u305F\u3081\u3001\u95A2\u7BC0\u89D2\u5EA6\u306E\u7DE8\u96C6\u306F\u53CD\u6620\u3055\u308C\u306B\u304F\u3044\u3002\u63A5\u5730\u4E2D\u306E\u4E0B\u80A2\u306FIK\uFF08\u9AA8\u76E4\u4F4D\u7F6E\u3068\u8DB3\u90E8\u4F4D\u7F6E\u304B\u3089\u6C7A\u5B9A\uFF09\u3067\u3042\u308A\u3001\u80A1\u95A2\u7BC0\u5C48\u66F2\u30FB\u5185\u5916\u8EE2\u306F\u8868\u793A\u306E\u307F\u3068\u306A\u308B\u3002","\u7814\u7A76\u9593\u3067\u89D2\u5EA6\u306E\u5B9A\u7FA9\u30FB\u5EA7\u6A19\u7CFB\u304C\u7570\u306A\u308B\u305F\u3081\u3001\u6587\u732E\u5024\u3068\u672C\u30A2\u30D7\u30EA\u306E\u5024\u3092\u76F4\u63A5\u6BD4\u8F03\u3059\u308B\u5834\u5408\u306F\u3001\u4E0A\u8A18\u306E\u5B9A\u7FA9\u306E\u9055\u3044\u306B\u6CE8\u610F\u3059\u308B\u3053\u3068\u3002"],Tf=[["\u2460","\u672C\u4EBA\u306E\u5B9F\u6E2C\u30C7\u30FC\u30BF","\u8AAD\u307F\u8FBC\u3093\u3060\u5730\u9762\u53CD\u529BCSV\uFF0F\u30C1\u30E3\u30F3\u30CD\u30EBCSV\uFF08\u300C\u5B9F\u6E2C\u300D\u3068\u3057\u3066\u8AAD\u307F\u8FBC\u3093\u3060\u5834\u5408\uFF09"],["\u2461","\u7814\u7A76\u8AD6\u6587\u306B\u8A18\u8F09\u3055\u308C\u305F\u6570\u5024","MER 175\xB0\u3001\u5185\u65CB\u89D2\u901F\u5EA6\u30D4\u30FC\u30AF\u7D047000\xB0/s\u3001MER\u306FBR\u7D0430 ms\u524D\uFF08Dillman 1993\uFF09\u3001\u8EF8\u811A0.35 BW\u30FB\u8E0F\u307F\u8FBC\u307F\u811A0.72 BW\uFF08MacWilliams 1998\uFF09"],["\u2462","\u7814\u7A76\u8AD6\u6587\u304B\u3089\u7B97\u51FA\u3057\u305F\u6570\u5024","\u8EAB\u4F53\u90E8\u5206\u306E\u9577\u3055\u6BD4\u30FB\u8CEA\u91CF\u6BD4\u30FB\u91CD\u5FC3\u4F4D\u7F6E\u6BD4\uFF08Winter 2009\u306E\u8868\u304B\u3089\u7B97\u51FA\uFF09"],["\u2463","\u88DC\u9593\u306B\u3088\u3063\u3066\u751F\u6210\u3057\u305F\u6570\u5024","\u30AD\u30FC\u30D5\u30EC\u30FC\u30E0\u9593\u306EPCHIP\u88DC\u9593\u3001\u30D9\u30EB\u578B\u89D2\u901F\u5EA6\u30D7\u30ED\u30D5\u30A1\u30A4\u30EB\u3001500 Hz\u306E\u5168\u6642\u7CFB\u5217"],["\u2464","\u6559\u80B2\u76EE\u7684\u3067\u4EEE\u5B9A\u3057\u305F\u6570\u5024","\u30B9\u30C6\u30C3\u30D7\u957783%\u3001\u819D\u89D2\u5EA6\u3001\u4F53\u5E79\u524D\u50BE\u3001\u56DE\u65CB\u30BF\u30A4\u30DF\u30F3\u30B0\u3001\u9AA8\u76E4\u30FB\u80F8\u90ED\u30FB\u8098\u306E\u30D4\u30FC\u30AF\u89D2\u901F\u5EA6\u306A\u3069\uFF08\u6587\u732E\u306E\u5831\u544A\u7BC4\u56F2\u3092\u53C2\u8003\u306B\u8A2D\u5B9A\uFF09"]];var Hh=[{id:"piv",jp:"\u8EF8\u811A",en:"Pivot leg",joints:["hipR","kneeR","ankleR"]},{id:"str",jp:"\u8E0F\u307F\u8FBC\u307F\u811A",en:"Stride leg",joints:["hipL","kneeL","ankleL"]},{id:"pel",jp:"\u9AA8\u76E4",en:"Pelvis",joints:["pelvis"]},{id:"trk",jp:"\u4F53\u5E79\u30FB\u80F8\u90ED",en:"Trunk / Thorax",joints:["T12","C7"]},{id:"arm",jp:"\u6295\u7403\u5074\u4E0A\u80A2",en:"Throwing arm",joints:["shR","elR","wrR"]},{id:"glv",jp:"\u975E\u6295\u7403\u5074\u4E0A\u80A2",en:"Glove arm",joints:["shL","elL","wrL"]}],Af="\u63A5\u5730\u4E2D\u306FIK\uFF08\u9AA8\u76E4\u4F4D\u7F6E\u3068\u8DB3\u90E8\u4F4D\u7F6E\uFF09\u3067\u6C7A\u307E\u308B\u305F\u3081\u8868\u793A\u306E\u307F",xy=(n,t,e)=>n.C[(t==="R"?"piv":"str")+".hy"](e)<=.002,rr=(n,t)=>(e,i)=>{let s=n==="R"?"piv":"str",r=xy(e,n,i);switch(t){case"knee":return r?n==="R"&&i>=0?{ro:"\u63A5\u5730\u5F8C\u306E\u8EF8\u811A\u306F\u5F15\u304D\u305A\u308A\u5C40\u9762\u306E\u305F\u3081IK\u3067\u6C7A\u5B9A\uFF08\u8868\u793A\u306E\u307F\uFF09"}:{ch:"pelvis.y",step:.01}:{ch:s+".hy",step:.01};case"hipFlex":return r?{ro:Af}:{ch:s+".x",step:.02};case"hipAbd":return r?{ro:Af}:{ch:s+".z",step:.02};case"hipRot":return{ch:s+".swivel",step:5};case"ankle":return{ch:s+".pitch",step:5};case"footDir":return{ch:s+".yaw",step:5}}},Zn=n=>(t,e)=>t.C["hands.w"](e)>.5?{ro:"\u4E21\u624B\u3092\u5408\u308F\u305B\u3066\u3044\u308B\u5C40\u9762\u306F\u4E21\u624B\u306E\u4F4D\u7F6E\u304B\u3089IK\u3067\u6C7A\u5B9A\uFF08\u8868\u793A\u306E\u307F\uFF09"}:{ch:n,step:5},Jn=n=>()=>({ch:n,step:5}),Vh=[...["R","L"].flatMap(n=>{let t=n==="R"?"piv":"str";return[{g:t,k:"hipFlex"+n,jp:"\u80A1\u95A2\u7BC0 \u5C48\u66F2(+)\u30FB\u4F38\u5C55(\u2212)",en:"Hip flexion / extension",min:-60,max:140,j:"hip"+n,h:rr(n,"hipFlex")},{g:t,k:"hipAbd"+n,jp:"\u80A1\u95A2\u7BC0 \u5916\u8EE2(+)\u30FB\u5185\u8EE2(\u2212)",en:"Hip abduction / adduction",min:-50,max:80,j:"hip"+n,h:rr(n,"hipAbd")},{g:t,k:"hipRot"+n,jp:"\u80A1\u95A2\u7BC0 \u5185\u65CB(+)\u30FB\u5916\u65CB(\u2212)",en:"Hip internal / external rotation",min:-70,max:70,j:"hip"+n,h:rr(n,"hipRot")},{g:t,k:"knee"+n,jp:"\u819D\u95A2\u7BC0 \u5C48\u66F2(+)\u30FB\u4F38\u5C55",en:"Knee flexion / extension",min:0,max:150,j:"knee"+n,h:rr(n,"knee")},{g:t,k:"ankle"+n,jp:"\u8DB3\u95A2\u7BC0 \u5E95\u5C48(+)\u30FB\u80CC\u5C48(\u2212)",en:"Ankle plantar / dorsiflexion",min:-40,max:80,j:"ankle"+n,h:rr(n,"ankle")},{g:t,k:"footDir"+n,jp:n==="R"?"\u8DB3\u90E8\u306E\u5411\u304D\uFF08\u6295\u7403\u65B9\u5411\u57FA\u6E96\uFF09":"\u8DB3\u90E8\u306E\u5411\u304D\uFF08\u63A5\u5730\u6642\u306E\u5411\u304D\uFF09",en:"Foot progression angle",min:-40,max:120,j:"ankle"+n,h:rr(n,"footDir")}]}),{g:"pel",k:"pelvisTilt",jp:"\u9AA8\u76E4 \u524D\u50BE(+)\u30FB\u5F8C\u50BE(\u2212)",en:"Pelvic anterior / posterior tilt",min:-30,max:60,j:"pelvis",h:Jn("pelvis.tilt")},{g:"pel",k:"pelvisObl",jp:"\u9AA8\u76E4 \u5074\u65B9\u50BE\u659C\uFF08\u975E\u6295\u7403\u5074\u304C\u4E0A:+\uFF09",en:"Pelvic obliquity",min:-30,max:30,j:"pelvis",h:Jn("pelvis.obl")},{g:"pel",k:"pelvisOpen",jp:"\u9AA8\u76E4 \u6C34\u5E73\u9762\u56DE\u65CB\uFF08\u958B\u304D:+\uFF09",en:"Pelvic rotation",min:-60,max:160,j:"pelvis",h:Jn("pelvis.open")},{g:"trk",k:"trunkFwd",jp:"\u4F53\u5E79 \u524D\u50BE(+)\u30FB\u5F8C\u50BE(\u2212)",en:"Trunk forward / backward tilt",min:-30,max:80,j:"T12",h:Jn("trunk.fwd")},{g:"trk",k:"trunkLat",jp:"\u4F53\u5E79 \u5074\u5C48\uFF08\u30B0\u30ED\u30FC\u30D6\u5074:+\uFF09",en:"Trunk lateral tilt",min:-50,max:60,j:"T12",h:Jn("trunk.lat")},{g:"trk",k:"trunkOpen",jp:"\u80F8\u90ED \u6C34\u5E73\u9762\u56DE\u65CB\uFF08\u958B\u304D:+\uFF09",en:"Upper trunk rotation",min:-70,max:170,j:"T12",h:Jn("trunk.open")},{g:"trk",k:"trunkRel",jp:"\u9AA8\u76E4\u306B\u5BFE\u3059\u308B\u80F8\u90ED\u306E\u76F8\u5BFE\u56DE\u65CB",en:"Thorax rotation relative to pelvis",min:-90,max:90,j:"T12",h:Jn("trunk.open")},{g:"arm",k:"shFlexR",jp:"\u80A9\u95A2\u7BC0 \u5C48\u66F2(+)\u30FB\u4F38\u5C55(\u2212)\uFF08\u6D3E\u751F\u5024\uFF09",en:"Shoulder flexion / extension (derived)",min:-90,max:200,j:"shR",h:()=>({ro:"\u91CD\u8907\u6307\u5B9A\u3092\u907F\u3051\u308B\u305F\u3081\u3001\u5916\u8EE2\u30FB\u6C34\u5E73\u5185\u8EE2\u30FB\u5916\u65CB\u304B\u3089\u7B97\u51FA\u3057\u305F\u6D3E\u751F\u5024\uFF08\u8868\u793A\u306E\u307F\uFF09"})},{g:"arm",k:"abdR",jp:"\u80A9\u95A2\u7BC0 \u5916\u8EE2\uFF08\u6319\u4E0A\uFF09",en:"Shoulder abduction (elevation)",min:0,max:180,j:"shR",h:Zn("rArm.abd")},{g:"arm",k:"hzR",jp:"\u80A9\u95A2\u7BC0 \u6C34\u5E73\u5185\u8EE2(+)\u30FB\u6C34\u5E73\u5916\u8EE2(\u2212)",en:"Shoulder horizontal adduction / abduction",min:-90,max:140,j:"shR",h:Zn("rArm.hz")},{g:"arm",k:"erR",jp:"\u80A9\u95A2\u7BC0 \u5916\u65CB(+)\u30FB\u5185\u65CB(\u2212)",en:"Shoulder external / internal rotation",min:-90,max:190,j:"shR",h:Zn("rArm.er")},{g:"arm",k:"ch:rArm.scapPro",jp:"\u80A9\u7532\u9AA8 \u5916\u8EE2(+)\u30FB\u5185\u8EE2(\u2212)",en:"Scapular protraction / retraction",min:-40,max:40,j:"shR",h:Jn("rArm.scapPro")},{g:"arm",k:"ch:rArm.scapUp",jp:"\u80A9\u7532\u9AA8 \u4E0A\u65B9\u56DE\u65CB(+)\u30FB\u4E0B\u65B9\u56DE\u65CB(\u2212)",en:"Scapular upward / downward rotation",min:-20,max:70,j:"shR",h:Jn("rArm.scapUp")},{g:"arm",k:"ch:rArm.scapTilt",jp:"\u80A9\u7532\u9AA8 \u524D\u50BE(+)\u30FB\u5F8C\u50BE(\u2212)",en:"Scapular anterior / posterior tilt",min:-40,max:40,j:"shR",h:Jn("rArm.scapTilt")},{g:"arm",k:"elbowR",jp:"\u8098\u95A2\u7BC0 \u5C48\u66F2(+)\u30FB\u4F38\u5C55",en:"Elbow flexion / extension",min:0,max:150,j:"elR",h:Zn("rArm.elbow")},{g:"arm",k:"pronR",jp:"\u524D\u8155 \u56DE\u5185(+)\u30FB\u56DE\u5916(\u2212)",en:"Forearm pronation / supination",min:-90,max:90,j:"elR",h:Zn("rArm.pron")},{g:"arm",k:"wflexR",jp:"\u624B\u95A2\u7BC0 \u638C\u5C48(+)\u30FB\u80CC\u5C48(\u2212)",en:"Wrist flexion / extension",min:-80,max:80,j:"wrR",h:Zn("rArm.wflex")},{g:"arm",k:"wdevR",jp:"\u624B\u95A2\u7BC0 \u6A48\u5C48(+)\u30FB\u5C3A\u5C48(\u2212)",en:"Wrist radial / ulnar deviation",min:-40,max:30,j:"wrR",h:Zn("rArm.wdev")},{g:"glv",k:"shFlexL",jp:"\u80A9\u95A2\u7BC0 \u5C48\u66F2(+)\u30FB\u4F38\u5C55(\u2212)\uFF08\u6D3E\u751F\u5024\uFF09",en:"Shoulder flexion / extension (derived)",min:-90,max:200,j:"shL",h:()=>({ro:"\u5916\u8EE2\u30FB\u6C34\u5E73\u5185\u8EE2\u304B\u3089\u7B97\u51FA\u3057\u305F\u6D3E\u751F\u5024\uFF08\u8868\u793A\u306E\u307F\uFF09"})},{g:"glv",k:"abdL",jp:"\u80A9\u95A2\u7BC0 \u5916\u8EE2\uFF08\u6319\u4E0A\uFF09",en:"Shoulder abduction",min:0,max:180,j:"shL",h:Zn("lArm.abd")},{g:"glv",k:"hzL",jp:"\u80A9\u95A2\u7BC0 \u6C34\u5E73\u5185\u8EE2(+)\u30FB\u6C34\u5E73\u5916\u8EE2(\u2212)",en:"Shoulder horizontal adduction",min:-90,max:140,j:"shL",h:Zn("lArm.hz")},{g:"glv",k:"elbowL",jp:"\u8098\u95A2\u7BC0 \u5C48\u66F2(+)\u30FB\u4F38\u5C55",en:"Elbow flexion / extension",min:0,max:150,j:"elL",h:Zn("lArm.elbow")}],Gh=Object.fromEntries(Hh.flatMap(n=>n.joints.map(t=>[t,n.id]))),Rf=[["\u4EBA\u4F53",[["body","\u4EBA\u4F53\u30E2\u30C7\u30EB"],["joints","\u95A2\u7BC0\u4E2D\u5FC3\u70B9"],["skeleton","\u9AA8\u683C\u7DDA"],["com","\u8EAB\u4F53\u91CD\u5FC3"]]],["\u8ECC\u8DE1\uFF08\u6642\u9593\u7D4C\u904E\u3092\u30B0\u30E9\u30C7\u30FC\u30B7\u30E7\u30F3\u3067\u8868\u793A\uFF09",[["trail_com","\u8EAB\u4F53\u91CD\u5FC3"],["trail_head","\u982D\u90E8"],["trail_pelvis","\u9AA8\u76E4\u4E2D\u5FC3"],["trail_shR","\u6295\u7403\u5074\u306E\u80A9\u95A2\u7BC0"],["trail_shL","\u975E\u6295\u7403\u5074\u306E\u80A9\u95A2\u7BC0"],["trail_elR","\u8098\u95A2\u7BC0"],["trail_wrR","\u624B\u95A2\u7BC0"],["trail_ball","\u30DC\u30FC\u30EB"],["trail_kneeL","\u8E0F\u307F\u8FBC\u307F\u811A\u306E\u819D"],["trail_ankleL","\u8E0F\u307F\u8FBC\u307F\u811A\u306E\u8DB3\u95A2\u7BC0"],["trail_ankleR","\u8EF8\u811A\u306E\u8DB3\u95A2\u7BC0"]]],["\u88DC\u52A9\u7DDA",[["shoulderLine","\u80A9\u3092\u7D50\u3076\u30E9\u30A4\u30F3"],["pelvisLine","\u9AA8\u76E4\u3092\u7D50\u3076\u30E9\u30A4\u30F3"],["trunkAxisLine","\u4F53\u5E79\u306E\u9577\u8EF8"],["verticalLine","\u925B\u76F4\u7DDA"],["horizontalLine","\u6C34\u5E73\u7DDA"],["pitchLine","\u6295\u7403\u65B9\u5411\u7DDA"],["contact","\u63A5\u5730\u4F4D\u7F6E"],["axis","\u56DE\u8EE2\u8EF8\uFF08\u9078\u629E\u95A2\u7BC0\uFF09"],["arc","\u89D2\u5EA6\u3092\u793A\u3059\u5186\u5F27\uFF08\u9078\u629E\u95A2\u7BC0\uFF09"],["angleLabels","\u4E3B\u8981\u306A\u89D2\u5EA6\u30E9\u30D9\u30EB"]]],["\u74B0\u5883",[["ground","\u5730\u9762"],["grid","\u30B0\u30EA\u30C3\u30C9"],["mound","\u30DE\u30A6\u30F3\u30C9\u30FB\u6295\u624B\u677F"]]]],Wh={body:!0,joints:!1,skeleton:!1,com:!1,trail_ball:!0,trail_wrR:!0,pitchLine:!0,contact:!0,axis:!0,arc:!0,angleLabels:!1,ground:!0,grid:!0,mound:!0,grf:!1,grf_v:!0,grf_ap:!0,grf_ml:!0,grf_res:!0};var Z=n=>document.querySelector(n),mt=(n,t={},e)=>{let i=document.createElement(n);for(let[s,r]of Object.entries(t))s==="class"?i.className=r:s.startsWith("on")?i.addEventListener(s.slice(2),r):i.setAttribute(s,r);return e!=null&&(i.innerHTML=e),i},ne=n=>String(n).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),as=n=>JSON.parse(JSON.stringify(n)),Of=(n,t)=>t.split(".").reduce((e,i)=>e?.[i],n),vy=(n,t,e)=>{let i=t.split("."),s=n;for(let r=0;r<i.length-1;r++)s=s[i[r]];s[i[i.length-1]]=e},Cf,Oe=n=>{let t=Z("#toast");t.textContent=n,t.classList.add("on"),clearTimeout(Cf),Cf=setTimeout(()=>t.classList.remove("on"),2600)},Ii={get(n,t){try{let e=localStorage.getItem("pb3d."+n);return e?JSON.parse(e):t}catch{return t}},set(n,t){try{localStorage.setItem("pb3d."+n,JSON.stringify(t))}catch{}}},x={P:Zs(),PB:null,M:null,res:null,MB:null,resB:null,t:0,playing:!1,dir:1,speed:.25,dur:0,loop:!0,ab:{a:null,b:null},tmode:"A",selected:null,group:"arm",target:"A",editW:60,cmp:{on:!1,layout:"side",sync:"fc",preset:"same"},view:{...Wh,...Ii.get("view",{})},trailMode:"upto",proj:"persp",orbitSel:!1,ghost:{mode:"off",n:5,interval:40,opacity:.35,events:["mkh","fc","mer","br","ft"]},grfData:null,imported:null,importedLabel:null,ksRange:"focus",ksVis:{},dirty:!1};x.P.edits=[];var Ya=Z("#c3d"),zt=new qa(Ya),Ht=new no(zt,"A"),be=new no(zt,"B");be.root.visible=!1;function ls(n="A",t=!0){let e=n==="A"?x.P:x.PB,i=Ch(e,n==="A"?x.imported:null);if(!t)return n==="A"?x.M=i:x.MB=i,i;let s=Fh(i);return n==="A"?(x.M=i,x.res=s):(x.MB=i,x.resB=s),s}var $h={A:"",B:""};function so(n="A"){let t=n==="A"?x.res:x.resB,e=n==="A"?x.P:x.PB,i=n==="A"?Ht:be,s=JSON.stringify(e.body);s!==$h[n]&&(i.setBody(t.M.A,n==="B"&&x.cmp.on&&x.cmp.layout==="overlay"?.5:1),$h[n]=s),i.setHand(e.hand),i.setTrails(t),i.setVisible(x.view)}function Fe(n={}){ls("A"),so("A"),x.cmp.on&&(ls("B"),so("B")),n.keepTime||(x.t=fe(x.t,x.res.t0,x.res.t1)),zt.buildEnv(x.P.env),kf(),Ja(),lo(),qf(),eu(),x.dirty=!0}function kf(){let n=zt.envItems||{};n.ground&&(n.ground.visible=x.view.ground),n.grid&&(n.grid.visible=x.view.grid),n.mound&&(n.mound.visible=x.view.mound),n.rubber&&(n.rubber.visible=x.view.mound||x.P.env==="flat");for(let t of["pitchLine","pitchArrow","pitchLabel"])n[t]&&(n[t].visible=x.view.pitchLine)}var yy=()=>x.res.M.tBR;function Ui(n,t=x.tmode,e=x.res){return t==="A"?Ft((n-e.t0)/(e.t1-e.t0)*100,1)+"%":t==="B"?Ft(n/e.M.tBR*100,1)+"%":(n>=0?"+":"")+Math.round(n)+" ms"}var Za=(n,t=x.res)=>(n-t.t0)/(t.t1-t.t0)*100,cs=(n,t=x.res)=>n/t.M.tBR*100;function Ja(){let n=x.res,t=n.t1-n.t0,e=h=>(h-n.t0)/t*100+"%",i=Z("#tlPhases");i.innerHTML="";for(let h of nr){let u=n.ev[h.from],d=n.ev[h.to],f=mt("div",{title:`${h.jp} / ${h.en}`},ne(h.jp));f.style.width=(d-u)/t*100+"%",f.style.background=h.color,h.id==="cock"&&(f.style.color="#07152E"),i.appendChild(f)}let s=Z("#tlEvents");s.innerHTML="";let r=Z("#timeline").clientWidth||1e3,o=-1e9,a=-1e9;for(let h of[...n.events].sort((u,d)=>u.t-d.t)){let u=(h.t-n.t0)/t*r,d=0;u-o<30&&(d=u-a<30?2:1),d===0?o=u:d===1&&(a=u);let f=mt("div",{class:"tl-ev"+(h.detected?" det":"")+(d===2?" nolab":d===1?" lv1":""),title:`${h.jp}\uFF08${h.en}\uFF09${Ui(h.t)}`},`<i></i><span>${ne(h.ab)}</span>`);f.style.left=e(h.t),f.addEventListener("pointerdown",m=>{m.stopPropagation(),Rn(h.t),ro(h.id)}),s.appendChild(f)}let l=Z("#tlAxis");l.innerHTML="";let c=[];if(x.tmode==="A")for(let h=0;h<=100;h+=10)c.push([n.t0+h/100*t,h+"%"]);else if(x.tmode==="B")for(let h=Math.ceil(cs(n.t0)/100)*100;h<=cs(n.t1);h+=100)c.push([h/100*yy(),h+"%"]);else for(let h=Math.ceil(n.t0/250)*250;h<=n.t1;h+=250)c.push([h,h+""]);for(let[h,u]of c){let d=mt("span",{},u);d.style.left=e(h),l.appendChild(d)}Qh()}function Qh(){let n=Z("#tlAB"),t=x.res;if(x.ab.a==null||x.ab.b==null){n.hidden=!0;return}let e=t.t1-t.t0;n.hidden=!1,n.style.left=(x.ab.a-t.t0)/e*100+"%",n.style.width=(x.ab.b-x.ab.a)/e*100+"%"}{let n=Z("#timeline"),t=e=>{let i=n.getBoundingClientRect(),s=fe((e.clientX-i.left)/i.width,0,1);Rn(x.res.t0+s*(x.res.t1-x.res.t0))};n.addEventListener("pointerdown",e=>{n.setPointerCapture(e.pointerId),x.playing=!1,Kn(),t(e)}),n.addEventListener("pointermove",e=>{e.buttons&&t(e)})}function Rn(n){x.t=fe(Math.round(n/en)*en,x.res.t0,x.res.t1),x.dirty=!0}function Kn(){Z("#bPlay").textContent=x.playing?"\u275A\u275A":"\u25B6\uFE0E",Z("#bRev").setAttribute("aria-pressed",x.playing&&x.dir<0)}Z("#bPlay").onclick=()=>{x.playing=!x.playing,x.playing&&(x.dir=1),x.playing&&x.t>=x.res.t1&&!x.loop&&(x.t=x.res.t0),Kn()};Z("#bRev").onclick=()=>{x.playing&&x.dir<0?x.playing=!1:(x.playing=!0,x.dir=-1),Kn()};Z("#bStepF").onclick=()=>{x.playing=!1,Kn(),Rn(x.t+en)};Z("#bStepB").onclick=()=>{x.playing=!1,Kn(),Rn(x.t-en)};var zf=()=>[...new Set(x.res.events.map(n=>n.t))].sort((n,t)=>n-t);Z("#bNextEv").onclick=()=>{let n=zf().find(t=>t>x.t+.5);n!=null&&(Rn(n),Wf())};Z("#bPrevEv").onclick=()=>{let n=zf().reverse().find(t=>t<x.t-.5);n!=null&&(Rn(n),Wf())};Z("#bLoop").onclick=n=>{x.loop=!x.loop,n.target.setAttribute("aria-pressed",x.loop)};Z("#bA").onclick=n=>{x.ab.a!=null&&Math.abs(x.ab.a-x.t)<1?x.ab.a=null:x.ab.a=x.t,x.ab.b!=null&&x.ab.a!=null&&x.ab.b<=x.ab.a&&(x.ab.b=null),n.target.setAttribute("aria-pressed",x.ab.a!=null),Qh(),Oe(x.ab.a!=null?`\u533A\u9593\u306E\u958B\u59CB\u70B9\uFF1A${Ui(x.ab.a)}`:"\u958B\u59CB\u70B9\u3092\u89E3\u9664")};Z("#bB").onclick=n=>{x.ab.b!=null&&Math.abs(x.ab.b-x.t)<1?x.ab.b=null:x.ab.b=x.t,x.ab.a!=null&&x.ab.b!=null&&x.ab.b<=x.ab.a&&(Oe("B\u70B9\u306FA\u70B9\u3088\u308A\u5F8C\u306B\u8A2D\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044"),x.ab.b=null),n.target.setAttribute("aria-pressed",x.ab.b!=null),Qh(),x.ab.b!=null&&Oe(`\u533A\u9593\u30EA\u30D4\u30FC\u30C8\uFF1A${Ui(x.ab.a??x.res.t0)} \u301C ${Ui(x.ab.b)}`)};Z("#speedSel").onchange=n=>{x.speed=+n.target.value,Z("#durSel").value="0",x.dur=0};Z("#durSel").onchange=n=>{x.dur=+n.target.value};Z("#tmodeSeg").addEventListener("click",n=>{let t=n.target.closest("button");if(t){x.tmode=t.dataset.v;for(let e of Z("#tmodeSeg").children)e.setAttribute("aria-pressed",e===t);Ja(),Kf(),x.dirty=!0}});document.addEventListener("keydown",n=>{n.target.matches("input,select,textarea")||(n.code==="Space"?(n.preventDefault(),Z("#bPlay").click()):n.key==="ArrowRight"?(Rn(x.t+(n.shiftKey?10:en)),x.playing=!1,Kn()):n.key==="ArrowLeft"?(Rn(x.t-(n.shiftKey?10:en)),x.playing=!1,Kn()):n.key==="]"?Z("#bNextEv").click():n.key==="["&&Z("#bPrevEv").click())});function Hf(){return x.dur>0?(x.res.t1-x.res.t0)/(x.dur*1e3):x.speed}Z("#handSeg").addEventListener("click",n=>{let t=n.target.closest("button");if(t){for(let e of Z("#handSeg").children)e.setAttribute("aria-pressed",e===t);x.P.hand=t.dataset.v,x.PB&&(x.PB.hand=t.dataset.v),Fe({keepTime:!0})}});Z("#styleSel").onchange=n=>{let t=Ne();by(t,n.target.value),Fe(),x.t=x.res.t0};Z("#slotSel").onchange=n=>{let t=Ne();Vf(t,n.target.value),Fe({keepTime:!0})};Z("#envSel").onchange=n=>{x.P.env=n.target.value,x.PB&&(x.PB.env=n.target.value),Fe({keepTime:!0})};Z("#panelToggle").onclick=()=>{Z("#work").classList.toggle("nopanel"),setTimeout(fo,30)};Z("#fsBtn").onclick=()=>{let n=document;try{n.fullscreenElement?n.exitFullscreen?.():n.documentElement.requestFullscreen?.()}catch{Oe("\u5168\u753B\u9762\u8868\u793A\u306F\u3053\u306E\u74B0\u5883\u3067\u306F\u5229\u7528\u3067\u304D\u307E\u305B\u3093")}};function by(n,t){n.style=t;let e=yh[t];for(let i of["tStart","tLift","tMKH","tHS","legLift"])n[i]=e[i]}function Vf(n,t){n.slot=t;let e=Oa[t];for(let i of["latBR","abdBR","fwdBR","hzBR","pronBR"])n[i]=e[i]}var Ne=()=>x.target==="B"&&x.cmp.on?x.PB:x.P;Z("#tabs").addEventListener("click",n=>{let t=n.target.closest("button");if(t){for(let e of Z("#tabs").children)e.setAttribute("aria-selected",e===t);for(let e of document.querySelectorAll(".pane"))e.hidden=e.id!=="pane-"+t.dataset.tab;x.tab=t.dataset.tab,x.dirty=!0,x.tab==="ks"&&requestAnimationFrame(ho)}});x.tab="ov";var My=[["\u30B9\u30C6\u30C3\u30D7\u9577","strideLen","cm",!0],["\u30B9\u30C6\u30C3\u30D7\u9577\u8EAB\u9577\u6BD4","strideRatio","%",!0],["\u8EAB\u4F53\u91CD\u5FC3 X\uFF08\u6295\u7403\u65B9\u5411\uFF09","comX","cm"],["\u8EAB\u4F53\u91CD\u5FC3 \u9AD8\u3055","comY","cm"],["\u9AA8\u76E4\u56DE\u65CB\u89D2\u5EA6","pelvisOpen","deg"],["\u80F8\u90ED\u56DE\u65CB\u89D2\u5EA6","trunkOpen","deg"],["\u9AA8\u76E4\u3068\u80F8\u90ED\u306E\u56DE\u65CB\u89D2\u5EA6\u5DEE","sep","deg"],["\u9AA8\u76E4\u56DE\u65CB\u89D2\u901F\u5EA6","vPelvis","deg/s"],["\u80F8\u90ED\u56DE\u65CB\u89D2\u901F\u5EA6","vTrunk","deg/s"],["\u4F53\u5E79\u524D\u50BE\u89D2\u5EA6","trunkFwd","deg"],["\u4F53\u5E79\u5074\u5C48\u89D2\u5EA6\uFF08\u30B0\u30ED\u30FC\u30D6\u5074+\uFF09","trunkLat","deg"],["\u80A9\u95A2\u7BC0\u5916\u65CB\u89D2\u5EA6","erR","deg"],["\u80A9\u95A2\u7BC0\u5916\u8EE2\u89D2\u5EA6","abdR","deg"],["\u8098\u95A2\u7BC0\u5C48\u66F2\u89D2\u5EA6","elbowR","deg"],["\u8E0F\u307F\u8FBC\u307F\u811A \u819D\u95A2\u7BC0\u5C48\u66F2\u89D2\u5EA6","kneeL","deg"],["\u30EA\u30EA\u30FC\u30B9\u9AD8\uFF08\u30D5\u30A3\u30FC\u30EB\u30C9\u9762\u304B\u3089\uFF09","relHeight","cm",!0],["\u30EA\u30EA\u30FC\u30B9\u306E\u5DE6\u53F3\u4F4D\u7F6E\uFF08\u6295\u7403\u8155\u5074+\uFF09","relSide","cm",!0],["\u30A8\u30AF\u30B9\u30C6\u30F3\u30B7\u30E7\u30F3","extension","cm",!0],["\u30A2\u30FC\u30E0\u30B9\u30ED\u30C3\u30C8\uFF08BR\uFF09","slot","deg",!0],["\u8EAB\u4F53\u91CD\u5FC3 \u5DE6\u53F3\uFF08\u6295\u7403\u8155\u5074+\uFF09","comZ","cm"]],Gf=[["\u80A9 \u6C34\u5E73\u5185\u8EE2","hzR"],["\u80A9 \u5C48\u66F2\uFF08\u6D3E\u751F\uFF09","shFlexR"],["\u524D\u8155 \u56DE\u5185","pronR"],["\u8EF8\u811A \u819D\u5C48\u66F2","kneeR"],["\u8E0F\u307F\u8FBC\u307F\u811A \u80A1\u95A2\u7BC0\u5C48\u66F2","hipFlexL"],["\u9AA8\u76E4 \u524D\u50BE","pelvisTilt"],["\u80F8\u90ED\u306E\u76F8\u5BFE\u56DE\u65CB","trunkRel"],["\u8DB3\u90E8\u306E\u5411\u304D\uFF08\u8E0F\u8FBC\uFF09","footDirL"]];function Sy(){Z("#metrics").innerHTML=My.map(([n,t,e,i])=>`<div class="metric${i?" static":""}" title="${i?"\u6295\u7403\u3054\u3068\u306E\u4EE3\u8868\u5024\uFF08FC\u307E\u305F\u306FBR\u6642\u70B9\uFF09":"\u73FE\u5728\u30D5\u30EC\u30FC\u30E0\u306E\u5024"}"><div class="k">${ne(n)}</div><div class="v"><span id="m_${t}">\u2014</span><small>${e}</small></div></div>`).join(""),Z("#angleQuick").innerHTML=Gf.map(([n,t])=>`<div class="metric"><div class="k">${ne(n)}</div><div class="v"><span id="q_${t}">\u2014</span><small>deg</small></div></div>`).join("")}Sy();var tu=null;function wy(){let n=x.res,t=n.idx(x.t),e=tu.m,i=n.stat,s=(l,c,h=1)=>{let u=document.getElementById(l);u&&(u.textContent=Ft(c,h))},r=x.P.hand==="L"?-1:1;s("m_strideLen",i.strideLen),s("m_strideRatio",i.strideRatio),s("m_comX",e.com.x*100),s("m_comY",(e.com.y-n.M.field)*100),s("m_comZ",e.com.z*100),s("m_pelvisOpen",e.pelvisOpen),s("m_trunkOpen",e.trunkOpen),s("m_sep",e.pelvisOpen-e.trunkOpen),s("m_vPelvis",n.vel.pelvis[t],0),s("m_vTrunk",n.vel.trunk[t],0),s("m_trunkFwd",e.trunkFwd),s("m_trunkLat",e.trunkLat),s("m_erR",e.erR),s("m_abdR",e.abdR),s("m_elbowR",e.elbowR),s("m_kneeL",e.kneeL),s("m_relHeight",i.relHeight),s("m_relSide",i.relSide),s("m_extension",i.extension),s("m_slot",i.slot);for(let[,l]of Gf)s("q_"+l,e[l]);let o=rf(n,x.t);Z("#phaseJp").textContent=o.jp,Z("#phaseEn").textContent=o.en,Z("#phaseChip").style.borderLeftColor=o.color,Z("#pcJp").textContent=o.jp,Z("#pcEn").textContent=o.en,Z("#pcDot").style.background=o.color,Z("#pcTime").innerHTML=`<div><dt>\u5168\u4F53 %\uFF08\u30E2\u30FC\u30C9A\uFF09</dt><dd>${Ft(Za(x.t),1)}%</dd></div><div><dt>FC\u2192BR %\uFF08\u30E2\u30FC\u30C9B\uFF09</dt><dd>${Ft(cs(x.t),1)}%</dd></div><div><dt>\u5B9F\u6642\u9593\uFF08FC=0\uFF09</dt><dd>${x.t>=0?"+":""}${Math.round(x.t)} ms</dd></div>`,Z("#timeChip").textContent=`${Ui(x.t)}\u3000|\u3000${x.t>=0?"+":""}${Math.round(x.t)} ms`,Z("#tRead").textContent=`${Ui(x.t)}\uFF08${x.t>=0?"+":""}${Math.round(x.t)} ms\uFF09\uFF0F\u518D\u751F \xD7${Ft(Hf(),3)}`;let a=n.t1-n.t0;Z("#tlHead").style.left=(x.t-n.t0)/a*100+"%";for(let l of document.querySelectorAll(".thumb"))l.setAttribute("aria-current",Math.abs(+l.dataset.t-x.t)<1.5);x.tab==="jt"&&Zf(),x.tab==="ks"&&ho()}function Ey(){Z("#qcList").innerHTML=x.res.qc.map(n=>`<li class="${n.ok?"":"ng"}"><b>${n.ok?"\u2713":"!"}</b><span>${ne(n.jp)}<small>${ne(n.val)}</small></span></li>`).join("")}function ro(n,t=x.res){let e=t.events.find(r=>r.id===n);if(!e)return;let i=Yh[n]||"",s=Z("#evCard");s.hidden=!1,s.dataset.id=n,s.innerHTML=`${i?`<img src="${i}" alt="${ne(e.jp)}\u306E\u59FF\u52E2">`:"<div></div>"}<div><h4>${ne(e.jp)} <small>${ne(e.en)}\uFF08${ne(e.ab)}\uFF09</small></h4>
  <div class="meta">\u7D4C\u904E\u6642\u9593 ${Math.round(e.t-t.t0)} ms\uFF08\u958B\u59CB\u304B\u3089\uFF09\uFF0F ${e.t>=0?"+":""}${Math.round(e.t)} ms\uFF08FC\u57FA\u6E96\uFF09\uFF0F \u5168\u4F53 ${Ft(Za(e.t,t),1)}% \uFF0F FC\u2192BR ${Ft(cs(e.t,t),1)}%\u3000${e.detected?"\uFF3B\u6642\u7CFB\u5217\u304B\u3089\u81EA\u52D5\u691C\u51FA\uFF3D":"\uFF3B\u5B9A\u7FA9\u30A4\u30D9\u30F3\u30C8\uFF3D"}</div>
  <p>${ne(yf[n])}</p></div>`}function Wf(){let n=x.res.events.find(t=>Math.abs(t.t-x.t)<1.5);n&&ro(n.id)}function eu(){let n=[...x.res.M.warn,...x.cmp.on&&x.resB?x.resB.M.warn.map(i=>"B\uFF1A"+i):[]],t=Z("#warnBox");t.hidden=!n.length,t.innerHTML=n.map(ne).join("<br>"),Ey();let e=Z("#dataBadge");x.imported?(e.textContent=`\u5916\u90E8\u30C7\u30FC\u30BF\uFF1A${x.importedLabel}`,e.classList.add("measured")):(e.textContent=x.P.videoRef?"\u52D5\u753B\u53C2\u7167\u30D5\u30A9\u30FC\u30E0\uFF082D\u63A8\u5B9A\u306B\u5F53\u3066\u306F\u3081\u305F\u5408\u6210\u30E2\u30C7\u30EB\uFF09":"\u6559\u80B2\u7528\u5408\u6210\u30E2\u30C7\u30EB\uFF08\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u3042\u308A\u307E\u305B\u3093\uFF09",e.classList.remove("measured"))}var os=null,Yh={},Pf;function Xf(){if(!os){let n=document.createElement("canvas");os=new Gs({canvas:n,antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),os.shadowMap.enabled=!0,os.shadowMap.type=Wr,os.toneMapping=Xr,os.outputColorSpace=Ze}return os}function qf(){clearTimeout(Pf),Pf=setTimeout(Ty,350)}function Ty(){let n=Xf(),t=224,e=124;n.setPixelRatio(1),n.setSize(t,e,!1);let i=new Je(30,t/e,.05,100),s=x.P.hand==="L"?-1:1;i.position.set(3.9,1.5,3.4*s),i.lookAt(.75,.9,0);let r=$f();jf("model");let o=Z("#thumbs");o.innerHTML="",Yh={};for(let l of x.res.events){Ht.update(fn(x.M,l.t),null),n.render(zt.scene,i);let c=n.domElement.toDataURL("image/jpeg",.85);Yh[l.id]=c;let h=mt("button",{class:"thumb","data-t":l.t,title:`${l.jp}\uFF08${l.en}\uFF09`},`<img alt="" src="${c}"><b>${ne(l.ab)}</b><span>${ne(l.jp)}</span><br><span>${Ui(l.t)}</span>`);h.onclick=()=>{Rn(l.t),ro(l.id),x.playing=!1,Kn()},o.appendChild(h)}Yf(r),x.dirty=!0;let a=Z("#evCard").dataset.id;a&&ro(a)}function $f(){return{a:Ht.root.visible,b:be.root.visible,helpers:Ht.helpers.visible,hb:be.helpers.visible,ghosts:Ht.ghostGroup.visible,gb:be.ghostGroup.visible,labels:Ht.labels.visible,axes:Ht.axes.visible}}function Yf(n){Ht.root.visible=n.a,be.root.visible=n.b,Ht.helpers.visible=n.helpers,be.helpers.visible=n.hb,Ht.ghostGroup.visible=n.ghosts,be.ghostGroup.visible=n.gb,Ht.labels.visible=n.labels,Ht.axes.visible=n.axes}function jf(n){Ht.helpers.visible=n!=="model",be.helpers.visible=n!=="model",Ht.ghostGroup.visible=n==="ghost"||n!=="model"&&x.ghost.mode!=="off",be.ghostGroup.visible=Ht.ghostGroup.visible&&x.cmp.on,Ht.labels.visible=n==="angles",Ht.axes.visible=n==="angles"||n==="helpers",be.root.visible=x.cmp.on&&n!=="model",n==="model"&&(be.root.visible=!1)}function Ka(){let n=Z("#jointGroups");n.innerHTML="";for(let e of Hh){let i=mt("button",{"aria-pressed":e.id===x.group},`${ne(e.jp)} <small>${ne(e.en)}</small>`);i.onclick=()=>{x.group=e.id,Ka()},n.appendChild(i)}let t=Z("#jointRows");t.innerHTML="";for(let e of Vh.filter(i=>i.g===x.group)){let i=mt("div",{class:"jrow",id:"jr_"+e.k.replace(/[:.]/g,"_")});i.innerHTML=`<div class="jl">${ne(e.jp)}<br><small>${ne(e.en)}</small></div><input type="number" step="1" min="${e.min}" max="${e.max}"><input type="range" step="1" min="${e.min}" max="${e.max}"><div class="why"></div>`;let s=i.querySelector("input[type=number]"),r=i.querySelector("input[type=range]"),o=l=>Ry(e,+l),a;r.addEventListener("input",()=>{s.value=r.value,clearTimeout(a),a=setTimeout(()=>o(r.value),60)}),r.addEventListener("change",()=>o(r.value)),s.addEventListener("change",()=>{r.value=s.value,o(s.value)}),t.appendChild(i)}if(x.group==="glv"){let e=mt("div",{class:"jrow"});e.innerHTML='<div class="jl">\u30B0\u30ED\u30FC\u30D6\u306E\u4F4D\u7F6E\uFF08\u80F8\u90ED\u5EA7\u6A19\u7CFB\u3001cm\uFF09<br><small>Glove position relative to thorax</small></div><div></div><div class="why" id="glovePos"></div>',t.appendChild(e);let i=se({k:"gloveTuck",jp:"\u30B0\u30ED\u30FC\u30D6\u306E\u5F15\u304D\u3064\u3051\u91CF",en:"Glove tuck",min:0,max:2,step:.05,unit:"\u500D"});t.appendChild(i)}Zf(!0),co()}function Ay(n,t,e){return n.startsWith("ch:")?e.C[n.slice(3)](t.t):ir(t,e)[n]}function Zf(n){let t=x.target==="B"&&x.cmp.on?x.MB:x.M,e=fn(t,x.t),i=ir(e,t);for(let r of Vh.filter(o=>o.g===x.group)){let o=document.getElementById("jr_"+r.k.replace(/[:.]/g,"_"));if(!o)continue;let a=r.k.startsWith("ch:")?t.C[r.k.slice(3)](x.t):i[r.k],l=o.querySelector("input[type=number]"),c=o.querySelector("input[type=range]");document.activeElement!==l&&document.activeElement!==c&&(l.value=Math.round(a),c.value=Math.round(a));let h=r.h(t,x.t);o.classList.toggle("ro",!!h.ro),l.disabled=c.disabled=!!h.ro,o.querySelector(".why").textContent=h.ro||""}let s=document.getElementById("glovePos");s&&(s.textContent=`\u5DE6\u53F3 ${Ft(i.gloveX,0)}\uFF0F\u4E0A\u4E0B ${Ft(i.gloveY,0)}\uFF0F\u524D\u65B9 ${Ft(i.gloveZ,0)} cm\uFF08\u80F8\u90ED\u4E0B\u7AEFT12\u57FA\u6E96\u3002\u524D\u65B9\u304C\u6B63\uFF09`)}function Ry(n,t){let e=Ne(),i=e===x.P?"A":"B",s=i==="A"?x.M:x.MB,r=n.h(s,x.t);if(r.ro)return;let o=Math.round(x.t/en)*en;nf(e,r.ch,o,x.editW,l=>Ay(n.k,l,i==="A"?x.M:x.MB),t,()=>ls(i,!1),r.step)||Oe("\u3053\u306E\u5C40\u9762\u3067\u306F\u6307\u5B9A\u3057\u305F\u89D2\u5EA6\u306B\u5230\u9054\u3067\u304D\u307E\u305B\u3093\uFF08\u63A5\u5730\u30FBIK\u306E\u5236\u7D04\uFF09"),ls(i),so(i),Ja(),co(),qf(),eu(),x.dirty=!0}function co(){let n=Ne(),t=Z("#editList");if(!n.edits.length){t.innerHTML='<p class="note">\u307E\u3060\u7DE8\u96C6\u306F\u3042\u308A\u307E\u305B\u3093\u3002</p>';return}t.innerHTML="",n.edits.forEach((e,i)=>{let s=mt("div",{},`<span>${Ui(e.t)}\uFF08${e.t>=0?"+":""}${e.t} ms\uFF09\u30FB${ne(e.ch)}\u30FB\u5DEE\u5206 ${Ft(e.d,Math.abs(e.d)<1?3:1)}\u30FB\xB1${e.w} ms</span>`),r=mt("button",{title:"\u3053\u306E\u6642\u523B\u3078\u79FB\u52D5"},"\u79FB\u52D5");r.style.color="#1D4ED8",r.onclick=()=>Rn(e.t);let o=mt("button",{},"\u524A\u9664");o.onclick=()=>{n.edits.splice(i,1),Fe({keepTime:!0}),co()};let a=mt("span");a.append(r,o),s.appendChild(a),t.appendChild(s)})}Z("#editWidth").oninput=n=>{x.editW=+n.target.value,Z("#ewOut").textContent=x.editW+" ms"};Z("#clearEditsHere").onclick=()=>{let n=Ne();n.edits=n.edits.filter(t=>Math.abs(t.t-x.t)>1),Fe({keepTime:!0}),co()};Z("#clearEdits").onclick=()=>{Ne().edits=[],Fe({keepTime:!0}),co()};function jh(n){if(x.selected=n,Ht.body.setSelected(n),n&&Gh[n]&&(x.group=Gh[n],Ka()),n&&x.orbitSel){let t=fn(x.M,x.t).j[n==="pelvis"?"pelvis":n];if(t){let e=t.clone();x.P.hand==="L"&&(e.z*=-1),zt.tween(zt.camera.position.clone().add(e.clone().sub(zt.controls.target)),e,300)}}x.dirty=!0}function se(n,t=null){let e=mt("div",{class:"prow"}),i="p_"+n.k.replace(/\./g,"_");e.innerHTML=`<label for="${i}">${ne(n.jp)}${n.en?` <small>${ne(n.en)}</small>`:""}${n.cat?` <span class="cat">${n.cat}</span>`:""}</label><input type="number" id="${i}" step="${n.step||1}" min="${n.min}" max="${n.max}"><input type="range" step="${n.step||1}" min="${n.min}" max="${n.max}" aria-label="${ne(n.jp)}">`;let s=e.querySelector("input[type=number]"),r=e.querySelector("input[type=range]");e.dataset.k=n.k;let o=a=>{a=fe(+a,n.min,n.max);let l=Ne();n.set?n.set(l,a):vy(l,n.k,a),Jf()};return r.addEventListener("input",()=>{s.value=r.value,o(r.value)}),s.addEventListener("change",()=>{r.value=s.value,o(s.value)}),e.refresh=()=>{let a=Ne(),l=n.get?n.get(a):Of(a,n.k);document.activeElement!==s&&(s.value=+(+l).toFixed(3)),document.activeElement!==r&&(r.value=l)},e.classList.add("param"),e}var Lf;function Jf(){clearTimeout(Lf),Lf=setTimeout(()=>{Fe({keepTime:!0})},90)}function Li(n,t,...e){let i=mt("details",{class:"acc"});t&&(i.open=!0),i.appendChild(mt("summary",{},n));let s=mt("div",{class:"accb"});return e.forEach(r=>r&&s.appendChild(r)),i.appendChild(s),i}var $a=n=>mt("div",{class:"readout",id:n});function nn(n){let t=mt("div",{class:"btnrow"});for(let[e,i,s]of n){let r=mt("button",s?{class:s}:{},e);r.onclick=i,t.appendChild(r)}return t}function Cy(){let n=Z("#adjBox");n.innerHTML="";let t=mt("p",{class:"note",id:"adjTarget"});n.appendChild(t),n.appendChild(Li("\u52D5\u753B\u53C2\u7167\u30D5\u30A9\u30FC\u30E0 <small>Video-referenced form</small>",!0,mt("p",{class:"note"},"\u63D0\u4F9B\u3055\u308C\u305F\u6295\u7403\u52D5\u753B\uFF08\u53F3\u6295\u624B\u30FB\u30BB\u30C3\u30C8\u30DD\u30B8\u30B7\u30E7\u30F3\uFF09\u304B\u30892D\u59FF\u52E2\u63A8\u5B9A\uFF08MediaPipe Pose\uFF09\u3067\u5C40\u9762\u3054\u3068\u306E\u59FF\u52E2\u3092\u6E2C\u308A\u3001\u305D\u308C\u306B\u8FD1\u3065\u304F\u3088\u3046\u30B9\u30C6\u30C3\u30D7\u9577\u30FB\u819D\u89D2\u5EA6\u30FB\u9AA8\u76E4\u4F4D\u7F6E\u30FB\u4F53\u5E79\u50BE\u659C\u30FB\u30A2\u30FC\u30E0\u89D2\u306A\u3069\u3092\u5F53\u3066\u306F\u3081\u305F\u30D5\u30A9\u30FC\u30E0\u3067\u3059\u3002\u6BD4\u8F03\u306F\u30E2\u30C7\u30EB\u3092\u52D5\u753B\u3068\u540C\u3058\u5411\u304D\uFF08\u4E09\u5841\u5074\u30FB\u6355\u624B\u5074\uFF09\u306B\u6295\u5F71\u3057\u305F2D\u89D2\u5EA6\u3067\u884C\u3044\u307E\u3059\u3002\u6642\u9593\u306F FC=0%\u30FBBR=100% \u306B\u6B63\u898F\u5316\u3057\u3066\u3044\u307E\u3059\uFF08\u52D5\u753B\u306E\u30B9\u30ED\u30FC\u500D\u7387\u304C\u4E0D\u660E\u306A\u305F\u3081\u3001\u5B9F\u6642\u9593[ms]\u306F\u6587\u732E\u30D9\u30FC\u30B9\u306E\u5024\u306E\u307E\u307E\u3067\u3059\uFF09\u3002"),nn([["\u52D5\u753B\u53C2\u7167\u30D5\u30A9\u30FC\u30E0\u3092\u9069\u7528",()=>{tp(Ne()),ao(),Fe({keepTime:!0}),Oe("\u52D5\u753B\u53C2\u7167\u30D5\u30A9\u30FC\u30E0\u3092\u9069\u7528\u3057\u307E\u3057\u305F")}],["\u6587\u732E\u30D9\u30FC\u30B9\u306E\u521D\u671F\u5024\u306B\u623B\u3059",()=>{let a=Ne(),l=Zs();for(let c of Object.keys(bh))a[c]=l[c];delete a.videoRef,ao(),Fe({keepTime:!0})}]]),mt("div",{id:"roVideo",class:"readout"}),mt("p",{class:"note"},"\u6570\u5024\u306F\u753B\u50CF\u5E73\u9762\u4E0A\u306E2D\u89D2\u5EA6\u3067\u30013\u6B21\u5143\u306E\u95A2\u7BC0\u89D2\u5EA6\u3068\u306F\u4E00\u81F4\u3057\u307E\u305B\u3093\u3002\u80A9\u306E\u5916\u65CB\u30FB\u5185\u65CB\u3001\u524D\u8155\u306E\u56DE\u5185\u5916\u3001\u89D2\u901F\u5EA6\u3001\u5730\u9762\u53CD\u529B\u306F\u52D5\u753B\u304B\u3089\u306F\u63A8\u5B9A\u3057\u3066\u3044\u307E\u305B\u3093\u3002")));let e=[["height","\u8EAB\u9577","Height",140,210,"cm"],["weight","\u4F53\u91CD","Body mass",45,130,"kg"],["upperArm","\u4E0A\u8155\u9577","Upper arm",22,42,"cm"],["forearm","\u524D\u8155\u9577","Forearm",18,34,"cm"],["thigh","\u5927\u817F\u9577","Thigh",32,56,"cm"],["shank","\u4E0B\u817F\u9577","Shank",32,56,"cm"],["trunk","\u4F53\u5E79\u9577\uFF08\u80A1\u95A2\u7BC0\u4E2D\u70B9\u301C\u80A9\uFF09","Trunk",40,66,"cm"],["shoulderW","\u80A9\u5E45\uFF08\u80A9\u5CF0\u9593\uFF09","Shoulder width",34,56,"cm"],["pelvisW","\u9AA8\u76E4\u5E45","Pelvis width",26,42,"cm"]],i=mt("label",{class:"tgl"},'<input type="checkbox" id="propChk" checked> \u8EAB\u9577\u306E\u5909\u66F4\u6642\u306B\u5404\u30BB\u30B0\u30E1\u30F3\u30C8\u9577\u3092\u8EAB\u9577\u6BD4\u3067\u518D\u8A08\u7B97\u3059\u308B');n.appendChild(Li("\u8EAB\u4F53\u5BF8\u6CD5 <small>Anthropometrics</small>",!1,mt("p",{class:"note"},"\u5909\u66F4\u3057\u305F\u5BF8\u6CD5\u306F3D\u30E2\u30C7\u30EB\u306B\u53CD\u6620\u3055\u308C\u3001\u63A5\u5730\u6761\u4EF6\u30FB\u95A2\u7BC0\u4F4D\u7F6E\u30FB\u9AA8\u76E4\u9AD8\u3092\u518D\u8A08\u7B97\u3057\u307E\u3059\u3002\u521D\u671F\u5024\u306F\u8EAB\u9577\u6BD4\uFF08Drillis & Contini 1966\uFF0FWinter 2009\uFF09\u3002"),i,...e.map(([a,l,c,h,u,d])=>se({k:"body."+a,jp:`${l}\uFF08${d}\uFF09`,en:c,min:h,max:u,step:a==="weight"||a==="height"?1:.5,set:(f,m)=>{if(a==="height"&&Z("#propChk").checked){let _=$r(m,f.body.weight);Object.assign(f.body,_)}else f.body[a]=m}})),nn([["\u8EAB\u4F53\u5BF8\u6CD5\u3092\u521D\u671F\u5024\u306B\u623B\u3059",()=>{Ne().body=$r(180,80),Fe({keepTime:!0})}]]))),n.appendChild(Li("\u2460 \u30B9\u30C6\u30C3\u30D7\u5E45 <small>Stride</small>",!0,se({k:"strideRatio",jp:"\u30B9\u30C6\u30C3\u30D7\u9577\uFF08\u8EAB\u9577\u6BD4 %\uFF09",en:"Stride length / height",min:60,max:110,step:.5,cat:"\u2464"}),se({k:"strideCm",jp:"\u30B9\u30C6\u30C3\u30D7\u9577\uFF08cm\uFF09",en:"Stride length",min:80,max:230,step:1,get:a=>+(a.strideRatio*a.body.height/100).toFixed(1),set:(a,l)=>{a.strideRatio=fe(l/a.body.height*100,60,110)}}),se({k:"strideLateral",jp:"\u4E21\u811A\u306E\u5DE6\u53F3\u65B9\u5411\u306E\u8DDD\u96E2\uFF08\u30A4\u30F3\u30B9\u30C6\u30C3\u30D7+ / \u30AA\u30FC\u30D7\u30F3\u2212, cm\uFF09",en:"Lateral foot offset",min:-40,max:40,step:1}),nn([["\u30A4\u30F3\u30B9\u30C6\u30C3\u30D7",()=>{Ne().strideLateral=20,Fe({keepTime:!0})}],["\u30CB\u30E5\u30FC\u30C8\u30E9\u30EB",()=>{Ne().strideLateral=0,Fe({keepTime:!0})}],["\u30AA\u30FC\u30D7\u30F3\u30B9\u30C6\u30C3\u30D7",()=>{Ne().strideLateral=-20,Fe({keepTime:!0})}]]),se({k:"footAngle",jp:"\u8E0F\u307F\u8FBC\u307F\u8DB3\u306E\u63A5\u5730\u89D2\u5EA6\uFF08\u30AF\u30ED\u30FC\u30BA\u30C9+, deg\uFF09",en:"Front foot angle",min:-20,max:45,step:1}),$a("roStride"),mt("p",{class:"note"},"\u6559\u80B2\u7528\u306E\u521D\u671F\u64CD\u4F5C\u7BC4\u56F2\u306F\u8EAB\u9577\u306E60\u301C110%\u3002\u30B9\u30C6\u30C3\u30D7\u9577\u3092\xB125%\u5909\u3048\u305F\u5B9F\u9A13\u4F8B\uFF1ACrotin et al. (2014)\u3002\u5230\u9054\u3067\u304D\u306A\u3044\u59FF\u52E2\u306B\u306A\u308B\u3068\u753B\u9762\u5DE6\u4E0B\u306B\u8B66\u544A\u304C\u8868\u793A\u3055\u308C\u307E\u3059\u3002"))),n.appendChild(Li("\u2461 \u4E0B\u534A\u8EAB <small>Lower body</small>",!1,se({k:"pivotSink",jp:"\u8EF8\u811A\u306E\u6C88\u307F\u8FBC\u307F\u91CF\uFF08\u819D\u5C48\u66F2, deg\uFF09",en:"Pivot-leg sink",min:5,max:70}),se({k:"pelvisShift",jp:"\u9AA8\u76E4\u306E\u4E26\u9032\u79FB\u52D5\uFF08\u5F8C\u65B9\uFF1D\u6295\u624B\u677F\u5074 +, cm\uFF09",en:"Pelvis translation (posterior +)",min:-25,max:25}),se({k:"pivotDrag",jp:"\u8EF8\u8DB3\u306E\u5F15\u304D\u305A\u308A\u91CF\uFF08FC\u2192BR, \u500D\u7387\uFF09",en:"Pivot-foot drag",min:.2,max:1.6,step:.05}),se({k:"kneeFC",jp:"\u8E0F\u307F\u8FBC\u307F\u811A \u63A5\u5730\u6642\u306E\u819D\u5C48\u66F2\uFF08deg\uFF09",en:"Lead knee flexion at FC",min:15,max:85,cat:"\u2464"}),se({k:"kneeBR",jp:"\u8E0F\u307F\u8FBC\u307F\u811A \u30EA\u30EA\u30FC\u30B9\u6642\u306E\u819D\u5C48\u66F2\uFF08deg\uFF09",en:"Lead knee flexion at BR",min:0,max:85,cat:"\u2464"}),se({k:"kneeExt",jp:"\u8E0F\u307F\u8FBC\u307F\u811A\u306E\u819D\u95A2\u7BC0\u4F38\u5C55\u91CF\uFF08FC\u2192BR, deg\uFF09",en:"Lead knee extension",min:-30,max:60,get:a=>a.kneeFC-a.kneeBR,set:(a,l)=>{a.kneeBR=fe(a.kneeFC-l,0,85)}}),se({k:"tKE",jp:"\u819D\u95A2\u7BC0\u4F38\u5C55\u958B\u59CB\u30BF\u30A4\u30DF\u30F3\u30B0\uFF08ms, FC=0\uFF09",en:"Knee extension onset",min:5,max:130}),$a("roLower"))),n.appendChild(Li("\u2462 \u9AA8\u76E4\u3068\u4F53\u5E79 <small>Pelvis & trunk</small>",!1,se({k:"tPS",jp:"\u9AA8\u76E4\u56DE\u65CB\u958B\u59CB\u30BF\u30A4\u30DF\u30F3\u30B0\uFF08ms\uFF09",en:"Pelvis rotation onset",min:-350,max:60}),se({k:"tTS",jp:"\u80F8\u90ED\u56DE\u65CB\u958B\u59CB\u30BF\u30A4\u30DF\u30F3\u30B0\uFF08ms\uFF09",en:"Trunk rotation onset",min:-250,max:110}),se({k:"pelvisVp",jp:"\u9AA8\u76E4\u6700\u5927\u56DE\u65CB\u89D2\u901F\u5EA6\uFF08deg/s\uFF09",en:"Peak pelvis angular velocity",min:300,max:1100,step:10,cat:"\u2464"}),se({k:"trunkVp",jp:"\u80F8\u90ED\u6700\u5927\u56DE\u65CB\u89D2\u901F\u5EA6\uFF08deg/s\uFF09",en:"Peak trunk angular velocity",min:500,max:1700,step:10,cat:"\u2464"}),se({k:"tPP",jp:"\u9AA8\u76E4\u30D4\u30FC\u30AF\u6642\u523B\uFF08ms\uFF09",en:"Pelvis peak time",min:-100,max:120}),se({k:"dPT",jp:"\u9AA8\u76E4\u3068\u80F8\u90ED\u306E\u6700\u5927\u89D2\u901F\u5EA6\u306E\u6642\u9593\u5DEE\uFF08ms\uFF09",en:"Pelvis\u2192trunk peak delay",min:-60,max:120,get:a=>a.tTP-a.tPP,set:(a,l)=>{a.tTP=a.tPP+l}}),se({k:"trunkCoil",jp:"\u80F8\u90ED\u306E\u9589\u3058\uFF08\u63A5\u5730\u524D\u306E\u56DE\u65CB, deg\uFF09\uFF1D\u56DE\u65CB\u89D2\u5EA6\u5DEE\u306B\u5F71\u97FF",en:"Trunk counter-rotation",min:-50,max:10}),se({k:"fwdBR",jp:"\u4F53\u5E79\u524D\u50BE\u89D2\u5EA6\uFF08\u30EA\u30EA\u30FC\u30B9\u6642, deg\uFF09",en:"Trunk forward tilt at BR",min:-10,max:65,cat:"\u2464"}),se({k:"latBR",jp:"\u4F53\u5E79\u5074\u5C48\u89D2\u5EA6\uFF08\u30EA\u30EA\u30FC\u30B9\u6642, \u30B0\u30ED\u30FC\u30D6\u5074+, deg\uFF09",en:"Trunk lateral tilt at BR",min:-40,max:50,cat:"\u2464"}),se({k:"fwdFC",jp:"\u4F53\u5E79\u524D\u50BE\u89D2\u5EA6\uFF08\u63A5\u5730\u6642, deg\uFF09",en:"Trunk forward tilt at FC",min:-25,max:30}),$a("roTrunk")));let s=mt("div",{class:"prow"},`<label>\u30A2\u30FC\u30E0\u30B9\u30ED\u30C3\u30C8 <small>Arm slot</small></label><select id="slotSel2">${Object.entries(Oa).map(([a,l])=>`<option value="${a}">${l.label}</option>`).join("")}</select>`);s.querySelector("select").onchange=a=>{Vf(Ne(),a.target.value),Z("#slotSel").value=a.target.value,Fe({keepTime:!0})},n.appendChild(Li("\u2463 \u4E0A\u534A\u8EAB <small>Upper body</small>",!1,se({k:"takeback",jp:"\u30C6\u30A4\u30AF\u30D0\u30C3\u30AF\u306E\u5927\u304D\u3055\uFF08\u500D\uFF09",en:"Take-back size",min:.3,max:1.6,step:.05}),se({k:"armCircle",jp:"\u30A2\u30FC\u30E0\u30B5\u30FC\u30AF\u30EB\u306E\u5927\u304D\u3055\uFF08\u500D\uFF09",en:"Arm circle size",min:.3,max:1.4,step:.05}),se({k:"abdFC",jp:"\u63A5\u5730\u6642\u306E\u80A9\u95A2\u7BC0\u5916\u8EE2\uFF08deg\uFF09",en:"Shoulder abduction at FC",min:40,max:130,cat:"\u2464"}),se({k:"erFC",jp:"\u63A5\u5730\u6642\u306E\u80A9\u95A2\u7BC0\u5916\u65CB\uFF08deg\uFF09",en:"Shoulder ER at FC",min:-30,max:130,cat:"\u2464"}),se({k:"elbowFC",jp:"\u63A5\u5730\u6642\u306E\u8098\u95A2\u7BC0\u5C48\u66F2\uFF08deg\uFF09",en:"Elbow flexion at FC",min:40,max:140,cat:"\u2464"}),se({k:"MER",jp:"\u80A9\u95A2\u7BC0\u6700\u5927\u5916\u65CB\u89D2\u5EA6\uFF08deg\uFF09",en:"Maximum external rotation",min:120,max:190,cat:"\u2461"}),se({k:"tES",jp:"\u8098\u95A2\u7BC0\u4F38\u5C55\u958B\u59CB\u30BF\u30A4\u30DF\u30F3\u30B0\uFF08ms\uFF09",en:"Elbow extension onset",min:40,max:140}),s,se({k:"abdBR",jp:"\u30EA\u30EA\u30FC\u30B9\u6642\u306E\u80A9\u95A2\u7BC0\u5916\u8EE2\uFF08deg\uFF09",en:"Shoulder abduction at BR",min:60,max:130}),se({k:"releaseFwd",jp:"\u30EA\u30EA\u30FC\u30B9\u4F4D\u7F6E\uFF08\u524D\u65B9+, cm\uFF09",en:"Release point shift",min:-25,max:25}),$a("roUpper")));let r=mt("div",{id:"timingBox"});n.appendChild(Li("\u2464 \u30BF\u30A4\u30DF\u30F3\u30B0 <small>Timing</small>",!1,mt("p",{class:"note"},"\u5404\u30A4\u30D9\u30F3\u30C8\u3092\u6642\u9593\u8EF8\u4E0A\u3067\u524D\u5F8C\u306B\u79FB\u52D5\u3067\u304D\u307E\u3059\uFF08ms\u307E\u305F\u306FFC\u2192BR\u306E\u6B63\u898F\u5316\u6642\u9593%\uFF09\u3002\u300C\u5F8C\u7D9A\u30A4\u30D9\u30F3\u30C8\u3082\u9023\u52D5\u300D\u3092\u30AA\u30F3\u306B\u3059\u308B\u3068\u3001\u79FB\u52D5\u91CF\u3060\u3051\u5F8C\u7D9A\u306E\u4E0A\u80A2\u30A4\u30D9\u30F3\u30C8\u3082\u79FB\u52D5\u3057\u307E\u3059\u3002"),mt("label",{class:"tgl"},'<input type="checkbox" id="linkChk" checked> \u5F8C\u7D9A\u30A4\u30D9\u30F3\u30C8\u3082\u9023\u52D5'),r));let o=mt("div");n.appendChild(Li("\u2465 \u5730\u9762\u53CD\u529B <small>Ground reaction force</small>",!1,o)),Dy(o),Iy()}var Py=[["tHS","HS \u4E21\u624B\u306E\u5206\u96E2","Hand separation",["tHS"]],["FC","FC \u8E0F\u307F\u8FBC\u307F\u811A\u63A5\u5730\uFF08\u958B\u59CB\u304B\u3089\u306E\u6642\u9593\uFF09","Foot contact",null],["tPS","\u9AA8\u76E4\u56DE\u65CB\u958B\u59CB","Pelvis rotation onset",["tPS"]],["tTS","\u80F8\u90ED\u56DE\u65CB\u958B\u59CB","Trunk rotation onset",["tTS"]],["tMER","\u80A9\u95A2\u7BC0\u6700\u5927\u5916\u65CB\uFF08MER\uFF09","Max. external rotation",["tMER"]],["tES","\u8098\u95A2\u7BC0\u4F38\u5C55\u958B\u59CB","Elbow extension onset",["tES"]],["tBR","BR \u30DC\u30FC\u30EB\u30EA\u30EA\u30FC\u30B9","Ball release",["tBR"]]],Ly={tPS:["tPP"],tTS:["tTP"],tMER:["tES","tEP","tBR"],tES:["tEP"],tBR:[]};function Iy(){let n=Z("#timingBox");if(n){n.innerHTML="";for(let[t,e,i]of Py){let s=mt("div",{class:"prow"});s.innerHTML=`<label>${ne(e)} <small>${ne(i)}</small></label><div style="display:flex;gap:4px;grid-column:2"><input type="number" data-u="ms" style="width:72px" title="ms"></div><div style="grid-column:1/-1;display:flex;gap:8px;align-items:center"><input type="range" style="flex:1"><input type="number" data-u="pct" step="0.5" style="width:70px;min-height:32px;border:1px solid var(--aux);border-radius:6px;text-align:right" title="FC\u2192BR %"><small>%</small></div>`;let r=s.querySelector("[data-u=ms]"),o=s.querySelector("[data-u=pct]"),a=s.querySelector("input[type=range]"),l=()=>Ne(),c=()=>t==="FC"?-l().tStart:l()[t],h=()=>t==="FC"?[300,2600]:t==="tHS"?[l().tMKH-200,-150]:t==="tPS"?[-350,60]:t==="tTS"?[-250,110]:t==="tMER"?[40,l().tBR-5]:t==="tES"?[20,l().tBR-5]:[60,320],u=d=>{let f=l(),[m,_]=h();d=fe(Math.round(d),m,_);let g=d-c();if(t==="FC")for(let p of["tStart","tLift","tMKH","tHS"])f[p]-=g;else{if(f[t]=d,Z("#linkChk")?.checked)for(let p of Ly[t]||[])f[p]+=g;t==="tBR"&&(f.tEP=Math.min(f.tEP,f.tBR-2))}f.tEP<=f.tES+5&&(f.tEP=f.tES+10),f.tMER>=f.tBR&&(f.tMER=f.tBR-10),Jf()};s.refresh=()=>{let[d,f]=h();a.min=d,a.max=f;let m=c();document.activeElement!==a&&(a.value=m),document.activeElement!==r&&(r.value=Math.round(m));let _=t==="FC"?0:m;document.activeElement!==o&&(o.value=t==="FC"?Ft(0,1):Ft(_/l().tBR*100,1)),o.disabled=t==="FC"},a.oninput=()=>{r.value=a.value,u(+a.value)},r.onchange=()=>u(+r.value),o.onchange=()=>u(+o.value/100*l().tBR),s.classList.add("param"),n.appendChild(s)}}}function Kf(){for(let n of document.querySelectorAll("#timingBox .param"))n.refresh?.()}function Dy(n){n.appendChild(mt("div",{class:"warn",id:"grfLabel"},"\u6559\u80B2\u7528\u306E\u6A21\u5F0F\u56F3\uFF1A\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002\u904B\u52D5\u5B66\u7684\u306A\u59FF\u52E2\u60C5\u5831\u304B\u3089\u5730\u9762\u53CD\u529B\u3092\u63A8\u5B9A\u30FB\u65AD\u5B9A\u3059\u308B\u3082\u306E\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002"));let t=mt("label",{class:"tgl"},`<input type="checkbox" id="grfChk" ${x.view.grf?"checked":""}> \u5730\u9762\u53CD\u529B\u30D9\u30AF\u30C8\u30EB\u3092\u8868\u793A`);t.querySelector("input").onchange=r=>{x.view.grf=r.target.checked,Ht.setVisible(x.view),be.setVisible(x.view),x.dirty=!0},n.appendChild(t);let e=mt("div",{class:"grid2"});for(let[r,o,a]of[["v","\u925B\u76F4\u65B9\u5411","#2563eb"],["ap","\u6295\u7403\u65B9\u5411","#16a34a"],["ml","\u5DE6\u53F3\u65B9\u5411","#d97706"],["res","\u5408\u6210\u5730\u9762\u53CD\u529B","#07152e"]]){let l=mt("label",{class:"tgl"},`<input type="checkbox" ${x.view["grf_"+r]!==!1?"checked":""}> <i style="width:14px;height:4px;background:${a};display:inline-block"></i> ${o}`);l.querySelector("input").onchange=c=>{x.view["grf_"+r]=c.target.checked,Ht.opts=x.view,x.dirty=!0},e.appendChild(l)}n.appendChild(e),n.appendChild(se({k:"grf.scale",jp:"\u77E2\u5370\u306E\u9577\u3055\uFF08m / BW\uFF09",en:"Arrow scale",min:.1,max:1,step:.05})),n.appendChild(mt("h4",{},"\u6A21\u5F0F\u56F3\u306E\u5927\u304D\u3055\uFF08\u4F53\u91CD\u6BD4 BW\uFF09")),n.appendChild(se({k:"grf.pivotVert",jp:"\u8EF8\u811A \u925B\u76F4\uFF08\u7247\u811A\u652F\u6301\u6642\uFF09",min:.5,max:2,step:.05})),n.appendChild(se({k:"grf.pivotAP",jp:"\u8EF8\u811A \u6295\u7403\u65B9\u5411\u30D4\u30FC\u30AF",min:0,max:1,step:.01,cat:"\u2461"})),n.appendChild(se({k:"grf.strideVert",jp:"\u8E0F\u307F\u8FBC\u307F\u811A \u925B\u76F4\u30D4\u30FC\u30AF",min:.5,max:3,step:.05,cat:"\u2464"})),n.appendChild(se({k:"grf.strideBrake",jp:"\u8E0F\u307F\u8FBC\u307F\u811A \u5236\u52D5\uFF08\u6295\u7403\u65B9\u5411\u3068\u9006\uFF09\u30D4\u30FC\u30AF",min:0,max:2.5,step:.01,cat:"\u2461"})),n.appendChild(se({k:"grf.strideML",jp:"\u8E0F\u307F\u8FBC\u307F\u811A \u5DE6\u53F3\u65B9\u5411\u30D4\u30FC\u30AF",min:-.6,max:.6,step:.01})),n.appendChild(mt("p",{class:"note"},"\u521D\u671F\u5024\uFF1A\u8EF8\u811A\u306E\u6295\u7403\u65B9\u54110.35 BW\u30FB\u8E0F\u307F\u8FBC\u307F\u811A\u306E\u5236\u52D50.72 BW\uFF08MacWilliams et al., 1998\uFF09\u3002\u925B\u76F41.5 BW\u306F\u4EEE\u5B9A\u5024\uFF08Guido & Werner 2012\u306F\u7D042.0 BW\u3092\u5831\u544A\u3002\u6A19\u672C\u304C\u7570\u306A\u308B\u305F\u3081\u6DF7\u5728\u3055\u305B\u3066\u3044\u307E\u305B\u3093\uFF09\u3002"));let i=mt("input",{type:"file",accept:".csv,text/csv"});i.onchange=async()=>{let r=i.files[0];if(r)try{x.grfData=Fy(await r.text()),Oe("\u5730\u9762\u53CD\u529B\u306E\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3092\u8AAD\u307F\u8FBC\u307F\u307E\u3057\u305F"),x.view.grf=!0,Z("#grfChk").checked=!0,Ht.setVisible(x.view),If()}catch(o){Oe("\u8AAD\u307F\u8FBC\u307F\u306B\u5931\u6557\uFF1A"+o.message)}};let s=mt("label",{class:"btn"},"\u5B9F\u6E2C\u30C7\u30FC\u30BF\uFF08CSV\uFF09\u3092\u8AAD\u307F\u8FBC\u3080");s.appendChild(i),i.style.display="none",n.appendChild(nn([]).appendChild(s).parentNode),n.appendChild(nn([["\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3092\u89E3\u9664",()=>{x.grfData=null,If()}],["CSV\u306E\u66F8\u5F0F\u898B\u672C\u3092\u4FDD\u5B58",()=>Pi("grf_template.csv",Uy(),"text/csv")]]))}function If(){let n=Z("#grfLabel");n&&(x.grfData?(n.className="ok",n.textContent=`\u5B9F\u6E2C\u30C7\u30FC\u30BF\uFF08\u533A\u5206\u2460\uFF09\uFF1A${x.grfData.n}\u884C\u3001\u5358\u4F4D ${x.grfData.unit}\u3002\u8AAD\u307F\u8FBC\u3093\u3060\u6570\u5024\u3092\u305D\u306E\u307E\u307E\u8868\u793A\u3057\u3066\u3044\u307E\u3059\u3002`):(n.className="warn",n.textContent="\u6559\u80B2\u7528\u306E\u6A21\u5F0F\u56F3\uFF1A\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002\u904B\u52D5\u5B66\u7684\u306A\u59FF\u52E2\u60C5\u5831\u304B\u3089\u5730\u9762\u53CD\u529B\u3092\u63A8\u5B9A\u30FB\u65AD\u5B9A\u3059\u308B\u3082\u306E\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002"))}function Uy(){return`# PITCHING BIOMECHANICS 3D - ground reaction force import
# unit: BW (or N)
# axes: X = toward home plate, Y = vertical up, Z = third-base side (world)
time_ms_from_FC,piv_Fx,piv_Fy,piv_Fz,str_Fx,str_Fy,str_Fz
-200,0.30,1.00,0.00,0,0,0
0,0.20,0.60,0.00,0,0,0
45,0.00,0.10,0.00,-0.70,1.50,0.10
145,0,0,0,-0.30,1.10,0.05
`}function Fy(n){let t=n.split(/\r?\n/).filter(l=>l.trim()),e="BW",i=[],s=null;for(let l of t){if(l.startsWith("#")){/unit\s*:\s*N\b/i.test(l)&&(e="N");continue}let c=l.split(",").map(h=>h.trim());if(!s){s=c;continue}i.push(c.map(Number))}if(!s||!i.length)throw new Error("\u30C7\u30FC\u30BF\u884C\u304C\u3042\u308A\u307E\u305B\u3093");let r=l=>s.indexOf(l),o=["time_ms_from_FC","piv_Fx","piv_Fy","piv_Fz","str_Fx","str_Fy","str_Fz"];for(let l of o)if(r(l)<0)throw new Error("\u5217 "+l+" \u304C\u3042\u308A\u307E\u305B\u3093");let a=i.map(l=>o.map(c=>l[r(c)])).sort((l,c)=>l[0]-c[0]);return{rows:a,unit:e,n:a.length}}function Df(n,t,e="A"){let i=e==="A"?x.P:x.PB,s=i.grf,r=D;if(x.grfData&&e==="A"){let g=x.grfData.rows,p=x.grfData.unit==="N"?1/(i.body.weight*9.81):1,y=g.findIndex(P=>P[0]>=n);y<0&&(y=g.length-1);let S=Math.max(0,y-1),v=g[y][0]===g[S][0]?0:(n-g[S][0])/(g[y][0]-g[S][0]),R=P=>(g[S][P]+(g[y][P]-g[S][P])*fe(v,0,1))*p,T=i.hand==="L"?-1:1;return{piv:new r(R(1),R(2),R(3)*T),str:new r(R(4),R(5),R(6)*T)}}let o=t.C["piv.hy"](n)<=.002,a=t.C["str.hy"](n)<=.002,l=(g,p,y)=>{let S=fe((y-g)/(p-g),0,1);return S*S*(3-2*S)},c=(g,p,y)=>Math.exp(-(((y-g)/p)**2)),h=0,u=0,d=0,f=0,m=0,_=o&&a&&n<0;return o&&(h=_?.5:s.pivotVert*(1-.45*l(-150,30,n))*(1-l(30,t.tBR+30,n)),u=n<0||n<t.tBR?s.pivotAP*c(-150,120,n)*(_?0:1):0,n>t.tBR+60&&(h=.5*l(t.tBR+60,t.tEnd,n),u=0)),a&&(n<0?d=_?.5:0:(d=s.strideVert*l(0,45,n)-(s.strideVert-1)*l(45,t.tBR+120,n),f=-s.strideBrake*c(40,45,n)-.15*l(40,t.tBR,n)*(1-l(t.tBR,t.tEnd,n)),m=s.strideML*c(60,60,n)),n>t.tBR+60&&o&&(d*=.6)),{piv:new r(u,h,0),str:new r(f,d,m)}}var Zh=null;function Ny(){Z("#ksLegend").innerHTML=sr.map(n=>`<label><input type="checkbox" data-k="${n.key}" ${x.ksVis[n.key]!==!1?"checked":""}><i style="background:${n.color}"></i>${n.jp}</label>`).join("");for(let n of Z("#ksLegend").querySelectorAll("input"))n.onchange=()=>{x.ksVis[n.dataset.k]=n.checked,ho()}}Ny();Z("#ksRange").addEventListener("click",n=>{let t=n.target.closest("button");if(t){x.ksRange=t.dataset.v;for(let e of Z("#ksRange").children)e.setAttribute("aria-pressed",e===t);ho()}});function ho(){if(x.tab!=="ks")return;let n=x.cmp.on&&x.resB?nu():0;Zh=gf(Z("#ksCanvas"),x.res,{t:x.t,mode:x.tmode==="B"?"pct":"ms",range:x.ksRange,resB:x.cmp.on?x.resB:null,offB:n,visible:x.ksVis})}Z("#ksCanvas").addEventListener("pointerdown",n=>{if(!Zh)return;let t=n.target.getBoundingClientRect();Rn(Zh.toTime(n.clientX-t.left)),x.playing=!1,Kn()});function By(){let n=x.res.peaks,t=x.cmp.on&&x.resB?x.resB.peaks:null,e=[...sr].sort((o,a)=>n[o.key].t-n[a.key].t).map(o=>o.jp),i=["\u9AA8\u76E4\u56DE\u65CB","\u80F8\u90ED\u56DE\u65CB","\u8098\u4F38\u5C55","\u80A9\u5185\u65CB"],s=sr.map(o=>`<tr><td><i style="display:inline-block;width:10px;height:10px;border-radius:2px;background:${o.color}"></i> ${o.jp}</td><td class="n">${Ft(n[o.key].v,0)}</td><td class="n">${Math.round(n[o.key].t)}</td><td class="n">${Ft(cs(n[o.key].t),1)}</td>${t?`<td class="n">${Ft(t[o.key].v,0)}</td><td class="n">${Math.round(t[o.key].t)}</td>`:""}</tr>`).join(""),r=(o,a)=>Math.round(n[a].t-n[o].t);Z("#ksTable").innerHTML=`<h3>\u30D4\u30FC\u30AF\u5024\u3068\u30BF\u30A4\u30DF\u30F3\u30B0 <small>Peak angular velocity</small></h3><div class="scroll"><table><tr><th>\u30BB\u30B0\u30E1\u30F3\u30C8</th><th>\u30D4\u30FC\u30AF [deg/s]</th><th>\u6642\u523B [ms]</th><th>FC\u2192BR [%]</th>${t?"<th>B \u30D4\u30FC\u30AF</th><th>B \u6642\u523B</th>":""}</tr>${s}</table></div>
  <h3>\u30D4\u30FC\u30AF\u51FA\u73FE\u6642\u9593\u5DEE <small>Peak timing differences</small></h3><table><tr><td>\u9AA8\u76E4 \u2192 \u80F8\u90ED</td><td class="n">${r("pelvis","trunk")} ms</td></tr><tr><td>\u80F8\u90ED \u2192 \u8098\u4F38\u5C55</td><td class="n">${r("trunk","elbowExt")} ms</td></tr><tr><td>\u8098\u4F38\u5C55 \u2192 \u80A9\u5185\u65CB</td><td class="n">${r("elbowExt","ir")} ms</td></tr><tr><td>\u9AA8\u76E4 \u2192 \u80A9\u5185\u65CB\uFF08\u5168\u4F53\uFF09</td><td class="n">${r("pelvis","ir")} ms</td></tr></table>
  <p class="note">\u51FA\u73FE\u9806\u5E8F\uFF1A${e.join(" \u2192 ")}${e.join()===i.join()?"\uFF08\u8FD1\u4F4D\u304B\u3089\u9060\u4F4D\u3078\u306E\u9806\u5E8F\uFF09":"\uFF08\u8FD1\u4F4D\u2192\u9060\u4F4D\u306E\u9806\u5E8F\u3068\u7570\u306A\u308B\uFF09"}\u3002Scarborough et al. (2020) \u306F\u5B9F\u969B\u306E\u6295\u7403\u3067\u306F\u5B8C\u5168\u306A\u8FD1\u4F4D\u2192\u9060\u4F4D\u306E\u9806\u5E8F\u306F\u5C11\u306A\u3044\u3068\u5831\u544A\u3057\u3066\u3044\u307E\u3059\u3002\u9AA8\u76E4\u30FB\u80F8\u90ED\u306E\u5024\u306F\u30BB\u30B0\u30E1\u30F3\u30C8\u89D2\u901F\u5EA6\u306E\u9577\u8EF8\u6210\u5206\u3001\u80A9\u5185\u65CB\u30FB\u8098\u4F38\u5C55\u306F\u95A2\u7BC0\u89D2\u5EA6\u306E\u6642\u9593\u5FAE\u5206\uFF08500 Hz, \u4E2D\u5FC3\u5DEE\u5206\uFF09\u3002</p>`}function oo(){let n=Z("#dispBox");n.innerHTML="";for(let[c,h]of Rf){n.appendChild(mt("h3",{},ne(c)));let u=mt("div",{class:"grid2"});for(let[d,f]of h){let m=mt("label",{class:"tgl"},`<input type="checkbox" ${x.view[d]?"checked":""}> ${ne(f)}`);m.querySelector("input").onchange=_=>{x.view[d]=_.target.checked,Ii.set("view",x.view),Ht.setVisible(x.view),be.setVisible(x.view),kf(),x.dirty=!0},u.appendChild(m)}n.appendChild(u)}let t=mt("div",{class:"prow"},'<label>\u8ECC\u8DE1\u306E\u8868\u793A\u7BC4\u56F2</label><select><option value="upto">\u73FE\u5728\u6642\u523B\u307E\u3067</option><option value="all">\u5168\u4F53</option></select>');t.querySelector("select").value=x.trailMode,t.querySelector("select").onchange=c=>{x.trailMode=c.target.value,x.dirty=!0},n.appendChild(t),n.appendChild(nn([["\u8ECC\u8DE1\u3092\u3059\u3079\u3066\u8868\u793A",()=>{for(let[c]of rs)x.view["trail_"+c]=!0;oo(),Ht.setVisible(x.view),x.dirty=!0}],["\u8ECC\u8DE1\u3092\u3059\u3079\u3066\u6D88\u3059",()=>{for(let[c]of rs)x.view["trail_"+c]=!1;oo(),Ht.setVisible(x.view),x.dirty=!0}]])),n.appendChild(mt("h3",{},"\u6B8B\u50CF\u8868\u793A <small>Afterimages</small>"));let e=mt("div",{class:"prow"},'<label>\u8868\u793A\u65B9\u6CD5</label><select><option value="off">\u306A\u3057</option><option value="frames">\u76F4\u524D\u306E\u30B3\u30DE</option><option value="events">\u30A4\u30D9\u30F3\u30C8\u306E\u91CD\u306D\u5408\u308F\u305B</option></select>');e.querySelector("select").value=x.ghost.mode,e.querySelector("select").onchange=c=>{x.ghost.mode=c.target.value,x.dirty=!0},n.appendChild(e);let i=mt("div",{class:"prow"},`<label>\u30B3\u30DE\u6570</label><select>${[3,5,10,15].map(c=>`<option value="${c}">${c}\u30B3\u30DE</option>`).join("")}</select>`);i.querySelector("select").value=x.ghost.n,i.querySelector("select").onchange=c=>{x.ghost.n=+c.target.value,x.dirty=!0},n.appendChild(i);let s=(c,h,u,d,f,m)=>{let _=mt("div",{class:"prow"},`<label>${h}</label><input type="number" step="${f}" min="${u}" max="${d}" value="${x.ghost[c]}"><input type="range" step="${f}" min="${u}" max="${d}" value="${x.ghost[c]}">`),[g,p]=_.querySelectorAll("input"),y=S=>{x.ghost[c]=+S,g.value=S,p.value=S,x.dirty=!0};return g.onchange=()=>y(g.value),p.oninput=()=>y(p.value),_};n.appendChild(s("interval","\u8868\u793A\u9593\u9694\uFF08ms\uFF09",4,200,2)),n.appendChild(s("opacity","\u900F\u660E\u5EA6\uFF08\u6700\u3082\u65B0\u3057\u3044\u6B8B\u50CF\u306E\u4E0D\u900F\u660E\u5EA6\uFF09",.05,.8,.05));let r=mt("div",{class:"grid2"});for(let c of Uh){let h=mt("label",{class:"tgl"},`<input type="checkbox" ${x.ghost.events.includes(c.id)?"checked":""}> ${c.ab} ${ne(c.jp)}`);h.querySelector("input").onchange=u=>{x.ghost.events=u.target.checked?[...x.ghost.events,c.id]:x.ghost.events.filter(d=>d!==c.id),x.dirty=!0},r.appendChild(h)}n.appendChild(mt("h4",{},"\u91CD\u306D\u5408\u308F\u305B\u308B\u30A4\u30D9\u30F3\u30C8")),n.appendChild(r),n.appendChild(mt("h3",{},"\u30AB\u30E1\u30E9 <small>Camera</small>"));let o=mt("div",{class:"prow"},'<label>\u6295\u5F71\u65B9\u6CD5</label><select><option value="persp">\u900F\u8996\u6295\u5F71</option><option value="ortho">\u5E73\u884C\u6295\u5F71</option></select>');o.querySelector("select").value=x.proj,o.querySelector("select").onchange=c=>{x.proj=c.target.value,zt.setProjection(x.proj==="ortho"),x.dirty=!0},n.appendChild(o);let a=mt("label",{class:"tgl"},`<input type="checkbox" ${x.orbitSel?"checked":""}> \u9078\u629E\u3057\u305F\u95A2\u7BC0\u3092\u4E2D\u5FC3\u306B\u30AB\u30E1\u30E9\u3092\u56DE\u8EE2\u3059\u308B`);a.querySelector("input").onchange=c=>{x.orbitSel=c.target.checked,x.selected&&jh(x.selected)},n.appendChild(a),n.appendChild(nn([["\u8996\u70B9\u3092\u30EA\u30BB\u30C3\u30C8",()=>zt.view("1b",x.P.hand)],["\u30AB\u30E1\u30E9\u4F4D\u7F6E\u3092\u4FDD\u5B58",Oy]]));let l=Ii.get("cams",[]);l.length&&n.appendChild(nn(l.map((c,h)=>[`\u4FDD\u5B58\u4F4D\u7F6E${h+1}`,()=>zt.tween(new D(...c.p),new D(...c.t))]))),n.appendChild(mt("p",{class:"note"},"\u8996\u70B9\u306E\u30EF\u30F3\u30AF\u30EA\u30C3\u30AF\u5207\u66FF\u306F3D\u753B\u9762\u53F3\u4E0A\u306E\u30DC\u30BF\u30F3\u304B\u3089\u884C\u3048\u307E\u3059\u3002"))}function Oy(){let n=Ii.get("cams",[]);for(n.push({p:zt.camera.position.toArray(),t:zt.controls.target.toArray()});n.length>4;)n.shift();Ii.set("cams",n),oo(),Oe("\u30AB\u30E1\u30E9\u4F4D\u7F6E\u3092\u4FDD\u5B58\u3057\u307E\u3057\u305F\uFF08\u3053\u306E\u30D6\u30E9\u30A6\u30B6\u5185\uFF09")}Z("#viewBar").addEventListener("click",n=>{let t=n.target.closest("button");t&&zt.view(t.dataset.view,x.P.hand)});var Jh={same:["\u540C\u4E00\uFF08A\u306E\u30B3\u30D4\u30FC\uFF09",n=>n],shortStride:["\u30B9\u30C6\u30C3\u30D7\u5E45\u304C\u72ED\u3044\uFF08\u8EAB\u9577\u6BD470%\uFF09",n=>{n.strideRatio=70}],longStride:["\u30B9\u30C6\u30C3\u30D7\u5E45\u304C\u5E83\u3044\uFF08\u8EAB\u9577\u6BD495%\uFF09",n=>{n.strideRatio=95}],earlyPelvis:["\u9AA8\u76E4\u56DE\u65CB\u306E\u30BF\u30A4\u30DF\u30F3\u30B0\u304C\u65E9\u3044",n=>{n.tPS-=80,n.tPP-=40}],earlyTrunk:["\u80F8\u90ED\u56DE\u65CB\u304C\u65E9\u3044\uFF08\u9AA8\u76E4\u3068\u306E\u30D4\u30FC\u30AF\u9806\u5E8F\u304C\u9006\u8EE2\uFF09",n=>{n.tTS=n.tPS+20,n.tTP=n.tPP-12,n.trunkCoil=-5}],lessTilt:["\u30EA\u30EA\u30FC\u30B9\u6642\u306E\u4F53\u5E79\u524D\u50BE\u304C\u5C0F\u3055\u3044\uFF0820\xB0\uFF09",n=>{n.fwdBR=20}],noKneeExt:["\u8E0F\u307F\u8FBC\u307F\u811A\u306E\u819D\u304C\u4F38\u5C55\u3057\u306A\u3044\uFF08FC 45\xB0\u2192BR 55\xB0\uFF09",n=>{n.kneeFC=45,n.kneeBR=55}],lowMER:["\u80A9\u95A2\u7BC0\u6700\u5927\u5916\u65CB\u304C\u5C0F\u3055\u3044\uFF08150\xB0\uFF09",n=>{n.MER=150}],video:["\u52D5\u753B\u53C2\u7167\u30D5\u30A9\u30FC\u30E0\uFF082D\u63A8\u5B9A\u306B\u5F53\u3066\u306F\u3081\uFF09",n=>tp(n)],side:["\u30B5\u30A4\u30C9\u30CF\u30F3\u30C9",n=>{Object.assign(n,{slot:"side"});for(let t of["latBR","abdBR","fwdBR","hzBR","pronBR"])n[t]=Oa.side[t]}],fwdRelease:["\u30EA\u30EA\u30FC\u30B9\u4F4D\u7F6E\u304C\u524D\u65B9\uFF08+15 cm\uFF09",n=>{n.releaseFwd=15}]};function Qf(){let n=Z("#cmpBox");n.innerHTML="";let t=mt("label",{class:"tgl"},`<input type="checkbox" ${x.cmp.on?"checked":""}> 2\u753B\u9762\u6BD4\u8F03\u3092\u6709\u52B9\u306B\u3059\u308B\uFF08A\uFF1A\u30CD\u30A4\u30D3\u30FC\uFF0FB\uFF1A\u30EC\u30C3\u30C9\uFF09`);if(t.querySelector("input").onchange=o=>Qa(o.target.checked),n.appendChild(t),!x.cmp.on){n.appendChild(mt("p",{class:"note"},"\u30E2\u30C7\u30EBA\u3068\u30E2\u30C7\u30EBB\u3092\u540C\u6642\u306B\u8868\u793A\u3057\u3001\u8996\u70B9\u3068\u62E1\u5927\u7387\u3092\u540C\u671F\u3055\u305B\u3066\u6BD4\u8F03\u3057\u307E\u3059\u3002"));return}let e=mt("div",{class:"prow"},'<label>\u8868\u793A\u65B9\u6CD5</label><select><option value="side">\u5DE6\u53F3\u4E26\u5217</option><option value="stack">\u4E0A\u4E0B\u4E26\u5217</option><option value="overlay">\u534A\u900F\u660E\u91CD\u306D\u5408\u308F\u305B</option></select>');e.querySelector("select").value=x.cmp.layout,e.querySelector("select").onchange=o=>{x.cmp.layout=o.target.value,be.body.setOpacity(x.cmp.layout==="overlay"?.5:1),fo()},n.appendChild(e);let i=mt("div",{class:"prow"},'<label>\u540C\u671F\u306E\u57FA\u6E96</label><select><option value="start">\u6295\u7403\u958B\u59CB</option><option value="fc">\u8E0F\u307F\u8FBC\u307F\u811A\u63A5\u5730</option><option value="mer">\u6700\u5927\u5916\u65CB</option><option value="br">\u30EA\u30EA\u30FC\u30B9</option></select>');i.querySelector("select").value=x.cmp.sync,i.querySelector("select").onchange=o=>{x.cmp.sync=o.target.value,x.dirty=!0,ja()},n.appendChild(i);let s=mt("div",{class:"prow"},`<label>\u30E2\u30C7\u30EBB\u306E\u30D7\u30EA\u30BB\u30C3\u30C8</label><select>${Object.entries(Jh).map(([o,a])=>`<option value="${o}">${a[0]}</option>`).join("")}</select>`);s.querySelector("select").value=x.cmp.preset,s.querySelector("select").onchange=o=>{x.cmp.preset=o.target.value,x.PB=as(x.P),x.PB.edits=as(x.P.edits),Jh[o.target.value][1](x.PB),ls("B"),so("B"),ja(),lo(),x.dirty=!0},n.appendChild(s);let r=mt("div",{class:"prow"},'<label>\u7DE8\u96C6\u5BFE\u8C61\uFF08\u95A2\u7BC0\u89D2\u5EA6\u30FB\u8ABF\u6574\u30BF\u30D6\uFF09</label><select><option value="A">\u30E2\u30C7\u30EBA</option><option value="B">\u30E2\u30C7\u30EBB</option></select>');r.querySelector("select").value=x.target,r.querySelector("select").onchange=o=>{x.target=o.target.value,lo(),Ka()},n.appendChild(r),n.appendChild(mt("div",{id:"diffTable"})),ja()}function Qa(n){x.cmp.on=n,n?(x.PB||(x.PB=as(x.P),x.PB.edits=as(x.P.edits),Jh[x.cmp.preset][1](x.PB)),ls("B"),$h.B="",so("B"),be.body.setOpacity(x.cmp.layout==="overlay"?.5:1)):x.target="A",be.root.visible=n,Qf(),fo(),eu(),lo(),x.dirty=!0}function nu(){let n=x.cmp.sync;return(x.resB.ev[n]??0)-(x.res.ev[n]??0)}function ja(){let n=Z("#diffTable");if(!n||!x.cmp.on||!x.resB)return;let t=x.res,e=x.resB,i=(r,o,a)=>r.meas[r.idx(o)][a],s=[["\u30B9\u30C6\u30C3\u30D7\u9577","cm",r=>r.stat.strideLen],["\u30B9\u30C6\u30C3\u30D7\u9577\u8EAB\u9577\u6BD4","%",r=>r.stat.strideRatio],["\u9AA8\u76E4\u56DE\u65CB\u958B\u59CB","ms",r=>r.M.P.tPS],["\u80F8\u90ED\u56DE\u65CB\u958B\u59CB","ms",r=>r.M.P.tTS],["\u9AA8\u76E4 \u6700\u5927\u89D2\u901F\u5EA6\u306E\u6642\u523B","ms",r=>r.peaks.pelvis.t],["\u80F8\u90ED \u6700\u5927\u89D2\u901F\u5EA6\u306E\u6642\u523B","ms",r=>r.peaks.trunk.t],["\u9AA8\u76E4\u2192\u80F8\u90ED \u30D4\u30FC\u30AF\u6642\u9593\u5DEE","ms",r=>r.peaks.trunk.t-r.peaks.pelvis.t],["\u6700\u5927\u56DE\u65CB\u89D2\u5EA6\u5DEE","deg",r=>i(r,r.ev.mhss,"sep")],["\u4F53\u5E79\u524D\u50BE\uFF08BR\uFF09","deg",r=>i(r,r.M.tBR,"trunkFwd")],["\u4F53\u5E79\u5074\u5C48\uFF08BR\uFF09","deg",r=>i(r,r.M.tBR,"trunkLat")],["\u8E0F\u307F\u8FBC\u307F\u811A \u819D\u5C48\u66F2\uFF08FC\uFF09","deg",r=>i(r,0,"kneeL")],["\u8E0F\u307F\u8FBC\u307F\u811A \u819D\u5C48\u66F2\uFF08BR\uFF09","deg",r=>i(r,r.M.tBR,"kneeL")],["\u819D\u95A2\u7BC0\u4F38\u5C55\u91CF\uFF08FC\u2192BR\uFF09","deg",r=>i(r,0,"kneeL")-i(r,r.M.tBR,"kneeL")],["\u80A9\u95A2\u7BC0\u6700\u5927\u5916\u65CB","deg",r=>i(r,r.ev.mer,"erR")],["\u30A2\u30FC\u30E0\u30B9\u30ED\u30C3\u30C8","deg",r=>r.stat.slot],["\u30EA\u30EA\u30FC\u30B9\u9AD8","cm",r=>r.stat.relHeight],["\u30EA\u30EA\u30FC\u30B9\u5DE6\u53F3\u4F4D\u7F6E","cm",r=>r.stat.relSide],["\u30A8\u30AF\u30B9\u30C6\u30F3\u30B7\u30E7\u30F3","cm",r=>r.stat.extension]];n.innerHTML=`<h3>\u6570\u5024\u306E\u6BD4\u8F03 <small>A vs B</small></h3><div class="scroll"><table><tr><th>\u9805\u76EE</th><th>A</th><th>B</th><th>B\u2212A</th></tr>${s.map(([r,o,a])=>{let l=a(t),c=a(e);return`<tr><td>${r} <small>[${o}]</small></td><td class="n">${Ft(l,1)}</td><td class="n">${Ft(c,1)}</td><td class="n" style="color:${Math.abs(c-l)>.05?"#B4232A":"inherit"}">${c-l>=0?"+":""}${Ft(c-l,1)}</td></tr>`}).join("")}</table></div><p class="note">\u540C\u671F\u57FA\u6E96\uFF1A${{start:"\u6295\u7403\u958B\u59CB",fc:"\u8E0F\u307F\u8FBC\u307F\u811A\u63A5\u5730",mer:"\u6700\u5927\u5916\u65CB",br:"\u30EA\u30EA\u30FC\u30B9"}[x.cmp.sync]}\u3002\u4E21\u30E2\u30C7\u30EB\u306E\u30AB\u30E1\u30E9\uFF08\u8996\u70B9\u30FB\u62E1\u5927\u7387\uFF09\u306F\u5E38\u306B\u540C\u671F\u3057\u3066\u3044\u307E\u3059\u3002</p>`}var uo={"1920x1080":[1920,1080],"3840x2160":[3840,2160],"1080x1080":[1080,1080],"1080x1920":[1080,1920]};function Kh(){let n=Z("#outBox");n.innerHTML="",n.appendChild(mt("h3",{},"\u753B\u50CF\u30FB\u52D5\u753B <small>Image / video</small>"));let t=(u,d,f)=>{let m=mt("div",{class:"prow"},`<label for="${u}">${d}</label><select id="${u}">${f.map(([_,g])=>`<option value="${_}">${g}</option>`).join("")}</select>`);n.appendChild(m)};t("oBg","\u80CC\u666F",[["white","\u767D\u80CC\u666F"],["transparent","\u80CC\u666F\u900F\u904E"],["black","\u9ED2\u80CC\u666F"],["scene","\u753B\u9762\u3068\u540C\u3058"]]),t("oRes","\u89E3\u50CF\u5EA6",Object.keys(uo).map(u=>[u,u.replace("x","\xD7")])),t("oContent","\u5185\u5BB9",[["model","\u4EBA\u4F53\u30E2\u30C7\u30EB\u306E\u307F"],["helpers","\u88DC\u52A9\u7DDA\u4ED8\u304D\uFF08\u8868\u793A\u30BF\u30D6\u306E\u8A2D\u5B9A\uFF09"],["angles","\u89D2\u5EA6\u8868\u793A\u4ED8\u304D"],["ghost","\u6B8B\u50CF\u4ED8\u304D"],["compare","\u6BD4\u8F03\u753B\u50CF\uFF08A\u30FBB\uFF09"]]),n.appendChild(nn([["PNG\u3092\u4FDD\u5B58",()=>Uf(),"pri"],["\u9AD8\u89E3\u50CF\u5EA6PNG\uFF083840\xD72160\uFF09",()=>Uf("3840x2160")]])),n.appendChild(mt("p",{class:"note"},"\u64CD\u4F5C\u30D1\u30CD\u30EB\u306F\u51FA\u529B\u304B\u3089\u9664\u5916\u3055\u308C\u30013D\u30B7\u30FC\u30F3\u306E\u307F\u304C\u63CF\u753B\u3055\u308C\u307E\u3059\u3002"));let e=mt("div",{class:"prow"},'<label>\u9023\u7D9A\u9759\u6B62\u753B\uFF08ZIP\uFF09\u306E\u30B3\u30DE\u9593\u9694</label><select id="oSeqInt"><option value="10">10 ms</option><option value="20" selected>20 ms</option><option value="50">50 ms</option><option value="events">\u30A4\u30D9\u30F3\u30C8\u306E\u307F</option></select>');n.appendChild(e),n.appendChild(nn([["\u9023\u7D9A\u9759\u6B62\u753B\uFF08PNG\u30FBZIP\uFF09",ky]]));let i=mt("div",{class:"prow"},'<label>GIF\u30FB\u52D5\u753B\u306E\u9577\u3055\uFF08\u518D\u751F\u6642\u9593\uFF09</label><select id="oDur"><option value="3">3\u79D2</option><option value="5" selected>5\u79D2</option><option value="10">10\u79D2</option><option value="15">15\u79D2</option></select>');n.appendChild(i),n.appendChild(nn([["GIF\u3092\u4FDD\u5B58",zy],["\u52D5\u753B\uFF08WebM\uFF0FMP4\uFF09\u3092\u4FDD\u5B58",Hy]])),n.appendChild(mt("p",{class:"note",id:"oProg"},"GIF\u306F\u6700\u5927\u5E45960 px\u306B\u7E2E\u5C0F\u3057\u3066\u4F5C\u6210\u3057\u307E\u3059\u3002\u52D5\u753B\u306F\u30D6\u30E9\u30A6\u30B6\u304C\u5BFE\u5FDC\u3059\u308B\u5F62\u5F0F\uFF08Safari\uFF1AMP4\u3001Chrome\u30FBEdge\u30FBFirefox\uFF1AWebM\uFF09\u3067\u4FDD\u5B58\u3057\u307E\u3059\u3002")),n.appendChild(mt("h3",{},"\u30C7\u30FC\u30BF <small>Data</small>")),n.appendChild(nn([["\u95A2\u7BC0\u89D2\u5EA6 CSV",()=>or("angles")],["\u95A2\u7BC0\u89D2\u901F\u5EA6 CSV",()=>or("vel")],["3\u6B21\u5143\u5EA7\u6A19 CSV",()=>or("coords")],["\u30A4\u30D9\u30F3\u30C8 CSV",()=>or("events")],["\u30C1\u30E3\u30F3\u30CD\u30EB CSV\uFF08\u518D\u8AAD\u8FBC\u7528\uFF09",()=>or("channels")]])),n.appendChild(nn([["\u8A2D\u5B9A\u3092 JSON \u3067\u4FDD\u5B58",Wy,"pri"]]));let s=mt("input",{type:"file",accept:".json,application/json"});s.style.display="none",s.onchange=async()=>{try{Xy(JSON.parse(await s.files[0].text())),Oe("\u8A2D\u5B9A\u3092\u8AAD\u307F\u8FBC\u307F\u307E\u3057\u305F")}catch(u){Oe("JSON\u306E\u8AAD\u307F\u8FBC\u307F\u306B\u5931\u6557\uFF1A"+u.message)}};let r=mt("label",{class:"btn"},"\u8A2D\u5B9A JSON \u3092\u8AAD\u307F\u8FBC\u3080");r.appendChild(s);let o=mt("input",{type:"file",accept:".csv,text/csv"});o.style.display="none",o.onchange=async()=>{try{Gy(await o.files[0].text(),o.files[0].name)}catch(u){Oe("CSV\u306E\u8AAD\u307F\u8FBC\u307F\u306B\u5931\u6557\uFF1A"+u.message)}};let a=mt("label",{class:"btn"},"\u30C1\u30E3\u30F3\u30CD\u30EB CSV \u3092\u8AAD\u307F\u8FBC\u3080");a.appendChild(o);let l=mt("div",{class:"btnrow"});l.append(r,a),n.appendChild(l),n.appendChild(nn([["\u5916\u90E8\u30C7\u30FC\u30BF\u3092\u89E3\u9664",()=>{x.imported=null,x.importedLabel=null,Fe({keepTime:!0})}]])),n.appendChild(mt("p",{class:"note"},"\u30C1\u30E3\u30F3\u30CD\u30EBCSV\u306F\u6642\u7CFB\u5217\uFF08time_ms_from_FC \u3068\u5404\u30C1\u30E3\u30F3\u30CD\u30EB\u5217\uFF09\u3067\u3001\u30E2\u30FC\u30B7\u30E7\u30F3\u30AD\u30E3\u30D7\u30C1\u30E3\u7B49\u304B\u3089\u5909\u63DB\u3057\u305F\u30C7\u30FC\u30BF\u3092\u8AAD\u307F\u8FBC\u3080\u5165\u53E3\u3067\u3059\u3002\u8AAD\u307F\u8FBC\u3093\u3060\u5217\u306F\u5408\u6210\u30E2\u30C7\u30EB\u306E\u30C1\u30E3\u30F3\u30CD\u30EB\u3092\u7F6E\u304D\u63DB\u3048\u307E\u3059\u3002\u5217\u540D\u306F\u300C\u30C1\u30E3\u30F3\u30CD\u30EB CSV\u300D\u306E\u51FA\u529B\u3092\u53C2\u7167\u3057\u3066\u304F\u3060\u3055\u3044\u3002")),n.appendChild(mt("h3",{},"\u30AB\u30B9\u30BF\u30E0\u6295\u7403\u30D5\u30A9\u30FC\u30E0 <small>Saved forms\uFF08\u3053\u306E\u30D6\u30E9\u30A6\u30B6\u5185\uFF09</small>"));let c=Ii.get("forms",[]),h=mt("div",{class:"prow"},'<label>\u540D\u524D</label><input type="text" id="formName" placeholder="\u4F8B\uFF1A\u30B9\u30C6\u30C3\u30D7\u5E83\u3081" style="grid-column:1/-1;min-height:36px;border:1px solid var(--aux);border-radius:6px;padding:0 8px">');n.appendChild(h),n.appendChild(nn([["\u73FE\u5728\u306E\u30D5\u30A9\u30FC\u30E0\u3092\u4FDD\u5B58",()=>{let u=Z("#formName").value.trim()||`\u30D5\u30A9\u30FC\u30E0 ${c.length+1}`;c.push({n:u,P:as(Ne())}),Ii.set("forms",c),Kh(),Oe("\u4FDD\u5B58\u3057\u307E\u3057\u305F\uFF08\u3053\u306E\u30D6\u30E9\u30A6\u30B6\u5185\u306E\u307F\uFF09")}]])),c.length&&n.appendChild(nn(c.flatMap((u,d)=>[[`\u8AAD\u8FBC\uFF1A${u.n}`,()=>{Object.assign(Ne(),as(u.P)),ao(),Fe()}],["\u524A\u9664",()=>{c.splice(d,1),Ii.set("forms",c),Kh()}]]))),n.appendChild(mt("h3",{},"\u30EA\u30BB\u30C3\u30C8")),n.appendChild(nn([["\u521D\u671F\u8A2D\u5B9A\u306B\u623B\u3059",()=>{let u=x.P.hand;x.P=Zs(),x.P.hand=u,x.PB=null,x.imported=null,x.grfData=null,x.ab={a:null,b:null},x.cmp.on&&Qa(!0),ao(),Fe(),x.t=x.res.t0,Oe("\u521D\u671F\u8A2D\u5B9A\u306B\u623B\u3057\u307E\u3057\u305F")}]])),zh().then(u=>{let d=Z("#oProg");d&&u===null&&window.parent!==window&&(d.textContent+="\uFF08\u3053\u306E\u8868\u793A\u74B0\u5883\u3067\u306F\u30D5\u30A1\u30A4\u30EB\u4FDD\u5B58\u304C\u5236\u9650\u3055\u308C\u308B\u5834\u5408\u304C\u3042\u308A\u307E\u3059\uFF09")})}function tl(n,t,e,i){let s=Xf();s.setPixelRatio(1),s.setSize(e,i,!1);let r=$f(),o=zt.scene.background,a={...Object.fromEntries(Object.entries(zt.envItems).map(([c,h])=>[c,h.visible]))};if(t==="transparent"){zt.scene.background=null,s.setClearColor(0,0);for(let c of["ground","grid"])zt.envItems[c].visible=!1}else t==="white"?zt.scene.background=new Wt(16777215):t==="black"&&(zt.scene.background=new Wt(0),zt.envItems.grid.visible=!1,zt.envItems.ground.visible=!1);return jf(n==="compare"?"helpers":n),n==="model"&&(Ht.axes.visible=!1,Ht.labels.visible=!1),{r:s,restore:()=>{zt.scene.background=o,Yf(r);for(let[c,h]of Object.entries(a))zt.envItems[c].visible=h;x.dirty=!0}}}function el(n,t,e,i,s){s!=null&&ep(s,i==="angles"||i==="helpers");let r=zt.camera;if(i==="compare"&&x.cmp.on&&x.cmp.layout!=="overlay"){n.setScissorTest(!0),n.autoClear=!1,n.clear();let a=x.cmp.layout==="side"?[[0,0,t/2,e],[t/2,0,t/2,e]]:[[0,e/2,t,e/2],[0,0,t,e/2]];[[Ht,be],[be,Ht]].forEach(([l,c],h)=>{let[u,d,f,m]=a[h];l.root.visible=!0,c.root.visible=!1,Di(f/m),n.setViewport(u,d,f,m),n.setScissor(u,d,f,m),n.render(zt.scene,r)}),Ht.root.visible=!0,be.root.visible=!0,n.setScissorTest(!1),n.autoClear=!0}else i==="compare"&&(be.root.visible=x.cmp.on),Di(t/e),n.setViewport(0,0,t,e),n.render(zt.scene,r);Di(zt.w/zt.h)}function Di(n){zt.persp.aspect=n,zt.persp.updateProjectionMatrix();let t=zt.orthoH||2;Object.assign(zt.ortho,{left:-t*n,right:t*n}),zt.ortho.updateProjectionMatrix()}async function Uf(n){let[t,e]=uo[n||Z("#oRes").value],i=Z("#oContent").value,s=Z("#oBg").value;try{let{r,restore:o}=tl(i,s,t,e);el(r,t,e,i,x.t);let a=await new Promise(c=>r.domElement.toBlob(c,"image/png"));o();let l=await Pi(`pitching_${i}_${t}x${e}_${Math.round(x.t)}ms.png`,a,"image/png");Oe(l==="saved"?"PNG\u3092\u4FDD\u5B58\u3057\u307E\u3057\u305F":`\u4FDD\u5B58\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\uFF08${l}\uFF09`)}catch(r){Oe("\u753B\u50CF\u306E\u4F5C\u6210\u306B\u5931\u6557\u3057\u307E\u3057\u305F\uFF1A"+r.message)}}async function ky(){let[n,t]=uo[Z("#oRes").value],e=Z("#oContent").value,i=Z("#oBg").value,s=Z("#oSeqInt").value,r=s==="events"?x.res.events.map(u=>u.t):(()=>{let u=[];for(let d=x.res.t0;d<=x.res.t1;d+=+s)u.push(d);return u})(),o=Z("#oProg"),{r:a,restore:l}=tl(e,i,n,t),c=[];for(let u=0;u<r.length;u++){el(a,n,t,e,r[u]);let d=await new Promise(f=>a.domElement.toBlob(f,"image/png"));c.push({name:`frame_${String(u).padStart(4,"0")}_${Math.round(r[u])}ms.png`,data:new Uint8Array(await d.arrayBuffer())}),o&&(o.textContent=`\u9023\u7D9A\u9759\u6B62\u753B\u3092\u4F5C\u6210\u4E2D\u2026 ${u+1}/${r.length}`),await new Promise(f=>setTimeout(f,0))}l();let h=await Pi(`pitching_sequence_${n}x${t}.zip`,xf(c),"application/zip");o&&(o.textContent=h==="saved"?`ZIP\u3092\u4FDD\u5B58\u3057\u307E\u3057\u305F\uFF08${c.length}\u679A\uFF09`:`\u4FDD\u5B58\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\uFF08${h}\uFF09`)}async function zy(){let[n,t]=uo[Z("#oRes").value],e=Math.min(1,960/Math.max(n,t));n=Math.round(n*e/2)*2,t=Math.round(t*e/2)*2;let i=Z("#oContent").value,s=Z("#oBg").value==="transparent"?"white":Z("#oBg").value,r=+Z("#oDur").value,o=15,a=Math.round(r*o),l=Z("#oProg"),{r:c,restore:h}=tl(i,s,n,t),u=document.createElement("canvas");u.width=n,u.height=t;let d=u.getContext("2d",{willReadFrequently:!0}),f=[];for(let g=0;g<a;g++){let p=x.res.t0+(x.res.t1-x.res.t0)*g/(a-1);el(c,n,t,i,p),d.fillStyle=s==="black"?"#000":"#fff",d.fillRect(0,0,n,t),d.drawImage(c.domElement,0,0),f.push(d.getImageData(0,0,n,t)),l&&(l.textContent=`GIF\u3092\u4F5C\u6210\u4E2D\u2026 ${g+1}/${a}`),await new Promise(y=>setTimeout(y,0))}h(),l&&(l.textContent="GIF\u3092\u30A8\u30F3\u30B3\u30FC\u30C9\u4E2D\u2026"),await new Promise(g=>setTimeout(g,20));let m=_f(f,n,t,Math.round(100/o)),_=await Pi(`pitching_${r}s.gif`,new Blob([m],{type:"image/gif"}),"image/gif");l&&(l.textContent=_==="saved"?`GIF\u3092\u4FDD\u5B58\u3057\u307E\u3057\u305F\uFF08${n}\xD7${t}, ${a}\u30B3\u30DE\uFF09`:`\u4FDD\u5B58\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\uFF08${_}\uFF09`)}async function Hy(){let[n,t]=uo[Z("#oRes").value],e=Z("#oContent").value,i=Z("#oBg").value==="transparent"?"white":Z("#oBg").value,s=+Z("#oDur").value,r=Z("#oProg");if(!window.MediaRecorder){Oe("\u3053\u306E\u30D6\u30E9\u30A6\u30B6\u306F\u52D5\u753B\u306E\u66F8\u304D\u51FA\u3057\u306B\u5BFE\u5FDC\u3057\u3066\u3044\u307E\u305B\u3093");return}let a=["video/mp4;codecs=avc1","video/mp4","video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"].find(y=>MediaRecorder.isTypeSupported(y));if(!a){Oe("\u5BFE\u5FDC\u3059\u308B\u52D5\u753B\u5F62\u5F0F\u304C\u3042\u308A\u307E\u305B\u3093");return}let{r:l,restore:c}=tl(e,i,n,t),h=l.domElement.captureStream(30),u=new MediaRecorder(h,{mimeType:a,videoBitsPerSecond:n>2e3?24e6:1e7}),d=[];u.ondataavailable=y=>y.data.size&&d.push(y.data);let f=new Promise(y=>u.onstop=y);u.start();let m=s*30,_=performance.now();for(let y=0;y<=m;y++){let S=x.res.t0+(x.res.t1-x.res.t0)*y/m;el(l,n,t,e,S),r&&(r.textContent=`\u52D5\u753B\u3092\u8A18\u9332\u4E2D\u2026 ${Math.round(y/m*100)}%`);let v=_+(y+1)*1e3/30;await new Promise(R=>setTimeout(R,Math.max(0,v-performance.now())))}u.stop(),await f,c();let g=a.includes("mp4")?"mp4":"webm",p=await Pi(`pitching_${s}s_${n}x${t}.${g}`,new Blob(d,{type:a.split(";")[0]}),a.split(";")[0]);r&&(r.textContent=p==="saved"?`\u52D5\u753B\uFF08${g.toUpperCase()}\uFF09\u3092\u4FDD\u5B58\u3057\u307E\u3057\u305F`:`\u4FDD\u5B58\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\uFF08${p}\uFF09`)}function Vy(n){let t=x.P;return[["# PITCHING BIOMECHANICS 3D export: "+n],["# data_category: "+(x.imported?`external data (${x.importedLabel}) + synthetic model`:"synthetic educational model (categories 4 & 5) - NOT measured data")],["# coordinate_system: right-handed, world-fixed; origin = front edge centre of the pitcher's plate (top surface); +X = toward home plate; +Y = vertical up; +Z = third-base side"],["# handedness: "+(t.hand==="R"?"right (throwing arm on +Z side)":"left (model mirrored; throwing arm on -Z side)")],["# time: time_ms_from_FC (stride-foot contact = 0 ms); time_ms_from_start; pct_A (start=0%, follow-through end=100%); pct_B (FC=0%, BR=100%)"],["# units: angle = deg, angular velocity = deg/s, length = m, time = ms"],["# sampling_frequency_Hz: "+Ga],[`# body: height_cm=${t.body.height}, mass_kg=${t.body.weight}, style=${t.style}, arm_slot=${t.slot}, environment=${t.env}`]]}function Xh(n){return[n,n-x.res.t0,Za(n),cs(n)]}var qh=[["pelvisOpen","\u9AA8\u76E4\u56DE\u65CB"],["trunkOpen","\u80F8\u90ED\u56DE\u65CB"],["sep","\u9AA8\u76E4-\u80F8\u90ED\u56DE\u65CB\u89D2\u5EA6\u5DEE"],["trunkRel","\u9AA8\u76E4\u306B\u5BFE\u3059\u308B\u80F8\u90ED\u76F8\u5BFE\u56DE\u65CB"],["trunkFwd","\u4F53\u5E79\u524D\u50BE"],["trunkLat","\u4F53\u5E79\u5074\u5C48(\u30B0\u30ED\u30FC\u30D6\u5074+)"],["pelvisTilt","\u9AA8\u76E4\u524D\u50BE"],["pelvisObl","\u9AA8\u76E4\u5074\u65B9\u50BE\u659C"],["abdR","\u6295\u7403\u5074\u80A9\u5916\u8EE2"],["hzR","\u6295\u7403\u5074\u80A9\u6C34\u5E73\u5185\u8EE2"],["erR","\u6295\u7403\u5074\u80A9\u5916\u65CB"],["shFlexR","\u6295\u7403\u5074\u80A9\u5C48\u66F2(\u6D3E\u751F)"],["elbowR","\u6295\u7403\u5074\u8098\u5C48\u66F2"],["pronR","\u6295\u7403\u5074\u524D\u8155\u56DE\u5185"],["wflexR","\u6295\u7403\u5074\u624B\u95A2\u7BC0\u638C\u5C48"],["wdevR","\u6295\u7403\u5074\u624B\u95A2\u7BC0\u6A48\u5C48"],["abdL","\u975E\u6295\u7403\u5074\u80A9\u5916\u8EE2"],["hzL","\u975E\u6295\u7403\u5074\u80A9\u6C34\u5E73\u5185\u8EE2"],["erL","\u975E\u6295\u7403\u5074\u80A9\u5916\u65CB"],["elbowL","\u975E\u6295\u7403\u5074\u8098\u5C48\u66F2"],["hipFlexR","\u8EF8\u811A\u80A1\u95A2\u7BC0\u5C48\u66F2"],["hipAbdR","\u8EF8\u811A\u80A1\u95A2\u7BC0\u5916\u8EE2"],["hipRotR","\u8EF8\u811A\u80A1\u95A2\u7BC0\u5185\u65CB"],["kneeR","\u8EF8\u811A\u819D\u5C48\u66F2"],["ankleR","\u8EF8\u811A\u8DB3\u95A2\u7BC0\u5E95\u5C48"],["footDirR","\u8EF8\u811A\u8DB3\u90E8\u306E\u5411\u304D"],["hipFlexL","\u8E0F\u8FBC\u811A\u80A1\u95A2\u7BC0\u5C48\u66F2"],["hipAbdL","\u8E0F\u8FBC\u811A\u80A1\u95A2\u7BC0\u5916\u8EE2"],["hipRotL","\u8E0F\u8FBC\u811A\u80A1\u95A2\u7BC0\u5185\u65CB"],["kneeL","\u8E0F\u8FBC\u811A\u819D\u5C48\u66F2"],["ankleL","\u8E0F\u8FBC\u811A\u8DB3\u95A2\u7BC0\u5E95\u5C48"],["footDirL","\u8E0F\u8FBC\u811A\u8DB3\u90E8\u306E\u5411\u304D"],["slot","\u30A2\u30FC\u30E0\u30B9\u30ED\u30C3\u30C8(\u624B\u90E8)"]],Ff=["head","C7","T12","L5","pelvis","shR","elR","wrR","handR","shL","elL","wrL","handL","hipR","kneeR","ankleR","heelR","mtpR","toeR","hipL","kneeL","ankleL","heelL","mtpL","toeL","ball","glove","com"];async function or(n){let t=x.res,e=Vy(n),i=x.P.hand==="L"?-1:1,s=["time_ms_from_FC","time_ms_from_start","pct_A","pct_B"];if(n==="angles"){e.push(["# columns: "+qh.map(([o,a])=>`${o}=${a}`).join("; ")]),e.push([...s,...qh.map(o=>o[0]+"_deg")]);for(let o=0;o<t.n;o++)e.push([...Xh(t.times[o]),...qh.map(([a])=>t.series[a][o])])}else if(n==="vel"){e.push(["# pelvis/trunk: axial component of segment angular velocity; shoulder_IR = -d(ER)/dt; elbow_ext = -d(elbow flexion)/dt; lead_knee_ext = -d(knee flexion)/dt"]),e.push([...s,"pelvis_rot_degps","trunk_rot_degps","shoulder_IR_degps","elbow_ext_degps","lead_knee_ext_degps"]);for(let o=0;o<t.n;o++)e.push([...Xh(t.times[o]),t.vel.pelvis[o],t.vel.trunk[o],t.vel.ir[o],t.vel.elbowExt[o],t.vel.knee[o]])}else if(n==="coords"){e.push(["# R = throwing side, L = glove side (semantic). com = whole-body centre of mass. ball = ball centre."]),e.push([...s,...Ff.flatMap(o=>[o+"_x_m",o+"_y_m",o+"_z_m"])]);for(let o=0;o<t.n;o++){let a=t.poses[o].j;e.push([...Xh(t.times[o]),...Ff.flatMap(l=>[a[l].x,a[l].y,a[l].z*i])])}}else if(n==="events"){e.push(["no","id","abbr","name_jp","name_en","time_ms_from_FC","time_ms_from_start","pct_A","pct_B","source"]);for(let o of t.events)e.push([o.no,o.id,o.ab,o.jp,o.en,o.t,o.t-t.t0,Za(o.t),cs(o.t),o.detected?"auto-detected from time series":"defined"]);e.push([]),e.push(["phase","name_jp","name_en","from","to","duration_ms"]);for(let o of nr)e.push([o.id,o.jp,o.en,o.from,o.to,t.ev[o.to]-t.ev[o.from]])}else if(n==="channels"){let o=Object.keys(x.M.C).sort();e.push(["# model input channels (before IK). Angles in deg, positions in m (model-internal right-handed frame). Re-importable."]),e.push(["time_ms_from_FC",...o]);for(let a=0;a<t.n;a++){let l=t.times[a];e.push([l,...o.map(c=>x.M.C[c](l))])}}let r=await Pi(`pitching_${n}.csv`,"\uFEFF"+vf(e),"text/csv");Oe(r==="saved"?"CSV\u3092\u4FDD\u5B58\u3057\u307E\u3057\u305F":`\u4FDD\u5B58\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\uFF08${r}\uFF09`)}function Gy(n,t){let e=n.replace(/^﻿/,"").split(/\r?\n/).filter(l=>l.trim()&&!l.startsWith("#")),i=e[0].split(",").map(l=>l.trim());if(i[0]!=="time_ms_from_FC")throw new Error("1\u5217\u76EE\u306F time_ms_from_FC \u306B\u3057\u3066\u304F\u3060\u3055\u3044");let s=new Set(Object.keys(x.M.C)),r=i.slice(1).map((l,c)=>[l,c+1]).filter(([l])=>s.has(l));if(!r.length)throw new Error("\u65E2\u77E5\u306E\u30C1\u30E3\u30F3\u30CD\u30EB\u5217\u304C\u3042\u308A\u307E\u305B\u3093");let o=e.slice(1).map(l=>l.split(",").map(Number)),a={};for(let[l,c]of r)a[l]=o.map(h=>[h[0],h[c]]).filter(h=>Number.isFinite(h[0])&&Number.isFinite(h[1]));x.imported=a,x.importedLabel=`${t}\uFF08${r.length}\u5217\uFF09`,Fe({keepTime:!0}),Oe(`${r.length}\u30C1\u30E3\u30F3\u30CD\u30EB\u3092\u8AAD\u307F\u8FBC\u307F\u307E\u3057\u305F`)}async function Wy(){let n={app:"PITCHING BIOMECHANICS 3D",version:1,saved:new Date().toString(),P:x.P,PB:x.PB,cmp:x.cmp,view:x.view,ghost:x.ghost,camera:{p:zt.camera.position.toArray(),t:zt.controls.target.toArray(),proj:x.proj}},t=await Pi("pitching_settings.json",JSON.stringify(n,null,2),"application/json");Oe(t==="saved"?"\u8A2D\u5B9A\u3092\u4FDD\u5B58\u3057\u307E\u3057\u305F":`\u4FDD\u5B58\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\uFF08${t}\uFF09`)}function Xy(n){if(!n||!n.P)throw new Error("\u5F62\u5F0F\u304C\u9055\u3044\u307E\u3059");let t=Zs();x.P={...t,...n.P,body:{...t.body,...n.P.body},grf:{...t.grf,...n.P.grf||{}},edits:n.P.edits||[]},x.PB=n.PB?{...t,...n.PB,body:{...t.body,...n.PB.body},grf:{...t.grf,...n.PB.grf||{}},edits:n.PB.edits||[]}:null,n.view&&(x.view={...Wh,...n.view}),n.ghost&&(x.ghost={...x.ghost,...n.ghost}),ao(),n.cmp&&(x.cmp={...x.cmp,...n.cmp},Qa(!!n.cmp.on)),Fe(),n.camera&&zt.tween(new D(...n.camera.p),new D(...n.camera.t)),oo()}function ao(){for(let n of Z("#handSeg").children)n.setAttribute("aria-pressed",n.dataset.v===x.P.hand);Z("#styleSel").value=Ne().style,Z("#slotSel").value=Ne().slot,Z("#envSel").value=x.P.env}function qy(){let n=Z("#docBox"),t=bf.map(i=>`<li><b>${ne(i.a)}</b> (${i.y}). ${ne(i.t)}. <i>${ne(i.j)}</i>. ${i.doi?`<a href="https://doi.org/${i.doi}" target="_blank" rel="noopener">https://doi.org/${i.doi}</a>`:`<a href="${i.url}" target="_blank" rel="noopener">${i.url}</a>`}<br><small>\u4F7F\u7528\u7B87\u6240\uFF1A${ne(i.use)}</small></li>`).join(""),e=jd.map(([i,s,r,o,a])=>`<tr><td>${ne(s)}</td><td class="n">${i.includes("*")?"\u2014":Ft(Of(x.P,i),i.startsWith("grf")?2:0)}</td><td>${r}</td><td><span class="cat">${o}</span></td><td>${ne(a)}</td></tr>`).join("");n.innerHTML=`
  <div class="warn">\u672C\u30A2\u30D7\u30EA\u306E\u52D5\u4F5C\u306F<b>\u6559\u80B2\u7528\u306E\u5408\u6210\u30E2\u30C7\u30EB</b>\u3067\u3059\u3002\u5B9F\u6E2C\u30C7\u30FC\u30BF\u304C\u8AAD\u307F\u8FBC\u307E\u308C\u3066\u3044\u306A\u3044\u9650\u308A\u3001\u7279\u5B9A\u306E\u6295\u624B\u306E\u52D5\u4F5C\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002\u95A2\u7BC0\u89D2\u5EA6\u306E\u5909\u66F4\u3060\u3051\u304B\u3089\u7403\u901F\u30FB\u50B7\u5BB3\u30EA\u30B9\u30AF\u30FB\u95A2\u7BC0\u30C8\u30EB\u30AF\u30FB\u5730\u9762\u53CD\u529B\u3092\u63A8\u5B9A\u30FB\u65AD\u5B9A\u3059\u308B\u3053\u3068\u306F\u3067\u304D\u307E\u305B\u3093\u3002</div>
  <h3>\u30C7\u30FC\u30BF\u306E\u533A\u5206 <small>Data categories</small></h3>
  <table>${Tf.map(([i,s,r])=>`<tr><td><span class="cat">${i}</span></td><td><b>${s}</b><br><small>${ne(r)}</small></td></tr>`).join("")}</table>
  <h3>\u5EA7\u6A19\u7CFB <small>Coordinate system</small></h3>
  <p class="note">\u53F3\u624B\u7CFB\u30FB\u5730\u9762\u56FA\u5B9A\u3002\u539F\u70B9\uFF1D\u6295\u624B\u677F\u524D\u7E01\u4E2D\u592E\u306E\u4E0A\u9762\u3001+X\uFF1D\u672C\u5841\u65B9\u5411\uFF08\u6295\u7403\u65B9\u5411\uFF09\u3001+Y\uFF1D\u925B\u76F4\u4E0A\u5411\u304D\u3001+Z\uFF1D\u4E09\u5841\u5074\u3002\u30BB\u30B0\u30E1\u30F3\u30C8\u5EA7\u6A19\u7CFB\u306F +Y\uFF1D\u8FD1\u4F4D\uFF08\u4E0A\u65B9\uFF09\u3001+Z\uFF1D\u524D\u65B9\u3001+X\uFF1D\u5DE6\u65B9\u3002\u5DE6\u6295\u3052\u306F\u53F3\u6295\u3052\u30E2\u30C7\u30EB\u3092 Z \u65B9\u5411\u306B\u93E1\u6620\u3057\u3066\u8868\u793A\u3057\u307E\u3059\uFF08\u5DE6\u53F3\u306E\u540D\u79F0\u306F\u300C\u6295\u7403\u5074\uFF0F\u975E\u6295\u7403\u5074\u300D\u3067\u7D71\u4E00\uFF09\u3002\u6642\u9593\u306F\u8E0F\u307F\u8FBC\u307F\u811A\u63A5\u5730\uFF08FC\uFF09\u30920 ms\u3068\u3057\u3001\u89E3\u6790\u306F\u518D\u751F\u901F\u5EA6\u3068\u72EC\u7ACB\u306B ${Ga} Hz \u3067\u884C\u3044\u307E\u3059\u3002</p>
  <h3>\u95A2\u7BC0\u89D2\u5EA6\u306E\u5B9A\u7FA9 <small>Joint angle definitions</small></h3>
  <div class="scroll"><table><tr><th>\u89D2\u5EA6</th><th>\u5B9A\u7FA9</th><th>\u57FA\u6E96\u59FF\u52E2\uFF080\xB0\uFF09</th><th>\u6B63\u306E\u65B9\u5411</th><th>\u56DE\u8EE2\u9806\u5E8F\uFF0F\u7B97\u51FA</th></tr>${Sf.map(i=>`<tr>${i.map(s=>`<td>${ne(s)}</td>`).join("")}</tr>`).join("")}</table></div>
  <h3>\u7B97\u51FA\u5F0F <small>Formulas</small></h3>
  <table>${wf.map(([i,s])=>`<tr><td><b>${ne(i)}</b></td><td>${ne(s)}</td></tr>`).join("")}</table>
  <h3>\u521D\u671F\u8A2D\u5B9A\u306B\u4F7F\u7528\u3057\u305F\u6570\u5024 <small>Default values</small></h3>
  <div class="scroll"><table><tr><th>\u9805\u76EE</th><th>\u5024</th><th>\u5358\u4F4D</th><th>\u533A\u5206</th><th>\u6839\u62E0</th></tr>${e}</table></div>
  <h3>\u53C2\u7167\u3057\u305F\u7814\u7A76\u8AD6\u6587 <small>References\uFF08PubMed\u3067\u66F8\u8A8C\u30FBDOI\u3092\u7167\u5408\uFF09</small></h3>
  <ol class="refs">${t}</ol>
  <h4>\u305D\u306E\u4ED6\u306E\u8CC7\u6599\uFF08\u66F8\u7C4D\u30FB\u6280\u8853\u5831\u544A\u30FB\u898F\u5247\uFF09</h4><ul class="refs">${Mf.map(i=>`<li>${ne(i)}</li>`).join("")}</ul>
  <h3>\u8A08\u7B97\u65B9\u6CD5\u3068\u30E2\u30C7\u30EB\u306E\u9650\u754C <small>Methods & limitations</small></h3>
  <ul class="refs">${Ef.map(i=>`<li>${ne(i)}</li>`).join("")}</ul>
  <h3>\u64CD\u4F5C\u306E\u30D2\u30F3\u30C8</h3>
  <ul class="refs"><li>Space\uFF1A\u518D\u751F\uFF0F\u4E00\u6642\u505C\u6B62\u3001\u2190\u2192\uFF1A\u30B3\u30DE\u9001\u308A\uFF08Shift\u306710 ms\uFF09\u3001[ ]\uFF1A\u524D\u5F8C\u306E\u30A4\u30D9\u30F3\u30C8</li><li>3D\u753B\u9762\uFF1A\u30C9\u30E9\u30C3\u30B0\u3067\u56DE\u8EE2\u3001\u53F3\u30C9\u30E9\u30C3\u30B0\uFF082\u672C\u6307\uFF09\u3067\u5E73\u884C\u79FB\u52D5\u3001\u30DB\u30A4\u30FC\u30EB\uFF08\u30D4\u30F3\u30C1\uFF09\u3067\u62E1\u5927\u7E2E\u5C0F\u3001\u95A2\u7BC0\u3084\u8EAB\u4F53\u3092\u30AF\u30EA\u30C3\u30AF\u3067\u9078\u629E</li><li>\u30BF\u30A4\u30E0\u30E9\u30A4\u30F3\u306E\u30A4\u30D9\u30F3\u30C8\uFF08\u25C6\uFF09\u3092\u30AF\u30EA\u30C3\u30AF\u3059\u308B\u3068\u305D\u306E\u77AC\u9593\u306E\u59FF\u52E2\u306B\u79FB\u52D5\u3057\u307E\u3059\u3002\u91D1\u8272\u306E\u25C6\u306F\u6642\u7CFB\u5217\u304B\u3089\u81EA\u52D5\u691C\u51FA\u3057\u305F\u30A4\u30D9\u30F3\u30C8\u3067\u3059\u3002</li></ul>`}function tp(n){Object.assign(n,as(bh)),n.videoRef=!0}function $y(){let n=Z("#roVideo");if(!n||!x.res)return;if(Ne().hand==="L"){n.innerHTML="\u5DE6\u6295\u3052\u3067\u306F\u93E1\u50CF\u306E\u305F\u3081\u3001\u6BD4\u8F03\u8868\u306F\u53F3\u6295\u3052\u306B\u5207\u308A\u66FF\u3048\u308B\u3068\u8868\u793A\u3055\u308C\u307E\u3059\u3002";return}let t=wh(x.cmp.on&&x.target==="B"&&x.resB?x.resB:x.res),e=tn,i=[[0,"FC"],[50,"FC\u2013BR 50%"],[100,"BR"],[130,"BR\u5F8C"]],s=l=>e.pct.indexOf(l),r=(l,c,h,u)=>`<tr><th>${l}</th>${i.map(([d])=>{if(u&&!u.includes(d))return"<td>\u2014</td>";let f=e[c][h][s(d)],m=t[c][h][s(d)],_=m-f;return`<td>${f}\xB0 / <b>${Math.round(m)}\xB0</b><small class="${Math.abs(_)>8?"ng":""}">${_>=0?"+":""}${Math.round(_)}</small></td>`}).join("")}</tr>`,o=Eh(t),a=x.videoCost0??(x.videoCost0=Eh(wh(Fh(Ch(Zs())))));n.innerHTML=`<table class="vtab"><thead><tr><th>\u52D5\u753B / <b>\u30E2\u30C7\u30EB</b>\uFF08\u5DEE\uFF09</th>${i.map(l=>`<th>${l[1]}</th>`).join("")}</tr></thead><tbody>
    ${r("\u8E0F\u307F\u8FBC\u307F\u811A\u306E\u819D\u5C48\u66F2\uFF08\u5074\u65B92D\uFF09","side","leadKnee")}${r("\u8EF8\u811A\u306E\u819D\u5C48\u66F2\uFF08\u5074\u65B92D\uFF09","side","pivotKnee")}${r("\u4F53\u5E79\u306E\u524D\u50BE\uFF08\u5074\u65B92D\uFF09","side","trunkTilt")}
    ${r("\u9AA8\u76E4\u2192\u8E0F\u307F\u8FBC\u307F\u8DB3\u306E\u50BE\u304D\uFF08\u5074\u65B92D\uFF09","side","leadLegIncl")}${r("\u4F53\u5E79\u306E\u5074\u5C48\uFF08\u524D\u65B92D\uFF09","front","trunkLat",[100,130])}</tbody></table>
    <p>\u30EA\u30EA\u30FC\u30B9\u6642\u306E\u30A2\u30FC\u30E0\u89D2\uFF08\u524D\u65B92D\u3001\u6C34\u5E73\u304B\u3089\uFF09\uFF1A\u52D5\u753B ${e.front.armAngleBR}\xB0 / <b>\u30E2\u30C7\u30EB ${Math.round(t.front.armAngleBR)}\xB0</b>\u3000MKH\u6642\u306E\u5927\u817F\u6319\u4E0A\uFF1A\u52D5\u753B ${e.mkh.thighAboveHorizontal}\xB0 / <b>\u30E2\u30C7\u30EB ${Math.round(t.mkh.thighAboveHorizontal)}\xB0</b></p>
    <p>\u52D5\u753B\u3068\u306E\u305A\u308C\uFF08\u91CD\u307F\u4ED8\u304D\u4E8C\u4E57\u548C\uFF09\uFF1A<b>${o.toFixed(0)}</b>\uFF08\u6587\u732E\u30D9\u30FC\u30B9\u306E\u521D\u671F\u8A2D\u5B9A\uFF1A${a.toFixed(0)}\uFF09</p>`}function lo(){$y();for(let t of document.querySelectorAll("#adjBox .param"))t.refresh?.();Kf();let n=Z("#adjTarget");if(n&&(n.textContent=x.cmp.on?`\u7DE8\u96C6\u5BFE\u8C61\uFF1A\u30E2\u30C7\u30EB${x.target}\uFF08\u6BD4\u8F03\u30BF\u30D6\u3067\u5207\u66FF\uFF09`:"\u5024\u3092\u5909\u66F4\u3059\u308B\u3068\u52D5\u4F5C\u5168\u4F53\u3092\u518D\u8A08\u7B97\u3057\u3001\u89D2\u901F\u5EA6\u30B0\u30E9\u30D5\u30FB\u30A4\u30D9\u30F3\u30C8\u30FB\u6307\u6A19\u3082\u66F4\u65B0\u3055\u308C\u307E\u3059\u3002"),x.res){let t=x.res.stat,e=a=>x.res.meas[x.res.idx(a)],i=Z("#roStride");i&&(i.innerHTML=`\u30B9\u30C6\u30C3\u30D7\u9577 ${Ft(t.strideLen,1)} cm\uFF08\u8EAB\u9577\u6BD4 ${Ft(t.strideRatio,1)}%\uFF09\uFF0F\u30B9\u30C6\u30C3\u30D7\u65B9\u5411 ${Ft(t.strideDir,1)}\xB0\uFF08${t.strideLat>2?"\u30A4\u30F3\u30B9\u30C6\u30C3\u30D7":t.strideLat<-2?"\u30AA\u30FC\u30D7\u30F3\u30B9\u30C6\u30C3\u30D7":"\u307B\u307C\u30B9\u30C8\u30EC\u30FC\u30C8"}\uFF09\uFF0F\u4E21\u811A\u306E\u5DE6\u53F3\u8DDD\u96E2 ${Ft(t.strideLat,1)} cm`);let s=Z("#roLower");s&&(s.innerHTML=`FC\u6642\uFF1A\u8EF8\u811A \u80A1\u95A2\u7BC0\u5C48\u66F2 ${Ft(e(0).hipFlexR,0)}\xB0\uFF08\u8CA0\uFF1D\u4F38\u5C55\uFF09\u30FB\u819D\u5C48\u66F2 ${Ft(e(0).kneeR,0)}\xB0\uFF0F\u8E0F\u8FBC\u811A \u819D\u5C48\u66F2 ${Ft(e(0).kneeL,0)}\xB0 \u2192 BR\u6642 ${Ft(e(x.M.tBR).kneeL,0)}\xB0`);let r=Z("#roTrunk");r&&(r.innerHTML=`\u6700\u5927\u56DE\u65CB\u89D2\u5EA6\u5DEE ${Ft(x.res.meas[x.res.idx(x.res.ev.mhss)].sep,0)}\xB0\uFF08${Math.round(x.res.ev.mhss)} ms\uFF09\uFF0F\u9AA8\u76E4\u30D4\u30FC\u30AF ${Ft(x.res.peaks.pelvis.v,0)} deg/s @${Math.round(x.res.peaks.pelvis.t)} ms\uFF0F\u80F8\u90ED\u30D4\u30FC\u30AF ${Ft(x.res.peaks.trunk.v,0)} deg/s @${Math.round(x.res.peaks.trunk.t)} ms`);let o=Z("#roUpper");o&&(o.innerHTML=`MER ${Ft(x.res.meas[x.res.idx(x.res.ev.mer)].erR,0)}\xB0 @${Math.round(x.res.ev.mer)} ms\uFF0F\u30A2\u30FC\u30E0\u30B9\u30ED\u30C3\u30C8 ${Ft(t.slot,0)}\xB0\uFF0F\u30EA\u30EA\u30FC\u30B9\u9AD8 ${Ft(t.relHeight,0)} cm\u30FB\u5DE6\u53F3 ${Ft(t.relSide,0)} cm\u30FB\u30A8\u30AF\u30B9\u30C6\u30F3\u30B7\u30E7\u30F3 ${Ft(t.extension,0)} cm`),By(),ja()}Z("#slotSel2")&&(Z("#slotSel2").value=Ne().slot)}{let n=new La,t=null;Ya.addEventListener("pointerdown",e=>{t=[e.clientX,e.clientY]}),Ya.addEventListener("pointerup",e=>{if(!t||Math.hypot(e.clientX-t[0],e.clientY-t[1])>5)return;let i=Ya.getBoundingClientRect(),s=(e.clientX-i.left)/i.width,r=(e.clientY-i.top)/i.height;if(x.cmp.on&&x.cmp.layout==="side"){if(s>.5)return;s*=2,Di(i.width/2/i.height)}if(x.cmp.on&&x.cmp.layout==="stack"){if(r>.5)return;r*=2,Di(i.width/(i.height/2))}n.setFromCamera(new nt(s*2-1,-(r*2-1)),zt.camera),Di(zt.w/zt.h);let o=[...Object.values(Ht.body.joints)];Ht.body.parts.forEach(h=>{h.obj.isMesh&&o.push(h.obj)});let a=n.intersectObjects(o,!1)[0],l={humR:"shR",faR:"elR",handR:"wrR",humL:"shL",faL:"elL",handL:"wrL",thighR:"hipR",shankR:"kneeR",footR:"ankleR",toeR:"ankleR",thighL:"hipL",shankL:"kneeL",footL:"ankleL",toeL:"ankleL",thorax:"T12",lumbar:"T12",pelvis:"pelvis",neck:"C7",head:"C7",scapR:"shR",scapL:"shL"};if(!a){jh(null);return}let c=a.object.userData.joint;if(!c){let h=Ht.body.parts.find(u=>u.obj===a.object);c=h?l[h.seg]:null}jh(c),c&&Z("#tabs").querySelector("[data-tab=jt]").click()})}function ep(n,t=!0){let e=fn(x.M,n);if(Ht.update(e,x.res.idx(n),x.trailMode),x.cmp.on&&x.MB){let i=fe(n+nu(),x.resB.t0,x.resB.t1),s=fn(x.MB,i);be.update(s,x.resB.idx(i),x.trailMode),x.view.grf&&be.updateGRF(Df(i,x.MB,"B"),s,x.PB.grf.scale)}return x.view.grf&&Ht.updateGRF(Df(n,x.M,"A"),e,x.P.grf.scale),Yy(n),Ht.clearAxes(),Ht.hideLabels(),t&&jy(e),e}function Yy(n){let t=x.ghost,e=x.cmp.on?[[Ht,x.M,0],[be,x.MB,nu()]]:[[Ht,x.M,0]];for(let[i,s,r]of e){if(t.mode==="off"){i.ghostGroup.visible=!1;continue}i.ghostGroup.visible=!0;let o=i===Ht?x.res:x.resB,a=t.mode==="frames"?Array.from({length:t.n},(l,c)=>n+r-(c+1)*t.interval):o.events.filter(l=>t.events.includes(l.id)).map(l=>l.t);i.ensureGhosts(a.length,t.opacity),a.forEach((l,c)=>{let h=i.ghosts[c],u=l>=o.t0&&l<=o.t1;if(h.root.visible=u,!u)return;h.update(fn(s,l));let d=t.mode==="frames"?t.opacity*(1-c/(a.length+1)):t.opacity;h._op!==d&&(h.setOpacity(d),h._op=d)})}}function jy(n){let t=n.j,e=n.seg,i=tu?.m||ir(n,x.M),s=D,r=x.selected,o=x.view.arc,a=x.view.axis,l=(h,u,d)=>Ht.label(h,u,d),c=(h,u,d,f,m,_)=>{if(!o&&!a)return;let g=Ht.arc(u,d,f,m,15255146,a);o||Ht.axes.children.filter(p=>!p.isArrowHelper).forEach(p=>p.visible=!1),l(h,_,g.mid)};if(r){if(r==="elR"||r==="elL"){let h=r.slice(2);c("sel",t["el"+h],t["el"+h].clone().sub(t["sh"+h]),t["wr"+h].clone().sub(t["el"+h]),.09,`\u8098\u5C48\u66F2 ${Ft(i["elbow"+h],0)}\xB0`)}else if(r==="shR"||r==="shL"){let h=r.slice(2),u=new s(0,-1,0).applyQuaternion(e.thorax.q);if(c("sel",t["sh"+h],u,t["el"+h].clone().sub(t["sh"+h]),.12,`\u80A9\u5916\u8EE2 ${Ft(i["abd"+h],0)}\xB0`),h==="R"){let d=t.elR.clone().sub(t.shR).normalize(),f=e.thorax.q.clone().multiply(new He().setFromAxisAngle(new s(0,1,0),i.hzR*le)).multiply(new He().setFromAxisAngle(new s(0,0,1),-i.abdR*le)),m=new s(0,0,1).applyQuaternion(f),_=t.wrR.clone().sub(t.elR);_.sub(d.clone().multiplyScalar(_.dot(d)));let g=Ht.arc(t.elR,m,_,.11,14242639,a);l("sel2",`\u80A9\u5916\u65CB ${Ft(i.erR,0)}\xB0`,g.mid)}}else if(r.startsWith("knee")){let h=r.slice(4);c("sel",t["knee"+h],t["knee"+h].clone().sub(t["hip"+h]),t["ankle"+h].clone().sub(t["knee"+h]),.1,`\u819D\u5C48\u66F2 ${Ft(i["knee"+h],0)}\xB0`)}else if(r.startsWith("hip")){let h=r.slice(3);c("sel",t["hip"+h],new s(0,-1,0).applyQuaternion(e.pelvis.q),t["knee"+h].clone().sub(t["hip"+h]),.13,`\u80A1\u95A2\u7BC0\u5C48\u66F2 ${Ft(i["hipFlex"+h],0)}\xB0`)}else if(r.startsWith("ankle")){let h=r.slice(5);c("sel",t["ankle"+h],t["ankle"+h].clone().sub(t["knee"+h]),new s(0,0,1).applyQuaternion(e["foot"+h].q),.08,`\u8DB3\u95A2\u7BC0 ${Ft(i["ankle"+h],0)}\xB0\uFF08\u5E95\u5C48+\uFF09`)}else if(r.startsWith("wr")){let h=r.slice(2);c("sel",t["wr"+h],t["wr"+h].clone().sub(t["el"+h]),t["hand"+h].clone().sub(t["wr"+h]),.06,`\u624B\u95A2\u7BC0 \u638C\u5C48 ${Ft(i["wflex"+h],0)}\xB0`)}else if(r==="T12"||r==="C7"){let h=t.hipR.clone().add(t.hipL).multiplyScalar(.5),u=t.shR.clone().add(t.shL).multiplyScalar(.5);c("sel",h,new s(0,1,0),u.clone().sub(h),.3,`\u4F53\u5E79\u524D\u50BE ${Ft(i.trunkFwd,0)}\xB0`)}else if(r==="pelvis"){let h=t.pelvis.clone(),u=new s().crossVectors(new s(0,1,0),t.hipR.clone().sub(t.hipL)).setY(0),d=new s(-1,0,0).applyQuaternion(e.thorax.q),f=new s().crossVectors(new s(0,1,0),d).setY(0),m=Ht.arc(h.clone().setY(h.y+.02),u,f,.32,15255146,a);l("sel",`\u9AA8\u76E4\u2212\u80F8\u90ED ${Ft(i.pelvisOpen-i.trunkOpen,0)}\xB0`,m.mid);let _=Ht.arc(h.clone().setY(h.y-.02),new s(0,0,1),u,.24,1981066,!1);l("sel2",`\u9AA8\u76E4\u56DE\u65CB ${Ft(i.pelvisOpen,0)}\xB0`,_.mid)}}if(x.view.angleLabels){let h=new s(0,.08,0);l("L_el",`\u8098 ${Ft(i.elbowR,0)}\xB0`,t.elR.clone().add(h)),l("L_er",`\u80A9\u5916\u65CB ${Ft(i.erR,0)}\xB0`,t.shR.clone().add(new s(0,.16,0))),l("L_kn",`\u819D ${Ft(i.kneeL,0)}\xB0`,t.kneeL.clone().add(h)),l("L_tr",`\u4F53\u5E79\u524D\u50BE ${Ft(i.trunkFwd,0)}\xB0`,t.C7.clone().add(new s(0,.3,0))),l("L_sp",`\u9AA8\u76E4\u2212\u80F8\u90ED ${Ft(i.pelvisOpen-i.trunkOpen,0)}\xB0`,t.pelvis.clone().add(new s(0,-.22,0)))}}var Nf=performance.now(),Bf=0;function np(n){let t=Math.min(100,n-Nf);if(Nf=n,x.playing){let e=x.t+t*Hf()*x.dir,i=x.ab.a??x.res.t0,s=x.ab.b??x.res.t1;x.ab.a!=null||x.ab.b!=null?(e>s&&(e=x.loop?i+(e-s)%Math.max(1,s-i):(x.playing=!1,s)),e<i&&(e=x.loop?s-(i-e)%Math.max(1,s-i):(x.playing=!1,i))):(e>x.res.t1&&(e=x.loop?x.res.t0:x.res.t1,x.loop||(x.playing=!1)),e<x.res.t0&&(e=x.loop?x.res.t1:x.res.t0,x.loop||(x.playing=!1))),x.t=e,x.dirty=!0,x.playing||Kn()}if(zt.controls.update(),x.dirty||x.playing){let e=fn(x.M,x.t);tu={pose:e,m:ir(e,x.M)},ep(x.t),(!x.playing||n-Bf>66)&&(wy(),Bf=n),x.dirty=!1}Zy(),requestAnimationFrame(np)}function Zy(){let n=zt.renderer,t=zt.w,e=zt.h;if(!t)return;let i=x.cmp.on&&x.cmp.layout!=="overlay";if(Z("#cmpLabA").hidden=Z("#cmpLabB").hidden=!i,i){n.setScissorTest(!0);let s=x.cmp.layout==="side"?[[0,0,t/2,e],[t/2,0,t/2,e]]:[[0,e/2,t,e/2],[0,0,t,e/2]];[[Ht,be],[be,Ht]].forEach(([a,l],c)=>{let[h,u,d,f]=s[c];a.root.visible=!0,l.root.visible=!1,Di(d/f),n.setViewport(h,u,d,f),n.setScissor(h,u,d,f),n.render(zt.scene,zt.camera)}),Ht.root.visible=!0,be.root.visible=!0,n.setScissorTest(!1),Di(t/e);let r=Z("#cmpLabB"),o=Z("#cmpLabA");x.cmp.layout==="side"?(o.style.cssText="top:50%;left:12px",r.style.cssText="top:50%;left:calc(50% + 12px)"):(o.style.cssText="top:25%;left:12px",r.style.cssText="top:75%;left:12px")}else n.setViewport(0,0,t,e),n.render(zt.scene,zt.camera)}function fo(){let n=Z("#stage").getBoundingClientRect();zt.resize(Math.max(50,n.width),Math.max(50,n.height)),x.res&&Ja(),x.dirty=!0,ho()}new ResizeObserver(fo).observe(Z("#stage"));function Jy(){Fe(),x.t=x.res.t0,Ka(),Cy(),oo(),Qf(),Kh(),qy(),lo(),fo(),zt.view("frontObl",x.P.hand),ro("fc"),requestAnimationFrame(np),window.__pb3d={S:x,stage:zt,viewA:Ht,viewB:be,seek:Rn,rebuild:ls,fullRebuild:Fe,setCompare:Qa,exportCSV:or}}Jy();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
