(()=>{var Ji={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ki={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Wf=0,Xh=1,Xf=2;var ld=1,zr=2,si=3,Ti=0,cn=1,ln=2,Si=0,Rs=1,qh=2,$h=3,Yh=4,qf=5,ki=100,$f=101,Yf=102,jf=103,Zf=104,Jf=200,Kf=201,Qf=202,tp=203,Pl=204,Ll=205,ep=206,np=207,ip=208,sp=209,rp=210,op=211,ap=212,lp=213,cp=214,Il=0,Dl=1,Ul=2,Is=3,Nl=4,Fl=5,Bl=6,Ol=7,cd=0,hp=1,up=2,wi=0,dp=1,fp=2,pp=3,mp=4,gp=5,_p=6,Hr=7;var hd=300,Ds=301,Us=302,kl=303,zl=304,Aa=306,Hl=1e3,Hi=1001,Vl=1002,_n=1003,xp=1004;var ao=1005;var Vn=1006,ja=1007;var Vi=1008;var ai=1009,ud=1010,dd=1011,wr=1012,eh=1013,Gi=1014,Gn=1015,Vr=1016,nh=1017,ih=1018,Ns=1020,fd=35902,pd=1021,md=1022,Dn=1023,gd=1024,_d=1025,Cs=1026,Fs=1027,sh=1028,rh=1029,xd=1030,oh=1031;var ah=1033,zo=33776,Ho=33777,Vo=33778,Go=33779,Gl=35840,Wl=35841,Xl=35842,ql=35843,$l=36196,Yl=37492,jl=37496,Zl=37808,Jl=37809,Kl=37810,Ql=37811,tc=37812,ec=37813,nc=37814,ic=37815,sc=37816,rc=37817,oc=37818,ac=37819,lc=37820,cc=37821,Wo=36492,hc=36494,uc=36495,vd=36283,dc=36284,fc=36285,pc=36286;var Xo=2300,mc=2301,Za=2302,jh=2400,Zh=2401,Jh=2402;var vp=3200,yp=3201;var yd=0,bp=1,bi="",je="srgb",Gs="srgb-linear",Ra="linear",ve="srgb";var as=7680;var Kh=519,Mp=512,Sp=513,wp=514,bd=515,Ep=516,Tp=517,Ap=518,Rp=519,gc=35044;var Qh="300 es",ri=2e3,qo=2001,li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tu=1234567,vr=Math.PI/180,Er=180/Math.PI;function Wn(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]).toLowerCase()}function Ve(n,t,e){return Math.max(t,Math.min(e,n))}function lh(n,t){return(n%t+t)%t}function Cp(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Pp(n,t,e){return n!==t?(e-n)/(t-n):0}function yr(n,t,e){return(1-e)*n+e*t}function Lp(n,t,e,i){return yr(n,t,1-Math.exp(-e*i))}function Ip(n,t=1){return t-Math.abs(lh(n,t*2)-t)}function Dp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Up(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Np(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Fp(n,t){return n+Math.random()*(t-n)}function Bp(n){return n*(.5-Math.random())}function Op(n){n!==void 0&&(tu=n);let t=tu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function kp(n){return n*vr}function zp(n){return n*Er}function Hp(n){return(n&n-1)===0&&n!==0}function Vp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Gp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Wp(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function In(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function xe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Md={DEG2RAD:vr,RAD2DEG:Er,generateUUID:Wn,clamp:Ve,euclideanModulo:lh,mapLinear:Cp,inverseLerp:Pp,lerp:yr,damp:Lp,pingpong:Ip,smoothstep:Dp,smootherstep:Up,randInt:Np,randFloat:Fp,randFloatSpread:Bp,seededRandom:Op,degToRad:kp,radToDeg:zp,isPowerOfTwo:Hp,ceilPowerOfTwo:Vp,floorPowerOfTwo:Gp,setQuaternionFromProperEuler:Wp,normalize:xe,denormalize:In},it=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kt=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],_=s[0],m=s[3],p=s[6],y=s[1],S=s[4],v=s[7],R=s[2],T=s[5],P=s[8];return r[0]=o*_+a*y+l*R,r[3]=o*m+a*S+l*T,r[6]=o*p+a*v+l*P,r[1]=c*_+h*y+u*R,r[4]=c*m+h*S+u*T,r[7]=c*p+h*v+u*P,r[2]=d*_+f*y+g*R,r[5]=d*m+f*S+g*T,r[8]=d*p+f*v+g*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ja.makeScale(t,e)),this}rotate(t){return this.premultiply(Ja.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ja.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ja=new Kt;function Sd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function $o(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Xp(){let n=$o("canvas");return n.style.display="block",n}var eu={};function _r(n){n in eu||(eu[n]=!0,console.warn(n))}function qp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function $p(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Yp(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ce={enabled:!0,workingColorSpace:Gs,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ve&&(n.r=oi(n.r),n.g=oi(n.g),n.b=oi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ve&&(n.r=Ps(n.r),n.g=Ps(n.g),n.b=Ps(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===bi?Ra:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function oi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ps(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var nu=[.64,.33,.3,.6,.15,.06],iu=[.2126,.7152,.0722],su=[.3127,.329],ru=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ou=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ce.define({[Gs]:{primaries:nu,whitePoint:su,transfer:Ra,toXYZ:ru,fromXYZ:ou,luminanceCoefficients:iu,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:nu,whitePoint:su,transfer:ve,toXYZ:ru,fromXYZ:ou,luminanceCoefficients:iu,outputColorSpaceConfig:{drawingBufferColorSpace:je}}});var ls,_c=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ls===void 0&&(ls=$o("canvas")),ls.width=t.width,ls.height=t.height;let i=ls.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=ls}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$o("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=oi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(oi(e[i]/255)*255):e[i]=oi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},jp=0,Yo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Wn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ka(s[o].image)):r.push(Ka(s[o]))}else r=Ka(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ka(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_c.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Zp=0,hn=class n extends li{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Hi,s=Hi,r=Vn,o=Vi,a=Dn,l=ai,c=n.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=Wn(),this.name="",this.source=new Yo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hl:t.x=t.x-Math.floor(t.x);break;case Hi:t.x=t.x<0?0:1;break;case Vl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hl:t.y=t.y-Math.floor(t.y);break;case Hi:t.y=t.y<0?0:1;break;case Vl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=hd;hn.DEFAULT_ANISOTROPY=1;var Ne=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,v=(f+1)/2,R=(p+1)/2,T=(h+d)/4,P=(u+_)/4,L=(g+m)/4;return S>v&&S>R?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=T/i,r=P/i):v>R?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=T/s,r=L/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=P/r,s=L/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xc=class extends li{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new hn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Yo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ci=class extends xc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},jo=class extends hn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var vc=class extends hn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oe=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*_,y=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let R=Math.sqrt(S),T=Math.atan2(R,p*y);m=Math.sin(m*T)/R,a=Math.sin(a*T)/R}let v=a*y;if(l=l*m+d*v,c=c*m+f*v,h=h*m+g*v,u=u*m+_*v,m===1-a){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ve(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(au.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(au.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Qa.copy(this).projectOnVector(t),this.sub(Qa)}reflect(t){return this.sub(Qa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qa=new D,au=new Oe,hi=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Rn):Rn.fromBufferAttribute(r,o),Rn.applyMatrix4(t.matrixWorld),this.expandByPoint(Rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),lo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),lo.copy(i.boundingBox)),lo.applyMatrix4(t.matrixWorld),this.union(lo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Rn),Rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ar),co.subVectors(this.max,ar),cs.subVectors(t.a,ar),hs.subVectors(t.b,ar),us.subVectors(t.c,ar),mi.subVectors(hs,cs),gi.subVectors(us,hs),Ii.subVectors(cs,us);let e=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-Ii.z,Ii.y,mi.z,0,-mi.x,gi.z,0,-gi.x,Ii.z,0,-Ii.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-Ii.y,Ii.x,0];return!tl(e,cs,hs,us,co)||(e=[1,0,0,0,1,0,0,0,1],!tl(e,cs,hs,us,co))?!1:(ho.crossVectors(mi,gi),e=[ho.x,ho.y,ho.z],tl(e,cs,hs,us,co))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Qn=[new D,new D,new D,new D,new D,new D,new D,new D],Rn=new D,lo=new hi,cs=new D,hs=new D,us=new D,mi=new D,gi=new D,Ii=new D,ar=new D,co=new D,ho=new D,Di=new D;function tl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Di.fromArray(n,r);let a=s.x*Math.abs(Di.x)+s.y*Math.abs(Di.y)+s.z*Math.abs(Di.z),l=t.dot(Di),c=e.dot(Di),h=i.dot(Di);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Jp=new hi,lr=new D,el=new D,Ai=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Jp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;lr.subVectors(t,this.center);let e=lr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(lr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(el.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(lr.copy(t.center).add(el)),this.expandByPoint(lr.copy(t.center).sub(el))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ti=new D,nl=new D,uo=new D,_i=new D,il=new D,fo=new D,sl=new D,Wi=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ti.copy(this.origin).addScaledVector(this.direction,e),ti.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){nl.copy(t).add(e).multiplyScalar(.5),uo.copy(e).sub(t).normalize(),_i.copy(this.origin).sub(nl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(uo),a=_i.dot(this.direction),l=-_i.dot(uo),c=_i.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(nl).addScaledVector(uo,d),f}intersectSphere(t,e){ti.subVectors(t.center,this.origin);let i=ti.dot(this.direction),s=ti.dot(ti)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ti)!==null}intersectTriangle(t,e,i,s,r){il.subVectors(e,t),fo.subVectors(i,t),sl.crossVectors(il,fo);let o=this.direction.dot(sl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_i.subVectors(this.origin,t);let l=a*this.direction.dot(fo.crossVectors(_i,fo));if(l<0)return null;let c=a*this.direction.dot(il.cross(_i));if(c<0||l+c>o)return null;let h=-a*_i.dot(sl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ae=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,d,f,g,_,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,d,f,g,_,m)}set(t,e,i,s,r,o,a,l,c,h,u,d,f,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/ds.setFromMatrixColumn(t,0).length(),r=1/ds.setFromMatrixColumn(t,1).length(),o=1/ds.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kp,t,Qp)}lookAt(t,e,i){let s=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),xi.crossVectors(i,mn),xi.lengthSq()===0&&(Math.abs(i.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),xi.crossVectors(i,mn)),xi.normalize(),po.crossVectors(mn,xi),s[0]=xi.x,s[4]=po.x,s[8]=mn.x,s[1]=xi.y,s[5]=po.y,s[9]=mn.y,s[2]=xi.z,s[6]=po.z,s[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],_=i[6],m=i[10],p=i[14],y=i[3],S=i[7],v=i[11],R=i[15],T=s[0],P=s[4],L=s[8],M=s[12],b=s[1],C=s[5],O=s[9],k=s[13],F=s[2],Y=s[6],G=s[10],H=s[14],z=s[3],Q=s[7],lt=s[11],_t=s[15];return r[0]=o*T+a*b+l*F+c*z,r[4]=o*P+a*C+l*Y+c*Q,r[8]=o*L+a*O+l*G+c*lt,r[12]=o*M+a*k+l*H+c*_t,r[1]=h*T+u*b+d*F+f*z,r[5]=h*P+u*C+d*Y+f*Q,r[9]=h*L+u*O+d*G+f*lt,r[13]=h*M+u*k+d*H+f*_t,r[2]=g*T+_*b+m*F+p*z,r[6]=g*P+_*C+m*Y+p*Q,r[10]=g*L+_*O+m*G+p*lt,r[14]=g*M+_*k+m*H+p*_t,r[3]=y*T+S*b+v*F+R*z,r[7]=y*P+S*C+v*Y+R*Q,r[11]=y*L+S*O+v*G+R*lt,r[15]=y*M+S*k+v*H+R*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*f-i*l*f)+_*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],y=u*m*c-_*d*c+_*l*f-a*m*f-u*l*p+a*d*p,S=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,v=h*_*c-g*u*c+g*a*f-o*_*f-h*a*p+o*u*p,R=g*u*l-h*_*l-g*a*d+o*_*d+h*a*m-o*u*m,T=e*y+i*S+s*v+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/T;return t[0]=y*P,t[1]=(_*d*r-u*m*r-_*s*f+i*m*f+u*s*p-i*d*p)*P,t[2]=(a*m*r-_*l*r+_*s*c-i*m*c-a*s*p+i*l*p)*P,t[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*f-i*l*f)*P,t[4]=S*P,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*P,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*P,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*P,t[8]=v*P,t[9]=(g*u*r-h*_*r-g*i*f+e*_*f+h*i*p-e*u*p)*P,t[10]=(o*_*r-g*a*r+g*i*c-e*_*c-o*i*p+e*a*p)*P,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*f-e*a*f)*P,t[12]=R*P,t[13]=(h*_*s-g*u*s+g*i*d-e*_*d-h*i*m+e*u*m)*P,t[14]=(g*a*s-o*_*s-g*i*l+e*_*l+o*i*m-e*a*m)*P,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*d+e*a*d)*P,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,_=o*h,m=o*u,p=a*u,y=l*c,S=l*h,v=l*u,R=i.x,T=i.y,P=i.z;return s[0]=(1-(_+p))*R,s[1]=(f+v)*R,s[2]=(g-S)*R,s[3]=0,s[4]=(f-v)*T,s[5]=(1-(d+p))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(g+S)*P,s[9]=(m-y)*P,s[10]=(1-(d+_))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=ds.set(s[0],s[1],s[2]).length(),o=ds.set(s[4],s[5],s[6]).length(),a=ds.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Cn.copy(this);let c=1/r,h=1/o,u=1/a;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=u,Cn.elements[9]*=u,Cn.elements[10]*=u,e.setFromRotationMatrix(Cn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=ri){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),f,g;if(a===ri)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===qo)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ri){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),d=(e+t)*c,f=(i+s)*h,g,_;if(a===ri)g=(o+r)*u,_=-2*u;else if(a===qo)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ds=new D,Cn=new ae,Kp=new D(0,0,0),Qp=new D(1,1,1),xi=new D,po=new D,mn=new D,lu=new ae,cu=new Oe,Ke=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ve(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return lu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cu.setFromEuler(this),this.setFromQuaternion(cu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ke.DEFAULT_ORDER="XYZ";var Tr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},tm=0,hu=new D,fs=new Oe,ei=new ae,mo=new D,cr=new D,em=new D,nm=new Oe,uu=new D(1,0,0),du=new D(0,1,0),fu=new D(0,0,1),pu={type:"added"},im={type:"removed"},ps={type:"childadded",child:null},rl={type:"childremoved",child:null},Le=class n extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=Wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new Ke,i=new Oe,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new Kt}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.multiply(fs),this}rotateOnWorldAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.premultiply(fs),this}rotateX(t){return this.rotateOnAxis(uu,t)}rotateY(t){return this.rotateOnAxis(du,t)}rotateZ(t){return this.rotateOnAxis(fu,t)}translateOnAxis(t,e){return hu.copy(t).applyQuaternion(this.quaternion),this.position.add(hu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uu,t)}translateY(t){return this.translateOnAxis(du,t)}translateZ(t){return this.translateOnAxis(fu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?mo.copy(t):mo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(cr,mo,this.up):ei.lookAt(mo,cr,this.up),this.quaternion.setFromRotationMatrix(ei),s&&(ei.extractRotation(s.matrixWorld),fs.setFromRotationMatrix(ei),this.quaternion.premultiply(fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pu),ps.child=t,this.dispatchEvent(ps),ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(im),rl.child=t,this.dispatchEvent(rl),rl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pu),ps.child=t,this.dispatchEvent(ps),ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,t,em),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,nm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Le.DEFAULT_UP=new D(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pn=new D,ni=new D,ol=new D,ii=new D,ms=new D,gs=new D,mu=new D,al=new D,ll=new D,cl=new D,hl=new Ne,ul=new Ne,dl=new Ne,Mi=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Pn.subVectors(t,e),s.cross(Pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Pn.subVectors(s,e),ni.subVectors(i,e),ol.subVectors(t,e);let o=Pn.dot(Pn),a=Pn.dot(ni),l=Pn.dot(ol),c=ni.dot(ni),h=ni.dot(ol),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ii.x),l.addScaledVector(o,ii.y),l.addScaledVector(a,ii.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return hl.setScalar(0),ul.setScalar(0),dl.setScalar(0),hl.fromBufferAttribute(t,e),ul.fromBufferAttribute(t,i),dl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(hl,r.x),o.addScaledVector(ul,r.y),o.addScaledVector(dl,r.z),o}static isFrontFacing(t,e,i,s){return Pn.subVectors(i,e),ni.subVectors(t,e),Pn.cross(ni).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Pn.cross(ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;ms.subVectors(s,i),gs.subVectors(r,i),al.subVectors(t,i);let l=ms.dot(al),c=gs.dot(al);if(l<=0&&c<=0)return e.copy(i);ll.subVectors(t,s);let h=ms.dot(ll),u=gs.dot(ll);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(ms,o);cl.subVectors(t,r);let f=ms.dot(cl),g=gs.dot(cl);if(g>=0&&f<=g)return e.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(gs,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return mu.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(mu,a);let p=1/(m+_+d);return o=_*p,a=d*p,e.copy(i).addScaledVector(ms,o).addScaledVector(gs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},go={h:0,s:0,l:0};function fl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Wt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,ce.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ce.workingColorSpace){if(t=lh(t,1),e=Ve(e,0,1),i=Ve(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=fl(o,r,t+1/3),this.g=fl(o,r,t),this.b=fl(o,r,t-1/3)}return ce.toWorkingColorSpace(this,s),this}setStyle(t,e=je){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let i=wd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=oi(t.r),this.g=oi(t.g),this.b=oi(t.b),this}copyLinearToSRGB(t){return this.r=Ps(t.r),this.g=Ps(t.g),this.b=Ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return ce.fromWorkingColorSpace(en.copy(this),t),Math.round(Ve(en.r*255,0,255))*65536+Math.round(Ve(en.g*255,0,255))*256+Math.round(Ve(en.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.fromWorkingColorSpace(en.copy(this),e);let i=en.r,s=en.g,r=en.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.fromWorkingColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=je){ce.fromWorkingColorSpace(en.copy(this),t);let e=en.r,i=en.g,s=en.b;return t!==je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(go);let i=yr(vi.h,go.h,e),s=yr(vi.s,go.s,e),r=yr(vi.l,go.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new Wt;Wt.NAMES=wd;var sm=0,ui=class extends li{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=Wn(),this.name="",this.blending=Rs,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pl,this.blendDst=Ll,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=as,this.stencilZFail=as,this.stencilZPass=as,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Rs&&(i.blending=this.blending),this.side!==Ti&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Pl&&(i.blendSrc=this.blendSrc),this.blendDst!==Ll&&(i.blendDst=this.blendDst),this.blendEquation!==ki&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Is&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==as&&(i.stencilFail=this.stencilFail),this.stencilZFail!==as&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==as&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Mn=class extends ui{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.combine=cd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Be=new D,_o=new it,Je=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=gc,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)_o.fromBufferAttribute(this,e),_o.applyMatrix3(t),this.setXY(e,_o.x,_o.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=In(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=xe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=In(e,this.array)),e}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=In(e,this.array)),e}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=In(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=In(e,this.array)),e}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array),s=xe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array),s=xe(s,this.array),r=xe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==gc&&(t.usage=this.usage),t}};var Zo=class extends Je{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Jo=class extends Je{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Xt=class extends Je{constructor(t,e,i){super(new Float32Array(t),e,i)}},rm=0,bn=new ae,pl=new Le,_s=new D,gn=new hi,hr=new hi,$e=new D,de=class n extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=Wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Sd(t)?Jo:Zo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,i){return bn.makeTranslation(t,e,i),this.applyMatrix4(bn),this}scale(t,e,i){return bn.makeScale(t,e,i),this.applyMatrix4(bn),this}lookAt(t){return pl.lookAt(t),pl.updateMatrix(),this.applyMatrix4(pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];gn.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];hr.setFromBufferAttribute(a),this.morphTargetsRelative?($e.addVectors(gn.min,hr.min),gn.expandByPoint($e),$e.addVectors(gn.max,hr.max),gn.expandByPoint($e)):(gn.expandByPoint(hr.min),gn.expandByPoint(hr.max))}gn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)$e.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared($e));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)$e.fromBufferAttribute(a,c),l&&(_s.fromBufferAttribute(t,c),$e.add(_s)),s=Math.max(s,i.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Je(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<i.count;L++)a[L]=new D,l[L]=new D;let c=new D,h=new D,u=new D,d=new it,f=new it,g=new it,_=new D,m=new D;function p(L,M,b){c.fromBufferAttribute(i,L),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,b),d.fromBufferAttribute(r,L),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(C),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),a[L].add(_),a[M].add(_),a[b].add(_),l[L].add(m),l[M].add(m),l[b].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let L=0,M=y.length;L<M;++L){let b=y[L],C=b.start,O=b.count;for(let k=C,F=C+O;k<F;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let S=new D,v=new D,R=new D,T=new D;function P(L){R.fromBufferAttribute(s,L),T.copy(R);let M=a[L];S.copy(M),S.sub(R.multiplyScalar(R.dot(M))).normalize(),v.crossVectors(T,M);let C=v.dot(l[L])<0?-1:1;o.setXYZW(L,S.x,S.y,S.z,C)}for(let L=0,M=y.length;L<M;++L){let b=y[L],C=b.start,O=b.count;for(let k=C,F=C+O;k<F;k+=3)P(t.getX(k+0)),P(t.getX(k+1)),P(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Je(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Je(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gu=new ae,Ui=new Wi,xo=new Ai,_u=new D,vo=new D,yo=new D,bo=new D,ml=new D,Mo=new D,xu=new D,So=new D,ne=class extends Le{constructor(t=new de,e=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Mo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(ml.fromBufferAttribute(u,t),o?Mo.addScaledVector(ml,h):Mo.addScaledVector(ml.sub(e),h))}e.add(Mo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xo.copy(i.boundingSphere),xo.applyMatrix4(r),Ui.copy(t.ray).recast(t.near),!(xo.containsPoint(Ui.origin)===!1&&(Ui.intersectSphere(xo,_u)===null||Ui.origin.distanceToSquared(_u)>(t.far-t.near)**2))&&(gu.copy(r).invert(),Ui.copy(t.ray).applyMatrix4(gu),!(i.boundingBox!==null&&Ui.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ui)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),S=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,R=S;v<R;v+=3){let T=a.getX(v),P=a.getX(v+1),L=a.getX(v+2);s=wo(this,p,t,i,c,h,u,T,P,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let y=a.getX(m),S=a.getX(m+1),v=a.getX(m+2);s=wo(this,o,t,i,c,h,u,y,S,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,R=S;v<R;v+=3){let T=v,P=v+1,L=v+2;s=wo(this,p,t,i,c,h,u,T,P,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let y=m,S=m+1,v=m+2;s=wo(this,o,t,i,c,h,u,y,S,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function om(n,t,e,i,s,r,o,a){let l;if(t.side===cn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Ti,a),l===null)return null;So.copy(a),So.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(So);return c<e.near||c>e.far?null:{distance:c,point:So.clone(),object:n}}function wo(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,vo),n.getVertexPosition(l,yo),n.getVertexPosition(c,bo);let h=om(n,t,e,i,vo,yo,bo,xu);if(h){let u=new D;Mi.getBarycoord(xu,vo,yo,bo,u),s&&(h.uv=Mi.getInterpolatedAttribute(s,a,l,c,u,new it)),r&&(h.uv1=Mi.getInterpolatedAttribute(r,a,l,c,u,new it)),o&&(h.normal=Mi.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new D,materialIndex:0};Mi.getNormal(vo,yo,bo,d.normal),h.face=d,h.barycoord=u}return h}var Xi=class n extends de{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2));function g(_,m,p,y,S,v,R,T,P,L,M){let b=v/P,C=R/L,O=v/2,k=R/2,F=T/2,Y=P+1,G=L+1,H=0,z=0,Q=new D;for(let lt=0;lt<G;lt++){let _t=lt*C-k;for(let Nt=0;Nt<Y;Nt++){let Zt=Nt*b-O;Q[_]=Zt*y,Q[m]=_t*S,Q[p]=F,c.push(Q.x,Q.y,Q.z),Q[_]=0,Q[m]=0,Q[p]=T>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(Nt/P),u.push(1-lt/L),H+=1}}for(let lt=0;lt<L;lt++)for(let _t=0;_t<P;_t++){let Nt=d+_t+Y*lt,Zt=d+_t+Y*(lt+1),Z=d+(_t+1)+Y*(lt+1),rt=d+(_t+1)+Y*lt;l.push(Nt,Zt,rt),l.push(Zt,Z,rt),z+=6}a.addGroup(f,z,M),f+=z,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Bs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function on(n){let t={};for(let e=0;e<n.length;e++){let i=Bs(n[e]);for(let s in i)t[s]=i[s]}return t}function am(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ed(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var lm={clone:Bs,merge:on},cm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xn=class extends ui{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cm,this.fragmentShader=hm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bs(t.uniforms),this.uniformsGroups=am(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ko=class extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=ri}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},yi=new D,vu=new it,yu=new it,Ze=class extends Ko{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Er*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(vr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Er*2*Math.atan(Math.tan(vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yi.x,yi.y).multiplyScalar(-t/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(yi.x,yi.y).multiplyScalar(-t/yi.z)}getViewSize(t,e){return this.getViewBounds(t,vu,yu),e.subVectors(yu,vu)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(vr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},xs=-90,vs=1,yc=class extends Le{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ze(xs,vs,t,e);s.layers=this.layers,this.add(s);let r=new Ze(xs,vs,t,e);r.layers=this.layers,this.add(r);let o=new Ze(xs,vs,t,e);o.layers=this.layers,this.add(o);let a=new Ze(xs,vs,t,e);a.layers=this.layers,this.add(a);let l=new Ze(xs,vs,t,e);l.layers=this.layers,this.add(l);let c=new Ze(xs,vs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ri)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Qo=class extends hn{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ds,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},bc=class extends ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Qo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Vn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xi(5,5,5),r=new Xn({name:"CubemapFromEquirect",uniforms:Bs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:cn,blending:Si});r.uniforms.tEquirect.value=e;let o=new ne(s,r),a=e.minFilter;return e.minFilter===Vi&&(e.minFilter=Vn),new yc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},gl=new D,um=new D,dm=new Kt,Ln=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=gl.subVectors(i,e).cross(um.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(gl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||dm.getNormalMatrix(t),s=this.coplanarPoint(gl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ni=new Ai,Eo=new D,Ar=class{constructor(t=new Ln,e=new Ln,i=new Ln,s=new Ln,r=new Ln,o=new Ln){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ri){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],_=s[10],m=s[11],p=s[12],y=s[13],S=s[14],v=s[15];if(i[0].setComponents(l-r,d-c,m-f,v-p).normalize(),i[1].setComponents(l+r,d+c,m+f,v+p).normalize(),i[2].setComponents(l+o,d+h,m+g,v+y).normalize(),i[3].setComponents(l-o,d-h,m-g,v-y).normalize(),i[4].setComponents(l-a,d-u,m-_,v-S).normalize(),e===ri)i[5].setComponents(l+a,d+u,m+_,v+S).normalize();else if(e===qo)i[5].setComponents(a,u,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ni.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ni.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ni)}intersectsSprite(t){return Ni.center.set(0,0,0),Ni.radius=.7071067811865476,Ni.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ni)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Eo.x=s.normal.x>0?t.max.x:t.min.x,Eo.y=s.normal.y>0?t.max.y:t.min.y,Eo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Eo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Td(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function fm(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var qi=class n extends de{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let y=p*d-o;for(let S=0;S<c;S++){let v=S*u-r;g.push(v,-y,0),_.push(0,0,1),m.push(S/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let S=y+c*p,v=y+c*(p+1),R=y+1+c*(p+1),T=y+1+c*p;f.push(S,v,T),f.push(v,R,T)}this.setIndex(f),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mm=`#ifdef USE_ALPHAHASH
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
#endif`,gm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_m=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ym=`#ifdef USE_AOMAP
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
#endif`,bm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mm=`#ifdef USE_BATCHING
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
#endif`,Sm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Em=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Am=`#ifdef USE_IRIDESCENCE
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
#endif`,Rm=`#ifdef USE_BUMPMAP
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
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Um=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Nm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Bm=`#define PI 3.141592653589793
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
} // validated`,Om=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,km=`vec3 transformedNormal = objectNormal;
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
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qm=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,jm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e0=`#ifdef USE_GRADIENTMAP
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
}`,n0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r0=`uniform bool receiveShadow;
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
#endif`,o0=`#ifdef USE_ENVMAP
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
#endif`,a0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u0=`PhysicalMaterial material;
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
#endif`,d0=`struct PhysicalMaterial {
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
}`,f0=`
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
#endif`,p0=`#if defined( RE_IndirectDiffuse )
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
#endif`,m0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,S0=`#if defined( USE_POINTS_UV )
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
#endif`,w0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,E0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,R0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C0=`#ifdef USE_MORPHTARGETS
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
#endif`,P0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,I0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,F0=`#ifdef USE_NORMALMAP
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
#endif`,B0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,z0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,H0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,V0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,K0=`float getShadowMask() {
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
}`,Q0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tg=`#ifdef USE_SKINNING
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
#endif`,eg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ng=`#ifdef USE_SKINNING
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
#endif`,ig=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,og=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ag=`#ifdef USE_TRANSMISSION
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
#endif`,lg=`#ifdef USE_TRANSMISSION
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pg=`uniform sampler2D t2D;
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
}`,mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`#include <common>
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
}`,yg=`#if DEPTH_PACKING == 3200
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
}`,bg=`#define DISTANCE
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
}`,Mg=`#define DISTANCE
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`uniform float scale;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Ag=`#include <common>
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Cg=`#define LAMBERT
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
}`,Pg=`#define LAMBERT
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
}`,Lg=`#define MATCAP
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
}`,Ig=`#define MATCAP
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
}`,Dg=`#define NORMAL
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
}`,Ug=`#define NORMAL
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
}`,Ng=`#define PHONG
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
}`,Fg=`#define PHONG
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
}`,Bg=`#define STANDARD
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
}`,Og=`#define STANDARD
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
}`,kg=`#define TOON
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
}`,zg=`#define TOON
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
}`,Hg=`uniform float size;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Gg=`#include <common>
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
}`,Wg=`uniform vec3 color;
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
}`,Xg=`uniform float rotation;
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
}`,qg=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:pm,alphahash_pars_fragment:mm,alphamap_fragment:gm,alphamap_pars_fragment:_m,alphatest_fragment:xm,alphatest_pars_fragment:vm,aomap_fragment:ym,aomap_pars_fragment:bm,batching_pars_vertex:Mm,batching_vertex:Sm,begin_vertex:wm,beginnormal_vertex:Em,bsdfs:Tm,iridescence_fragment:Am,bumpmap_pars_fragment:Rm,clipping_planes_fragment:Cm,clipping_planes_pars_fragment:Pm,clipping_planes_pars_vertex:Lm,clipping_planes_vertex:Im,color_fragment:Dm,color_pars_fragment:Um,color_pars_vertex:Nm,color_vertex:Fm,common:Bm,cube_uv_reflection_fragment:Om,defaultnormal_vertex:km,displacementmap_pars_vertex:zm,displacementmap_vertex:Hm,emissivemap_fragment:Vm,emissivemap_pars_fragment:Gm,colorspace_fragment:Wm,colorspace_pars_fragment:Xm,envmap_fragment:qm,envmap_common_pars_fragment:$m,envmap_pars_fragment:Ym,envmap_pars_vertex:jm,envmap_physical_pars_fragment:o0,envmap_vertex:Zm,fog_vertex:Jm,fog_pars_vertex:Km,fog_fragment:Qm,fog_pars_fragment:t0,gradientmap_pars_fragment:e0,lightmap_pars_fragment:n0,lights_lambert_fragment:i0,lights_lambert_pars_fragment:s0,lights_pars_begin:r0,lights_toon_fragment:a0,lights_toon_pars_fragment:l0,lights_phong_fragment:c0,lights_phong_pars_fragment:h0,lights_physical_fragment:u0,lights_physical_pars_fragment:d0,lights_fragment_begin:f0,lights_fragment_maps:p0,lights_fragment_end:m0,logdepthbuf_fragment:g0,logdepthbuf_pars_fragment:_0,logdepthbuf_pars_vertex:x0,logdepthbuf_vertex:v0,map_fragment:y0,map_pars_fragment:b0,map_particle_fragment:M0,map_particle_pars_fragment:S0,metalnessmap_fragment:w0,metalnessmap_pars_fragment:E0,morphinstance_vertex:T0,morphcolor_vertex:A0,morphnormal_vertex:R0,morphtarget_pars_vertex:C0,morphtarget_vertex:P0,normal_fragment_begin:L0,normal_fragment_maps:I0,normal_pars_fragment:D0,normal_pars_vertex:U0,normal_vertex:N0,normalmap_pars_fragment:F0,clearcoat_normal_fragment_begin:B0,clearcoat_normal_fragment_maps:O0,clearcoat_pars_fragment:k0,iridescence_pars_fragment:z0,opaque_fragment:H0,packing:V0,premultiplied_alpha_fragment:G0,project_vertex:W0,dithering_fragment:X0,dithering_pars_fragment:q0,roughnessmap_fragment:$0,roughnessmap_pars_fragment:Y0,shadowmap_pars_fragment:j0,shadowmap_pars_vertex:Z0,shadowmap_vertex:J0,shadowmask_pars_fragment:K0,skinbase_vertex:Q0,skinning_pars_vertex:tg,skinning_vertex:eg,skinnormal_vertex:ng,specularmap_fragment:ig,specularmap_pars_fragment:sg,tonemapping_fragment:rg,tonemapping_pars_fragment:og,transmission_fragment:ag,transmission_pars_fragment:lg,uv_pars_fragment:cg,uv_pars_vertex:hg,uv_vertex:ug,worldpos_vertex:dg,background_vert:fg,background_frag:pg,backgroundCube_vert:mg,backgroundCube_frag:gg,cube_vert:_g,cube_frag:xg,depth_vert:vg,depth_frag:yg,distanceRGBA_vert:bg,distanceRGBA_frag:Mg,equirect_vert:Sg,equirect_frag:wg,linedashed_vert:Eg,linedashed_frag:Tg,meshbasic_vert:Ag,meshbasic_frag:Rg,meshlambert_vert:Cg,meshlambert_frag:Pg,meshmatcap_vert:Lg,meshmatcap_frag:Ig,meshnormal_vert:Dg,meshnormal_frag:Ug,meshphong_vert:Ng,meshphong_frag:Fg,meshphysical_vert:Bg,meshphysical_frag:Og,meshtoon_vert:kg,meshtoon_frag:zg,points_vert:Hg,points_frag:Vg,shadow_vert:Gg,shadow_frag:Wg,sprite_vert:Xg,sprite_frag:qg},pt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Hn={basic:{uniforms:on([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:on([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:on([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:on([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:on([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:on([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:on([pt.points,pt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:on([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:on([pt.common,pt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:on([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:on([pt.sprite,pt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:on([pt.common,pt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:on([pt.lights,pt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Hn.physical={uniforms:on([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var To={r:0,b:0,g:0},Fi=new Ke,$g=new ae;function Yg(n,t,e,i,s,r,o){let a=new Wt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(y){let S=y.isScene===!0?y.background:null;return S&&S.isTexture&&(S=(y.backgroundBlurriness>0?e:t).get(S)),S}function _(y){let S=!1,v=g(y);v===null?p(a,l):v&&v.isColor&&(p(v,1),S=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,S){let v=g(S);v&&(v.isCubeTexture||v.mapping===Aa)?(h===void 0&&(h=new ne(new Xi(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:Bs(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,T,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Fi.copy(S.backgroundRotation),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($g.makeRotationFromEuler(Fi)),h.material.toneMapped=ce.getTransfer(v.colorSpace)!==ve,(u!==v||d!==v.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ne(new qi(2,2),new Xn({name:"BackgroundMaterial",uniforms:Bs(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ce.getTransfer(v.colorSpace)!==ve,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,S){y.getRGB(To,Ed(n)),i.buffers.color.setClear(To.r,To.g,To.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(y,S=1){a.set(y),l=S,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:_,addToRenderList:m}}function jg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(b,C,O,k,F){let Y=!1,G=u(k,O,C);r!==G&&(r=G,c(r.object)),Y=f(b,k,O,F),Y&&g(b,k,O,F),F!==null&&t.update(F,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,v(b,C,O,k),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function u(b,C,O){let k=O.wireframe===!0,F=i[b.id];F===void 0&&(F={},i[b.id]=F);let Y=F[C.id];Y===void 0&&(Y={},F[C.id]=Y);let G=Y[k];return G===void 0&&(G=d(l()),Y[k]=G),G}function d(b){let C=[],O=[],k=[];for(let F=0;F<e;F++)C[F]=0,O[F]=0,k[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:O,attributeDivisors:k,object:b,attributes:{},index:null}}function f(b,C,O,k){let F=r.attributes,Y=C.attributes,G=0,H=O.getAttributes();for(let z in H)if(H[z].location>=0){let lt=F[z],_t=Y[z];if(_t===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(_t=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(_t=b.instanceColor)),lt===void 0||lt.attribute!==_t||_t&&lt.data!==_t.data)return!0;G++}return r.attributesNum!==G||r.index!==k}function g(b,C,O,k){let F={},Y=C.attributes,G=0,H=O.getAttributes();for(let z in H)if(H[z].location>=0){let lt=Y[z];lt===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(lt=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(lt=b.instanceColor));let _t={};_t.attribute=lt,lt&&lt.data&&(_t.data=lt.data),F[z]=_t,G++}r.attributes=F,r.attributesNum=G,r.index=k}function _(){let b=r.newAttributes;for(let C=0,O=b.length;C<O;C++)b[C]=0}function m(b){p(b,0)}function p(b,C){let O=r.newAttributes,k=r.enabledAttributes,F=r.attributeDivisors;O[b]=1,k[b]===0&&(n.enableVertexAttribArray(b),k[b]=1),F[b]!==C&&(n.vertexAttribDivisor(b,C),F[b]=C)}function y(){let b=r.newAttributes,C=r.enabledAttributes;for(let O=0,k=C.length;O<k;O++)C[O]!==b[O]&&(n.disableVertexAttribArray(O),C[O]=0)}function S(b,C,O,k,F,Y,G){G===!0?n.vertexAttribIPointer(b,C,O,F,Y):n.vertexAttribPointer(b,C,O,k,F,Y)}function v(b,C,O,k){_();let F=k.attributes,Y=O.getAttributes(),G=C.defaultAttributeValues;for(let H in Y){let z=Y[H];if(z.location>=0){let Q=F[H];if(Q===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(Q=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(Q=b.instanceColor)),Q!==void 0){let lt=Q.normalized,_t=Q.itemSize,Nt=t.get(Q);if(Nt===void 0)continue;let Zt=Nt.buffer,Z=Nt.type,rt=Nt.bytesPerElement,bt=Z===n.INT||Z===n.UNSIGNED_INT||Q.gpuType===eh;if(Q.isInterleavedBufferAttribute){let ot=Q.data,Rt=ot.stride,Ot=Q.offset;if(ot.isInstancedInterleavedBuffer){for(let Pt=0;Pt<z.locationSize;Pt++)p(z.location+Pt,ot.meshPerAttribute);b.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Pt=0;Pt<z.locationSize;Pt++)m(z.location+Pt);n.bindBuffer(n.ARRAY_BUFFER,Zt);for(let Pt=0;Pt<z.locationSize;Pt++)S(z.location+Pt,_t/z.locationSize,Z,lt,Rt*rt,(Ot+_t/z.locationSize*Pt)*rt,bt)}else{if(Q.isInstancedBufferAttribute){for(let ot=0;ot<z.locationSize;ot++)p(z.location+ot,Q.meshPerAttribute);b.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ot=0;ot<z.locationSize;ot++)m(z.location+ot);n.bindBuffer(n.ARRAY_BUFFER,Zt);for(let ot=0;ot<z.locationSize;ot++)S(z.location+ot,_t/z.locationSize,Z,lt,_t*rt,_t/z.locationSize*ot*rt,bt)}}else if(G!==void 0){let lt=G[H];if(lt!==void 0)switch(lt.length){case 2:n.vertexAttrib2fv(z.location,lt);break;case 3:n.vertexAttrib3fv(z.location,lt);break;case 4:n.vertexAttrib4fv(z.location,lt);break;default:n.vertexAttrib1fv(z.location,lt)}}}}y()}function R(){L();for(let b in i){let C=i[b];for(let O in C){let k=C[O];for(let F in k)h(k[F].object),delete k[F];delete C[O]}delete i[b]}}function T(b){if(i[b.id]===void 0)return;let C=i[b.id];for(let O in C){let k=C[O];for(let F in k)h(k[F].object),delete k[F];delete C[O]}delete i[b.id]}function P(b){for(let C in i){let O=i[C];if(O[b.id]===void 0)continue;let k=O[b.id];for(let F in k)h(k[F].object),delete k[F];delete O[b.id]}}function L(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:M,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function Zg(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Jg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==Dn&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let L=P===Vr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==ai&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Gn&&!L)}function l(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:R,maxSamples:T}}function Kg(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Ln,a=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:i,S=y*4,v=p.clippingState||null;l.value=v,v=h(g,d,S,f);for(let R=0;R!==S;++R)v[R]=e[R];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,v=f;S!==_;++S,v+=4)o.copy(u[S]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Qg(n){let t=new WeakMap;function e(o,a){return a===kl?o.mapping=Ds:a===zl&&(o.mapping=Us),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===kl||a===zl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new bc(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Os=class extends Ko{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ts=4,bu=[.125,.215,.35,.446,.526,.582],zi=20,_l=new Os,Mu=new Wt,xl=null,vl=0,yl=0,bl=!1,Oi=(1+Math.sqrt(5))/2,ys=1/Oi,Su=[new D(-Oi,ys,0),new D(Oi,ys,0),new D(-ys,0,Oi),new D(ys,0,Oi),new D(0,Oi,-ys),new D(0,Oi,ys),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],ta=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){xl=this._renderer.getRenderTarget(),vl=this._renderer.getActiveCubeFace(),yl=this._renderer.getActiveMipmapLevel(),bl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(xl,vl,yl),this._renderer.xr.enabled=bl,t.scissorTest=!1,Ao(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ds||t.mapping===Us?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),xl=this._renderer.getRenderTarget(),vl=this._renderer.getActiveCubeFace(),yl=this._renderer.getActiveMipmapLevel(),bl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Vn,minFilter:Vn,generateMipmaps:!1,type:Vr,format:Dn,colorSpace:Gs,depthBuffer:!1},s=wu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wu(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=t_(r)),this._blurMaterial=e_(r,t,e)}return s}_compileMaterial(t){let e=new ne(this._lodPlanes[0],t);this._renderer.compile(e,_l)}_sceneToCubeUV(t,e,i,s){let a=new Ze(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Mu),h.toneMapping=wi,h.autoClear=!1;let f=new Mn({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),g=new ne(new Xi,f),_=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(Mu),_=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let S=this._cubeSize;Ao(s,y*S,p>2?S:0,S,S),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ds||t.mapping===Us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Eu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ne(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Ao(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,_l)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Su[(s-r-1)%Su.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ne(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*zi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):zi;m>zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${zi}`);let p=[],y=0;for(let P=0;P<zi;++P){let L=P/_,M=Math.exp(-L*L/2);p.push(M),P===0?y+=M:P<m&&(y+=2*M)}for(let P=0;P<p.length;P++)p[P]=p[P]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-i;let v=this._sizeLods[s],R=3*v*(s>S-Ts?s-S+Ts:0),T=4*(this._cubeSize-v);Ao(e,R,T,3*v,2*v),l.setRenderTarget(e),l.render(u,_l)}};function t_(n){let t=[],e=[],i=[],s=n,r=n-Ts+1+bu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Ts?l=bu[o-n+Ts-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,y=new Float32Array(_*g*f),S=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let T=0;T<f;T++){let P=T%3*2/3-1,L=T>2?0:-1,M=[P,L,0,P+2/3,L,0,P+2/3,L+1,0,P,L,0,P+2/3,L+1,0,P,L+1,0];y.set(M,_*g*T),S.set(d,m*g*T);let b=[T,T,T,T,T,T];v.set(b,p*g*T)}let R=new de;R.setAttribute("position",new Je(y,_)),R.setAttribute("uv",new Je(S,m)),R.setAttribute("faceIndex",new Je(v,p)),t.push(R),s>Ts&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function wu(n,t,e){let i=new ci(n,t,e);return i.texture.mapping=Aa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ao(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function e_(n,t,e){let i=new Float32Array(zi),s=new D(0,1,0);return new Xn({name:"SphericalGaussianBlur",defines:{n:zi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ch(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Eu(){return new Xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ch(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Tu(){return new Xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function ch(){return`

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
	`}function n_(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===kl||l===zl,h=l===Ds||l===Us;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new ta(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new ta(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function i_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&_r("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function s_(n,t,e,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let _=f[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],n.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let y=f.array;_=f.version;for(let S=0,v=y.length;S<v;S+=3){let R=y[S+0],T=y[S+1],P=y[S+2];d.push(R,T,T,P,P,R)}}else if(g!==void 0){let y=g.array;_=g.version;for(let S=0,v=y.length/3-1;S<v;S+=3){let R=S+0,T=S+1,P=S+2;d.push(R,T,T,P,P,R)}}else return;let m=new(Sd(d)?Jo:Zo)(d,1);m.version=_;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function r_(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),e.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*o,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function u(d,f,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,_,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*_[y];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function o_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function a_(n,t,e){let i=new WeakMap,s=new Ne;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let M=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],S=0;f===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let v=a.attributes.position.count*S,R=1;v>t.maxTextureSize&&(R=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Float32Array(v*R*4*u),P=new jo(T,v,R,u);P.type=Gn,P.needsUpdate=!0;let L=S*4;for(let b=0;b<u;b++){let C=m[b],O=p[b],k=y[b],F=v*R*4*b;for(let Y=0;Y<C.count;Y++){let G=Y*L;f===!0&&(s.fromBufferAttribute(C,Y),T[F+G+0]=s.x,T[F+G+1]=s.y,T[F+G+2]=s.z,T[F+G+3]=0),g===!0&&(s.fromBufferAttribute(O,Y),T[F+G+4]=s.x,T[F+G+5]=s.y,T[F+G+6]=s.z,T[F+G+7]=0),_===!0&&(s.fromBufferAttribute(k,Y),T[F+G+8]=s.x,T[F+G+9]=s.y,T[F+G+10]=s.z,T[F+G+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:P,size:new it(v,R)},i.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function l_(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var ea=class extends hn{constructor(t,e,i,s,r,o,a,l,c,h=Cs){if(h!==Cs&&h!==Fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Cs&&(i=Gi),i===void 0&&h===Fs&&(i=Ns),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:_n,this.minFilter=l!==void 0?l:_n,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ad=new hn,Au=new ea(1,1),Rd=new jo,Cd=new vc,Pd=new Qo,Ru=[],Cu=[],Pu=new Float32Array(16),Lu=new Float32Array(9),Iu=new Float32Array(4);function Ws(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Ru[s];if(r===void 0&&(r=new Float32Array(s),Ru[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ge(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function We(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ca(n,t){let e=Cu[t];e===void 0&&(e=new Int32Array(t),Cu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function c_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function h_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2fv(this.addr,t),We(e,t)}}function u_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;n.uniform3fv(this.addr,t),We(e,t)}}function d_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4fv(this.addr,t),We(e,t)}}function f_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,i))return;Iu.set(i),n.uniformMatrix2fv(this.addr,!1,Iu),We(e,i)}}function p_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,i))return;Lu.set(i),n.uniformMatrix3fv(this.addr,!1,Lu),We(e,i)}}function m_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,i))return;Pu.set(i),n.uniformMatrix4fv(this.addr,!1,Pu),We(e,i)}}function g_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function __(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2iv(this.addr,t),We(e,t)}}function x_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;n.uniform3iv(this.addr,t),We(e,t)}}function v_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4iv(this.addr,t),We(e,t)}}function y_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function b_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2uiv(this.addr,t),We(e,t)}}function M_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;n.uniform3uiv(this.addr,t),We(e,t)}}function S_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4uiv(this.addr,t),We(e,t)}}function w_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Au.compareFunction=bd,r=Au):r=Ad,e.setTexture2D(t||r,s)}function E_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Cd,s)}function T_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Pd,s)}function A_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Rd,s)}function R_(n){switch(n){case 5126:return c_;case 35664:return h_;case 35665:return u_;case 35666:return d_;case 35674:return f_;case 35675:return p_;case 35676:return m_;case 5124:case 35670:return g_;case 35667:case 35671:return __;case 35668:case 35672:return x_;case 35669:case 35673:return v_;case 5125:return y_;case 36294:return b_;case 36295:return M_;case 36296:return S_;case 35678:case 36198:case 36298:case 36306:case 35682:return w_;case 35679:case 36299:case 36307:return E_;case 35680:case 36300:case 36308:case 36293:return T_;case 36289:case 36303:case 36311:case 36292:return A_}}function C_(n,t){n.uniform1fv(this.addr,t)}function P_(n,t){let e=Ws(t,this.size,2);n.uniform2fv(this.addr,e)}function L_(n,t){let e=Ws(t,this.size,3);n.uniform3fv(this.addr,e)}function I_(n,t){let e=Ws(t,this.size,4);n.uniform4fv(this.addr,e)}function D_(n,t){let e=Ws(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function U_(n,t){let e=Ws(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function N_(n,t){let e=Ws(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function F_(n,t){n.uniform1iv(this.addr,t)}function B_(n,t){n.uniform2iv(this.addr,t)}function O_(n,t){n.uniform3iv(this.addr,t)}function k_(n,t){n.uniform4iv(this.addr,t)}function z_(n,t){n.uniform1uiv(this.addr,t)}function H_(n,t){n.uniform2uiv(this.addr,t)}function V_(n,t){n.uniform3uiv(this.addr,t)}function G_(n,t){n.uniform4uiv(this.addr,t)}function W_(n,t,e){let i=this.cache,s=t.length,r=Ca(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Ad,r[o])}function X_(n,t,e){let i=this.cache,s=t.length,r=Ca(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Cd,r[o])}function q_(n,t,e){let i=this.cache,s=t.length,r=Ca(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Pd,r[o])}function $_(n,t,e){let i=this.cache,s=t.length,r=Ca(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Rd,r[o])}function Y_(n){switch(n){case 5126:return C_;case 35664:return P_;case 35665:return L_;case 35666:return I_;case 35674:return D_;case 35675:return U_;case 35676:return N_;case 5124:case 35670:return F_;case 35667:case 35671:return B_;case 35668:case 35672:return O_;case 35669:case 35673:return k_;case 5125:return z_;case 36294:return H_;case 36295:return V_;case 36296:return G_;case 35678:case 36198:case 36298:case 36306:case 35682:return W_;case 35679:case 36299:case 36307:return X_;case 35680:case 36300:case 36308:case 36293:return q_;case 36289:case 36303:case 36311:case 36292:return $_}}var Mc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=R_(e.type)}},Sc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Y_(e.type)}},wc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Ml=/(\w+)(\])?(\[|\.)?/g;function Du(n,t){n.seq.push(t),n.map[t.id]=t}function j_(n,t,e){let i=n.name,s=i.length;for(Ml.lastIndex=0;;){let r=Ml.exec(i),o=Ml.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Du(e,c===void 0?new Mc(a,n,t):new Sc(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new wc(a),Du(e,u)),e=u}}}var Ls=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);j_(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Uu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Z_=37297,J_=0;function K_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Nu=new Kt;function Q_(n){ce._getMatrix(Nu,ce.workingColorSpace,n);let t=`mat3( ${Nu.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(n)){case Ra:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Fu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+K_(n.getShaderSource(t),o)}else return s}function tx(n,t){let e=Q_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ex(n,t){let e;switch(t){case dp:e="Linear";break;case fp:e="Reinhard";break;case pp:e="Cineon";break;case mp:e="ACESFilmic";break;case _p:e="AgX";break;case Hr:e="Neutral";break;case gp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ro=new D;function nx(){ce.getLuminanceCoefficients(Ro);let n=Ro.x.toFixed(4),t=Ro.y.toFixed(4),e=Ro.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ix(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xr).join(`
`)}function sx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function rx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function xr(n){return n!==""}function Bu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ou(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ox=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ec(n){return n.replace(ox,lx)}var ax=new Map;function lx(n,t){let e=Qt[t];if(e===void 0){let i=ax.get(t);if(i!==void 0)e=Qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ec(e)}var cx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ku(n){return n.replace(cx,hx)}function hx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function ux(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ld?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===zr?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===si&&(t="SHADOWMAP_TYPE_VSM"),t}function dx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ds:case Us:t="ENVMAP_TYPE_CUBE";break;case Aa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function fx(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Us&&(t="ENVMAP_MODE_REFRACTION"),t}function px(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case cd:t="ENVMAP_BLENDING_MULTIPLY";break;case hp:t="ENVMAP_BLENDING_MIX";break;case up:t="ENVMAP_BLENDING_ADD";break}return t}function mx(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function gx(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=ux(e),c=dx(e),h=fx(e),u=px(e),d=mx(e),f=ix(e),g=sx(r),_=s.createProgram(),m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(xr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(xr).join(`
`),p.length>0&&(p+=`
`)):(m=[zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xr).join(`
`),p=[zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wi?"#define TONE_MAPPING":"",e.toneMapping!==wi?Qt.tonemapping_pars_fragment:"",e.toneMapping!==wi?ex("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,tx("linearToOutputTexel",e.outputColorSpace),nx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xr).join(`
`)),o=Ec(o),o=Bu(o,e),o=Ou(o,e),a=Ec(a),a=Bu(a,e),a=Ou(a,e),o=ku(o),a=ku(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=y+m+o,v=y+p+a,R=Uu(s,s.VERTEX_SHADER,S),T=Uu(s,s.FRAGMENT_SHADER,v);s.attachShader(_,R),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function P(C){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(_).trim(),k=s.getShaderInfoLog(R).trim(),F=s.getShaderInfoLog(T).trim(),Y=!0,G=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,R,T);else{let H=Fu(s,R,"vertex"),z=Fu(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+H+`
`+z)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(k===""||F==="")&&(G=!1);G&&(C.diagnostics={runnable:Y,programLog:O,vertexShader:{log:k,prefix:m},fragmentShader:{log:F,prefix:p}})}s.deleteShader(R),s.deleteShader(T),L=new Ls(s,_),M=rx(s,_)}let L;this.getUniforms=function(){return L===void 0&&P(this),L};let M;this.getAttributes=function(){return M===void 0&&P(this),M};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,Z_)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=J_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=T,this}var _x=0,Tc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ac(t),e.set(t,i)),i}},Ac=class{constructor(t){this.id=_x++,this.code=t,this.usedTimes=0}};function xx(n,t,e,i,s,r,o){let a=new Tr,l=new Tc,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,b,C,O,k){let F=O.fog,Y=k.geometry,G=M.isMeshStandardMaterial?O.environment:null,H=(M.isMeshStandardMaterial?e:t).get(M.envMap||G),z=H&&H.mapping===Aa?H.image.height:null,Q=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let lt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,_t=lt!==void 0?lt.length:0,Nt=0;Y.morphAttributes.position!==void 0&&(Nt=1),Y.morphAttributes.normal!==void 0&&(Nt=2),Y.morphAttributes.color!==void 0&&(Nt=3);let Zt,Z,rt,bt;if(Q){let re=Hn[Q];Zt=re.vertexShader,Z=re.fragmentShader}else Zt=M.vertexShader,Z=M.fragmentShader,l.update(M),rt=l.getVertexShaderID(M),bt=l.getFragmentShaderID(M);let ot=n.getRenderTarget(),Rt=n.state.buffers.depth.getReversed(),Ot=k.isInstancedMesh===!0,Pt=k.isBatchedMesh===!0,qt=!!M.map,K=!!M.matcap,nt=!!H,I=!!M.aoMap,Tt=!!M.lightMap,st=!!M.bumpMap,yt=!!M.normalMap,ct=!!M.displacementMap,Ct=!!M.emissiveMap,mt=!!M.metalnessMap,A=!!M.roughnessMap,w=M.anisotropy>0,V=M.clearcoat>0,J=M.dispersion>0,et=M.iridescence>0,q=M.sheen>0,At=M.transmission>0,ht=w&&!!M.anisotropyMap,Mt=V&&!!M.clearcoatMap,te=V&&!!M.clearcoatNormalMap,at=V&&!!M.clearcoatRoughnessMap,Et=et&&!!M.iridescenceMap,Ft=et&&!!M.iridescenceThicknessMap,Ht=q&&!!M.sheenColorMap,wt=q&&!!M.sheenRoughnessMap,ie=!!M.specularMap,Gt=!!M.specularColorMap,pe=!!M.specularIntensityMap,U=At&&!!M.transmissionMap,ft=At&&!!M.thicknessMap,$=!!M.gradientMap,tt=!!M.alphaMap,vt=M.alphaTest>0,xt=!!M.alphaHash,$t=!!M.extensions,we=wi;M.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(we=n.toneMapping);let He={shaderID:Q,shaderType:M.type,shaderName:M.name,vertexShader:Zt,fragmentShader:Z,defines:M.defines,customVertexShaderID:rt,customFragmentShaderID:bt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Pt,batchingColor:Pt&&k._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&k.instanceColor!==null,instancingMorph:Ot&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ot===null?n.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Gs,alphaToCoverage:!!M.alphaToCoverage,map:qt,matcap:K,envMap:nt,envMapMode:nt&&H.mapping,envMapCubeUVHeight:z,aoMap:I,lightMap:Tt,bumpMap:st,normalMap:yt,displacementMap:d&&ct,emissiveMap:Ct,normalMapObjectSpace:yt&&M.normalMapType===bp,normalMapTangentSpace:yt&&M.normalMapType===yd,metalnessMap:mt,roughnessMap:A,anisotropy:w,anisotropyMap:ht,clearcoat:V,clearcoatMap:Mt,clearcoatNormalMap:te,clearcoatRoughnessMap:at,dispersion:J,iridescence:et,iridescenceMap:Et,iridescenceThicknessMap:Ft,sheen:q,sheenColorMap:Ht,sheenRoughnessMap:wt,specularMap:ie,specularColorMap:Gt,specularIntensityMap:pe,transmission:At,transmissionMap:U,thicknessMap:ft,gradientMap:$,opaque:M.transparent===!1&&M.blending===Rs&&M.alphaToCoverage===!1,alphaMap:tt,alphaTest:vt,alphaHash:xt,combine:M.combine,mapUv:qt&&_(M.map.channel),aoMapUv:I&&_(M.aoMap.channel),lightMapUv:Tt&&_(M.lightMap.channel),bumpMapUv:st&&_(M.bumpMap.channel),normalMapUv:yt&&_(M.normalMap.channel),displacementMapUv:ct&&_(M.displacementMap.channel),emissiveMapUv:Ct&&_(M.emissiveMap.channel),metalnessMapUv:mt&&_(M.metalnessMap.channel),roughnessMapUv:A&&_(M.roughnessMap.channel),anisotropyMapUv:ht&&_(M.anisotropyMap.channel),clearcoatMapUv:Mt&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:te&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:wt&&_(M.sheenRoughnessMap.channel),specularMapUv:ie&&_(M.specularMap.channel),specularColorMapUv:Gt&&_(M.specularColorMap.channel),specularIntensityMapUv:pe&&_(M.specularIntensityMap.channel),transmissionMapUv:U&&_(M.transmissionMap.channel),thicknessMapUv:ft&&_(M.thicknessMap.channel),alphaMapUv:tt&&_(M.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(yt||w),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!Y.attributes.uv&&(qt||tt),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Rt,skinning:k.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Nt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:we,decodeVideoTexture:qt&&M.map.isVideoTexture===!0&&ce.getTransfer(M.map.colorSpace)===ve,decodeVideoTextureEmissive:Ct&&M.emissiveMap.isVideoTexture===!0&&ce.getTransfer(M.emissiveMap.colorSpace)===ve,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ln,flipSided:M.side===cn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:$t&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&M.extensions.multiDraw===!0||Pt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return He.vertexUv1s=c.has(1),He.vertexUv2s=c.has(2),He.vertexUv3s=c.has(3),c.clear(),He}function p(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)b.push(C),b.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(y(b,M),S(b,M),b.push(n.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function y(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function S(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let b=g[M.type],C;if(b){let O=Hn[b];C=lm.clone(O.uniforms)}else C=M.uniforms;return C}function R(M,b){let C;for(let O=0,k=h.length;O<k;O++){let F=h[O];if(F.cacheKey===b){C=F,++C.usedTimes;break}}return C===void 0&&(C=new gx(n,b,M,r),h.push(C)),C}function T(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function P(M){l.remove(M)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:R,releaseProgram:T,releaseShaderCache:P,programs:h,dispose:L}}function vx(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function yx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Hu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Vu(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,f,g,_,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||yx),i.length>1&&i.sort(d||Hu),s.length>1&&s.sort(d||Hu)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function bx(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Vu,n.set(i,[o])):s>=r.length?(o=new Vu,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Mx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Wt};break;case"SpotLight":e={position:new D,direction:new D,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function Sx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var wx=0;function Ex(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Tx(n){let t=new Mx,e=Sx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);let s=new D,r=new ae,o=new ae;function a(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,y=0,S=0,v=0,R=0,T=0,P=0;c.sort(Ex);for(let M=0,b=c.length;M<b;M++){let C=c[M],O=C.color,k=C.intensity,F=C.distance,Y=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=O.r*k,u+=O.g*k,d+=O.b*k;else if(C.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(C.sh.coefficients[G],k);P++}else if(C.isDirectionalLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let H=C.shadow,z=e.get(C);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,i.directionalShadow[f]=z,i.directionalShadowMap[f]=Y,i.directionalShadowMatrix[f]=C.shadow.matrix,y++}i.directional[f]=G,f++}else if(C.isSpotLight){let G=t.get(C);G.position.setFromMatrixPosition(C.matrixWorld),G.color.copy(O).multiplyScalar(k),G.distance=F,G.coneCos=Math.cos(C.angle),G.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),G.decay=C.decay,i.spot[_]=G;let H=C.shadow;if(C.map&&(i.spotLightMap[R]=C.map,R++,H.updateMatrices(C),C.castShadow&&T++),i.spotLightMatrix[_]=H.matrix,C.castShadow){let z=e.get(C);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,i.spotShadow[_]=z,i.spotShadowMap[_]=Y,v++}_++}else if(C.isRectAreaLight){let G=t.get(C);G.color.copy(O).multiplyScalar(k),G.halfWidth.set(C.width*.5,0,0),G.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=G,m++}else if(C.isPointLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),G.distance=C.distance,G.decay=C.decay,C.castShadow){let H=C.shadow,z=e.get(C);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,z.shadowCameraNear=H.camera.near,z.shadowCameraFar=H.camera.far,i.pointShadow[g]=z,i.pointShadowMap[g]=Y,i.pointShadowMatrix[g]=C.shadow.matrix,S++}i.point[g]=G,g++}else if(C.isHemisphereLight){let G=t.get(C);G.skyColor.copy(C.color).multiplyScalar(k),G.groundColor.copy(C.groundColor).multiplyScalar(k),i.hemi[p]=G,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pt.LTC_FLOAT_1,i.rectAreaLTC2=pt.LTC_FLOAT_2):(i.rectAreaLTC1=pt.LTC_HALF_1,i.rectAreaLTC2=pt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let L=i.hash;(L.directionalLength!==f||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==y||L.numPointShadows!==S||L.numSpotShadows!==v||L.numSpotMaps!==R||L.numLightProbes!==P)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=v+R-T,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=P,L.directionalLength=f,L.pointLength=g,L.spotLength=_,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=y,L.numPointShadows=S,L.numSpotShadows=v,L.numSpotMaps=R,L.numLightProbes=P,i.version=wx++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let S=c[p];if(S.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(S.isSpotLight){let v=i.spot[f];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(S.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let v=i.hemi[_];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:i}}function Gu(n){let t=new Tx(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Ax(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Gu(n),t.set(s,[a])):r>=o.length?(a=new Gu(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Rc=class extends ui{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=vp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Cc=class extends ui{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Rx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cx=`uniform sampler2D shadow_pass;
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
}`;function Px(n,t,e){let i=new Ar,s=new it,r=new it,o=new Ne,a=new Rc({depthPacking:yp}),l=new Cc,c={},h=e.maxTextureSize,u={[Ti]:cn,[cn]:Ti,[ln]:ln},d=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:Rx,fragmentShader:Cx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new de;g.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ne(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ld;let p=this.type;this.render=function(T,P,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let M=n.getRenderTarget(),b=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Si),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let k=p!==si&&this.type===si,F=p===si&&this.type!==si;for(let Y=0,G=T.length;Y<G;Y++){let H=T[Y],z=H.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Q=z.getFrameExtents();if(s.multiply(Q),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,z.mapSize.y=r.y)),z.map===null||k===!0||F===!0){let _t=this.type!==si?{minFilter:_n,magFilter:_n}:{};z.map!==null&&z.map.dispose(),z.map=new ci(s.x,s.y,_t),z.map.texture.name=H.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();let lt=z.getViewportCount();for(let _t=0;_t<lt;_t++){let Nt=z.getViewport(_t);o.set(r.x*Nt.x,r.y*Nt.y,r.x*Nt.z,r.y*Nt.w),O.viewport(o),z.updateMatrices(H,_t),i=z.getFrustum(),v(P,L,z.camera,H,this.type)}z.isPointLightShadow!==!0&&this.type===si&&y(z,L),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(M,b,C)};function y(T,P){let L=t.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ci(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(P,null,L,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(P,null,L,f,_,null)}function S(T,P,L,M){let b=null,C=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)b=C;else if(b=L.isPointLight===!0?l:a,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let O=b.uuid,k=P.uuid,F=c[O];F===void 0&&(F={},c[O]=F);let Y=F[k];Y===void 0&&(Y=b.clone(),F[k]=Y,P.addEventListener("dispose",R)),b=Y}if(b.visible=P.visible,b.wireframe=P.wireframe,M===si?b.side=P.shadowSide!==null?P.shadowSide:P.side:b.side=P.shadowSide!==null?P.shadowSide:u[P.side],b.alphaMap=P.alphaMap,b.alphaTest=P.alphaTest,b.map=P.map,b.clipShadows=P.clipShadows,b.clippingPlanes=P.clippingPlanes,b.clipIntersection=P.clipIntersection,b.displacementMap=P.displacementMap,b.displacementScale=P.displacementScale,b.displacementBias=P.displacementBias,b.wireframeLinewidth=P.wireframeLinewidth,b.linewidth=P.linewidth,L.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let O=n.properties.get(b);O.light=L}return b}function v(T,P,L,M,b){if(T.visible===!1)return;if(T.layers.test(P.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===si)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);let k=t.update(T),F=T.material;if(Array.isArray(F)){let Y=k.groups;for(let G=0,H=Y.length;G<H;G++){let z=Y[G],Q=F[z.materialIndex];if(Q&&Q.visible){let lt=S(T,Q,M,b);T.onBeforeShadow(n,T,P,L,k,lt,z),n.renderBufferDirect(L,null,k,lt,T,z),T.onAfterShadow(n,T,P,L,k,lt,z)}}}else if(F.visible){let Y=S(T,F,M,b);T.onBeforeShadow(n,T,P,L,k,Y,null),n.renderBufferDirect(L,null,k,Y,T,null),T.onAfterShadow(n,T,P,L,k,Y,null)}}let O=T.children;for(let k=0,F=O.length;k<F;k++)v(O[k],P,L,M,b)}function R(T){T.target.removeEventListener("dispose",R);for(let L in c){let M=c[L],b=T.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var Lx={[Il]:Dl,[Ul]:Bl,[Nl]:Ol,[Is]:Fl,[Dl]:Il,[Bl]:Ul,[Ol]:Nl,[Fl]:Is};function Ix(n,t){function e(){let U=!1,ft=new Ne,$=null,tt=new Ne(0,0,0,0);return{setMask:function(vt){$!==vt&&!U&&(n.colorMask(vt,vt,vt,vt),$=vt)},setLocked:function(vt){U=vt},setClear:function(vt,xt,$t,we,He){He===!0&&(vt*=we,xt*=we,$t*=we),ft.set(vt,xt,$t,we),tt.equals(ft)===!1&&(n.clearColor(vt,xt,$t,we),tt.copy(ft))},reset:function(){U=!1,$=null,tt.set(-1,0,0,0)}}}function i(){let U=!1,ft=!1,$=null,tt=null,vt=null;return{setReversed:function(xt){if(ft!==xt){let $t=t.get("EXT_clip_control");ft?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);let we=vt;vt=null,this.setClear(we)}ft=xt},getReversed:function(){return ft},setTest:function(xt){xt?ot(n.DEPTH_TEST):Rt(n.DEPTH_TEST)},setMask:function(xt){$!==xt&&!U&&(n.depthMask(xt),$=xt)},setFunc:function(xt){if(ft&&(xt=Lx[xt]),tt!==xt){switch(xt){case Il:n.depthFunc(n.NEVER);break;case Dl:n.depthFunc(n.ALWAYS);break;case Ul:n.depthFunc(n.LESS);break;case Is:n.depthFunc(n.LEQUAL);break;case Nl:n.depthFunc(n.EQUAL);break;case Fl:n.depthFunc(n.GEQUAL);break;case Bl:n.depthFunc(n.GREATER);break;case Ol:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}tt=xt}},setLocked:function(xt){U=xt},setClear:function(xt){vt!==xt&&(ft&&(xt=1-xt),n.clearDepth(xt),vt=xt)},reset:function(){U=!1,$=null,tt=null,vt=null,ft=!1}}}function s(){let U=!1,ft=null,$=null,tt=null,vt=null,xt=null,$t=null,we=null,He=null;return{setTest:function(re){U||(re?ot(n.STENCIL_TEST):Rt(n.STENCIL_TEST))},setMask:function(re){ft!==re&&!U&&(n.stencilMask(re),ft=re)},setFunc:function(re,sn,vn){($!==re||tt!==sn||vt!==vn)&&(n.stencilFunc(re,sn,vn),$=re,tt=sn,vt=vn)},setOp:function(re,sn,vn){(xt!==re||$t!==sn||we!==vn)&&(n.stencilOp(re,sn,vn),xt=re,$t=sn,we=vn)},setLocked:function(re){U=re},setClear:function(re){He!==re&&(n.clearStencil(re),He=re)},reset:function(){U=!1,ft=null,$=null,tt=null,vt=null,xt=null,$t=null,we=null,He=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,y=null,S=null,v=null,R=null,T=null,P=new Wt(0,0,0),L=0,M=!1,b=null,C=null,O=null,k=null,F=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,H=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(z)[1]),G=H>=1):z.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),G=H>=2);let Q=null,lt={},_t=n.getParameter(n.SCISSOR_BOX),Nt=n.getParameter(n.VIEWPORT),Zt=new Ne().fromArray(_t),Z=new Ne().fromArray(Nt);function rt(U,ft,$,tt){let vt=new Uint8Array(4),xt=n.createTexture();n.bindTexture(U,xt),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $t=0;$t<$;$t++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ft,0,n.RGBA,1,1,tt,0,n.RGBA,n.UNSIGNED_BYTE,vt):n.texImage2D(ft+$t,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,vt);return xt}let bt={};bt[n.TEXTURE_2D]=rt(n.TEXTURE_2D,n.TEXTURE_2D,1),bt[n.TEXTURE_CUBE_MAP]=rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[n.TEXTURE_2D_ARRAY]=rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),bt[n.TEXTURE_3D]=rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(n.DEPTH_TEST),o.setFunc(Is),st(!1),yt(Xh),ot(n.CULL_FACE),I(Si);function ot(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function Rt(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Ot(U,ft){return u[U]!==ft?(n.bindFramebuffer(U,ft),u[U]=ft,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ft),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ft),!0):!1}function Pt(U,ft){let $=f,tt=!1;if(U){$=d.get(ft),$===void 0&&($=[],d.set(ft,$));let vt=U.textures;if($.length!==vt.length||$[0]!==n.COLOR_ATTACHMENT0){for(let xt=0,$t=vt.length;xt<$t;xt++)$[xt]=n.COLOR_ATTACHMENT0+xt;$.length=vt.length,tt=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,tt=!0);tt&&n.drawBuffers($)}function qt(U){return g!==U?(n.useProgram(U),g=U,!0):!1}let K={[ki]:n.FUNC_ADD,[$f]:n.FUNC_SUBTRACT,[Yf]:n.FUNC_REVERSE_SUBTRACT};K[jf]=n.MIN,K[Zf]=n.MAX;let nt={[Jf]:n.ZERO,[Kf]:n.ONE,[Qf]:n.SRC_COLOR,[Pl]:n.SRC_ALPHA,[rp]:n.SRC_ALPHA_SATURATE,[ip]:n.DST_COLOR,[ep]:n.DST_ALPHA,[tp]:n.ONE_MINUS_SRC_COLOR,[Ll]:n.ONE_MINUS_SRC_ALPHA,[sp]:n.ONE_MINUS_DST_COLOR,[np]:n.ONE_MINUS_DST_ALPHA,[op]:n.CONSTANT_COLOR,[ap]:n.ONE_MINUS_CONSTANT_COLOR,[lp]:n.CONSTANT_ALPHA,[cp]:n.ONE_MINUS_CONSTANT_ALPHA};function I(U,ft,$,tt,vt,xt,$t,we,He,re){if(U===Si){_===!0&&(Rt(n.BLEND),_=!1);return}if(_===!1&&(ot(n.BLEND),_=!0),U!==qf){if(U!==m||re!==M){if((p!==ki||v!==ki)&&(n.blendEquation(n.FUNC_ADD),p=ki,v=ki),re)switch(U){case Rs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qh:n.blendFunc(n.ONE,n.ONE);break;case $h:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Rs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qh:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case $h:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,S=null,R=null,T=null,P.set(0,0,0),L=0,m=U,M=re}return}vt=vt||ft,xt=xt||$,$t=$t||tt,(ft!==p||vt!==v)&&(n.blendEquationSeparate(K[ft],K[vt]),p=ft,v=vt),($!==y||tt!==S||xt!==R||$t!==T)&&(n.blendFuncSeparate(nt[$],nt[tt],nt[xt],nt[$t]),y=$,S=tt,R=xt,T=$t),(we.equals(P)===!1||He!==L)&&(n.blendColor(we.r,we.g,we.b,He),P.copy(we),L=He),m=U,M=!1}function Tt(U,ft){U.side===ln?Rt(n.CULL_FACE):ot(n.CULL_FACE);let $=U.side===cn;ft&&($=!$),st($),U.blending===Rs&&U.transparent===!1?I(Si):I(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let tt=U.stencilWrite;a.setTest(tt),tt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ct(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ot(n.SAMPLE_ALPHA_TO_COVERAGE):Rt(n.SAMPLE_ALPHA_TO_COVERAGE)}function st(U){b!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),b=U)}function yt(U){U!==Wf?(ot(n.CULL_FACE),U!==C&&(U===Xh?n.cullFace(n.BACK):U===Xf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Rt(n.CULL_FACE),C=U}function ct(U){U!==O&&(G&&n.lineWidth(U),O=U)}function Ct(U,ft,$){U?(ot(n.POLYGON_OFFSET_FILL),(k!==ft||F!==$)&&(n.polygonOffset(ft,$),k=ft,F=$)):Rt(n.POLYGON_OFFSET_FILL)}function mt(U){U?ot(n.SCISSOR_TEST):Rt(n.SCISSOR_TEST)}function A(U){U===void 0&&(U=n.TEXTURE0+Y-1),Q!==U&&(n.activeTexture(U),Q=U)}function w(U,ft,$){$===void 0&&(Q===null?$=n.TEXTURE0+Y-1:$=Q);let tt=lt[$];tt===void 0&&(tt={type:void 0,texture:void 0},lt[$]=tt),(tt.type!==U||tt.texture!==ft)&&(Q!==$&&(n.activeTexture($),Q=$),n.bindTexture(U,ft||bt[U]),tt.type=U,tt.texture=ft)}function V(){let U=lt[Q];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function J(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function At(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ht(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function at(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Et(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ft(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ht(U){Zt.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Zt.copy(U))}function wt(U){Z.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Z.copy(U))}function ie(U,ft){let $=c.get(ft);$===void 0&&($=new WeakMap,c.set(ft,$));let tt=$.get(U);tt===void 0&&(tt=n.getUniformBlockIndex(ft,U.name),$.set(U,tt))}function Gt(U,ft){let tt=c.get(ft).get(U);l.get(ft)!==tt&&(n.uniformBlockBinding(ft,tt,U.__bindingPointIndex),l.set(ft,tt))}function pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Q=null,lt={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,y=null,S=null,v=null,R=null,T=null,P=new Wt(0,0,0),L=0,M=!1,b=null,C=null,O=null,k=null,F=null,Zt.set(0,0,n.canvas.width,n.canvas.height),Z.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:Rt,bindFramebuffer:Ot,drawBuffers:Pt,useProgram:qt,setBlending:I,setMaterial:Tt,setFlipSided:st,setCullFace:yt,setLineWidth:ct,setPolygonOffset:Ct,setScissorTest:mt,activeTexture:A,bindTexture:w,unbindTexture:V,compressedTexImage2D:J,compressedTexImage3D:et,texImage2D:Et,texImage3D:Ft,updateUBOMapping:ie,uniformBlockBinding:Gt,texStorage2D:te,texStorage3D:at,texSubImage2D:q,texSubImage3D:At,compressedTexSubImage2D:ht,compressedTexSubImage3D:Mt,scissor:Ht,viewport:wt,reset:pe}}function Wu(n,t,e,i){let s=Dx(i);switch(e){case pd:return n*t;case gd:return n*t;case _d:return n*t*2;case sh:return n*t/s.components*s.byteLength;case rh:return n*t/s.components*s.byteLength;case xd:return n*t*2/s.components*s.byteLength;case oh:return n*t*2/s.components*s.byteLength;case md:return n*t*3/s.components*s.byteLength;case Dn:return n*t*4/s.components*s.byteLength;case ah:return n*t*4/s.components*s.byteLength;case zo:case Ho:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Vo:case Go:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wl:case ql:return Math.max(n,16)*Math.max(t,8)/4;case Gl:case Xl:return Math.max(n,8)*Math.max(t,8)/2;case $l:case Yl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case jl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Jl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Kl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case tc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ec:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case nc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ic:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case sc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case rc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case oc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ac:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case lc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case cc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Wo:case hc:case uc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case vd:case dc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case fc:case pc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Dx(n){switch(n){case ai:case ud:return{byteLength:1,components:1};case wr:case dd:case Vr:return{byteLength:2,components:1};case nh:case ih:return{byteLength:2,components:4};case Gi:case eh:case Gn:return{byteLength:4,components:1};case fd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Ux(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,w){return f?new OffscreenCanvas(A,w):$o("canvas")}function _(A,w,V){let J=1,et=mt(A);if((et.width>V||et.height>V)&&(J=V/Math.max(et.width,et.height)),J<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let q=Math.floor(J*et.width),At=Math.floor(J*et.height);u===void 0&&(u=g(q,At));let ht=w?g(q,At):u;return ht.width=q,ht.height=At,ht.getContext("2d").drawImage(A,0,0,q,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+q+"x"+At+")."),ht}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){n.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(A,w,V,J,et=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let q=w;if(w===n.RED&&(V===n.FLOAT&&(q=n.R32F),V===n.HALF_FLOAT&&(q=n.R16F),V===n.UNSIGNED_BYTE&&(q=n.R8)),w===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(q=n.R8UI),V===n.UNSIGNED_SHORT&&(q=n.R16UI),V===n.UNSIGNED_INT&&(q=n.R32UI),V===n.BYTE&&(q=n.R8I),V===n.SHORT&&(q=n.R16I),V===n.INT&&(q=n.R32I)),w===n.RG&&(V===n.FLOAT&&(q=n.RG32F),V===n.HALF_FLOAT&&(q=n.RG16F),V===n.UNSIGNED_BYTE&&(q=n.RG8)),w===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(q=n.RG8UI),V===n.UNSIGNED_SHORT&&(q=n.RG16UI),V===n.UNSIGNED_INT&&(q=n.RG32UI),V===n.BYTE&&(q=n.RG8I),V===n.SHORT&&(q=n.RG16I),V===n.INT&&(q=n.RG32I)),w===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(q=n.RGB8UI),V===n.UNSIGNED_SHORT&&(q=n.RGB16UI),V===n.UNSIGNED_INT&&(q=n.RGB32UI),V===n.BYTE&&(q=n.RGB8I),V===n.SHORT&&(q=n.RGB16I),V===n.INT&&(q=n.RGB32I)),w===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),V===n.UNSIGNED_INT&&(q=n.RGBA32UI),V===n.BYTE&&(q=n.RGBA8I),V===n.SHORT&&(q=n.RGBA16I),V===n.INT&&(q=n.RGBA32I)),w===n.RGB&&V===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),w===n.RGBA){let At=et?Ra:ce.getTransfer(J);V===n.FLOAT&&(q=n.RGBA32F),V===n.HALF_FLOAT&&(q=n.RGBA16F),V===n.UNSIGNED_BYTE&&(q=At===ve?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function v(A,w){let V;return A?w===null||w===Gi||w===Ns?V=n.DEPTH24_STENCIL8:w===Gn?V=n.DEPTH32F_STENCIL8:w===wr&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Gi||w===Ns?V=n.DEPTH_COMPONENT24:w===Gn?V=n.DEPTH_COMPONENT32F:w===wr&&(V=n.DEPTH_COMPONENT16),V}function R(A,w){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==_n&&A.minFilter!==Vn?Math.log2(Math.max(w.width,w.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?w.mipmaps.length:1}function T(A){let w=A.target;w.removeEventListener("dispose",T),L(w),w.isVideoTexture&&h.delete(w)}function P(A){let w=A.target;w.removeEventListener("dispose",P),b(w)}function L(A){let w=i.get(A);if(w.__webglInit===void 0)return;let V=A.source,J=d.get(V);if(J){let et=J[w.__cacheKey];et.usedTimes--,et.usedTimes===0&&M(A),Object.keys(J).length===0&&d.delete(V)}i.remove(A)}function M(A){let w=i.get(A);n.deleteTexture(w.__webglTexture);let V=A.source,J=d.get(V);delete J[w.__cacheKey],o.memory.textures--}function b(A){let w=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(w.__webglFramebuffer[J]))for(let et=0;et<w.__webglFramebuffer[J].length;et++)n.deleteFramebuffer(w.__webglFramebuffer[J][et]);else n.deleteFramebuffer(w.__webglFramebuffer[J]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[J])}else{if(Array.isArray(w.__webglFramebuffer))for(let J=0;J<w.__webglFramebuffer.length;J++)n.deleteFramebuffer(w.__webglFramebuffer[J]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let J=0;J<w.__webglColorRenderbuffer.length;J++)w.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[J]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let V=A.textures;for(let J=0,et=V.length;J<et;J++){let q=i.get(V[J]);q.__webglTexture&&(n.deleteTexture(q.__webglTexture),o.memory.textures--),i.remove(V[J])}i.remove(A)}let C=0;function O(){C=0}function k(){let A=C;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),C+=1,A}function F(A){let w=[];return w.push(A.wrapS),w.push(A.wrapT),w.push(A.wrapR||0),w.push(A.magFilter),w.push(A.minFilter),w.push(A.anisotropy),w.push(A.internalFormat),w.push(A.format),w.push(A.type),w.push(A.generateMipmaps),w.push(A.premultiplyAlpha),w.push(A.flipY),w.push(A.unpackAlignment),w.push(A.colorSpace),w.join()}function Y(A,w){let V=i.get(A);if(A.isVideoTexture&&ct(A),A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){let J=A.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(V,A,w);return}}e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+w)}function G(A,w){let V=i.get(A);if(A.version>0&&V.__version!==A.version){Z(V,A,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+w)}function H(A,w){let V=i.get(A);if(A.version>0&&V.__version!==A.version){Z(V,A,w);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+w)}function z(A,w){let V=i.get(A);if(A.version>0&&V.__version!==A.version){rt(V,A,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+w)}let Q={[Hl]:n.REPEAT,[Hi]:n.CLAMP_TO_EDGE,[Vl]:n.MIRRORED_REPEAT},lt={[_n]:n.NEAREST,[xp]:n.NEAREST_MIPMAP_NEAREST,[ao]:n.NEAREST_MIPMAP_LINEAR,[Vn]:n.LINEAR,[ja]:n.LINEAR_MIPMAP_NEAREST,[Vi]:n.LINEAR_MIPMAP_LINEAR},_t={[Mp]:n.NEVER,[Rp]:n.ALWAYS,[Sp]:n.LESS,[bd]:n.LEQUAL,[wp]:n.EQUAL,[Ap]:n.GEQUAL,[Ep]:n.GREATER,[Tp]:n.NOTEQUAL};function Nt(A,w){if(w.type===Gn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Vn||w.magFilter===ja||w.magFilter===ao||w.magFilter===Vi||w.minFilter===Vn||w.minFilter===ja||w.minFilter===ao||w.minFilter===Vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,Q[w.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,Q[w.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,Q[w.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,lt[w.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,lt[w.minFilter]),w.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,_t[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===_n||w.minFilter!==ao&&w.minFilter!==Vi||w.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Zt(A,w){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,w.addEventListener("dispose",T));let J=w.source,et=d.get(J);et===void 0&&(et={},d.set(J,et));let q=F(w);if(q!==A.__cacheKey){et[q]===void 0&&(et[q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),et[q].usedTimes++;let At=et[A.__cacheKey];At!==void 0&&(et[A.__cacheKey].usedTimes--,At.usedTimes===0&&M(w)),A.__cacheKey=q,A.__webglTexture=et[q].texture}return V}function Z(A,w,V){let J=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(J=n.TEXTURE_3D);let et=Zt(A,w),q=w.source;e.bindTexture(J,A.__webglTexture,n.TEXTURE0+V);let At=i.get(q);if(q.version!==At.__version||et===!0){e.activeTexture(n.TEXTURE0+V);let ht=ce.getPrimaries(ce.workingColorSpace),Mt=w.colorSpace===bi?null:ce.getPrimaries(w.colorSpace),te=w.colorSpace===bi||ht===Mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let at=_(w.image,!1,s.maxTextureSize);at=Ct(w,at);let Et=r.convert(w.format,w.colorSpace),Ft=r.convert(w.type),Ht=S(w.internalFormat,Et,Ft,w.colorSpace,w.isVideoTexture);Nt(J,w);let wt,ie=w.mipmaps,Gt=w.isVideoTexture!==!0,pe=At.__version===void 0||et===!0,U=q.dataReady,ft=R(w,at);if(w.isDepthTexture)Ht=v(w.format===Fs,w.type),pe&&(Gt?e.texStorage2D(n.TEXTURE_2D,1,Ht,at.width,at.height):e.texImage2D(n.TEXTURE_2D,0,Ht,at.width,at.height,0,Et,Ft,null));else if(w.isDataTexture)if(ie.length>0){Gt&&pe&&e.texStorage2D(n.TEXTURE_2D,ft,Ht,ie[0].width,ie[0].height);for(let $=0,tt=ie.length;$<tt;$++)wt=ie[$],Gt?U&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,wt.width,wt.height,Et,Ft,wt.data):e.texImage2D(n.TEXTURE_2D,$,Ht,wt.width,wt.height,0,Et,Ft,wt.data);w.generateMipmaps=!1}else Gt?(pe&&e.texStorage2D(n.TEXTURE_2D,ft,Ht,at.width,at.height),U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,at.width,at.height,Et,Ft,at.data)):e.texImage2D(n.TEXTURE_2D,0,Ht,at.width,at.height,0,Et,Ft,at.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Gt&&pe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ft,Ht,ie[0].width,ie[0].height,at.depth);for(let $=0,tt=ie.length;$<tt;$++)if(wt=ie[$],w.format!==Dn)if(Et!==null)if(Gt){if(U)if(w.layerUpdates.size>0){let vt=Wu(wt.width,wt.height,w.format,w.type);for(let xt of w.layerUpdates){let $t=wt.data.subarray(xt*vt/wt.data.BYTES_PER_ELEMENT,(xt+1)*vt/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,xt,wt.width,wt.height,1,Et,$t)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,wt.width,wt.height,at.depth,Et,wt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,$,Ht,wt.width,wt.height,at.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?U&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,wt.width,wt.height,at.depth,Et,Ft,wt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,$,Ht,wt.width,wt.height,at.depth,0,Et,Ft,wt.data)}else{Gt&&pe&&e.texStorage2D(n.TEXTURE_2D,ft,Ht,ie[0].width,ie[0].height);for(let $=0,tt=ie.length;$<tt;$++)wt=ie[$],w.format!==Dn?Et!==null?Gt?U&&e.compressedTexSubImage2D(n.TEXTURE_2D,$,0,0,wt.width,wt.height,Et,wt.data):e.compressedTexImage2D(n.TEXTURE_2D,$,Ht,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?U&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,wt.width,wt.height,Et,Ft,wt.data):e.texImage2D(n.TEXTURE_2D,$,Ht,wt.width,wt.height,0,Et,Ft,wt.data)}else if(w.isDataArrayTexture)if(Gt){if(pe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ft,Ht,at.width,at.height,at.depth),U)if(w.layerUpdates.size>0){let $=Wu(at.width,at.height,w.format,w.type);for(let tt of w.layerUpdates){let vt=at.data.subarray(tt*$/at.data.BYTES_PER_ELEMENT,(tt+1)*$/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,tt,at.width,at.height,1,Et,Ft,vt)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Et,Ft,at.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ht,at.width,at.height,at.depth,0,Et,Ft,at.data);else if(w.isData3DTexture)Gt?(pe&&e.texStorage3D(n.TEXTURE_3D,ft,Ht,at.width,at.height,at.depth),U&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Et,Ft,at.data)):e.texImage3D(n.TEXTURE_3D,0,Ht,at.width,at.height,at.depth,0,Et,Ft,at.data);else if(w.isFramebufferTexture){if(pe)if(Gt)e.texStorage2D(n.TEXTURE_2D,ft,Ht,at.width,at.height);else{let $=at.width,tt=at.height;for(let vt=0;vt<ft;vt++)e.texImage2D(n.TEXTURE_2D,vt,Ht,$,tt,0,Et,Ft,null),$>>=1,tt>>=1}}else if(ie.length>0){if(Gt&&pe){let $=mt(ie[0]);e.texStorage2D(n.TEXTURE_2D,ft,Ht,$.width,$.height)}for(let $=0,tt=ie.length;$<tt;$++)wt=ie[$],Gt?U&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,Et,Ft,wt):e.texImage2D(n.TEXTURE_2D,$,Ht,Et,Ft,wt);w.generateMipmaps=!1}else if(Gt){if(pe){let $=mt(at);e.texStorage2D(n.TEXTURE_2D,ft,Ht,$.width,$.height)}U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Et,Ft,at)}else e.texImage2D(n.TEXTURE_2D,0,Ht,Et,Ft,at);m(w)&&p(J),At.__version=q.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function rt(A,w,V){if(w.image.length!==6)return;let J=Zt(A,w),et=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+V);let q=i.get(et);if(et.version!==q.__version||J===!0){e.activeTexture(n.TEXTURE0+V);let At=ce.getPrimaries(ce.workingColorSpace),ht=w.colorSpace===bi?null:ce.getPrimaries(w.colorSpace),Mt=w.colorSpace===bi||At===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let te=w.isCompressedTexture||w.image[0].isCompressedTexture,at=w.image[0]&&w.image[0].isDataTexture,Et=[];for(let tt=0;tt<6;tt++)!te&&!at?Et[tt]=_(w.image[tt],!0,s.maxCubemapSize):Et[tt]=at?w.image[tt].image:w.image[tt],Et[tt]=Ct(w,Et[tt]);let Ft=Et[0],Ht=r.convert(w.format,w.colorSpace),wt=r.convert(w.type),ie=S(w.internalFormat,Ht,wt,w.colorSpace),Gt=w.isVideoTexture!==!0,pe=q.__version===void 0||J===!0,U=et.dataReady,ft=R(w,Ft);Nt(n.TEXTURE_CUBE_MAP,w);let $;if(te){Gt&&pe&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ft,ie,Ft.width,Ft.height);for(let tt=0;tt<6;tt++){$=Et[tt].mipmaps;for(let vt=0;vt<$.length;vt++){let xt=$[vt];w.format!==Dn?Ht!==null?Gt?U&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt,0,0,xt.width,xt.height,Ht,xt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt,ie,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt,0,0,xt.width,xt.height,Ht,wt,xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt,ie,xt.width,xt.height,0,Ht,wt,xt.data)}}}else{if($=w.mipmaps,Gt&&pe){$.length>0&&ft++;let tt=mt(Et[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ft,ie,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(at){Gt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Et[tt].width,Et[tt].height,Ht,wt,Et[tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ie,Et[tt].width,Et[tt].height,0,Ht,wt,Et[tt].data);for(let vt=0;vt<$.length;vt++){let $t=$[vt].image[tt].image;Gt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt+1,0,0,$t.width,$t.height,Ht,wt,$t.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt+1,ie,$t.width,$t.height,0,Ht,wt,$t.data)}}else{Gt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Ht,wt,Et[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ie,Ht,wt,Et[tt]);for(let vt=0;vt<$.length;vt++){let xt=$[vt];Gt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt+1,0,0,Ht,wt,xt.image[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt+1,ie,Ht,wt,xt.image[tt])}}}m(w)&&p(n.TEXTURE_CUBE_MAP),q.__version=et.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function bt(A,w,V,J,et,q){let At=r.convert(V.format,V.colorSpace),ht=r.convert(V.type),Mt=S(V.internalFormat,At,ht,V.colorSpace),te=i.get(w),at=i.get(V);if(at.__renderTarget=w,!te.__hasExternalTextures){let Et=Math.max(1,w.width>>q),Ft=Math.max(1,w.height>>q);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,q,Mt,Et,Ft,w.depth,0,At,ht,null):e.texImage2D(et,q,Mt,Et,Ft,0,At,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),yt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,et,at.__webglTexture,0,st(w)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,et,at.__webglTexture,q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ot(A,w,V){if(n.bindRenderbuffer(n.RENDERBUFFER,A),w.depthBuffer){let J=w.depthTexture,et=J&&J.isDepthTexture?J.type:null,q=v(w.stencilBuffer,et),At=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=st(w);yt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht,q,w.width,w.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,q,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,q,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,At,n.RENDERBUFFER,A)}else{let J=w.textures;for(let et=0;et<J.length;et++){let q=J[et],At=r.convert(q.format,q.colorSpace),ht=r.convert(q.type),Mt=S(q.internalFormat,At,ht,q.colorSpace),te=st(w);V&&yt(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,te,Mt,w.width,w.height):yt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,te,Mt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Mt,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Rt(A,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(w.depthTexture);J.__renderTarget=w,(!J.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),Y(w.depthTexture,0);let et=J.__webglTexture,q=st(w);if(w.depthTexture.format===Cs)yt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0);else if(w.depthTexture.format===Fs)yt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Ot(A){let w=i.get(A),V=A.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==A.depthTexture){let J=A.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),J){let et=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,J.removeEventListener("dispose",et)};J.addEventListener("dispose",et),w.__depthDisposeCallback=et}w.__boundDepthTexture=J}if(A.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Rt(w.__webglFramebuffer,A)}else if(V){w.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[J]),w.__webglDepthbuffer[J]===void 0)w.__webglDepthbuffer[J]=n.createRenderbuffer(),ot(w.__webglDepthbuffer[J],A,!1);else{let et=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=w.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,q)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),ot(w.__webglDepthbuffer,A,!1);else{let J=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,et),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,et)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Pt(A,w,V){let J=i.get(A);w!==void 0&&bt(J.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Ot(A)}function qt(A){let w=A.texture,V=i.get(A),J=i.get(w);A.addEventListener("dispose",P);let et=A.textures,q=A.isWebGLCubeRenderTarget===!0,At=et.length>1;if(At||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=w.version,o.memory.textures++),q){V.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[ht]=[];for(let Mt=0;Mt<w.mipmaps.length;Mt++)V.__webglFramebuffer[ht][Mt]=n.createFramebuffer()}else V.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let ht=0;ht<w.mipmaps.length;ht++)V.__webglFramebuffer[ht]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(At)for(let ht=0,Mt=et.length;ht<Mt;ht++){let te=i.get(et[ht]);te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&yt(A)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ht=0;ht<et.length;ht++){let Mt=et[ht];V.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[ht]);let te=r.convert(Mt.format,Mt.colorSpace),at=r.convert(Mt.type),Et=S(Mt.internalFormat,te,at,Mt.colorSpace,A.isXRRenderTarget===!0),Ft=st(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft,Et,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,V.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),ot(V.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(q){e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),Nt(n.TEXTURE_CUBE_MAP,w);for(let ht=0;ht<6;ht++)if(w.mipmaps&&w.mipmaps.length>0)for(let Mt=0;Mt<w.mipmaps.length;Mt++)bt(V.__webglFramebuffer[ht][Mt],A,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Mt);else bt(V.__webglFramebuffer[ht],A,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(w)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let ht=0,Mt=et.length;ht<Mt;ht++){let te=et[ht],at=i.get(te);e.bindTexture(n.TEXTURE_2D,at.__webglTexture),Nt(n.TEXTURE_2D,te),bt(V.__webglFramebuffer,A,te,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,0),m(te)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ht=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,J.__webglTexture),Nt(ht,w),w.mipmaps&&w.mipmaps.length>0)for(let Mt=0;Mt<w.mipmaps.length;Mt++)bt(V.__webglFramebuffer[Mt],A,w,n.COLOR_ATTACHMENT0,ht,Mt);else bt(V.__webglFramebuffer,A,w,n.COLOR_ATTACHMENT0,ht,0);m(w)&&p(ht),e.unbindTexture()}A.depthBuffer&&Ot(A)}function K(A){let w=A.textures;for(let V=0,J=w.length;V<J;V++){let et=w[V];if(m(et)){let q=y(A),At=i.get(et).__webglTexture;e.bindTexture(q,At),p(q),e.unbindTexture()}}}let nt=[],I=[];function Tt(A){if(A.samples>0){if(yt(A)===!1){let w=A.textures,V=A.width,J=A.height,et=n.COLOR_BUFFER_BIT,q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=i.get(A),ht=w.length>1;if(ht)for(let Mt=0;Mt<w.length;Mt++)e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Mt=0;Mt<w.length;Mt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,At.__webglColorRenderbuffer[Mt]);let te=i.get(w[Mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,te,0)}n.blitFramebuffer(0,0,V,J,0,0,V,J,et,n.NEAREST),l===!0&&(nt.length=0,I.length=0,nt.push(n.COLOR_ATTACHMENT0+Mt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(nt.push(q),I.push(q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,I)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,nt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let Mt=0;Mt<w.length;Mt++){e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,At.__webglColorRenderbuffer[Mt]);let te=i.get(w[Mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,te,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let w=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function st(A){return Math.min(s.maxSamples,A.samples)}function yt(A){let w=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ct(A){let w=o.render.frame;h.get(A)!==w&&(h.set(A,w),A.update())}function Ct(A,w){let V=A.colorSpace,J=A.format,et=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==Gs&&V!==bi&&(ce.getTransfer(V)===ve?(J!==Dn||et!==ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function mt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=O,this.setTexture2D=Y,this.setTexture2DArray=G,this.setTexture3D=H,this.setTextureCube=z,this.rebindTextures=Pt,this.setupRenderTarget=qt,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=yt}function Nx(n,t){function e(i,s=bi){let r,o=ce.getTransfer(s);if(i===ai)return n.UNSIGNED_BYTE;if(i===nh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ih)return n.UNSIGNED_SHORT_5_5_5_1;if(i===fd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ud)return n.BYTE;if(i===dd)return n.SHORT;if(i===wr)return n.UNSIGNED_SHORT;if(i===eh)return n.INT;if(i===Gi)return n.UNSIGNED_INT;if(i===Gn)return n.FLOAT;if(i===Vr)return n.HALF_FLOAT;if(i===pd)return n.ALPHA;if(i===md)return n.RGB;if(i===Dn)return n.RGBA;if(i===gd)return n.LUMINANCE;if(i===_d)return n.LUMINANCE_ALPHA;if(i===Cs)return n.DEPTH_COMPONENT;if(i===Fs)return n.DEPTH_STENCIL;if(i===sh)return n.RED;if(i===rh)return n.RED_INTEGER;if(i===xd)return n.RG;if(i===oh)return n.RG_INTEGER;if(i===ah)return n.RGBA_INTEGER;if(i===zo||i===Ho||i===Vo||i===Go)if(o===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Gl||i===Wl||i===Xl||i===ql)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$l||i===Yl||i===jl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===$l||i===Yl)return o===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===jl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Zl||i===Jl||i===Kl||i===Ql||i===tc||i===ec||i===nc||i===ic||i===sc||i===rc||i===oc||i===ac||i===lc||i===cc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Zl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Jl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Kl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ql)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===tc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ec)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ic)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===oc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ac)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===lc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wo||i===hc||i===uc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Wo)return o===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vd||i===dc||i===fc||i===pc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Wo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ns?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Pc=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Fe=class extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fx={type:"move"},br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Fx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Fe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Bx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ox=`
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

}`,Lc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new hn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Xn({vertexShader:Bx,fragmentShader:Ox,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ne(new qi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ic=class extends li{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,_=new Lc,m=e.getContextAttributes(),p=null,y=null,S=[],v=[],R=new it,T=null,P=new Ze;P.viewport=new Ne;let L=new Ze;L.viewport=new Ne;let M=[P,L],b=new Pc,C=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let rt=S[Z];return rt===void 0&&(rt=new br,S[Z]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(Z){let rt=S[Z];return rt===void 0&&(rt=new br,S[Z]=rt),rt.getGripSpace()},this.getHand=function(Z){let rt=S[Z];return rt===void 0&&(rt=new br,S[Z]=rt),rt.getHandSpace()};function k(Z){let rt=v.indexOf(Z.inputSource);if(rt===-1)return;let bt=S[rt];bt!==void 0&&(bt.update(Z.inputSource,Z.frame,c||o),bt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function F(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",Y);for(let Z=0;Z<S.length;Z++){let rt=v[Z];rt!==null&&(v[Z]=null,S[Z].disconnect(rt))}C=null,O=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,y=null,Zt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",F),s.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){let rt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ci(f.framebufferWidth,f.framebufferHeight,{format:Dn,type:ai,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let rt=null,bt=null,ot=null;m.depth&&(ot=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=m.stencil?Fs:Cs,bt=m.stencil?Ns:Gi);let Rt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Rt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new ci(d.textureWidth,d.textureHeight,{format:Dn,type:ai,depthTexture:new ea(d.textureWidth,d.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Zt.setContext(s),Zt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Y(Z){for(let rt=0;rt<Z.removed.length;rt++){let bt=Z.removed[rt],ot=v.indexOf(bt);ot>=0&&(v[ot]=null,S[ot].disconnect(bt))}for(let rt=0;rt<Z.added.length;rt++){let bt=Z.added[rt],ot=v.indexOf(bt);if(ot===-1){for(let Ot=0;Ot<S.length;Ot++)if(Ot>=v.length){v.push(bt),ot=Ot;break}else if(v[Ot]===null){v[Ot]=bt,ot=Ot;break}if(ot===-1)break}let Rt=S[ot];Rt&&Rt.connect(bt)}}let G=new D,H=new D;function z(Z,rt,bt){G.setFromMatrixPosition(rt.matrixWorld),H.setFromMatrixPosition(bt.matrixWorld);let ot=G.distanceTo(H),Rt=rt.projectionMatrix.elements,Ot=bt.projectionMatrix.elements,Pt=Rt[14]/(Rt[10]-1),qt=Rt[14]/(Rt[10]+1),K=(Rt[9]+1)/Rt[5],nt=(Rt[9]-1)/Rt[5],I=(Rt[8]-1)/Rt[0],Tt=(Ot[8]+1)/Ot[0],st=Pt*I,yt=Pt*Tt,ct=ot/(-I+Tt),Ct=ct*-I;if(rt.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Ct),Z.translateZ(ct),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Rt[10]===-1)Z.projectionMatrix.copy(rt.projectionMatrix),Z.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{let mt=Pt+ct,A=qt+ct,w=st-Ct,V=yt+(ot-Ct),J=K*qt/A*mt,et=nt*qt/A*mt;Z.projectionMatrix.makePerspective(w,V,J,et,mt,A),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Q(Z,rt){rt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(rt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let rt=Z.near,bt=Z.far;_.texture!==null&&(_.depthNear>0&&(rt=_.depthNear),_.depthFar>0&&(bt=_.depthFar)),b.near=L.near=P.near=rt,b.far=L.far=P.far=bt,(C!==b.near||O!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),C=b.near,O=b.far),P.layers.mask=Z.layers.mask|2,L.layers.mask=Z.layers.mask|4,b.layers.mask=P.layers.mask|L.layers.mask;let ot=Z.parent,Rt=b.cameras;Q(b,ot);for(let Ot=0;Ot<Rt.length;Ot++)Q(Rt[Ot],ot);Rt.length===2?z(b,P,L):b.projectionMatrix.copy(P.projectionMatrix),lt(Z,b,ot)};function lt(Z,rt,bt){bt===null?Z.matrix.copy(rt.matrixWorld):(Z.matrix.copy(bt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(rt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(rt.projectionMatrix),Z.projectionMatrixInverse.copy(rt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Er*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let _t=null;function Nt(Z,rt){if(h=rt.getViewerPose(c||o),g=rt,h!==null){let bt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let ot=!1;bt.length!==b.cameras.length&&(b.cameras.length=0,ot=!0);for(let Ot=0;Ot<bt.length;Ot++){let Pt=bt[Ot],qt=null;if(f!==null)qt=f.getViewport(Pt);else{let nt=u.getViewSubImage(d,Pt);qt=nt.viewport,Ot===0&&(t.setRenderTargetTextures(y,nt.colorTexture,d.ignoreDepthValues?void 0:nt.depthStencilTexture),t.setRenderTarget(y))}let K=M[Ot];K===void 0&&(K=new Ze,K.layers.enable(Ot),K.viewport=new Ne,M[Ot]=K),K.matrix.fromArray(Pt.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Pt.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(qt.x,qt.y,qt.width,qt.height),Ot===0&&(b.matrix.copy(K.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ot===!0&&b.cameras.push(K)}let Rt=s.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")){let Ot=u.getDepthInformation(bt[0]);Ot&&Ot.isValid&&Ot.texture&&_.init(t,Ot,s.renderState)}}for(let bt=0;bt<S.length;bt++){let ot=v[bt],Rt=S[bt];ot!==null&&Rt!==void 0&&Rt.update(ot,rt,c||o)}_t&&_t(Z,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),g=null}let Zt=new Td;Zt.setAnimationLoop(Nt),this.setAnimationLoop=function(Z){_t=Z},this.dispose=function(){}}},Bi=new Ke,kx=new ae;function zx(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Ed(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,S,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===cn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===cn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),S=y.envMap,v=y.envMapRotation;S&&(m.envMap.value=S,Bi.copy(v),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),m.envMapRotation.value.setFromMatrix4(kx.makeRotationFromEuler(Bi)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Hx(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,S){let v=S.program;i.uniformBlockBinding(y,v)}function c(y,S){let v=s[y.id];v===void 0&&(g(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",m));let R=S.program;i.updateUBOMapping(y,R);let T=t.render.frame;r[y.id]!==T&&(d(y),r[y.id]=T)}function h(y){let S=u();y.__bindingPointIndex=S;let v=n.createBuffer(),R=y.__size,T=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,R,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let S=s[y.id],v=y.uniforms,R=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let T=0,P=v.length;T<P;T++){let L=Array.isArray(v[T])?v[T]:[v[T]];for(let M=0,b=L.length;M<b;M++){let C=L[M];if(f(C,T,M,R)===!0){let O=C.__offset,k=Array.isArray(C.value)?C.value:[C.value],F=0;for(let Y=0;Y<k.length;Y++){let G=k[Y],H=_(G);typeof G=="number"||typeof G=="boolean"?(C.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,O+F,C.__data)):G.isMatrix3?(C.__data[0]=G.elements[0],C.__data[1]=G.elements[1],C.__data[2]=G.elements[2],C.__data[3]=0,C.__data[4]=G.elements[3],C.__data[5]=G.elements[4],C.__data[6]=G.elements[5],C.__data[7]=0,C.__data[8]=G.elements[6],C.__data[9]=G.elements[7],C.__data[10]=G.elements[8],C.__data[11]=0):(G.toArray(C.__data,F),F+=H.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,S,v,R){let T=y.value,P=S+"_"+v;if(R[P]===void 0)return typeof T=="number"||typeof T=="boolean"?R[P]=T:R[P]=T.clone(),!0;{let L=R[P];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return R[P]=T,!0}else if(L.equals(T)===!1)return L.copy(T),!0}return!1}function g(y){let S=y.uniforms,v=0,R=16;for(let P=0,L=S.length;P<L;P++){let M=Array.isArray(S[P])?S[P]:[S[P]];for(let b=0,C=M.length;b<C;b++){let O=M[b],k=Array.isArray(O.value)?O.value:[O.value];for(let F=0,Y=k.length;F<Y;F++){let G=k[F],H=_(G),z=v%R,Q=z%H.boundary,lt=z+Q;v+=Q,lt!==0&&R-lt<H.storage&&(v+=R-lt),O.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=v,v+=H.storage}}}let T=v%R;return T>0&&(v+=R-T),y.__size=v,y.__cache={},this}function _(y){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=48,S.storage=48):y.isMatrix4?(S.boundary=64,S.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),S}function m(y){let S=y.target;S.removeEventListener("dispose",m);let v=o.indexOf(S.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var ks=class{constructor(t={}){let{canvas:e=Xp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,y=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=je,this.toneMapping=wi,this.toneMappingExposure=1;let v=this,R=!1,T=0,P=0,L=null,M=-1,b=null,C=new Ne,O=new Ne,k=null,F=new Wt(0),Y=0,G=e.width,H=e.height,z=1,Q=null,lt=null,_t=new Ne(0,0,G,H),Nt=new Ne(0,0,G,H),Zt=!1,Z=new Ar,rt=!1,bt=!1,ot=new ae,Rt=new ae,Ot=new D,Pt=new Ne,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},K=!1;function nt(){return L===null?z:1}let I=i;function Tt(E,N){return e.getContext(E,N)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),I===null){let N="webgl2";if(I=Tt(N,E),I===null)throw Tt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let st,yt,ct,Ct,mt,A,w,V,J,et,q,At,ht,Mt,te,at,Et,Ft,Ht,wt,ie,Gt,pe,U;function ft(){st=new i_(I),st.init(),Gt=new Nx(I,st),yt=new Jg(I,st,t,Gt),ct=new Ix(I,st),yt.reverseDepthBuffer&&d&&ct.buffers.depth.setReversed(!0),Ct=new o_(I),mt=new vx,A=new Ux(I,st,ct,mt,yt,Gt,Ct),w=new Qg(v),V=new n_(v),J=new fm(I),pe=new jg(I,J),et=new s_(I,J,Ct,pe),q=new l_(I,et,J,Ct),Ht=new a_(I,yt,A),at=new Kg(mt),At=new xx(v,w,V,st,yt,pe,at),ht=new zx(v,mt),Mt=new bx,te=new Ax(st),Ft=new Yg(v,w,V,ct,q,f,l),Et=new Px(v,q,yt),U=new Hx(I,Ct,yt,ct),wt=new Zg(I,st,Ct),ie=new r_(I,st,Ct),Ct.programs=At.programs,v.capabilities=yt,v.extensions=st,v.properties=mt,v.renderLists=Mt,v.shadowMap=Et,v.state=ct,v.info=Ct}ft();let $=new Ic(v,I);this.xr=$,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let E=st.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=st.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(E){E!==void 0&&(z=E,this.setSize(G,H,!1))},this.getSize=function(E){return E.set(G,H)},this.setSize=function(E,N,W=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=E,H=N,e.width=Math.floor(E*z),e.height=Math.floor(N*z),W===!0&&(e.style.width=E+"px",e.style.height=N+"px"),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(G*z,H*z).floor()},this.setDrawingBufferSize=function(E,N,W){G=E,H=N,z=W,e.width=Math.floor(E*W),e.height=Math.floor(N*W),this.setViewport(0,0,E,N)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(_t)},this.setViewport=function(E,N,W,X){E.isVector4?_t.set(E.x,E.y,E.z,E.w):_t.set(E,N,W,X),ct.viewport(C.copy(_t).multiplyScalar(z).round())},this.getScissor=function(E){return E.copy(Nt)},this.setScissor=function(E,N,W,X){E.isVector4?Nt.set(E.x,E.y,E.z,E.w):Nt.set(E,N,W,X),ct.scissor(O.copy(Nt).multiplyScalar(z).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(E){ct.setScissorTest(Zt=E)},this.setOpaqueSort=function(E){Q=E},this.setTransparentSort=function(E){lt=E},this.getClearColor=function(E){return E.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor.apply(Ft,arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha.apply(Ft,arguments)},this.clear=function(E=!0,N=!0,W=!0){let X=0;if(E){let B=!1;if(L!==null){let ut=L.texture.format;B=ut===ah||ut===oh||ut===rh}if(B){let ut=L.texture.type,St=ut===ai||ut===Gi||ut===wr||ut===Ns||ut===nh||ut===ih,Lt=Ft.getClearColor(),It=Ft.getClearAlpha(),Yt=Lt.r,Jt=Lt.g,Dt=Lt.b;St?(g[0]=Yt,g[1]=Jt,g[2]=Dt,g[3]=It,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=Yt,_[1]=Jt,_[2]=Dt,_[3]=It,I.clearBufferiv(I.COLOR,0,_))}else X|=I.COLOR_BUFFER_BIT}N&&(X|=I.DEPTH_BUFFER_BIT),W&&(X|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Mt.dispose(),te.dispose(),mt.dispose(),w.dispose(),V.dispose(),q.dispose(),pe.dispose(),U.dispose(),At.dispose(),$.dispose(),$.removeEventListener("sessionstart",ir),$.removeEventListener("sessionend",oo),Tn.stop()};function tt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let E=Ct.autoReset,N=Et.enabled,W=Et.autoUpdate,X=Et.needsUpdate,B=Et.type;ft(),Ct.autoReset=E,Et.enabled=N,Et.autoUpdate=W,Et.needsUpdate=X,Et.type=B}function xt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function $t(E){let N=E.target;N.removeEventListener("dispose",$t),we(N)}function we(E){He(E),mt.remove(E)}function He(E){let N=mt.get(E).programs;N!==void 0&&(N.forEach(function(W){At.releaseProgram(W)}),E.isShaderMaterial&&At.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,W,X,B,ut){N===null&&(N=qt);let St=B.isMesh&&B.matrixWorld.determinant()<0,Lt=fn(E,N,W,X,B);ct.setMaterial(X,St);let It=W.index,Yt=1;if(X.wireframe===!0){if(It=et.getWireframeAttribute(W),It===void 0)return;Yt=2}let Jt=W.drawRange,Dt=W.attributes.position,ue=Jt.start*Yt,Se=(Jt.start+Jt.count)*Yt;ut!==null&&(ue=Math.max(ue,ut.start*Yt),Se=Math.min(Se,(ut.start+ut.count)*Yt)),It!==null?(ue=Math.max(ue,0),Se=Math.min(Se,It.count)):Dt!=null&&(ue=Math.max(ue,0),Se=Math.min(Se,Dt.count));let Ee=Se-ue;if(Ee<0||Ee===1/0)return;pe.setup(B,X,Lt,W,It);let an,me=wt;if(It!==null&&(an=J.get(It),me=ie,me.setIndex(an)),B.isMesh)X.wireframe===!0?(ct.setLineWidth(X.wireframeLinewidth*nt()),me.setMode(I.LINES)):me.setMode(I.TRIANGLES);else if(B.isLine){let Ut=X.linewidth;Ut===void 0&&(Ut=1),ct.setLineWidth(Ut*nt()),B.isLineSegments?me.setMode(I.LINES):B.isLineLoop?me.setMode(I.LINE_LOOP):me.setMode(I.LINE_STRIP)}else B.isPoints?me.setMode(I.POINTS):B.isSprite&&me.setMode(I.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)me.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))me.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Ut=B._multiDrawStarts,Kn=B._multiDrawCounts,ge=B._multiDrawCount,An=It?J.get(It).bytesPerElement:1,os=mt.get(X).currentProgram.getUniforms();for(let pn=0;pn<ge;pn++)os.setValue(I,"_gl_DrawID",pn),me.render(Ut[pn]/An,Kn[pn])}else if(B.isInstancedMesh)me.renderInstances(ue,Ee,B.count);else if(W.isInstancedBufferGeometry){let Ut=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Kn=Math.min(W.instanceCount,Ut);me.renderInstances(ue,Ee,Kn)}else me.render(ue,Ee)};function re(E,N,W){E.transparent===!0&&E.side===ln&&E.forceSinglePass===!1?(E.side=cn,E.needsUpdate=!0,De(E,N,W),E.side=Ti,E.needsUpdate=!0,De(E,N,W),E.side=ln):De(E,N,W)}this.compile=function(E,N,W=null){W===null&&(W=E),p=te.get(W),p.init(N),S.push(p),W.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),E!==W&&E.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let X=new Set;return E.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ut=B.material;if(ut)if(Array.isArray(ut))for(let St=0;St<ut.length;St++){let Lt=ut[St];re(Lt,W,B),X.add(Lt)}else re(ut,W,B),X.add(ut)}),S.pop(),p=null,X},this.compileAsync=function(E,N,W=null){let X=this.compile(E,N,W);return new Promise(B=>{function ut(){if(X.forEach(function(St){mt.get(St).currentProgram.isReady()&&X.delete(St)}),X.size===0){B(E);return}setTimeout(ut,10)}st.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let sn=null;function vn(E){sn&&sn(E)}function ir(){Tn.stop()}function oo(){Tn.start()}let Tn=new Td;Tn.setAnimationLoop(vn),typeof self<"u"&&Tn.setContext(self),this.setAnimationLoop=function(E){sn=E,$.setAnimationLoop(E),E===null?Tn.stop():Tn.start()},$.addEventListener("sessionstart",ir),$.addEventListener("sessionend",oo),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(N),N=$.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,N,L),p=te.get(E,S.length),p.init(N),S.push(p),Rt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Z.setFromProjectionMatrix(Rt),bt=this.localClippingEnabled,rt=at.init(this.clippingPlanes,bt),m=Mt.get(E,y.length),m.init(),y.push(m),$.enabled===!0&&$.isPresenting===!0){let ut=v.xr.getDepthSensingMesh();ut!==null&&sr(ut,N,-1/0,v.sortObjects)}sr(E,N,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(Q,lt),K=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,K&&Ft.addToRenderList(m,E),this.info.render.frame++,rt===!0&&at.beginShadows();let W=p.state.shadowsArray;Et.render(W,E,N),rt===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,B=m.transmissive;if(p.setupLights(),N.isArrayCamera){let ut=N.cameras;if(B.length>0)for(let St=0,Lt=ut.length;St<Lt;St++){let It=ut[St];le(X,B,E,It)}K&&Ft.render(E);for(let St=0,Lt=ut.length;St<Lt;St++){let It=ut[St];dt(m,E,It,It.viewport)}}else B.length>0&&le(X,B,E,N),K&&Ft.render(E),dt(m,E,N);L!==null&&(A.updateMultisampleRenderTarget(L),A.updateRenderTargetMipmap(L)),E.isScene===!0&&E.onAfterRender(v,E,N),pe.resetDefaultState(),M=-1,b=null,S.pop(),S.length>0?(p=S[S.length-1],rt===!0&&at.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function sr(E,N,W,X){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Z.intersectsSprite(E)){X&&Pt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Rt);let St=q.update(E),Lt=E.material;Lt.visible&&m.push(E,St,Lt,W,Pt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Z.intersectsObject(E))){let St=q.update(E),Lt=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Pt.copy(E.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Pt.copy(St.boundingSphere.center)),Pt.applyMatrix4(E.matrixWorld).applyMatrix4(Rt)),Array.isArray(Lt)){let It=St.groups;for(let Yt=0,Jt=It.length;Yt<Jt;Yt++){let Dt=It[Yt],ue=Lt[Dt.materialIndex];ue&&ue.visible&&m.push(E,St,ue,W,Pt.z,Dt)}}else Lt.visible&&m.push(E,St,Lt,W,Pt.z,null)}}let ut=E.children;for(let St=0,Lt=ut.length;St<Lt;St++)sr(ut[St],N,W,X)}function dt(E,N,W,X){let B=E.opaque,ut=E.transmissive,St=E.transparent;p.setupLightsView(W),rt===!0&&at.setGlobalState(v.clippingPlanes,W),X&&ct.viewport(C.copy(X)),B.length>0&&oe(B,N,W),ut.length>0&&oe(ut,N,W),St.length>0&&oe(St,N,W),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function le(E,N,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new ci(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?Vr:ai,minFilter:Vi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));let ut=p.state.transmissionRenderTarget[X.id],St=X.viewport||C;ut.setSize(St.z,St.w);let Lt=v.getRenderTarget();v.setRenderTarget(ut),v.getClearColor(F),Y=v.getClearAlpha(),Y<1&&v.setClearColor(16777215,.5),v.clear(),K&&Ft.render(W);let It=v.toneMapping;v.toneMapping=wi;let Yt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),rt===!0&&at.setGlobalState(v.clippingPlanes,X),oe(E,W,X),A.updateMultisampleRenderTarget(ut),A.updateRenderTargetMipmap(ut),st.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Dt=0,ue=N.length;Dt<ue;Dt++){let Se=N[Dt],Ee=Se.object,an=Se.geometry,me=Se.material,Ut=Se.group;if(me.side===ln&&Ee.layers.test(X.layers)){let Kn=me.side;me.side=cn,me.needsUpdate=!0,_e(Ee,W,X,an,me,Ut),me.side=Kn,me.needsUpdate=!0,Jt=!0}}Jt===!0&&(A.updateMultisampleRenderTarget(ut),A.updateRenderTargetMipmap(ut))}v.setRenderTarget(Lt),v.setClearColor(F,Y),Yt!==void 0&&(X.viewport=Yt),v.toneMapping=It}function oe(E,N,W){let X=N.isScene===!0?N.overrideMaterial:null;for(let B=0,ut=E.length;B<ut;B++){let St=E[B],Lt=St.object,It=St.geometry,Yt=X===null?St.material:X,Jt=St.group;Lt.layers.test(W.layers)&&_e(Lt,N,W,It,Yt,Jt)}}function _e(E,N,W,X,B,ut){E.onBeforeRender(v,N,W,X,B,ut),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),B.onBeforeRender(v,N,W,X,E,ut),B.transparent===!0&&B.side===ln&&B.forceSinglePass===!1?(B.side=cn,B.needsUpdate=!0,v.renderBufferDirect(W,N,X,B,E,ut),B.side=Ti,B.needsUpdate=!0,v.renderBufferDirect(W,N,X,B,E,ut),B.side=ln):v.renderBufferDirect(W,N,X,B,E,ut),E.onAfterRender(v,N,W,X,B,ut)}function De(E,N,W){N.isScene!==!0&&(N=qt);let X=mt.get(E),B=p.state.lights,ut=p.state.shadowsArray,St=B.state.version,Lt=At.getParameters(E,B.state,ut,N,W),It=At.getProgramCacheKey(Lt),Yt=X.programs;X.environment=E.isMeshStandardMaterial?N.environment:null,X.fog=N.fog,X.envMap=(E.isMeshStandardMaterial?V:w).get(E.envMap||X.environment),X.envMapRotation=X.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,Yt===void 0&&(E.addEventListener("dispose",$t),Yt=new Map,X.programs=Yt);let Jt=Yt.get(It);if(Jt!==void 0){if(X.currentProgram===Jt&&X.lightsStateVersion===St)return Ue(E,Lt),Jt}else Lt.uniforms=At.getUniforms(E),E.onBeforeCompile(Lt,v),Jt=At.acquireProgram(Lt,It),Yt.set(It,Jt),X.uniforms=Lt.uniforms;let Dt=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Dt.clippingPlanes=at.uniform),Ue(E,Lt),X.needsLights=Jn(E),X.lightsStateVersion=St,X.needsLights&&(Dt.ambientLightColor.value=B.state.ambient,Dt.lightProbe.value=B.state.probe,Dt.directionalLights.value=B.state.directional,Dt.directionalLightShadows.value=B.state.directionalShadow,Dt.spotLights.value=B.state.spot,Dt.spotLightShadows.value=B.state.spotShadow,Dt.rectAreaLights.value=B.state.rectArea,Dt.ltc_1.value=B.state.rectAreaLTC1,Dt.ltc_2.value=B.state.rectAreaLTC2,Dt.pointLights.value=B.state.point,Dt.pointLightShadows.value=B.state.pointShadow,Dt.hemisphereLights.value=B.state.hemi,Dt.directionalShadowMap.value=B.state.directionalShadowMap,Dt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Dt.spotShadowMap.value=B.state.spotShadowMap,Dt.spotLightMatrix.value=B.state.spotLightMatrix,Dt.spotLightMap.value=B.state.spotLightMap,Dt.pointShadowMap.value=B.state.pointShadowMap,Dt.pointShadowMatrix.value=B.state.pointShadowMatrix),X.currentProgram=Jt,X.uniformsList=null,Jt}function Me(E){if(E.uniformsList===null){let N=E.currentProgram.getUniforms();E.uniformsList=Ls.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function Ue(E,N){let W=mt.get(E);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function fn(E,N,W,X,B){N.isScene!==!0&&(N=qt),A.resetTextureUnits();let ut=N.fog,St=X.isMeshStandardMaterial?N.environment:null,Lt=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Gs,It=(X.isMeshStandardMaterial?V:w).get(X.envMap||St),Yt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Jt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Dt=!!W.morphAttributes.position,ue=!!W.morphAttributes.normal,Se=!!W.morphAttributes.color,Ee=wi;X.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ee=v.toneMapping);let an=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,me=an!==void 0?an.length:0,Ut=mt.get(X),Kn=p.state.lights;if(rt===!0&&(bt===!0||E!==b)){let yn=E===b&&X.id===M;at.setState(X,E,yn)}let ge=!1;X.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==Kn.state.version||Ut.outputColorSpace!==Lt||B.isBatchedMesh&&Ut.batching===!1||!B.isBatchedMesh&&Ut.batching===!0||B.isBatchedMesh&&Ut.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ut.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ut.instancing===!1||!B.isInstancedMesh&&Ut.instancing===!0||B.isSkinnedMesh&&Ut.skinning===!1||!B.isSkinnedMesh&&Ut.skinning===!0||B.isInstancedMesh&&Ut.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ut.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ut.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ut.instancingMorph===!1&&B.morphTexture!==null||Ut.envMap!==It||X.fog===!0&&Ut.fog!==ut||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==at.numPlanes||Ut.numIntersection!==at.numIntersection)||Ut.vertexAlphas!==Yt||Ut.vertexTangents!==Jt||Ut.morphTargets!==Dt||Ut.morphNormals!==ue||Ut.morphColors!==Se||Ut.toneMapping!==Ee||Ut.morphTargetsCount!==me)&&(ge=!0):(ge=!0,Ut.__version=X.version);let An=Ut.currentProgram;ge===!0&&(An=De(X,N,B));let os=!1,pn=!1,rr=!1,Te=An.getUniforms(),zn=Ut.uniforms;if(ct.useProgram(An.program)&&(os=!0,pn=!0,rr=!0),X.id!==M&&(M=X.id,pn=!0),os||b!==E){ct.buffers.depth.getReversed()?(ot.copy(E.projectionMatrix),$p(ot),Yp(ot),Te.setValue(I,"projectionMatrix",ot)):Te.setValue(I,"projectionMatrix",E.projectionMatrix),Te.setValue(I,"viewMatrix",E.matrixWorldInverse);let fi=Te.map.cameraPosition;fi!==void 0&&fi.setValue(I,Ot.setFromMatrixPosition(E.matrixWorld)),yt.logarithmicDepthBuffer&&Te.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Te.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),b!==E&&(b=E,pn=!0,rr=!0)}if(B.isSkinnedMesh){Te.setOptional(I,B,"bindMatrix"),Te.setOptional(I,B,"bindMatrixInverse");let yn=B.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),Te.setValue(I,"boneTexture",yn.boneTexture,A))}B.isBatchedMesh&&(Te.setOptional(I,B,"batchingTexture"),Te.setValue(I,"batchingTexture",B._matricesTexture,A),Te.setOptional(I,B,"batchingIdTexture"),Te.setValue(I,"batchingIdTexture",B._indirectTexture,A),Te.setOptional(I,B,"batchingColorTexture"),B._colorsTexture!==null&&Te.setValue(I,"batchingColorTexture",B._colorsTexture,A));let or=W.morphAttributes;if((or.position!==void 0||or.normal!==void 0||or.color!==void 0)&&Ht.update(B,W,An),(pn||Ut.receiveShadow!==B.receiveShadow)&&(Ut.receiveShadow=B.receiveShadow,Te.setValue(I,"receiveShadow",B.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(zn.envMap.value=It,zn.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&N.environment!==null&&(zn.envMapIntensity.value=N.environmentIntensity),pn&&(Te.setValue(I,"toneMappingExposure",v.toneMappingExposure),Ut.needsLights&&Ye(zn,rr),ut&&X.fog===!0&&ht.refreshFogUniforms(zn,ut),ht.refreshMaterialUniforms(zn,X,z,H,p.state.transmissionRenderTarget[E.id]),Ls.upload(I,Me(Ut),zn,A)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ls.upload(I,Me(Ut),zn,A),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Te.setValue(I,"center",B.center),Te.setValue(I,"modelViewMatrix",B.modelViewMatrix),Te.setValue(I,"normalMatrix",B.normalMatrix),Te.setValue(I,"modelMatrix",B.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let yn=X.uniformsGroups;for(let fi=0,pi=yn.length;fi<pi;fi++){let Wh=yn[fi];U.update(Wh,An),U.bind(Wh,An)}}return An}function Ye(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function Jn(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(E,N,W){mt.get(E.texture).__webglTexture=N,mt.get(E.depthTexture).__webglTexture=W;let X=mt.get(E);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||st.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,N){let W=mt.get(E);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(E,N=0,W=0){L=E,T=N,P=W;let X=!0,B=null,ut=!1,St=!1;if(E){let It=mt.get(E);if(It.__useDefaultFramebuffer!==void 0)ct.bindFramebuffer(I.FRAMEBUFFER,null),X=!1;else if(It.__webglFramebuffer===void 0)A.setupRenderTarget(E);else if(It.__hasExternalTextures)A.rebindTextures(E,mt.get(E.texture).__webglTexture,mt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Dt=E.depthTexture;if(It.__boundDepthTexture!==Dt){if(Dt!==null&&mt.has(Dt)&&(E.width!==Dt.image.width||E.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(E)}}let Yt=E.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(St=!0);let Jt=mt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Jt[N])?B=Jt[N][W]:B=Jt[N],ut=!0):E.samples>0&&A.useMultisampledRTT(E)===!1?B=mt.get(E).__webglMultisampledFramebuffer:Array.isArray(Jt)?B=Jt[W]:B=Jt,C.copy(E.viewport),O.copy(E.scissor),k=E.scissorTest}else C.copy(_t).multiplyScalar(z).floor(),O.copy(Nt).multiplyScalar(z).floor(),k=Zt;if(ct.bindFramebuffer(I.FRAMEBUFFER,B)&&X&&ct.drawBuffers(E,B),ct.viewport(C),ct.scissor(O),ct.setScissorTest(k),ut){let It=mt.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+N,It.__webglTexture,W)}else if(St){let It=mt.get(E.texture),Yt=N||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,It.__webglTexture,W||0,Yt)}M=-1},this.readRenderTargetPixels=function(E,N,W,X,B,ut,St){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&St!==void 0&&(Lt=Lt[St]),Lt){ct.bindFramebuffer(I.FRAMEBUFFER,Lt);try{let It=E.texture,Yt=It.format,Jt=It.type;if(!yt.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!yt.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-X&&W>=0&&W<=E.height-B&&I.readPixels(N,W,X,B,Gt.convert(Yt),Gt.convert(Jt),ut)}finally{let It=L!==null?mt.get(L).__webglFramebuffer:null;ct.bindFramebuffer(I.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(E,N,W,X,B,ut,St){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&St!==void 0&&(Lt=Lt[St]),Lt){let It=E.texture,Yt=It.format,Jt=It.type;if(!yt.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!yt.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=E.width-X&&W>=0&&W<=E.height-B){ct.bindFramebuffer(I.FRAMEBUFFER,Lt);let Dt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Dt),I.bufferData(I.PIXEL_PACK_BUFFER,ut.byteLength,I.STREAM_READ),I.readPixels(N,W,X,B,Gt.convert(Yt),Gt.convert(Jt),0);let ue=L!==null?mt.get(L).__webglFramebuffer:null;ct.bindFramebuffer(I.FRAMEBUFFER,ue);let Se=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await qp(I,Se,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Dt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ut),I.deleteBuffer(Dt),I.deleteSync(Se),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,N=null,W=0){E.isTexture!==!0&&(_r("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,E=arguments[1]);let X=Math.pow(2,-W),B=Math.floor(E.image.width*X),ut=Math.floor(E.image.height*X),St=N!==null?N.x:0,Lt=N!==null?N.y:0;A.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,W,0,0,St,Lt,B,ut),ct.unbindTexture()},this.copyTextureToTexture=function(E,N,W=null,X=null,B=0){E.isTexture!==!0&&(_r("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,E=arguments[1],N=arguments[2],B=arguments[3]||0,W=null);let ut,St,Lt,It,Yt,Jt,Dt,ue,Se,Ee=E.isCompressedTexture?E.mipmaps[B]:E.image;W!==null?(ut=W.max.x-W.min.x,St=W.max.y-W.min.y,Lt=W.isBox3?W.max.z-W.min.z:1,It=W.min.x,Yt=W.min.y,Jt=W.isBox3?W.min.z:0):(ut=Ee.width,St=Ee.height,Lt=Ee.depth||1,It=0,Yt=0,Jt=0),X!==null?(Dt=X.x,ue=X.y,Se=X.z):(Dt=0,ue=0,Se=0);let an=Gt.convert(N.format),me=Gt.convert(N.type),Ut;N.isData3DTexture?(A.setTexture3D(N,0),Ut=I.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(A.setTexture2DArray(N,0),Ut=I.TEXTURE_2D_ARRAY):(A.setTexture2D(N,0),Ut=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,N.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,N.unpackAlignment);let Kn=I.getParameter(I.UNPACK_ROW_LENGTH),ge=I.getParameter(I.UNPACK_IMAGE_HEIGHT),An=I.getParameter(I.UNPACK_SKIP_PIXELS),os=I.getParameter(I.UNPACK_SKIP_ROWS),pn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ee.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ee.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,It),I.pixelStorei(I.UNPACK_SKIP_ROWS,Yt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Jt);let rr=E.isDataArrayTexture||E.isData3DTexture,Te=N.isDataArrayTexture||N.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let zn=mt.get(E),or=mt.get(N),yn=mt.get(zn.__renderTarget),fi=mt.get(or.__renderTarget);ct.bindFramebuffer(I.READ_FRAMEBUFFER,yn.__webglFramebuffer),ct.bindFramebuffer(I.DRAW_FRAMEBUFFER,fi.__webglFramebuffer);for(let pi=0;pi<Lt;pi++)rr&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,mt.get(E).__webglTexture,B,Jt+pi),E.isDepthTexture?(Te&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,mt.get(N).__webglTexture,B,Se+pi),I.blitFramebuffer(It,Yt,ut,St,Dt,ue,ut,St,I.DEPTH_BUFFER_BIT,I.NEAREST)):Te?I.copyTexSubImage3D(Ut,B,Dt,ue,Se+pi,It,Yt,ut,St):I.copyTexSubImage2D(Ut,B,Dt,ue,Se+pi,It,Yt,ut,St);ct.bindFramebuffer(I.READ_FRAMEBUFFER,null),ct.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Te?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(Ut,B,Dt,ue,Se,ut,St,Lt,an,me,Ee.data):N.isCompressedArrayTexture?I.compressedTexSubImage3D(Ut,B,Dt,ue,Se,ut,St,Lt,an,Ee.data):I.texSubImage3D(Ut,B,Dt,ue,Se,ut,St,Lt,an,me,Ee):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,B,Dt,ue,ut,St,an,me,Ee.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,B,Dt,ue,Ee.width,Ee.height,an,Ee.data):I.texSubImage2D(I.TEXTURE_2D,B,Dt,ue,ut,St,an,me,Ee);I.pixelStorei(I.UNPACK_ROW_LENGTH,Kn),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ge),I.pixelStorei(I.UNPACK_SKIP_PIXELS,An),I.pixelStorei(I.UNPACK_SKIP_ROWS,os),I.pixelStorei(I.UNPACK_SKIP_IMAGES,pn),B===0&&N.generateMipmaps&&I.generateMipmap(Ut),ct.unbindTexture()},this.copyTextureToTexture3D=function(E,N,W=null,X=null,B=0){return E.isTexture!==!0&&(_r("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,E=arguments[2],N=arguments[3],B=arguments[4]||0),_r('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,N,W,X,B)},this.initRenderTarget=function(E){mt.get(E).__webglFramebuffer===void 0&&A.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?A.setTextureCube(E,0):E.isData3DTexture?A.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?A.setTexture2DArray(E,0):A.setTexture2D(E,0),ct.unbindTexture()},this.resetState=function(){T=0,P=0,L=null,ct.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};var na=class extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ke,this.environmentIntensity=1,this.environmentRotation=new Ke,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Dc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=gc,this.updateRanges=[],this.version=0,this.uuid=Wn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},rn=new D,ia=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=In(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=xe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=In(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=In(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=In(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=In(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array),s=xe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array),s=xe(s,this.array),r=xe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Je(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Rr=class extends ui{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},bs,ur=new D,Ms=new D,Ss=new D,ws=new it,dr=new it,Ld=new ae,Co=new D,fr=new D,Po=new D,Xu=new it,Sl=new it,qu=new it,sa=class extends Le{constructor(t=new Rr){if(super(),this.isSprite=!0,this.type="Sprite",bs===void 0){bs=new de;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Dc(e,5);bs.setIndex([0,1,2,0,2,3]),bs.setAttribute("position",new ia(i,3,0,!1)),bs.setAttribute("uv",new ia(i,2,3,!1))}this.geometry=bs,this.material=t,this.center=new it(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ms.setFromMatrixScale(this.matrixWorld),Ld.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ss.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ms.multiplyScalar(-Ss.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Lo(Co.set(-.5,-.5,0),Ss,o,Ms,s,r),Lo(fr.set(.5,-.5,0),Ss,o,Ms,s,r),Lo(Po.set(.5,.5,0),Ss,o,Ms,s,r),Xu.set(0,0),Sl.set(1,0),qu.set(1,1);let a=t.ray.intersectTriangle(Co,fr,Po,!1,ur);if(a===null&&(Lo(fr.set(-.5,.5,0),Ss,o,Ms,s,r),Sl.set(0,1),a=t.ray.intersectTriangle(Co,Po,fr,!1,ur),a===null))return;let l=t.ray.origin.distanceTo(ur);l<t.near||l>t.far||e.push({distance:l,point:ur.clone(),uv:Mi.getInterpolation(ur,Co,fr,Po,Xu,Sl,qu,new it),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Lo(n,t,e,i,s,r){ws.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(dr.x=r*ws.x-s*ws.y,dr.y=s*ws.x+r*ws.y):dr.copy(ws),n.copy(t),n.x+=dr.x,n.y+=dr.y,n.applyMatrix4(Ld)}var Uc=class extends hn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=_n,h=_n,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ra=class extends Je{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Es=new ae,$u=new ae,Io=[],Yu=new hi,Vx=new ae,pr=new ne,mr=new Ai,oa=class extends ne{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ra(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Vx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Es),Yu.copy(t.boundingBox).applyMatrix4(Es),this.boundingBox.union(Yu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Es),mr.copy(t.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(pr.geometry=this.geometry,pr.material=this.material,pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mr.copy(this.boundingSphere),mr.applyMatrix4(i),t.ray.intersectsSphere(mr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Es),$u.multiplyMatrices(i,Es),pr.matrixWorld=$u,pr.raycast(t,Io);for(let o=0,a=Io.length;o<a;o++){let l=Io[o];l.instanceId=r,l.object=this,e.push(l)}Io.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ra(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Uc(new Float32Array(s*this.count),s,this.count,sh,Gn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Un=class extends ui{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},aa=new D,la=new D,ju=new ae,gr=new Wi,Do=new Ai,wl=new D,Zu=new D,Nn=class extends Le{constructor(t=new de,e=new Un){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)aa.fromBufferAttribute(e,s-1),la.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=aa.distanceTo(la);t.setAttribute("lineDistance",new Xt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Do.copy(i.boundingSphere),Do.applyMatrix4(s),Do.radius+=r,t.ray.intersectsSphere(Do)===!1)return;ju.copy(s).invert(),gr.copy(t.ray).applyMatrix4(ju);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){let p=h.getX(_),y=h.getX(_+1),S=Uo(this,t,gr,l,p,y);S&&e.push(S)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(f),p=Uo(this,t,gr,l,_,m);p&&e.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){let p=Uo(this,t,gr,l,_,_+1);p&&e.push(p)}if(this.isLineLoop){let _=Uo(this,t,gr,l,g-1,f);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Uo(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(aa.fromBufferAttribute(o,s),la.fromBufferAttribute(o,r),e.distanceSqToSegment(aa,la,wl,Zu)>i)return;wl.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(wl);if(!(l<t.near||l>t.far))return{distance:l,point:Zu.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Ju=new D,Ku=new D,Cr=class extends Nn{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Ju.fromBufferAttribute(e,s),Ku.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Ju.distanceTo(Ku);t.setAttribute("lineDistance",new Xt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ca=class extends hn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new it:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new D,s=[],r=[],o=[],a=new D,l=new ae;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ve(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ve(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Pr=class extends Sn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new it){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Nc=class extends Pr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function hh(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var No=new D,El=new hh,Tl=new hh,Al=new hh,Lr=class extends Sn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(No.subVectors(s[0],s[1]).add(s[0]),c=No);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(No.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=No),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),El.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),Tl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),Al.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(El.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Tl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Al.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(El.calc(l),Tl.calc(l),Al.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Qu(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Gx(n,t){let e=1-n;return e*e*t}function Wx(n,t){return 2*(1-n)*n*t}function Xx(n,t){return n*n*t}function Mr(n,t,e,i){return Gx(n,t)+Wx(n,e)+Xx(n,i)}function qx(n,t){let e=1-n;return e*e*e*t}function $x(n,t){let e=1-n;return 3*e*e*n*t}function Yx(n,t){return 3*(1-n)*n*n*t}function jx(n,t){return n*n*n*t}function Sr(n,t,e,i,s){return qx(n,t)+$x(n,e)+Yx(n,i)+jx(n,s)}var ha=class extends Sn{constructor(t=new it,e=new it,i=new it,s=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new it){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Sr(t,s.x,r.x,o.x,a.x),Sr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fc=class extends Sn{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Sr(t,s.x,r.x,o.x,a.x),Sr(t,s.y,r.y,o.y,a.y),Sr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ua=class extends Sn{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bc=class extends Sn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},da=class extends Sn{constructor(t=new it,e=new it,i=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new it){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Mr(t,s.x,r.x,o.x),Mr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fa=class extends Sn{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Mr(t,s.x,r.x,o.x),Mr(t,s.y,r.y,o.y),Mr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pa=class extends Sn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Qu(a,l.x,c.x,h.x,u.x),Qu(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new it().fromArray(s))}return this}},ma=Object.freeze({__proto__:null,ArcCurve:Nc,CatmullRomCurve3:Lr,CubicBezierCurve:ha,CubicBezierCurve3:Fc,EllipseCurve:Pr,LineCurve:ua,LineCurve3:Bc,QuadraticBezierCurve:da,QuadraticBezierCurve3:fa,SplineCurve:pa}),Oc=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ma[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new ma[s.type]().fromJSON(s))}return this}},Ir=class extends Oc{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ua(this.currentPoint.clone(),new it(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new da(this.currentPoint.clone(),new it(t,e),new it(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new ha(this.currentPoint.clone(),new it(t,e),new it(i,s),new it(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new pa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Pr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},kc=class n extends de{constructor(t=[new it(0,-.5),new it(.5,0),new it(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ve(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new D,d=new it,f=new D,g=new D,_=new D,m=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let y=0;y<=e;y++){let S=i+y*h*s,v=Math.sin(S),R=Math.cos(S);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*v,u.y=t[T].y,u.z=t[T].x*R,o.push(u.x,u.y,u.z),d.x=y/e,d.y=T/(t.length-1),a.push(d.x,d.y);let P=l[3*T+0]*v,L=l[3*T+1],M=l[3*T+0]*R;c.push(P,L,M)}}for(let y=0;y<e;y++)for(let S=0;S<t.length-1;S++){let v=S+y*t.length,R=v,T=v+t.length,P=v+t.length+1,L=v+1;r.push(R,T,L),r.push(P,L,T)}this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("uv",new Xt(a,2)),this.setAttribute("normal",new Xt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},$i=class n extends kc{constructor(t=1,e=1,i=4,s=8){let r=new Ir;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}},ga=class n extends de{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new D,h=new it;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(a,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Dr=class n extends de{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],m=i/2,p=0;y(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(f,2));function y(){let v=new D,R=new D,T=0,P=(e-t)/i;for(let L=0;L<=r;L++){let M=[],b=L/r,C=b*(e-t)+t;for(let O=0;O<=s;O++){let k=O/s,F=k*l+a,Y=Math.sin(F),G=Math.cos(F);R.x=C*Y,R.y=-b*i+m,R.z=C*G,u.push(R.x,R.y,R.z),v.set(Y,P,G).normalize(),d.push(v.x,v.y,v.z),f.push(k,1-b),M.push(g++)}_.push(M)}for(let L=0;L<s;L++)for(let M=0;M<r;M++){let b=_[M][L],C=_[M+1][L],O=_[M+1][L+1],k=_[M][L+1];(t>0||M!==0)&&(h.push(b,C,k),T+=3),(e>0||M!==r-1)&&(h.push(C,O,k),T+=3)}c.addGroup(p,T,0),p+=T}function S(v){let R=g,T=new it,P=new D,L=0,M=v===!0?t:e,b=v===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),g++;let C=g;for(let O=0;O<=s;O++){let F=O/s*l+a,Y=Math.cos(F),G=Math.sin(F);P.x=M*G,P.y=m*b,P.z=M*Y,u.push(P.x,P.y,P.z),d.push(0,b,0),T.x=Y*.5+.5,T.y=G*.5*b+.5,f.push(T.x,T.y),g++}for(let O=0;O<s;O++){let k=R+O,F=C+O;v===!0?h.push(F,F+1,k):h.push(F+1,F,k),L+=3}c.addGroup(p,L,v===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var di=class extends Ir{constructor(t){super(t),this.uuid=Wn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ir().fromJSON(s))}return this}},Zx={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Id(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(i&&(r=ev(n,t,r,e)),n.length>80*e){a=c=n[0],l=h=n[1];for(let g=e;g<s;g+=e)u=n[g],d=n[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Ur(r,o,e,a,l,f,0),o}};function Id(n,t,e,i,s){let r,o;if(s===dv(n,t,e,i)>0)for(r=t;r<e;r+=i)o=td(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=td(r,n[r],n[r+1],o);return o&&Pa(o,o.next)&&(Fr(o),o=o.next),o}function Yi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Pa(e,e.next)||Pe(e.prev,e,e.next)===0)){if(Fr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ur(n,t,e,i,s,r,o){if(!n)return;!o&&r&&ov(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?Kx(n,i,s,r):Jx(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),Fr(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Qx(Yi(n),t,e),Ur(n,t,e,i,s,r,2)):o===2&&tv(n,t,e,i,s,r):Ur(Yi(n),t,e,i,s,r,1);break}}}function Jx(n){let t=n.prev,e=n,i=n.next;if(Pe(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&As(s,a,r,l,o,c,g.x,g.y)&&Pe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Kx(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Pe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,_=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=zc(f,g,t,e,i),y=zc(_,m,t,e,i),S=n.prevZ,v=n.nextZ;for(;S&&S.z>=p&&v&&v.z<=y;){if(S.x>=f&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&As(a,h,l,u,c,d,S.x,S.y)&&Pe(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&As(a,h,l,u,c,d,v.x,v.y)&&Pe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=p;){if(S.x>=f&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&As(a,h,l,u,c,d,S.x,S.y)&&Pe(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&As(a,h,l,u,c,d,v.x,v.y)&&Pe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Qx(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Pa(s,r)&&Dd(s,i,i.next,r)&&Nr(s,r)&&Nr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Fr(i),Fr(i.next),i=n=r),i=i.next}while(i!==n);return Yi(i)}function tv(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&cv(o,a)){let l=Ud(o,a);o=Yi(o,o.next),l=Yi(l,l.next),Ur(o,t,e,i,s,r,0),Ur(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function ev(n,t,e,i){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Id(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(lv(c));for(s.sort(nv),r=0;r<s.length;r++)e=iv(s[r],e);return e}function nv(n,t){return n.x-t.x}function iv(n,t){let e=sv(n,t);if(!e)return t;let i=Ud(e,n);return Yi(i,i.next),Yi(e,e.next)}function sv(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>i&&(i=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&As(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Nr(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&rv(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function rv(n,t){return Pe(n.prev,n,t.prev)<0&&Pe(t.next,n,n.next)<0}function ov(n,t,e,i){let s=n;do s.z===0&&(s.z=zc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,av(s)}function av(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function zc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function lv(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function As(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function cv(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!hv(n,t)&&(Nr(n,t)&&Nr(t,n)&&uv(n,t)&&(Pe(n.prev,n,t.prev)||Pe(n,t.prev,t))||Pa(n,t)&&Pe(n.prev,n,n.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Pa(n,t){return n.x===t.x&&n.y===t.y}function Dd(n,t,e,i){let s=Bo(Pe(n,t,e)),r=Bo(Pe(n,t,i)),o=Bo(Pe(e,i,n)),a=Bo(Pe(e,i,t));return!!(s!==r&&o!==a||s===0&&Fo(n,e,t)||r===0&&Fo(n,i,t)||o===0&&Fo(e,n,i)||a===0&&Fo(e,t,i))}function Fo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Bo(n){return n>0?1:n<0?-1:0}function hv(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Dd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Nr(n,t){return Pe(n.prev,n,n.next)<0?Pe(n,t,n.next)>=0&&Pe(n,n.prev,t)>=0:Pe(n,t,n.prev)<0||Pe(n,n.next,t)<0}function uv(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Ud(n,t){let e=new Hc(n.i,n.x,n.y),i=new Hc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function td(n,t,e,i){let s=new Hc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Fr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Hc(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function dv(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Ei=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];ed(t),nd(i,t);let o=t.length;e.forEach(ed);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,nd(i,e[l]);let a=Zx.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function ed(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function nd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var _a=class n extends de{constructor(t=new di([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Xt(s,3)),this.setAttribute("uv",new Xt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:fv,S,v=!1,R,T,P,L;p&&(S=p.getSpacedPoints(h),v=!0,d=!1,R=p.computeFrenetFrames(h,!1),T=new D,P=new D,L=new D),d||(m=0,f=0,g=0,_=0);let M=a.extractPoints(c),b=M.shape,C=M.holes;if(!Ei.isClockWise(b)){b=b.reverse();for(let K=0,nt=C.length;K<nt;K++){let I=C[K];Ei.isClockWise(I)&&(C[K]=I.reverse())}}let k=Ei.triangulateShape(b,C),F=b;for(let K=0,nt=C.length;K<nt;K++){let I=C[K];b=b.concat(I)}function Y(K,nt,I){return nt||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(nt,I)}let G=b.length,H=k.length;function z(K,nt,I){let Tt,st,yt,ct=K.x-nt.x,Ct=K.y-nt.y,mt=I.x-K.x,A=I.y-K.y,w=ct*ct+Ct*Ct,V=ct*A-Ct*mt;if(Math.abs(V)>Number.EPSILON){let J=Math.sqrt(w),et=Math.sqrt(mt*mt+A*A),q=nt.x-Ct/J,At=nt.y+ct/J,ht=I.x-A/et,Mt=I.y+mt/et,te=((ht-q)*A-(Mt-At)*mt)/(ct*A-Ct*mt);Tt=q+ct*te-K.x,st=At+Ct*te-K.y;let at=Tt*Tt+st*st;if(at<=2)return new it(Tt,st);yt=Math.sqrt(at/2)}else{let J=!1;ct>Number.EPSILON?mt>Number.EPSILON&&(J=!0):ct<-Number.EPSILON?mt<-Number.EPSILON&&(J=!0):Math.sign(Ct)===Math.sign(A)&&(J=!0),J?(Tt=-Ct,st=ct,yt=Math.sqrt(w)):(Tt=ct,st=Ct,yt=Math.sqrt(w/2))}return new it(Tt/yt,st/yt)}let Q=[];for(let K=0,nt=F.length,I=nt-1,Tt=K+1;K<nt;K++,I++,Tt++)I===nt&&(I=0),Tt===nt&&(Tt=0),Q[K]=z(F[K],F[I],F[Tt]);let lt=[],_t,Nt=Q.concat();for(let K=0,nt=C.length;K<nt;K++){let I=C[K];_t=[];for(let Tt=0,st=I.length,yt=st-1,ct=Tt+1;Tt<st;Tt++,yt++,ct++)yt===st&&(yt=0),ct===st&&(ct=0),_t[Tt]=z(I[Tt],I[yt],I[ct]);lt.push(_t),Nt=Nt.concat(_t)}for(let K=0;K<m;K++){let nt=K/m,I=f*Math.cos(nt*Math.PI/2),Tt=g*Math.sin(nt*Math.PI/2)+_;for(let st=0,yt=F.length;st<yt;st++){let ct=Y(F[st],Q[st],Tt);ot(ct.x,ct.y,-I)}for(let st=0,yt=C.length;st<yt;st++){let ct=C[st];_t=lt[st];for(let Ct=0,mt=ct.length;Ct<mt;Ct++){let A=Y(ct[Ct],_t[Ct],Tt);ot(A.x,A.y,-I)}}}let Zt=g+_;for(let K=0;K<G;K++){let nt=d?Y(b[K],Nt[K],Zt):b[K];v?(P.copy(R.normals[0]).multiplyScalar(nt.x),T.copy(R.binormals[0]).multiplyScalar(nt.y),L.copy(S[0]).add(P).add(T),ot(L.x,L.y,L.z)):ot(nt.x,nt.y,0)}for(let K=1;K<=h;K++)for(let nt=0;nt<G;nt++){let I=d?Y(b[nt],Nt[nt],Zt):b[nt];v?(P.copy(R.normals[K]).multiplyScalar(I.x),T.copy(R.binormals[K]).multiplyScalar(I.y),L.copy(S[K]).add(P).add(T),ot(L.x,L.y,L.z)):ot(I.x,I.y,u/h*K)}for(let K=m-1;K>=0;K--){let nt=K/m,I=f*Math.cos(nt*Math.PI/2),Tt=g*Math.sin(nt*Math.PI/2)+_;for(let st=0,yt=F.length;st<yt;st++){let ct=Y(F[st],Q[st],Tt);ot(ct.x,ct.y,u+I)}for(let st=0,yt=C.length;st<yt;st++){let ct=C[st];_t=lt[st];for(let Ct=0,mt=ct.length;Ct<mt;Ct++){let A=Y(ct[Ct],_t[Ct],Tt);v?ot(A.x,A.y+S[h-1].y,S[h-1].x+I):ot(A.x,A.y,u+I)}}}Z(),rt();function Z(){let K=s.length/3;if(d){let nt=0,I=G*nt;for(let Tt=0;Tt<H;Tt++){let st=k[Tt];Rt(st[2]+I,st[1]+I,st[0]+I)}nt=h+m*2,I=G*nt;for(let Tt=0;Tt<H;Tt++){let st=k[Tt];Rt(st[0]+I,st[1]+I,st[2]+I)}}else{for(let nt=0;nt<H;nt++){let I=k[nt];Rt(I[2],I[1],I[0])}for(let nt=0;nt<H;nt++){let I=k[nt];Rt(I[0]+G*h,I[1]+G*h,I[2]+G*h)}}i.addGroup(K,s.length/3-K,0)}function rt(){let K=s.length/3,nt=0;bt(F,nt),nt+=F.length;for(let I=0,Tt=C.length;I<Tt;I++){let st=C[I];bt(st,nt),nt+=st.length}i.addGroup(K,s.length/3-K,1)}function bt(K,nt){let I=K.length;for(;--I>=0;){let Tt=I,st=I-1;st<0&&(st=K.length-1);for(let yt=0,ct=h+m*2;yt<ct;yt++){let Ct=G*yt,mt=G*(yt+1),A=nt+Tt+Ct,w=nt+st+Ct,V=nt+st+mt,J=nt+Tt+mt;Ot(A,w,V,J)}}}function ot(K,nt,I){l.push(K),l.push(nt),l.push(I)}function Rt(K,nt,I){Pt(K),Pt(nt),Pt(I);let Tt=s.length/3,st=y.generateTopUV(i,s,Tt-3,Tt-2,Tt-1);qt(st[0]),qt(st[1]),qt(st[2])}function Ot(K,nt,I,Tt){Pt(K),Pt(nt),Pt(Tt),Pt(nt),Pt(I),Pt(Tt);let st=s.length/3,yt=y.generateSideWallUV(i,s,st-6,st-3,st-2,st-1);qt(yt[0]),qt(yt[1]),qt(yt[3]),qt(yt[1]),qt(yt[2]),qt(yt[3])}function Pt(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function qt(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return pv(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ma[s.type]().fromJSON(s)),new n(i,t.options)}},fv={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new it(r,o),new it(a,l),new it(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new it(o,1-l),new it(c,1-u),new it(d,1-g),new it(_,1-p)]:[new it(a,1-l),new it(h,1-u),new it(f,1-g),new it(m,1-p)]}};function pv(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var xa=class n extends de{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new D,g=new it;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){let p=r+m/i*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){let m=_*(i+1);for(let p=0;p<i;p++){let y=p+m,S=y,v=y+i+1,R=y+i+2,T=y+1;a.push(S,v,T),a.push(v,R,T)}}this.setIndex(a),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Br=class n extends de{constructor(t=new di([new it(0,.5),new it(-.5,-.5),new it(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Xt(s,3)),this.setAttribute("normal",new Xt(r,3)),this.setAttribute("uv",new Xt(o,2));function c(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,g=d.holes;Ei.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let y=g[m];Ei.isClockWise(y)===!0&&(g[m]=y.reverse())}let _=Ei.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let y=g[m];f=f.concat(y)}for(let m=0,p=f.length;m<p;m++){let y=f[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,p=_.length;m<p;m++){let y=_[m],S=y[0]+u,v=y[1]+u,R=y[2]+u;i.push(S,v,R),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return mv(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function mv(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var wn=class n extends de{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new D,d=new D,f=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){let y=[],S=p/i,v=0;p===0&&o===0?v=.5/e:p===i&&l===Math.PI&&(v=-.5/e);for(let R=0;R<=e;R++){let T=R/e;u.x=-t*Math.cos(s+T*r)*Math.sin(o+S*a),u.y=t*Math.cos(o+S*a),u.z=t*Math.sin(s+T*r)*Math.sin(o+S*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(T+v,1-S),y.push(c++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<e;y++){let S=h[p][y+1],v=h[p][y],R=h[p+1][y],T=h[p+1][y+1];(p!==0||o>0)&&f.push(S,v,T),(p!==i-1||l<Math.PI)&&f.push(v,R,T)}this.setIndex(f),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var va=class n extends de{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new D,u=new D,d=new D;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let _=g/s*r,m=f/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,y=(s+1)*f+g;o.push(_,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(l,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ya=class n extends de{constructor(t=new fa(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new it,h=new D,u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(f,2));function _(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),y(),p()}function m(S){h=t.getPointAt(S/e,h);let v=o.normals[S],R=o.binormals[S];for(let T=0;T<=s;T++){let P=T/s*Math.PI*2,L=Math.sin(P),M=-Math.cos(P);l.x=M*v.x+L*R.x,l.y=M*v.y+L*R.y,l.z=M*v.z+L*R.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let S=1;S<=e;S++)for(let v=1;v<=s;v++){let R=(s+1)*(S-1)+(v-1),T=(s+1)*S+(v-1),P=(s+1)*S+v,L=(s+1)*(S-1)+v;g.push(R,T,L),g.push(T,P,L)}}function y(){for(let S=0;S<=e;S++)for(let v=0;v<=s;v++)c.x=S/e,c.y=v/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new ma[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Fn=class extends ui{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yd,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Or=class extends Un{static get type(){return"LineDashedMaterial"}constructor(t){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function Oo(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function gv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var zs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Vc=class extends zs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jh,endingEnd:jh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zh:r=t,a=2*e-i;break;case Jh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Zh:o=t,l=2*i-e;break;case Jh:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,y=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,S=(-1-f)*m+(1.5+f)*_+.5*g,v=f*m-f*_;for(let R=0;R!==a;++R)r[R]=p*o[h+R]+y*o[c+R]+S*o[l+R]+v*o[u+R];return r}},Gc=class extends zs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Wc=class extends zs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Bn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Oo(e,this.TimeBufferType),this.values=Oo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Oo(t.times,Array),values:Oo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Wc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Vc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Xo:e=this.InterpolantFactoryMethodDiscrete;break;case mc:e=this.InterpolantFactoryMethodLinear;break;case Za:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xo;case this.InterpolantFactoryMethodLinear:return mc;case this.InterpolantFactoryMethodSmooth:return Za}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&gv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Za,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=mc;var ji=class extends Bn{constructor(t,e,i){super(t,e,i)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Xo;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Xc=class extends Bn{};Xc.prototype.ValueTypeName="color";var qc=class extends Bn{};qc.prototype.ValueTypeName="number";var $c=class extends zs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Oe.slerpFlat(r,0,o,c-a,o,c,l);return r}},ba=class extends Bn{InterpolantFactoryMethodLinear(t){return new $c(this.times,this.values,this.getValueSize(),t)}};ba.prototype.ValueTypeName="quaternion";ba.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends Bn{constructor(t,e,i){super(t,e,i)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Xo;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Yc=class extends Bn{};Yc.prototype.ValueTypeName="vector";var jc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},_v=new jc,Zc=class{constructor(t){this.manager=t!==void 0?t:_v,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Zc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ma=class extends Le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Sa=class extends Ma{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Rl=new ae,id=new D,sd=new D,Jc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ar,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;id.setFromMatrixPosition(t.matrixWorld),e.position.copy(id),sd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(sd),e.updateMatrixWorld(),Rl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Rl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Kc=class extends Jc{constructor(){super(new Os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hs=class extends Ma{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new Kc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var uh="\\[\\]\\.:\\/",xv=new RegExp("["+uh+"]","g"),dh="[^"+uh+"]",vv="[^"+uh.replace("\\.","")+"]",yv=/((?:WC+[\/:])*)/.source.replace("WC",dh),bv=/(WCOD+)?/.source.replace("WCOD",vv),Mv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dh),Sv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dh),wv=new RegExp("^"+yv+bv+Mv+Sv+"$"),Ev=["material","materials","bones","map"],Qc=class{constructor(t,e,i){let s=i||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ae=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xv,"")}static parseTrackName(t){let e=wv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ev.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=Qc;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var By=new Float32Array(1);var rd=new ae,wa=class{constructor(t,e,i=0,s=1/0){this.ray=new Wi(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Tr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return rd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rd),this}intersectObject(t,e=!0,i=[]){return th(t,this,i,e),i.sort(od),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)th(t[s],this,i,e);return i.sort(od),i}};function od(n,t){return n.distance-t.distance}function th(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)th(r[o],t,e,!0)}}var kr=class{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Ve(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ea=class extends Cr{constructor(t=10,e=10,i=4473924,s=8947848){i=new Wt(i),s=new Wt(s);let r=e/2,o=t/e,a=t/2,l=[],c=[];for(let d=0,f=0,g=-a;d<=e;d++,g+=o){l.push(-a,0,g,a,0,g),l.push(g,0,-a,g,0,a);let _=d===r?i:s;_.toArray(c,f),f+=3,_.toArray(c,f),f+=3,_.toArray(c,f),f+=3,_.toArray(c,f),f+=3}let h=new de;h.setAttribute("position",new Xt(l,3)),h.setAttribute("color",new Xt(c,3));let u=new Un({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var ad=new D,ko,Cl,Vs=class extends Le{constructor(t=new D(0,0,1),e=new D(0,0,0),i=1,s=16776960,r=i*.2,o=r*.2){super(),this.type="ArrowHelper",ko===void 0&&(ko=new de,ko.setAttribute("position",new Xt([0,0,0,0,1,0],3)),Cl=new Dr(0,.5,1,5,1),Cl.translate(0,-.5,0)),this.position.copy(e),this.line=new Nn(ko,new Un({color:s,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new ne(Cl,new Mn({color:s,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(i,r,o)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{ad.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(ad,e)}}setLength(t,e=t*.2,i=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(i,e,i),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}};var Ta=class extends li{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var qn={upperArm:.186,forearm:.146,hand:.108,thigh:.245,shank:.246,footLen:.152,ankleH:.039,trunk:.288,shoulderW:.259,pelvisW:.191},xn={head:.081,thorax:.216,abdomen:.139,pelvis:.142,upperArm:.028,forearm:.016,hand:.006,thigh:.1,shank:.0465,foot:.0145};function Gr(n=180,t=80){let e=n/100;return{height:n,weight:t,upperArm:+(qn.upperArm*e*100).toFixed(1),forearm:+(qn.forearm*e*100).toFixed(1),thigh:+(qn.thigh*e*100).toFixed(1),shank:+(qn.shank*e*100).toFixed(1),trunk:+(qn.trunk*e*100).toFixed(1),shoulderW:+(qn.shoulderW*e*100).toFixed(1),pelvisW:+(qn.pelvisW*e*100).toFixed(1)}}function Nd(n){let t=n.height/100,e=n.trunk/100,i={H:t,mass:n.weight,Lu:n.upperArm/100,Lf:n.forearm/100,Lh:qn.hand*t,L1:n.thigh/100,L2:n.shank/100,footLen:qn.footLen*t+.02,ankleH:qn.ankleH*t+.015,sw:n.shoulderW/100,pw:n.pelvisW/100,trunk:e};i.hjc=.52*i.pw,i.pelvisToL5=.19*e,i.Ll=.31*e,i.Lth=e-i.pelvisToL5-i.Ll,i.Ln=.05*t,i.headR=.06*t,i.ghHalf=i.sw/2-.035,i.heel=.18*i.footLen,i.mtp=.72*i.footLen-i.heel,i.toe=i.footLen-i.heel;let s=n.weight/(t*t),r=80/(1.8*1.8);return i.girth=Math.sqrt(s/r)*(t/1.8),i.ballR=.0368,i}var fh={set:{tStart:-1150,tLift:-950,tMKH:-620,tHS:-500,legLift:1,label:"\u30BB\u30C3\u30C8\u30DD\u30B8\u30B7\u30E7\u30F3"},windup:{tStart:-2e3,tLift:-1050,tMKH:-650,tHS:-500,legLift:1.1,label:"\u30EF\u30A4\u30F3\u30C9\u30A2\u30C3\u30D7"},quick:{tStart:-700,tLift:-600,tMKH:-430,tHS:-380,legLift:.45,label:"\u30AF\u30A4\u30C3\u30AF\u30E2\u30FC\u30B7\u30E7\u30F3"}},La={over:{latBR:33,abdBR:100,fwdBR:36,hzBR:8,pronBR:10,label:"\u30AA\u30FC\u30D0\u30FC\u30CF\u30F3\u30C9"},tq:{latBR:22,abdBR:100,fwdBR:32,hzBR:8,pronBR:15,label:"\u30B9\u30EA\u30FC\u30AF\u30A9\u30FC\u30BF\u30FC"},side:{latBR:0,abdBR:100,fwdBR:24,hzBR:10,pronBR:25,label:"\u30B5\u30A4\u30C9\u30CF\u30F3\u30C9"},under:{latBR:-26,abdBR:108,fwdBR:50,hzBR:14,pronBR:35,label:"\u30A2\u30F3\u30C0\u30FC\u30CF\u30F3\u30C9"}};function Ia(){return{hand:"R",style:"set",slot:"over",env:"mound",body:Gr(180,80),...Tv(fh.set,["tStart","tLift","tMKH","tHS","legLift"]),tPS:-150,tPP:28,pelvisVp:650,tTS:0,tTP:52,trunkVp:1150,tMER:115,tBR:145,irVp:6800,irFall:10,tES:92,tEP:141,elbowVp:2700,tKE:35,followMs:600,strideRatio:83,strideLateral:8,footAngle:15,pivotSink:30,kneeFC:48,kneeBR:38,pelvisShift:0,pelvisCoil:-10,trunkCoil:-18,pelvisFinal:110,trunkFinal:128,fwdFC:0,latFC:-6,fwdBR:36,latBR:33,takeback:1,armCircle:1,abdFC:90,erFC:50,elbowFC:95,hzFC:-20,MER:175,abdBR:100,hzBR:8,pronBR:10,elbowEnd:18,releaseFwd:0,gloveTuck:1,grf:{pivotVert:1,pivotAP:.35,strideVert:1.5,strideBrake:.72,strideML:.15,scale:.35},edits:[],linkTiming:!0}}function Tv(n,t){let e={};for(let i of t)e[i]=n[i];return e}var Fd=[["MER","\u80A9\u95A2\u7BC0\u6700\u5927\u5916\u65CB\u89D2\u5EA6","deg","\u2461","Dillman et al. 1993\uFF08\u30A8\u30EA\u30FC\u30C8\u6295\u624B29\u540D\u3067\u7D04175\xB0\uFF09"],["irVp","\u80A9\u95A2\u7BC0\u5185\u65CB\u30D4\u30FC\u30AF\u89D2\u901F\u5EA6","deg/s","\u2461","Dillman et al. 1993\uFF08\u7D047000\xB0/s\uFF09"],["tMER","MER\u6642\u523B\uFF08BR\u524D\u7D0430ms\uFF09","ms","\u2461","Dillman et al. 1993\uFF08\u30EA\u30EA\u30FC\u30B9\u7D0430ms\u524D\u304B\u3089\u7D0480\xB0\u5185\u65CB\uFF09"],["grf.pivotAP","\u8EF8\u811A\u306E\u6295\u7403\u65B9\u5411\u305B\u3093\u65AD\u529B","BW","\u2461","MacWilliams et al. 1998\uFF080.35 BW\uFF09"],["grf.strideBrake","\u8E0F\u307F\u8FBC\u307F\u811A\u306E\u5236\u52D5\u529B","BW","\u2461","MacWilliams et al. 1998\uFF080.72 BW\uFF09"],["grf.strideVert","\u8E0F\u307F\u8FBC\u307F\u811A\u306E\u925B\u76F4\u529B\u30D4\u30FC\u30AF","BW","\u2464","\u4EEE\u5B9A\u5024\u3002Guido & Werner 2012\u306F\u7D042.0 BW\u3092\u5831\u544A\uFF08\u5225\u6A19\u672C\u306E\u305F\u3081\u6DF7\u5728\u3055\u305B\u306A\u3044\uFF09"],["strideRatio","\u30B9\u30C6\u30C3\u30D7\u9577\u8EAB\u9577\u6BD4","%","\u2464","\u6587\u732E\u3067\u5831\u544A\u3055\u308C\u308B80\u301C85%\u524D\u5F8C\u3092\u53C2\u8003\u306B\u8A2D\u5B9A"],["kneeFC","\u63A5\u5730\u6642\u8E0F\u307F\u8FBC\u307F\u811A\u819D\u5C48\u66F2","deg","\u2464","\u6587\u732E\u306E\u5831\u544A\u7BC4\u56F2\u3092\u53C2\u8003\u306B\u8A2D\u5B9A"],["kneeBR","\u30EA\u30EA\u30FC\u30B9\u6642\u8E0F\u307F\u8FBC\u307F\u811A\u819D\u5C48\u66F2","deg","\u2464","\u540C\u4E0A"],["pelvisVp","\u9AA8\u76E4\u6700\u5927\u56DE\u65CB\u89D2\u901F\u5EA6","deg/s","\u2464","\u540C\u4E0A"],["trunkVp","\u80F8\u90ED\u6700\u5927\u56DE\u65CB\u89D2\u901F\u5EA6","deg/s","\u2464","\u540C\u4E0A"],["elbowVp","\u8098\u6700\u5927\u4F38\u5C55\u89D2\u901F\u5EA6","deg/s","\u2464","\u540C\u4E0A"],["abdFC","\u63A5\u5730\u6642\u80A9\u5916\u8EE2","deg","\u2464","\u540C\u4E0A"],["erFC","\u63A5\u5730\u6642\u80A9\u5916\u65CB","deg","\u2464","\u540C\u4E0A"],["elbowFC","\u63A5\u5730\u6642\u8098\u5C48\u66F2","deg","\u2464","\u540C\u4E0A"],["fwdBR","\u30EA\u30EA\u30FC\u30B9\u6642\u4F53\u5E79\u524D\u50BE","deg","\u2464","\u540C\u4E0A"],["latBR","\u30EA\u30EA\u30FC\u30B9\u6642\u4F53\u5E79\u5074\u5C48\uFF08\u30B0\u30ED\u30FC\u30D6\u5074\uFF09","deg","\u2464","\u540C\u4E0A"],["body.*","\u8EAB\u4F53\u5BF8\u6CD5\uFF08\u8EAB\u9577\u6BD4\uFF09","cm","\u2464","Drillis & Contini 1966 / Winter 2009 \u306E\u8EAB\u9577\u6BD4"]];var he=Math.PI/180,Re=180/Math.PI,fe=(n,t,e)=>Math.max(t,Math.min(e,n)),qs=(n,t,e)=>n+(t-n)*e,Bd=n=>(n=fe(n,0,1),n*n*(3-2*n));function Qi(n){let t=[...n].sort((c,h)=>c[0]-h[0]),e=[],i=[];for(let[c,h]of t){if(e.length&&Math.abs(c-e[e.length-1])<1e-9){i[i.length-1]=h;continue}e.push(c),i.push(h)}let s=e.length;if(s===0)return()=>0;if(s===1)return()=>i[0];let r=[],o=[];for(let c=0;c<s-1;c++)r[c]=e[c+1]-e[c],o[c]=(i[c+1]-i[c])/r[c];let a=new Array(s).fill(0);for(let c=1;c<s-1;c++)if(o[c-1]*o[c]<=0)a[c]=0;else{let h=2*r[c]+r[c-1],u=r[c]+2*r[c-1];a[c]=(h+u)/(h/o[c-1]+u/o[c])}let l=c=>{if(c<=e[0])return i[0];if(c>=e[s-1])return i[s-1];let h=0,u=s-1;for(;u-h>1;){let m=h+u>>1;e[m]>c?u=m:h=m}let d=r[h],f=(c-e[h])/d,g=f*f,_=g*f;return(2*_-3*g+1)*i[h]+(_-2*g+f)*d*a[h]+(-2*_+3*g)*i[h+1]+(_-g)*d*a[h+1]};return l.keys=e.map((c,h)=>[c,i[h]]),l}function $s(n,t,e,i){let s=e/1e3,r=i<0?-1:1;i=Math.abs(i);let o=Math.max(2,t-n),a=2*i/s-o,l=null;a<4&&(a=4,s=2*i/(o+a),l="peak");let c=t+a,h=s*o/2,u=d=>{let f;if(d<=n)f=0;else if(d<t){let g=(d-n)/o;f=s*o*(g/2-Math.sin(Math.PI*g)/(2*Math.PI))}else if(d<c){let g=(d-t)/a;f=h+s*a*(g/2+Math.sin(Math.PI*g)/(2*Math.PI))}else f=i;return r*f};return u.te=c,u.tp=n+o,u.vp=s*1e3,u.warn=l,u}var ph=n=>Math.abs(n)>=1?0:Math.cos(Math.PI*n/2)**2;var Bt=(n,t=1)=>Number.isFinite(n)?n.toFixed(t):"\u2014";var jt=D,Da=Oe,js=-.254,ts=18.44,Av=new jt(0,1,0);function Zs(n,t){let e=n<=.1524?0:-(n-.1524)/12,i=fe(n,-.61,.1524),s=fe(t,-.76,.76),r=Math.hypot(n<.1524?n-i:0,t-s);return e=Math.min(e,js*Bd(r/1.9)),Math.max(js,e)}var Rv=()=>0,kd=n=>n==="mound"?Zs:Rv,zd=n=>n==="mound"?js:0,gh=(n,t,e,i)=>new Da().setFromAxisAngle(new jt(n,t,e),i*he),Ys=n=>gh(1,0,0,n),On=n=>gh(0,1,0,n),Wr=n=>gh(0,0,1,n),Ua=(n,t,e)=>new Da().setFromEuler(new Ke(n*he,t*he,e*he,"YZX")),Ce=(n,t,e)=>e.clone().applyQuaternion(t).add(n);function mh(n,t){let e=n.clone().normalize(),i=t.clone().sub(e.clone().multiplyScalar(t.dot(e)));i.lengthSq()<1e-10&&i.set(0,0,1).sub(e.clone().multiplyScalar(e.z)),i.normalize();let s=new jt().crossVectors(e,i);return new Da().setFromRotationMatrix(new ae().makeBasis(s,e,i))}function Xr(n,t,e,i,s){let r=n[t+".x"](e),o=n[t+".z"](e),a=Math.max(0,n[t+".hy"](e)),l=n[t+".yaw"](e),c=n[t+".pitch"](e),h=On(l),u=h.clone().multiply(Ys(c)),d=-i.ankleH,f=s(r,o),g=Ce(new jt(r,f,o),h,new jt(0,0,i.mtp)),_=Ce(g,u,new jt(0,-d,-i.mtp));_.y+=a;let m=a<.02?fe(c,0,65):fe(c*.35,-10,30),p=u.clone().multiply(Ys(-m)),y=()=>{let R=Ce(_,u,new jt(0,d,-i.heel)),T=Ce(_,u,new jt(0,d,i.mtp)),P=Ce(_,u,new jt(0,d*.45,i.mtp)),L=Ce(P,p,new jt(0,d*.55,i.toe-i.mtp));return{heel:R,mtp:T,mtpJ:P,toe:L}},S=y(),v=0;for(let R of["heel","mtp","toe"])v=Math.max(v,s(S[R].x,S[R].z)-S[R].y);return v>0&&(_.y+=v,S=y()),{ankle:_,q:u,toeQ:p,yaw:l,pitch:c,hy:a,contact:a<=.002,...S}}function Od(n,t,e,i,s){let r=t.clone().sub(n),o=r.length(),a=e+i-1e-5,l=Math.abs(e-i)+1e-4,c=o;o=fe(o,l,a);let h=r.normalize(),u=fe((e*e+o*o-i*i)/(2*e*o),-1,1),d=s.clone().sub(h.clone().multiplyScalar(s.dot(h)));d.lengthSq()<1e-10&&d.set(0,0,1),d.normalize();let f=n.clone().add(h.clone().multiplyScalar(e*u)).add(d.multiplyScalar(e*Math.sqrt(1-u*u))),g=n.clone().add(h.clone().multiplyScalar(o));return{M:f,W:g,over:c>a+1e-6?c-a:0}}var Hd=(n,t)=>Math.sqrt(n.L1**2+n.L2**2+2*n.L1*n.L2*Math.cos(t*he));function Cv(n,t,e,i){return n==="R"?On(t).multiply(Wr(-e)).multiply(On(-i)):On(-t).multiply(Wr(e)).multiply(On(i))}function un(n,t){let{A:e,C:i}=n,s=n.gfn,r={t,seg:{},j:{},flag:{}},o=(H,z,Q)=>{r.seg[H]={p:z.clone(),q:Q.clone()}},a=r.j,l=new jt(i["pelvis.x"](t),i["pelvis.y"](t),i["pelvis.z"](t)),c=Ua(i["pelvis.tilt"](t),i["pelvis.open"](t),i["pelvis.obl"](t));o("pelvis",l,c),a.pelvis=l.clone(),a.hipL=Ce(l,c,new jt(e.hjc/2,0,0)),a.hipR=Ce(l,c,new jt(-e.hjc/2,0,0));let h=Ce(l,c,new jt(0,e.pelvisToL5,-.02)),u=i["trunk.fwd"](t),d=i["trunk.lat"](t),f=i["trunk.open"](t),g=new jt(Math.tan(fe(u,-80,80)*he),1,-Math.tan(fe(d,-80,80)*he)).normalize(),_=new Da().setFromUnitVectors(Av,g).multiply(On(f)),m=c.clone().slerp(_,.5),p=Ce(h,m,new jt(0,e.Ll,0));o("lumbar",h,m),o("thorax",p,_),a.L5=h,a.T12=p;let y=Ce(p,_,new jt(0,e.Lth+.03,-.035));a.C7=y;let S=new jt(ts,n.field+.8,0),v=y.clone().add(new jt(0,.15,0)),R=S.clone().sub(v).normalize().applyQuaternion(_.clone().invert()),T=fe(Math.atan2(R.x,R.z)/he,-85,85),P=fe(Math.asin(fe(-R.y,-1,1))/he+0,-35,40),L=_.clone().multiply(On(T)).multiply(Ys(P)),M=_.clone().slerp(L,.5),b=Ce(y,M,new jt(0,e.Ln,0));o("neck",y,M),o("head",b,L),a.head=Ce(b,L,new jt(0,e.headR*.95,.01));let C=i["hands.w"](t);for(let H of["R","L"]){let z=H==="R"?-1:1,Q=H==="R"?"rArm":"lArm",lt=i[Q+".scapPro"](t),_t=i[Q+".scapUp"](t),Nt=i[Q+".scapTilt"](t),Zt=Ce(p,_,new jt(z*.02,e.Lth-.025,.05)),Z=On(-z*lt).multiply(Wr(z*_t*.3)),rt=Ce(Zt,_.clone().multiply(Z),new jt(z*(e.ghHalf-.02),-.005,-.06));o("scap"+H,rt,_.clone().multiply(On(-z*lt)).multiply(Wr(z*_t)).multiply(Ys(-Nt))),a["sh"+H]=rt;let bt=_.clone().multiply(Cv(H,i[Q+".hz"](t),i[Q+".abd"](t),i[Q+".er"](t))),ot=i[Q+".elbow"](t);if(C>.001){let Tt=new jt(i["hands.tx"](t),i["hands.ty"](t),i["hands.tz"](t)),st=H==="R"?new jt(-.03,-.01,-.025):new jt(.05,-.025,.005),yt=Ce(p,_,Tt.add(st)),ct=new jt(z*.8,-1,-.35).applyQuaternion(_),Ct=Od(rt,yt,e.Lu,e.Lf,ct),mt=mh(rt.clone().sub(Ct.M),Ct.W.clone().sub(Ct.M)),A=180-rt.clone().sub(Ct.M).angleTo(Ct.W.clone().sub(Ct.M))/he;bt=bt.slerp(mt,C),ot=ot+(A-ot)*C}let Rt=Ce(rt,bt,new jt(0,-e.Lu,0)),Ot=i[Q+".pron"](t),Pt=i[Q+".wflex"](t),qt=i[Q+".wdev"](t),K=bt.clone().multiply(Ys(-ot)).multiply(On(-z*(Ot+90))),nt=Ce(Rt,K,new jt(0,-e.Lf,0)),I=K.clone().multiply(Ys(-Pt)).multiply(Wr(z*qt));o("hum"+H,rt,bt),o("fa"+H,Rt,K),o("hand"+H,nt,I),a["el"+H]=Rt,a["wr"+H]=nt,a["hand"+H]=Ce(nt,I,new jt(0,-.3*e.Lh,0)),r["grip"+H]=i[Q+".grip"]?i[Q+".grip"](t):1}let O=new jt(0,-.52*e.Lh,.038);if(a.ballInHand=Ce(a.wrR,r.seg.handR.q,O),n.release&&t>n.tBR){let H=(t-n.tBR)/1e3,z=n.release;a.ball=z.p.clone().add(z.v.clone().multiplyScalar(H)).add(new jt(0,-4.905*H*H,0)),a.ball.y<n.field+e.ballR&&(a.ball.y=n.field+e.ballR),r.flag.released=!0}else a.ball=a.ballInHand.clone();a.glove=Ce(a.wrL,r.seg.handL.q,new jt(0,-.075,.035));let k={R:"piv",L:"str"};for(let H of["R","L"]){let z=Xr(i,k[H],t,e,s),Q=a["hip"+H],lt=z.ankle.clone(),_t=e.L1+e.L2-2e-4,Nt=0,Zt=lt.clone().sub(Q);if(Zt.length()>_t){let qt=new jt;if(H==="R"){let nt=new jt(Q.x-lt.x,0,Q.z-lt.z),I=nt.length(),Tt=lt.y-Q.y,st=Math.hypot(Zt.x,Zt.z),yt=Math.sqrt(Math.max(0,_t*_t-Tt*Tt));I>1e-6&&(Nt=Math.max(0,st-yt),qt.add(nt.divideScalar(I).multiplyScalar(Nt)))}let K=lt.clone().add(qt).sub(Q);if(K.length()>_t){let nt=K.length()-_t;qt.add(K.normalize().multiplyScalar(-nt)),Nt+=nt}lt.add(qt);for(let nt of["heel","mtp","mtpJ","toe"])z[nt].add(qt)}r.flag["drag"+H]=Nt;let Z=i[k[H]+".swivel"](t),rt=new jt(0,0,1).applyQuaternion(On(z.yaw)),ot=new jt(0,0,1).applyQuaternion(c).multiplyScalar(.55).add(rt.multiplyScalar(.45)).add(new jt(0,.15,0)).normalize(),Rt=lt.clone().sub(Q).normalize();ot.applyAxisAngle(Rt,(H==="R"?-1:1)*Z*he);let Ot=Od(Q,lt,e.L1,e.L2,ot),Pt=Ot.M;o("thigh"+H,Q,mh(Q.clone().sub(Pt),ot)),o("shank"+H,Pt,mh(Pt.clone().sub(lt),ot)),o("foot"+H,lt,z.q),o("toe"+H,z.mtpJ,z.toeQ),a["knee"+H]=Pt,a["ankle"+H]=lt,a["heel"+H]=z.heel,a["mtp"+H]=z.mtp,a["toe"+H]=z.toe,r.flag["contact"+H]=z.contact,r.flag["over"+H]=Ot.over}let F=n.massTable,Y=new jt,G=(H,z)=>Y.add(z.clone().multiplyScalar(H));G(F.head,a.head),G(F.thorax,Ce(p,_,new jt(0,.5*e.Lth,0))),G(F.abdomen,Ce(h,m,new jt(0,.5*e.Ll,0))),G(F.pelvis,Ce(l,c,new jt(0,.03,0)));for(let H of["R","L"])G(F.upperArm,a["sh"+H].clone().lerp(a["el"+H],.436)),G(F.forearm,a["el"+H].clone().lerp(a["wr"+H],.43)),G(F.hand,a["hand"+H]),G(F.thigh,a["hip"+H].clone().lerp(a["knee"+H],.433)),G(F.shank,a["knee"+H].clone().lerp(a["ankle"+H],.433)),G(F.foot,a["heel"+H].clone().lerp(a["toe"+H],.45).add(new jt(0,e.ankleH*.5,0)));return a.com=Y.divideScalar(F.total),r}var qr=D,Vt=n=>Qi(n.filter(t=>Number.isFinite(t[0])&&Number.isFinite(t[1])));function Vd(n,t=null){let e=Nd(n.body),i=kd(n.env),s=zd(n.env),r=[],o=e.H,a=n.tStart,l=n.tLift,c=n.tMKH,h=n.tHS,u=n.tBR,d=n.tMER,f=u+n.followMs,g=h+.38*(0-h),_=h+.72*(0-h),m=n.style==="windup",p=n.style==="quick",y={},S=.05,v=0,R=n.strideRatio/100*o,T=n.strideLateral/100,P=S+Math.sqrt(Math.max(.01,R*R-T*T)),L=v+T,M=90-n.footAngle,b=u+Math.min(450,n.followMs*.75),C=P-.05,O=L-.55;y["piv.x"]=Vt([[a,m?-.03:S],[a+(m?380:0),S],[n.tFC??0,S],[40,S],[u,S+.28],[u+60,S+.42],[u+220,qs(S,C,.6)],[b,C],[f,C]]),y["piv.z"]=Vt([[a,v],[40,v],[u,v-.03],[u+220,qs(v,O,.6)],[b,O],[f,O]]),y["piv.hy"]=Vt(m?[[a,0],[a+120,0],[a+230,.035],[a+360,0],[u+40,0],[u+230,.28],[b-60,.03],[b,0],[f,0]]:[[a,0],[u+40,0],[u+230,.28],[b-60,.03],[b,0],[f,0]]),y["piv.yaw"]=Vt([[a,m?90:0],[a+(m?360:0),0],[-40,0],[0,15],[u,65],[u+200,95],[b,100],[f,100]]),y["piv.pitch"]=Vt([[a,0],[-90,0],[0,28],[60,50],[u,62],[u+150,35],[b-30,5],[b,0],[f,0]]),y["piv.swivel"]=Vt([[a,0],[f,0]]);let k=.4*n.legLift*(o/1.8),F=m?0:.5,Y=m?-.27:0,G=m?90:0,H=[];H.push({t:a,x:F,z:Y,hy:0,yaw:G,p:0}),m&&(H.push({t:a+160,x:-.15,z:-.24,hy:.06,yaw:70,p:10}),H.push({t:a+330,x:-.32,z:-.2,hy:0,yaw:45,p:20})),H.push({t:l,x:m?-.32:F,z:m?-.2:Y,hy:0,yaw:m?45:G,p:m?20:0}),H.push({t:c,x:p?.36:.16,z:.12,hy:k,yaw:18,p:35*Math.min(1,n.legLift)}),H.push({t:c*.5,x:p?.6:.48,z:.1,hy:k*.72,yaw:40,p:15}),H.push({t:-120,x:P-.28,z:L*.8,hy:.1,yaw:68,p:-4}),H.push({t:-30,x:P-.03,z:L,hy:.018,yaw:M,p:-8}),H.push({t:0,x:P,z:L,hy:0,yaw:M,p:0}),H.push({t:f,x:P,z:L,hy:0,yaw:M,p:0}),y["str.x"]=Vt(H.map(dt=>[dt.t,dt.x])),y["str.z"]=Vt(H.map(dt=>[dt.t,dt.z])),y["str.hy"]=Vt(H.map(dt=>[dt.t,dt.hy])),y["str.yaw"]=Vt(H.map(dt=>[dt.t,dt.yaw])),y["str.pitch"]=Vt(H.map(dt=>[dt.t,dt.p])),y["str.swivel"]=Vt([[a,0],[c,-8],[0,0],[f,0]]);let z=$s(n.tPS,n.tPP,n.pelvisVp,n.pelvisFinal-n.pelvisCoil);z.warn&&r.push("\u9AA8\u76E4\uFF1A\u6307\u5B9A\u306E\u30D4\u30FC\u30AF\u89D2\u901F\u5EA6\u30FB\u6642\u523B\u306E\u7D44\u307F\u5408\u308F\u305B\u3067\u306F\u56DE\u65CB\u91CF\u304C\u4E0D\u8DB3\u3059\u308B\u305F\u3081\u3001\u30D4\u30FC\u30AF\u89D2\u901F\u5EA6\u3092\u81EA\u52D5\u3067\u4E0B\u3052\u307E\u3057\u305F\u3002");let Q=Vt(m?[[a,90],[a+450,60],[a+800,0],[c,n.pelvisCoil],[n.tPS,n.pelvisCoil]]:[[a,0],[c,n.pelvisCoil],[n.tPS,n.pelvisCoil]]);y["pelvis.open"]=dt=>dt<n.tPS?Q(dt):n.pelvisCoil+z(dt);let lt=$s(n.tTS,n.tTP,n.trunkVp,n.trunkFinal-n.trunkCoil);lt.warn&&r.push("\u80F8\u90ED\uFF1A\u6307\u5B9A\u306E\u30D4\u30FC\u30AF\u89D2\u901F\u5EA6\u30FB\u6642\u523B\u306E\u7D44\u307F\u5408\u308F\u305B\u3067\u306F\u56DE\u65CB\u91CF\u304C\u4E0D\u8DB3\u3059\u308B\u305F\u3081\u3001\u30D4\u30FC\u30AF\u89D2\u901F\u5EA6\u3092\u81EA\u52D5\u3067\u4E0B\u3052\u307E\u3057\u305F\u3002");let _t=Vt(m?[[a,90],[a+450,60],[a+800,0],[c,n.trunkCoil],[n.tTS,n.trunkCoil]]:[[a,0],[c,n.trunkCoil],[n.tTS,n.trunkCoil]]);y["trunk.open"]=dt=>dt<n.tTS?_t(dt):n.trunkCoil+lt(dt),y["pelvis.tilt"]=Vt([[a,8],[c,6],[0,12],[u,22],[f,30]]),y["pelvis.obl"]=Vt([[a,0],[c,5],[0,-2],[u,6],[f,4]]);let Nt=n.fwdBR+n.releaseFwd*.25;y["trunk.fwd"]=Vt([[a,4],[c,-3],[c*.4,-4],[0,n.fwdFC],[d,(n.fwdFC+Nt)/2+4],[u,Nt],[u+90,Nt+12],[f,Nt+16]]),y["trunk.lat"]=Vt([[a,0],[c,1],[0,n.latFC],[d,n.latBR*.75],[u,n.latBR],[u+100,n.latBR*.8],[f,n.latBR*.45]]);let Zt=n.takeback,Z=n.armCircle;y["rArm.abd"]=Vt([[a,25],[h,30],[g,45+10*Zt],[_,80],[0,n.abdFC],[d,n.abdBR],[u,n.abdBR],[u+60,n.abdBR+2],[f,62]]),y["rArm.hz"]=Vt([[a,50],[h,32],[g,-30*Zt],[_,-38*Zt],[0,n.hzFC],[d,0],[u,n.hzBR],[u+60,32],[f,82]]);let rt=Vt([[a,45],[h,25],[g,-20*Zt],[_,10],[0,n.erFC],[d-50,n.erFC+.62*(n.MER-n.erFC)],[d,n.MER],[d+30,n.MER-30]]),bt=Math.max(5,u+5-d),ot=n.irVp/1e3*(bt+n.irFall)/2,Rt=$s(d,d+bt,n.irVp,ot),Ot=$s(d+20,u+15,600,12),Pt=Math.max(Rt.te,Ot.te),qt=n.MER-ot-12,K=Vt([[Pt-12,qt+6],[Pt,qt],[f,30]]);y["rArm.er"]=dt=>dt<=d?rt(dt):dt<=Pt?n.MER-Rt(dt)-Ot(dt):K(dt);let nt=n.elbowFC,I=Vt([[a,100],[h,85],[g,25+(1-Z)*40],[_,70],[0,nt],[n.tES,nt+4],[n.tES+20,nt]]),Tt=nt+4,st=$s(n.tES,n.tEP,n.elbowVp,Tt-n.elbowEnd);st.warn&&r.push("\u8098\uFF1A\u6307\u5B9A\u306E\u30D4\u30FC\u30AF\u89D2\u901F\u5EA6\u3068\u30BF\u30A4\u30DF\u30F3\u30B0\u3067\u306F\u4F38\u5C55\u91CF\u304C\u4E0D\u8DB3\u3059\u308B\u305F\u3081\u3001\u30D4\u30FC\u30AF\u89D2\u901F\u5EA6\u3092\u81EA\u52D5\u3067\u4E0B\u3052\u307E\u3057\u305F\u3002");let yt=Vt([[st.te,n.elbowEnd],[st.te+15,n.elbowEnd+.5],[f,35]]);y["rArm.elbow"]=dt=>dt<=n.tES?I(dt):dt<=st.te?Tt-st(dt):yt(dt),y["rArm.pron"]=Vt([[a,0],[h,10],[g,60*Zt],[_,20],[0,-10],[d,-15],[u,n.pronBR],[u+60,65],[f,55]]),y["rArm.wflex"]=Vt([[a,0],[g,10],[0,-20],[d,-45],[u,0],[u+40,22],[f,20]]),y["rArm.wdev"]=Vt([[a,0],[d,-5],[u,5],[f,0]]),y["rArm.scapPro"]=Vt([[a,5],[_,-15],[0,-20],[d,-14],[u,6],[u+80,20],[f,15]]),y["rArm.scapUp"]=Vt([[a,5],[_,25],[0,30],[d,40],[u,45],[f,20]]),y["rArm.scapTilt"]=Vt([[a,0],[d,-10],[u,0],[f,5]]),y["rArm.grip"]=Vt([[a,1],[u,1],[u+45,.25],[f,.3]]);let ct=n.gloveTuck;y["lArm.abd"]=Vt([[a,25],[h,35],[g,70],[_,85],[0,85],[d,72],[u,60],[f,42]]),y["lArm.hz"]=Vt([[a,50],[h,30],[g,6],[_,0],[0,4],[d,22+8*ct],[u,30+25*ct],[f,40+25*ct]]),y["lArm.er"]=Vt([[a,30],[g,-30],[0,-40],[d,-15],[u,5],[f,15]]),y["lArm.elbow"]=Vt([[a,100],[h,80],[g,50],[0,45],[d,70+10*ct],[u,85+20*ct],[f,95+20*ct]]),y["lArm.pron"]=Vt([[a,0],[0,40],[u,0],[f,0]]),y["lArm.wflex"]=Vt([[a,0],[f,0]]),y["lArm.wdev"]=Vt([[a,0],[f,0]]),y["lArm.scapPro"]=Vt([[a,5],[0,12],[u,-12],[f,-8]]),y["lArm.scapUp"]=Vt([[a,5],[0,25],[u,15],[f,10]]),y["lArm.scapTilt"]=Vt([[a,0],[f,0]]);let Ct=.42*e.Lth,mt=.22;y["hands.w"]=Vt([[a,1],[h-30,1],[h+90,0],[f,0]]),y["hands.tx"]=Vt([[a,0],[f,0]]),y["hands.ty"]=Vt(m?[[a,Ct],[a+400,e.Lth+.32],[l+100,e.Lth+.3],[c-40,Ct],[f,Ct]]:[[a,Ct],[f,Ct]]),y["hands.tz"]=Vt(m?[[a,mt],[a+400,.17],[l+100,.17],[c-40,mt],[f,mt]]:[[a,mt],[f,mt]]);let A={A:e,C:y,gfn:i,field:s},w={R:"piv",L:"str"},V=(dt,le,oe,_e,De)=>{let Me=Ua(y["pelvis.tilt"](dt),y["pelvis.open"](dt),y["pelvis.obl"](dt)),Ue=new qr((_e==="L"?1:-1)*e.hjc/2,0,0).applyQuaternion(Me),fn=Xr(y,w[_e],dt,e,i),Ye=Math.hypot(le+Ue.x-fn.ankle.x,oe+Ue.z-fn.ankle.z),Jn=Hd(e,De);return Ye>=Jn?{y:fn.ankle.y-Ue.y+.05,ok:!1,back:null}:{y:fn.ankle.y-Ue.y+Math.sqrt(Jn*Jn-Ye*Ye),ok:!0}},J=(dt,le,oe,_e)=>{let De=Ua(y["pelvis.tilt"](dt),y["pelvis.open"](dt),y["pelvis.obl"](dt)),Me=new qr(-e.hjc/2,0,0).applyQuaternion(De),Ue=Xr(y,"piv",dt,e,i);return new qr(le+Me.x,oe+Me.y,_e+Me.z).distanceTo(Ue.ankle)},et=(dt,le,oe,_e)=>Math.min(V(dt,le,oe,"R",_e).y,V(dt,le,oe,"L",_e).y),q=[],At=(dt,le)=>Xr(y,w[dt],le,e,i).ankle,ht=At("R",a),Mt=At("L",a);{let dt=(ht.x+Mt.x)/2,le=(ht.z+Mt.z)/2;if(q.push([a,dt,et(a,dt,le,8),le]),m){let oe=(ht.x-.2)/2+.02;q.push([a+330,oe,et(a+330,oe,-.1,18),-.1]),q.push([l,ht.x-.04,et(l,ht.x-.04,-.03,16),-.03])}else q.push([l,ht.x+.1,et(l,ht.x+.1,0,9),0])}q.push([c,ht.x+.03,V(c,ht.x+.03,.02,"R",14).y,.02]);let te=c*.5,at=c*.2;q.push([te,ht.x+.24,V(te,ht.x+.24,.02,"R",n.pivotSink).y,.02]),q.push([at,ht.x+.5,V(at,ht.x+.5,L*.2,"R",n.pivotSink*.8).y,L*.2]);let Et=At("L",0),Ft=L*.4,Ht=n.pelvisShift/100,wt=.45,ie=!0,Gt=dt=>{let le=Et.x-dt-Ht,oe=V(0,le,Ft,"L",n.kneeFC);return{x:le,y:oe.y,ok:oe.ok,reach:J(0,le,oe.y,Ft)}},pe=.985*(e.L1+e.L2),U=Gt(wt);if(U.reach>pe){let dt=wt,le=.95;if(Gt(le).reach>pe)wt=le,ie=!1;else{for(let oe=0;oe<30;oe++){let _e=(dt+le)/2;Gt(_e).reach>pe?dt=_e:le=_e}wt=le}U=Gt(wt)}ie||r.push("\u30B9\u30C6\u30C3\u30D7\u9577\u306B\u5BFE\u3057\u3066\u8EF8\u811A\u304C\u5C4A\u304B\u306A\u3044\u305F\u3081\u3001\u63A5\u5730\u6642\u306B\u8EF8\u8DB3\u304C\u524D\u65B9\u3078\u5F15\u304D\u305A\u3089\u308C\u307E\u3059\uFF08\u5230\u9054\u4E0D\u53EF\u80FD\u306A\u59FF\u52E2\u306E\u8B66\u544A\uFF09\u3002"),U.ok||r.push("\u8E0F\u307F\u8FBC\u307F\u811A\uFF1A\u6307\u5B9A\u3057\u305F\u819D\u89D2\u5EA6\u3067\u306F\u9AA8\u76E4\u4F4D\u7F6E\u3092\u6C7A\u5B9A\u3067\u304D\u307E\u305B\u3093\u3002"),q.push([0,U.x,U.y,Ft]);let ft=Et.x-.3-Ht-n.releaseFwd/100,$=qs(U.x,ft,.35),tt=V(n.tKE,$,qs(Ft,L*.6,.35),"L",n.kneeFC+3);q.push([n.tKE,$,tt.y,qs(Ft,L*.6,.35)]);let vt=V(u,ft,L*.6,"L",n.kneeBR);vt.ok||r.push("\u30EA\u30EA\u30FC\u30B9\u6642\uFF1A\u6307\u5B9A\u3057\u305F\u819D\u89D2\u5EA6\u3068\u9AA8\u76E4\u4F4D\u7F6E\u306E\u7D44\u307F\u5408\u308F\u305B\u304C\u5230\u9054\u4E0D\u53EF\u80FD\u3067\u3059\u3002"),q.push([u,ft,vt.y,L*.6]);let xt=Et.x-.06,$t=L-.22;q.push([f,xt,V(f,xt,$t,"L",38).y,$t]),y["pelvis.x"]=Vt(q.map(dt=>[dt[0],dt[1]])),y["pelvis.y"]=Vt(q.map(dt=>[dt[0],dt[2]])),y["pelvis.z"]=Vt(q.map(dt=>[dt[0],dt[3]]));{let dt=[["trunk.fwd",0,n.fwdFC,"fwd"],["trunk.lat",0,n.latFC,"lat"],["trunk.fwd",u,Nt,"fwd"],["trunk.lat",u,n.latBR,"lat"]],le=dt.map(()=>0),oe={fwd:y["trunk.fwd"],lat:y["trunk.lat"]},_e=Me=>Ue=>{let fn=oe[Me](Ue);return dt.forEach((Ye,Jn)=>{Ye[3]===Me&&(fn+=le[Jn]*ph((Ue-Ye[1])/110))}),fn};y["trunk.fwd"]=_e("fwd"),y["trunk.lat"]=_e("lat");let De={A:e,C:y,gfn:i,field:s,tBR:u,massTable:{...xn,total:1}};for(let Me=0;Me<4;Me++)dt.forEach((Ue,fn)=>{let Ye=un(De,Ue[1]).j,Jn=Ye.hipR.clone().add(Ye.hipL).multiplyScalar(.5),E=Ye.shR.clone().add(Ye.shL).multiplyScalar(.5),N=E.sub(Jn),W=Ue[3]==="fwd"?Math.atan2(N.x,N.y)/he:Math.atan2(-N.z,N.y)/he;le[fn]+=Ue[2]-W})}if(t)for(let[dt,le]of Object.entries(t)){let oe=le.map(De=>De[0]),_e=le.map(De=>De[1]);y[dt]=De=>{if(De<=oe[0])return _e[0];if(De>=oe[oe.length-1])return _e[_e.length-1];let Me=0,Ue=oe.length-1;for(;Ue-Me>1;){let Ye=Me+Ue>>1;oe[Ye]>De?Ue=Ye:Me=Ye}let fn=(De-oe[Me])/(oe[Ue]-oe[Me]);return _e[Me]+(_e[Ue]-_e[Me])*fn}}let we={...y};for(let dt of Object.keys(y)){let le=(n.edits||[]).filter(_e=>_e.ch===dt);if(!le.length)continue;let oe=we[dt];y[dt]=_e=>{let De=oe(_e);for(let Me of le)De+=Me.d*ph((_e-Me.t)/Me.w);return De}}let He={...xn,total:0};He.total=xn.head+xn.thorax+xn.abdomen+xn.pelvis+2*(xn.upperArm+xn.forearm+xn.hand+xn.thigh+xn.shank+xn.foot);let re={P:n,A:e,C:y,base:we,gfn:i,field:s,env:n.env,tStart:a,tEnd:f,tBR:u,tFC:0,tMKHdef:c,tHSdef:h,warn:r,massTable:He,legs:w,sx:P,sz:L,pivX:S,pivZ:v,stride:R,lateral:T};re.release=null;let sn=un(re,u).j.ballInHand,vn=new qr(ts,s+.75,0),ir=38.9,oo=vn.distanceTo(sn),Tn=oo/ir,sr=vn.clone().sub(sn).add(new qr(0,4.905*Tn*Tn,0)).divideScalar(Tn);return re.release={p:sn,v:sr,speedAssumed:ir},re}function Gd(n,t,e,i,s,r,o,a=5){let l=n.edits.filter(m=>!(m.ch===t&&Math.abs(m.t-e)<1)),c=n.edits.find(m=>m.ch===t&&Math.abs(m.t-e)<1),h=c?c.d:0,u=m=>{n.edits=[...l,{ch:t,t:e,d:m,w:i}];let p=o();return s(un(p,e))-r},d=h+a,f=u(h),g=u(d);for(let m=0;m<12&&Math.abs(g)>.05;m++){let p=g-f;if(Math.abs(p)<1e-9)break;let y=d-g*(d-h)/p;y=fe(y,d-24*a,d+24*a),h=d,f=g,d=y,g=u(d)}let _=Math.abs(g)<.5;return _?n.edits=[...l,{ch:t,t:e,d,w:i}].filter(m=>Math.abs(m.d)>1e-6):(n.edits=c?[...l,c]:l,o()),_}var kn=D,$r=Oe,yh=new kn(0,1,0),Qe=2,Fa=1e3/Qe,_h=(n,t)=>n.angleTo(t)*Re,xh=n=>2*Math.atan2(n.y,n.w)*Re,Na=n=>((n+180)%360+360)%360-180,Wd=n=>{let t=new kn().crossVectors(yh,n);return Math.atan2(t.x,t.z)*Re};function Ks(n,t){let e=n.seg,i=n.j,s={},r=e.pelvis.q,o=e.thorax.q;s.pelvisOpen=Wd(i.hipR.clone().sub(i.hipL)),s.trunkOpen=Wd(new kn(-1,0,0).applyQuaternion(o)),s.sep=s.pelvisOpen-s.trunkOpen;let a=i.hipR.clone().add(i.hipL).multiplyScalar(.5),c=i.shR.clone().add(i.shL).multiplyScalar(.5).clone().sub(a);s.trunkFwd=Math.atan2(c.x,c.y)*Re,s.trunkLat=Math.atan2(-c.z,c.y)*Re;let h=new Ke().setFromQuaternion(r,"YZX");s.pelvisTilt=h.x*Re,s.pelvisObl=h.z*Re;let u=r.clone().invert().multiply(o);s.trunkRel=new Ke().setFromQuaternion(u,"YZX").y*Re;for(let g of["R","L"]){let _=g==="R"?-1:1,m=o.clone().invert().multiply(e["hum"+g].q),p=new kn(0,-1,0).applyQuaternion(m),y=Math.acos(fe(-p.y,-1,1))*Re,S=g==="R"?Math.atan2(p.z,-p.x)*Re:Math.atan2(p.z,p.x)*Re,R=(g==="R"?new $r().setFromAxisAngle(yh,S*he).multiply(new $r().setFromAxisAngle(new kn(0,0,1),-y*he)):new $r().setFromAxisAngle(yh,-S*he).multiply(new $r().setFromAxisAngle(new kn(0,0,1),y*he))).invert().multiply(m),T=Na(g==="R"?-xh(R):xh(R));T<-100&&(T+=360),s["abd"+g]=y,s["hz"+g]=S,s["er"+g]=T,s["shFlex"+g]=Math.asin(Math.max(-1,Math.min(1,p.clone().normalize().z)))*Re,s["elbow"+g]=_h(i["el"+g].clone().sub(i["sh"+g]),i["wr"+g].clone().sub(i["el"+g]));let P=new $r().setFromAxisAngle(new kn(1,0,0),-s["elbow"+g]*he),L=e["hum"+g].q.clone().multiply(P).invert().multiply(e["fa"+g].q),M=Na(xh(L));s["pron"+g]=Na(g==="R"?M-90:-M-90);let b=new Ke().setFromQuaternion(e["fa"+g].q.clone().invert().multiply(e["hand"+g].q),"XZY");s["wflex"+g]=-b.x*Re,s["wdev"+g]=_*b.z*Re;let C=new Ke().setFromQuaternion(r.clone().invert().multiply(e["thigh"+g].q),"XZY");s["hipFlex"+g]=-C.x*Re,s["hipAbd"+g]=(g==="R"?-1:1)*C.z*Re,s["hipRot"+g]=(g==="R"?1:-1)*C.y*Re,s["knee"+g]=_h(i["knee"+g].clone().sub(i["hip"+g]),i["ankle"+g].clone().sub(i["knee"+g]));let O=new kn(0,0,1).applyQuaternion(e["foot"+g].q);s["ankle"+g]=_h(i["ankle"+g].clone().sub(i["knee"+g]),O)-90,s["footDir"+g]=Math.atan2(O.z,O.x)*Re}let d=i.glove.clone().sub(e.thorax.p).applyQuaternion(o.clone().invert());s.gloveX=d.x*100,s.gloveY=d.y*100,s.gloveZ=d.z*100;let f=i.ballInHand.clone().sub(i.shR);return s.slot=Math.atan2(f.y,Math.abs(f.z))*Re,s.com=i.com.clone(),s.ankleDist=i.ankleL.clone().sub(i.ankleR).setY(0).length()*100,s}var Pv=n=>{for(let t=1;t<n.length;t++){let e=n[t]-n[t-1];for(;e>180;)n[t]-=360,e-=360;for(;e<-180;)n[t]+=360,e+=360}return n},vh=n=>n.map((t,e)=>{let i=n[Math.max(0,e-1)],s=n[Math.min(n.length-1,e+1)],r=(Math.min(n.length-1,e+1)-Math.max(0,e-1))*Qe;return(s-i)/r*1e3}),bh=[{id:"start",no:1,jp:"\u6295\u7403\u52D5\u4F5C\u958B\u59CB",en:"Start",ab:"Start"},{id:"mkh",no:2,jp:"\u8E0F\u307F\u8FBC\u307F\u811A\u306E\u819D\u6700\u5927\u6319\u4E0A",en:"Maximum Knee Height",ab:"MKH"},{id:"hs",no:3,jp:"\u4E21\u624B\u306E\u5206\u96E2",en:"Hand Separation",ab:"HS"},{id:"fc",no:4,jp:"\u8E0F\u307F\u8FBC\u307F\u811A\u63A5\u5730",en:"Foot Contact",ab:"FC"},{id:"ppv",no:5,jp:"\u9AA8\u76E4\u6700\u5927\u56DE\u65CB\u89D2\u901F\u5EA6",en:"Peak Pelvis Angular Velocity",ab:"PPV"},{id:"mhss",no:6,jp:"\u9AA8\u76E4\u3068\u80F8\u90ED\u306E\u6700\u5927\u56DE\u65CB\u89D2\u5EA6\u5DEE",en:"Maximum Hip-Shoulder Separation",ab:"MHSS"},{id:"ptv",no:7,jp:"\u4E0A\u80F4\u6700\u5927\u56DE\u65CB\u89D2\u901F\u5EA6",en:"Peak Upper Trunk Angular Velocity",ab:"PTV"},{id:"mer",no:8,jp:"\u6295\u7403\u5074\u80A9\u95A2\u7BC0\u6700\u5927\u5916\u65CB",en:"Maximum External Rotation",ab:"MER"},{id:"pev",no:9,jp:"\u8098\u95A2\u7BC0\u6700\u5927\u4F38\u5C55\u89D2\u901F\u5EA6",en:"Peak Elbow Extension Velocity",ab:"PEV"},{id:"br",no:10,jp:"\u30DC\u30FC\u30EB\u30EA\u30EA\u30FC\u30B9",en:"Ball Release",ab:"BR"},{id:"pirv",no:11,jp:"\u80A9\u95A2\u7BC0\u6700\u5927\u5185\u65CB\u89D2\u901F\u5EA6",en:"Peak Shoulder Internal Rotation Velocity",ab:"PIRV"},{id:"mir",no:12,jp:"\u6295\u7403\u5074\u80A9\u95A2\u7BC0\u6700\u5927\u5185\u65CB",en:"Maximum Internal Rotation",ab:"MIR"},{id:"ft",no:13,jp:"\u30D5\u30A9\u30ED\u30FC\u30B9\u30EB\u30FC\u7D42\u4E86",en:"Follow-through",ab:"FT"}],Js=[{id:"windup",jp:"\u30EF\u30A4\u30F3\u30C9\u30A2\u30C3\u30D7\u671F",en:"Wind-up Phase",from:"start",to:"mkh",color:"#8FA3BF"},{id:"stride",jp:"\u30B9\u30C8\u30E9\u30A4\u30C9\u671F",en:"Stride Phase",from:"mkh",to:"fc",color:"#4F7CAC"},{id:"cock",jp:"\u30A2\u30FC\u30E0\u30B3\u30C3\u30AD\u30F3\u30B0\u671F",en:"Arm Cocking Phase",from:"fc",to:"mer",color:"#E8C66A"},{id:"accel",jp:"\u30A2\u30FC\u30E0\u30A2\u30AF\u30BB\u30EC\u30EC\u30FC\u30B7\u30E7\u30F3\u671F",en:"Arm Acceleration Phase",from:"mer",to:"br",color:"#D9534F"},{id:"decel",jp:"\u30A2\u30FC\u30E0\u30C7\u30A3\u30BB\u30EC\u30EC\u30FC\u30B7\u30E7\u30F3\u671F",en:"Arm Deceleration Phase",from:"br",to:"mir",color:"#8E5BA8"},{id:"ft",jp:"\u30D5\u30A9\u30ED\u30FC\u30B9\u30EB\u30FC\u671F",en:"Follow-through Phase",from:"mir",to:"ft",color:"#3C9D8F"}];function Xd(n){let t=n.tStart,e=n.tEnd,i=Math.floor((e-t)/Qe)+1,s=new Float64Array(i),r=new Array(i),o=new Array(i);for(let M=0;M<i;M++){let b=t+M*Qe;s[M]=b,r[M]=un(n,b),o[M]=Ks(r[M],n)}let a={};for(let M of Object.keys(o[0]))typeof o[0][M]=="number"&&(a[M]=o.map(b=>b[M]));for(let M of["pelvisOpen","trunkOpen","erR","erL","hzR","hzL","pronR","pronL","footDirR","footDirL"])Pv(a[M]);a.sep=a.pelvisOpen.map((M,b)=>M-a.trunkOpen[b]);let l=M=>r.map((b,C)=>{let O=r[Math.max(0,C-1)].seg[M].q,F=r[Math.min(i-1,C+1)].seg[M].q.clone().multiply(O.clone().invert());F.w<0&&(F.x*=-1,F.y*=-1,F.z*=-1,F.w*=-1);let Y=Math.sqrt(F.x*F.x+F.y*F.y+F.z*F.z),G=2*Math.atan2(Y,F.w),H=Y>1e-12?new kn(F.x/Y,F.y/Y,F.z/Y):new kn,z=new kn(0,1,0).applyQuaternion(r[C].seg[M].q),Q=(Math.min(i-1,C+1)-Math.max(0,C-1))*Qe/1e3;return G*H.dot(z)/Q*Re}),c={pelvis:l("pelvis"),trunk:l("thorax"),ir:vh(a.erR).map(M=>-M),elbowExt:vh(a.elbowR).map(M=>-M)};c.knee=vh(a.kneeL).map(M=>-M);let h=M=>fe(Math.round((M-t)/Qe),0,i-1),u=(M,b,C,O=1)=>{let k=h(b),F=-1/0;for(let Y=h(b);Y<=h(C);Y++){let G=O*M[Y];G>F&&(F=G,k=Y)}return k},d={},f=n.tBR,g=r.map(M=>M.j.kneeL.y);d.start=t,d.fc=0,d.br=f,d.ft=e,d.mkh=s[u(g,t,-50)],d.hs=null;for(let M=h(n.tMKHdef-300);M<h(0);M++)if(r[M].j.ballInHand.distanceTo(r[M].j.glove)>.15){d.hs=s[M];break}d.hs===null&&(d.hs=n.tHSdef),d.ppv=s[u(c.pelvis,-250,f)],d.mhss=s[u(a.sep,-250,f)],d.ptv=s[u(c.trunk,-150,f+40)],d.mer=s[u(a.erR,0,f)],d.pev=s[u(c.elbowExt,0,f+30)],d.pirv=s[u(c.ir,d.mer,f+80)],d.mir=s[u(a.erR,f,Math.min(e,f+200),-1)];let _=bh.map(M=>({...M,t:d[M.id],detected:!["start","fc","br","ft"].includes(M.id)})),m={pelvis:{t:d.ppv,v:c.pelvis[h(d.ppv)]},trunk:{t:d.ptv,v:c.trunk[h(d.ptv)]},elbowExt:{t:d.pev,v:c.elbowExt[h(d.pev)]},ir:{t:d.pirv,v:c.ir[h(d.pirv)]}},p=r[h(0)],y=r[h(f)],S=r[0],v=r[h(d.mkh)].j.ankleR,R=p.j.ankleL,T={strideLen:(R.x-v.x)*100,strideLat:(R.z-v.z)*100};T.strideRatio=T.strideLen/(n.A.H*100)*100,T.strideDir=Math.atan2(T.strideLat,T.strideLen)*Re;let P=y.j.ballInHand;T.relHeight=(P.y-n.field)*100,T.relSide=P.z*100,T.extension=P.x*100,T.slot=o[h(f)].slot,T.handSpeed=(()=>{let M=r[h(f)-1].j.ballInHand,b=r[h(f)+1].j.ballInHand;return M.distanceTo(b)/(2*Qe/1e3)})();let L={M:n,n:i,t0:t,t1:e,times:s,poses:r,meas:o,series:a,vel:c,events:_,ev:d,peaks:m,stat:T,idx:h};return L.qc=Lv(L),L}function qd(n,t){let e=n.ev;for(let i of Js)if(t>=e[i.from]&&t<e[i.to])return i;return t>=e.ft?Js[5]:Js[0]}function Lv(n){let{poses:t,M:e,meas:i,ev:s}=n,r=e.A,o=[],a=(b,C)=>b.distanceTo(C),l=0;for(let b of t){let C=b.j;for(let O of["R","L"])l=Math.max(l,Math.abs(a(C["sh"+O],C["el"+O])-r.Lu),Math.abs(a(C["el"+O],C["wr"+O])-r.Lf),Math.abs(a(C["hip"+O],C["knee"+O])-r.L1),Math.abs(a(C["knee"+O],C["ankle"+O])-r.L2))}o.push({id:"seg",jp:"\u95A2\u7BC0\u306E\u63A5\u7D9A\u30FB\u30BB\u30B0\u30E1\u30F3\u30C8\u9577\u304C\u4E00\u5B9A",ok:l<.001,val:`\u6700\u5927\u8AA4\u5DEE ${(l*1e3).toFixed(3)} mm`});let c=0;for(let b of t)for(let C of["R","L"])for(let O of["heel","mtp","toe"]){let k=b.j[O+C];c=Math.max(c,e.gfn(k.x,k.z)-k.y)}o.push({id:"pen",jp:"\u8DB3\u90E8\u304C\u5730\u9762\u306B\u57CB\u307E\u3089\u306A\u3044",ok:c<.002,val:`\u6700\u5927\u3081\u308A\u8FBC\u307F ${(Math.max(0,c)*1e3).toFixed(1)} mm`});let h=0,u=n.idx(0),d=t[u].j.ankleL.clone();for(let b=u;b<t.length;b++)h=Math.max(h,t[b].j.ankleL.clone().setY(0).distanceTo(d.clone().setY(0)));let f=0,g=t[0].j.mtpR.clone(),_=e.P.style==="windup"?n.idx(e.tStart+420):0;g.copy(t[_].j.mtpR);for(let b=_;b<n.idx(-60);b++)t[b].flag.contactR&&(f=Math.max(f,t[b].j.mtpR.clone().setY(0).distanceTo(g.clone().setY(0))));let m=h<.003&&f<.005;o.push({id:"slip",jp:"\u63A5\u5730\u4E2D\u306E\u8DB3\u90E8\u304C\u6ED1\u3089\u306A\u3044",ok:m,val:`\u8E0F\u8FBC\u8DB3 ${(h*1e3).toFixed(1)} mm\uFF0F\u8EF8\u8DB3(FC\u524D) ${(f*1e3).toFixed(1)} mm`});let p=Math.max(...t.filter(b=>b.t<0).map(b=>b.flag.dragR));o.push({id:"reach",jp:"\u5230\u9054\u53EF\u80FD\u306A\u59FF\u52E2\uFF08FC\u524D\u306B\u8EF8\u8DB3\u304C\u5F15\u304D\u305A\u3089\u308C\u306A\u3044\uFF09",ok:p<.01,val:`\u6700\u5927\u5F15\u304D\u305A\u308A ${(p*100).toFixed(1)} cm`});let y=1/0;for(let b of t){let C=b.j.glove.clone().sub(b.seg.thorax.p).applyQuaternion(b.seg.thorax.q.clone().invert()),O=C.y/(r.Lth+.05);if(O<-.1||O>.95)continue;let k=Math.hypot(C.x/(.16*r.girth+.05),C.z/(.115*r.girth+.05));y=Math.min(y,k)}o.push({id:"glove",jp:"\u30B0\u30ED\u30FC\u30D6\u304C\u4F53\u5E79\u3092\u8CAB\u901A\u3057\u306A\u3044",ok:y>=1,val:`\u4F53\u5E79\u6955\u5186\u306B\u5BFE\u3059\u308B\u6700\u5C0F\u6BD4 ${y.toFixed(2)}\uFF08\u22651\u3067\u975E\u8CAB\u901A\uFF09`});let S=0;for(let b of t)b.t<=e.tBR&&(S=Math.max(S,b.j.ball.distanceTo(b.j.ballInHand)));let v=t[Math.min(t.length-1,n.idx(e.tBR+20))];o.push({id:"ball",jp:"\u30EA\u30EA\u30FC\u30B9\u307E\u3067\u30DC\u30FC\u30EB\u304C\u624B\u6307\u304B\u3089\u96E2\u308C\u305A\u3001\u30EA\u30EA\u30FC\u30B9\u5F8C\u306B\u5206\u96E2",ok:S<1e-6&&v.j.ball.distanceTo(v.j.ballInHand)>.05,val:`BR\u524D\u306E\u6700\u5927\u4E56\u96E2 ${(S*1e3).toFixed(2)} mm\uFF0FBR+20ms ${(v.j.ball.distanceTo(v.j.ballInHand)*100).toFixed(1)} cm`});let R=(b,C,O)=>i.every(k=>k[b]>=C&&k[b]<=O),T=R("elbowR",-2,150)&&R("elbowL",-2,150)&&R("kneeR",-2,150)&&R("kneeL",-2,150)&&R("erR",-90,190)&&R("abdR",0,180);o.push({id:"lim",jp:"\u80A9\u30FB\u8098\u30FB\u819D\u304C\u89E3\u5256\u5B66\u7684\u306B\u4E0D\u81EA\u7136\u306A\u7BC4\u56F2\u306B\u56DE\u8EE2\u3057\u306A\u3044",ok:T,val:"\u8098\u30FB\u819D \u22122\u301C150\xB0\u3001\u80A9\u5916\u65CB \u221290\u301C190\xB0\u3001\u5916\u8EE2 0\u301C180\xB0"});let P=0;for(let b=1;b<t.length;b++)for(let C of["wrR","wrL","ankleL","ankleR","head","kneeL"])P=Math.max(P,t[b].j[C].distanceTo(t[b-1].j[C])/(Qe/1e3));o.push({id:"cont",jp:"\u52D5\u4F5C\u306E\u9023\u7D9A\u6027\uFF08\u95A2\u7BC0\u4E2D\u5FC3\u306E\u901F\u5EA6\u304C\u7269\u7406\u7684\u306B\u59A5\u5F53\uFF09",ok:P<45,val:`\u6700\u5927\u901F\u5EA6 ${P.toFixed(1)} m/s\uFF082ms\u30B5\u30F3\u30D7\u30EA\u30F3\u30B0\uFF09`});let L=Math.abs(n.series.erR[n.idx(s.mer)]-e.P.MER),M=Math.abs(n.series.elbowR[n.idx(0)]-e.P.elbowFC);return o.push({id:"match",jp:"\u6570\u5024\u8868\u793A\u30683D\u30E2\u30C7\u30EB\u306E\u59FF\u52E2\u304C\u4E00\u81F4",ok:L<1&&M<1.5&&!e.P.edits.length||L<30,val:`MER \u6307\u5B9A${e.P.MER}\xB0 / \u5EA7\u6A19\u304B\u3089\u7B97\u51FA ${n.series.erR[n.idx(s.mer)].toFixed(1)}\xB0\u3001FC\u8098 \u6307\u5B9A${e.P.elbowFC}\xB0 / \u7B97\u51FA ${n.series.elbowR[n.idx(0)].toFixed(1)}\xB0`}),o.push({id:"speed",jp:"\u518D\u751F\u901F\u5EA6\u3092\u5909\u3048\u3066\u3082\u8A08\u7B97\u5024\u304C\u5909\u5316\u3057\u306A\u3044",ok:!0,val:`\u89E3\u6790\u306F\u518D\u751F\u3068\u72EC\u7ACB\u306B ${Fa} Hz \u3067\u56FA\u5B9A\u30B5\u30F3\u30D7\u30EA\u30F3\u30B0`}),o}var $d={type:"change"},Sh={type:"start"},jd={type:"end"},Ba=new Wi,Yd=new Ln,Iv=Math.cos(70*Md.DEG2RAD),Xe=new D,dn=2*Math.PI,ye={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Mh=1e-6,Oa=class extends Ta{constructor(t,e=null){super(t,e),this.state=ye.NONE,this.enabled=!0,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ji.ROTATE,MIDDLE:Ji.DOLLY,RIGHT:Ji.PAN},this.touches={ONE:Ki.ROTATE,TWO:Ki.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new Oe,this._lastTargetPosition=new D,this._quat=new Oe().setFromUnitVectors(t.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new kr,this._sphericalDelta=new kr,this._scale=1,this._panOffset=new D,this._rotateStart=new it,this._rotateEnd=new it,this._rotateDelta=new it,this._panStart=new it,this._panEnd=new it,this._panDelta=new it,this._dollyStart=new it,this._dollyEnd=new it,this._dollyDelta=new it,this._dollyDirection=new D,this._mouse=new it,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Uv.bind(this),this._onPointerDown=Dv.bind(this),this._onPointerUp=Nv.bind(this),this._onContextMenu=Vv.bind(this),this._onMouseWheel=Ov.bind(this),this._onKeyDown=kv.bind(this),this._onTouchStart=zv.bind(this),this._onTouchMove=Hv.bind(this),this._onMouseDown=Fv.bind(this),this._onMouseMove=Bv.bind(this),this._interceptControlDown=Gv.bind(this),this._interceptControlUp=Wv.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent($d),this.update(),this.state=ye.NONE}update(t=null){let e=this.object.position;Xe.copy(e).sub(this.target),Xe.applyQuaternion(this._quat),this._spherical.setFromVector3(Xe),this.autoRotate&&this.state===ye.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=dn:i>Math.PI&&(i-=dn),s<-Math.PI?s+=dn:s>Math.PI&&(s-=dn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Xe.setFromSpherical(this._spherical),Xe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Xe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Xe.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Xe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ba.origin.copy(this.object.position),Ba.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ba.direction))<Iv?this.object.lookAt(this.target):(Yd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ba.intersectPlane(Yd,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Mh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Mh||this._lastTargetPosition.distanceToSquared(this.target)>Mh?(this.dispatchEvent($d),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?dn/60*this.autoRotateSpeed*t:dn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Xe.setFromMatrixColumn(e,0),Xe.multiplyScalar(-t),this._panOffset.add(Xe)}_panUp(t,e){this.screenSpacePanning===!0?Xe.setFromMatrixColumn(e,1):(Xe.setFromMatrixColumn(e,0),Xe.crossVectors(this.object.up,Xe)),Xe.multiplyScalar(t),this._panOffset.add(Xe)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Xe.copy(s).sub(this.target);let r=Xe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(dn*this._rotateDelta.x/e.clientHeight),this._rotateUp(dn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(dn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-dn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(dn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-dn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(dn*this._rotateDelta.x/e.clientHeight),this._rotateUp(dn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new it,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Dv(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function Uv(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Nv(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(jd),this.state=ye.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Fv(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ji.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ye.DOLLY;break;case Ji.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ye.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ye.ROTATE}break;case Ji.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ye.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ye.PAN}break;default:this.state=ye.NONE}this.state!==ye.NONE&&this.dispatchEvent(Sh)}function Bv(n){switch(this.state){case ye.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ye.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ye.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Ov(n){this.enabled===!1||this.enableZoom===!1||this.state!==ye.NONE||(n.preventDefault(),this.dispatchEvent(Sh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(jd))}function kv(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function zv(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Ki.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ye.TOUCH_ROTATE;break;case Ki.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ye.TOUCH_PAN;break;default:this.state=ye.NONE}break;case 2:switch(this.touches.TWO){case Ki.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ye.TOUCH_DOLLY_PAN;break;case Ki.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ye.TOUCH_DOLLY_ROTATE;break;default:this.state=ye.NONE}break;default:this.state=ye.NONE}this.state!==ye.NONE&&this.dispatchEvent(Sh)}function Hv(n){switch(this._trackPointer(n),this.state){case ye.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ye.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ye.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ye.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ye.NONE}}function Vv(n){this.enabled!==!1&&n.preventDefault()}function Gv(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Wv(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var $n=D,Xv={A:{upper:15593458,lower:1977162,joint:3883081,shoe:1447965,sole:13225686,glove:8015405,pocket:5912352},B:{upper:16045782,lower:8003371,joint:4861491,shoe:2757656,sole:14206150,glove:9062957,pocket:6172188}},qv=15255146;function wh(n){let t=n.length,e=n[0].length,i=[],s=[];for(let a of n)for(let l of a)i.push(l.x,l.y,l.z);for(let a=0;a<t-1;a++)for(let l=0;l<e;l++){let c=a*e+l,h=a*e+(l+1)%e,u=(a+1)*e+l,d=(a+1)*e+(l+1)%e;s.push(c,u,h,h,u,d)}let r=(a,l)=>{let c=new $n;for(let _ of n[a])c.add(_);c.divideScalar(e);let h=i.length/3;for(let _ of n[a])i.push(_.x,_.y,_.z);let u=n[Math.max(0,Math.min(t-1,a+(l?-1:1)))][0],d=new $n().subVectors(n[a][0],u).normalize(),f=0;for(let _ of n[a])f=Math.max(f,_.distanceTo(c));let g=i.length/3;i.push(c.x+d.x*f*.15,c.y+d.y*f*.15,c.z+d.z*f*.15);for(let _=0;_<e;_++){let m=h+_,p=h+(_+1)%e;l?s.push(g,p,m):s.push(g,m,p)}};r(0,!1),r(t-1,!0);let o=new de;return o.setAttribute("position",new Xt(i,3)),o.setIndex(s),o.computeVertexNormals(),o}var $v=(n,t)=>{let e=n-t;for(;e>Math.PI;)e-=2*Math.PI;for(;e<-Math.PI;)e+=2*Math.PI;return e},Qd=(n,t,e,i)=>{let s=0;for(let r of n){let o=(i==="L"?-1:1)*r.th*he;s+=r.a*Math.exp(-(((t-r.v)/r.bw)**2))*Math.exp(-(($v(e,o)/((r.tw||60)*he))**2))}return s};function Yr(n,t,{ex:e=1,ez:i=1,bumps:s=[],side:r="R",g:o=1,cap:a=.08,rs:l=40,ls:c=44,dir:h=-1}={}){let u=Qi(t),d=[],f=[],g=6;for(let _=g;_>=1;_--)f.push(-a*(_/g));for(let _=0;_<=c;_++)f.push(_/c);for(let _=1;_<=g;_++)f.push(1+a*(_/g));for(let _ of f){let m=Math.min(1,Math.max(0,_)),p=u(m)*o;_<0&&(p*=Math.sqrt(Math.max(4e-4,1-(_/a)**2))),_>1&&(p*=Math.sqrt(Math.max(4e-4,1-((_-1)/a)**2)));let y=[];for(let S=0;S<l;S++){let v=S/l*Math.PI*2,R=p*(1+Qd(s,m,v,r));y.push(new $n(R*Math.sin(v)*e,h*_*n,R*Math.cos(v)*i))}d.push(y)}return h<0&&d.reverse(),wh(d)}function jr(n,t,e,i,{n:s=2.6,bumps:r=[],g:o=1,rs:a=56,ls:l=40,front:c=null}={}){let h=Qi(e),u=Qi(i),d=c?Qi(c):null,f=[];for(let g=0;g<=l;g++){let _=g/l,m=n+(t-n)*_,p=h(_)*o,y=u(_)*o,S=d?d(_)*o:y,v=[];for(let R=0;R<a;R++){let T=R/a*Math.PI*2,P=Math.sin(T),L=Math.cos(T),M=1+Qd(r,_,T,"R"),b=L>0?S:y;v.push(new $n(p*Math.sign(P)*Math.abs(P)**(2/s)*M,m,b*Math.sign(L)*Math.abs(L)**(2/s)*M))}f.push(v)}return wh(f)}function Yv(n){let t=new wn(1,48,36),e=t.attributes.position;for(let i=0;i<e.count;i++){let s=e.getX(i),r=e.getY(i),o=e.getZ(i),a=.077,l=.112,c=.096;if(r<0){let h=-r;a*=1-.28*h*h,c*=1-.1*h*h,o>0&&(c*=1-.12*h)}o<0&&r>-.3&&(c*=1.06),o>.3&&r>-.2&&r<.5&&(c*=1.02),e.setXYZ(i,s*a*n.H/1.8,r*l*n.H/1.8,o*c*n.H/1.8)}return t.computeVertexNormals(),t}function Zd(n,t){let e=n.ankleH,i=-e+.008,s=[],r=36,o=(a,l,c,h,u=3.2)=>{let d=[],f=(c+h)/2,g=(h-c)/2;for(let _=0;_<r;_++){let m=_/r*Math.PI*2,p=Math.sin(m),y=Math.cos(m);d.push(new $n(l*Math.sign(p)*Math.abs(p)**(2/u),f+g*Math.sign(y)*Math.abs(y)**(2/u),a))}return d};if(t==="rear"){let a=-n.heel-.012,l=n.mtp+.004,c=26;for(let h=0;h<=c;h++){let u=h/c,d=a+(l-a)*u,f=Math.min(1,Math.sqrt(Math.max(.02,u/.12))),g=(.034+.013*u)*f*n.H/1.8,_=d<0?-.42*e+.3*e*((d-a)/(0-a)):-.12*e-.43*e*(d/l);s.push(o(d,g,i,_-(1-f)*.01))}}else{let a=n.toe-n.mtp+.014,l=18,c=-n.ankleH*.45;for(let h=0;h<=l;h++){let u=h/l,d=-.006+a*u,f=Math.sqrt(Math.max(.03,1-Math.max(0,(u-.62)/.38)**2)),g=.046*(1-.22*u)*f*n.H/1.8;s.push(o(d,g,i-c,-.55*e-.25*e*u-c,3))}}return wh(s)}function Jd(n,t){let e=n.ankleH,i=-e,s=-e+.012,r=new di,o=[];if(t==="rear"){let l=-n.heel-.014,c=n.mtp+.004;for(let h=0;h<=12;h++){let u=h/12,d=l+(c-l)*u,f=Math.min(1,Math.sqrt(Math.max(.05,u/.12)));o.push([(.037+.013*u)*f*n.H/1.8,d])}}else{let l=n.toe-n.mtp+.016;for(let c=0;c<=12;c++){let h=c/12,u=Math.sqrt(Math.max(.05,1-Math.max(0,(h-.6)/.4)**2));o.push([.05*(1-.2*h)*u*n.H/1.8,-.006+l*h])}}r.moveTo(o[0][0],o[0][1]);for(let l of o)r.lineTo(l[0],l[1]);for(let l=o.length-1;l>=0;l--)r.lineTo(-o[l][0],o[l][1]);let a=new _a(r,{depth:s-i,bevelEnabled:!1,curveSegments:4});return a.rotateX(Math.PI/2),a.translate(0,s-(t==="toe"?-n.ankleH*.45:0),0),a}function jv(n){let t=new Fe;t.add(new ne(new wn(n,32,24),new Fn({color:16250351,roughness:.6})));let e=[];for(let s=0;s<=160;s++){let r=s/160*Math.PI*2,o=.44,a=Math.cos(r)*(1-o)+o*Math.cos(3*r)*0,l=Math.sin(r),c=o*Math.sin(2*r)*1.1;e.push(new $n(a,c,l).normalize().multiplyScalar(n*1.005))}let i=new Lr(e,!0);return t.add(new ne(new ya(i,160,n*.045,6,!0),new Fn({color:13111342,roughness:.5}))),t}function Zv(n,t,e){let i=t==="R"?-1:1,s=n.H/1.8,r=new Fe,o=jr(-.02*s,-.2*s,[[0,.045],[.25,.07],[.6,.078],[1,.05]],[[0,.04],[.5,.045],[1,.03]],{n:2.4,g:1,rs:40,ls:24}),a=new ne(o,e.glove);a.position.set(0,0,.022*s),r.add(a),[.042,.015,-.013,-.04].forEach((f,g)=>{let _=(.12-Math.abs(g-1.3)*.012)*s,m=new ne(new $i(.019*s,_,4,12),e.glove);m.position.set(i*f*s*1.1,(-.2-_/2+.03)*s,.03*s),m.rotation.z=i*(f*2.2),m.scale.set(1,1,.8),r.add(m)});let c=new ne(new $i(.02*s,.12*s,4,12),e.glove);c.position.set(i*.07*s,-.12*s,.045*s),c.rotation.z=i*.55,c.rotation.x=-.2,r.add(c);let h=new ne(new wn(.05*s,20,14),e.pocket);h.scale.set(.9,1.3,.35),h.position.set(i*.066*s,-.235*s,.05*s),r.add(h);let u=new ne(new wn(.06*s,24,16),e.pocket);u.scale.set(1.05,1.5,.35),u.position.set(i*.01*s,-.15*s,.07*s),r.add(u);let d=new ne(new va(.043*s,.012*s,8,24),e.pocket);return d.rotation.x=Math.PI/2,d.position.set(0,-.03*s,.015*s),d.scale.set(1.1,.85,1),r.add(d),r}var Jv=[{x:.026,L:[.043,.026,.021],r:.0093},{x:.009,L:[.047,.03,.022],r:.0095},{x:-.009,L:[.044,.028,.021],r:.009},{x:-.025,L:[.035,.021,.019],r:.008}],Kv=[[45,55,25],[45,55,25],[75,95,55],[80,95,55]],Kd=[[12,10,5],[10,8,5],[14,12,6],[16,14,8]],Qv=[[30,35,15],[32,38,16],[36,40,18],[40,42,20]];function ty(n,t,e,i,s){let r=t==="R"?-1:1,o=n.Lh/.194,a=new Fe,l=Yr(.094*o,[[0,.025],[.3,.031],[.75,.034],[1,.032]],{ex:1.25,ez:.5,side:t,cap:.12,rs:28,ls:16});a.add(new ne(l,e));let c=[];if(s){Jv.forEach(d=>{let f=new Le;f.position.set(-r*d.x*o,-.092*o,.002),a.add(f);let g=[];d.L.forEach((_,m)=>{let p=m===0?f:new Le;m>0&&(p.position.set(0,-d.L[m-1]*o,0),g[m-1].add(p));let y=d.r*o*(1-m*.08),S=new ne(new $i(y,_*o-y*1.2,3,10),e);S.position.y=-_*o/2,p.add(S),g.push(p)}),c.push(g)});let h=new Le;h.position.set(-r*.03*o,-.022*o,.012*o),h.rotation.set(-.5,0,r*.55),a.add(h);let u=[h];[.042,.032,.026].forEach((d,f)=>{let g=f===0?h:new Le;f>0&&(g.position.set(0,-[.042,.032][f-1]*o,0),u[f-1].add(g),u.push(g));let _=.0115*o*(1-f*.1),m=new ne(new $i(_,d*o-_,3,10),e);m.position.y=-d*o/2,g.add(m)}),c.push(u)}return a.userData.fingers=c,a.userData.setGrip=(h,u=!1)=>{let d=u?Qv:null;c.forEach((f,g)=>{g<4?f.forEach((_,m)=>{let p=d?d[g][m]:Kd[g][m]+(Kv[g][m]-Kd[g][m])*h;_.rotation.x=-p*he}):f.forEach((_,m)=>{m>0&&(_.rotation.x=-(d?20:10+30*h)*he)})})},a}function Eh(n,t="A",{ghost:e=!1,opacity:i=1}={}){let s=Xv[t],r=(v,R={})=>new Fn({color:v,roughness:.72,metalness:0,...R,...e||i<1?{transparent:!0,opacity:i,depthWrite:!e}:{}}),o={upper:r(s.upper),lower:r(s.lower),joint:r(s.joint,{roughness:.5}),shoe:r(s.shoe,{roughness:.45}),sole:r(s.sole),glove:r(s.glove,{roughness:.6}),pocket:r(s.pocket,{roughness:.7}),spike:r(10134445,{metalness:.8,roughness:.3})},a=n.girth,l=new Fe,c=[],h=(v,R,T,P={})=>{let L=new ne(R,T);return L.matrixAutoUpdate=!1,L.castShadow=!e,L.receiveShadow=!e,l.add(L),c.push({seg:v,obj:L,...P}),L};h("pelvis",jr(-.115*n.H/1.8,.115*n.H/1.8,[[0,.115],[.3,.158],[.55,.165],[.8,.15],[1,.138]],[[0,.085],[.4,.1],[.7,.105],[1,.1]],{n:2.3,g:a,bumps:[{v:.4,bw:.25,th:160,tw:30,a:.16},{v:.4,bw:.25,th:-160,tw:30,a:.16}]}),o.lower),h("lumbar",jr(-.06,n.Ll+.06,[[0,.142],[.5,.13],[1,.138]],[[0,.1],[.5,.098],[1,.105]],{n:2.5,g:a,front:[[0,.104],[.5,.106],[1,.11]],bumps:[{v:.5,bw:.4,th:75,tw:25,a:.05},{v:.5,bw:.4,th:-75,tw:25,a:.05},{v:.5,bw:.6,th:180,tw:10,a:-.05}]}),o.upper);let u=n.Lth+.06;h("thorax",jr(-.03,u,[[0,.135],[.25,.145],[.55,.165],[.75,.168],[.86,.15],[.94,.105],[1,.06]],[[0,.1],[.4,.108],[.7,.112],[.88,.095],[1,.055]],{n:2.5,g:a,front:[[0,.11],[.4,.118],[.68,.13],[.85,.11],[1,.06]],bumps:[{v:.68,bw:.12,th:38,tw:26,a:.07},{v:.68,bw:.12,th:-38,tw:26,a:.07},{v:.5,bw:.25,th:118,tw:22,a:.06},{v:.5,bw:.25,th:-118,tw:22,a:.06},{v:.74,bw:.12,th:152,tw:16,a:.05},{v:.74,bw:.12,th:-152,tw:16,a:.05},{v:.5,bw:.7,th:180,tw:7,a:-.05},{v:.35,bw:.3,th:0,tw:6,a:-.025}]}),o.upper),h("neck",jr(-.02,n.Ln+.03,[[0,.06],[.5,.052],[1,.05]],[[0,.06],[1,.05]],{n:2.2,g:Math.sqrt(a)}),o.upper);let d=h("head",Yv(n),o.upper,{offset:new $n(0,n.headR*.95,.01)});for(let v of["R","L"]){h("hum"+v,Yr(n.Lu,[[0,.05],[.12,.054],[.45,.044],[.8,.037],[1,.034]],{side:v,g:a,bumps:[{v:.12,bw:.18,th:-95,tw:55,a:.22},{v:.15,bw:.14,th:-25,tw:35,a:.12},{v:.55,bw:.2,th:5,tw:40,a:.14},{v:.35,bw:.25,th:175,tw:45,a:.12}]}),o.upper),h("fa"+v,Yr(n.Lf,[[0,.04],[.2,.044],[.6,.031],[1,.024]],{side:v,g:a,ex:1.12,ez:.86,bumps:[{v:.18,bw:.18,th:-60,tw:40,a:.16},{v:.22,bw:.22,th:80,tw:40,a:.1}]}),o.upper);let R=ty(n,v,o.upper,o.joint,!e&&v==="R"||!e&&v==="L");if(R.matrixAutoUpdate=!1,l.add(R),c.push({seg:"hand"+v,obj:R,hand:v}),R.traverse(T=>{T.isMesh&&(T.castShadow=!e)}),v==="L"){let T=Zv(n,v,o);R.add(T),T.traverse(P=>{P.isMesh&&(P.castShadow=!e)}),R.userData.fingers.forEach(P=>P[0].visible=!1)}if(h("thigh"+v,Yr(n.L1,[[0,.088],[.12,.09],[.5,.074],[.85,.054],[1,.05]],{side:v,g:a,bumps:[{v:.48,bw:.3,th:0,tw:40,a:.1},{v:.5,bw:.28,th:-75,tw:35,a:.1},{v:.82,bw:.1,th:55,tw:30,a:.14},{v:.4,bw:.3,th:180,tw:40,a:.08},{v:.2,bw:.25,th:100,tw:35,a:.08}]}),o.lower),h("shank"+v,Yr(n.L2,[[0,.052],[.25,.056],[.7,.036],[1,.031]],{side:v,g:a,bumps:[{v:.27,bw:.14,th:150,tw:30,a:.24},{v:.25,bw:.13,th:-150,tw:28,a:.18},{v:.3,bw:.25,th:-18,tw:20,a:.05}]}),o.lower),h("foot"+v,Zd(n,"rear"),o.shoe),h("foot"+v,Jd(n,"rear"),o.sole),h("toe"+v,Zd(n,"toe"),o.shoe),h("toe"+v,Jd(n,"toe"),o.sole),!e){let T=new Dr(.004,.006,.01,6);for(let[P,L]of[[.025,-.03],[-.025,-.03],[0,-.055]]){let M=h("foot"+v,T,o.spike);M.userData.local=new $n(P,-n.ankleH-.004,L)}for(let[P,L]of[[.03,.02],[-.03,.02],[0,.05]]){let M=h("toe"+v,T,o.spike);M.userData.local=new $n(P,-n.ankleH+n.ankleH*.45-.004,L)}}}let f={},g={shR:.044,shL:.044,elR:.031,elL:.031,wrR:.022,wrL:.022,hipR:.058,hipL:.058,kneeR:.046,kneeL:.046,ankleR:.033,ankleL:.033,C7:.038,T12:.06,pelvis:.03};for(let[v,R]of Object.entries(g)){let T=new ne(new wn(R*(v.startsWith("hip")||v==="T12"?1:Math.sqrt(a))*n.H/1.8,28,20),o.joint.clone());T.castShadow=!e,T.matrixAutoUpdate=!1,T.userData.joint=v,v==="T12"&&T.scale.set(2.05,.55,1.5),(v==="pelvis"||v==="T12")&&(T.material.visible=!1),l.add(T),f[v]=T}let _=jv(n.ballR);_.traverse(v=>{v.isMesh&&(v.castShadow=!e)}),l.add(_),e&&(_.visible=!1);let m=new ae,p=new Oe,y=new $n(1,1,1);return{root:l,parts:c,joints:f,ball:_,mats:o,theme:t,update(v){for(let R of c){let T=v.seg[R.seg];if(T){if(R.obj.userData.local){let P=R.obj.userData.local.clone().applyQuaternion(T.q).add(T.p);R.obj.matrix.compose(P,T.q,y)}else R.obj.matrix.compose(T.p,T.q,y);R.offset&&R.obj.matrix.compose(R.offset.clone().applyQuaternion(T.q).add(T.p),T.q,y),R.hand&&R.obj.userData.setGrip&&R.obj.userData.setGrip(R.hand==="R"?v.gripR:0,R.hand==="L"),R.obj.matrixWorldNeedsUpdate=!0}}for(let[R,T]of Object.entries(f)){let P=v.j[R];if(!P)continue;let L=R==="T12"?v.seg.lumbar.q:v.seg.thorax.q;T.matrix.compose(P,L,T.scale),T.matrixWorldNeedsUpdate=!0}_.position.copy(v.j.ball),_.quaternion.copy(v.seg.handR.q)},setSelected(v){for(let[R,T]of Object.entries(f))(R==="T12"||R==="pelvis")&&(T.material.visible=R===v),T.material.color.setHex(R===v?qv:s.joint),T.material.emissive.setHex(R===v?3811840:0)},setOpacity(v){for(let R of Object.values(o))R.transparent=v<1,R.opacity=v,R.depthWrite=v>=1||!e,R.needsUpdate=!0;for(let R of Object.values(f))R.material.transparent=v<1,R.material.opacity=v,R.material.needsUpdate=!0},dispose(){l.traverse(v=>{v.geometry&&v.geometry.dispose(),v.material&&v.material.dispose?.()})}}}var Ie=D;function nf(n,{color:t="#07152E",bg:e="rgba(255,255,255,0.92)",size:i=34,border:s="#E8C66A"}={}){let r=document.createElement("canvas"),o=r.getContext("2d");o.font=`600 ${i}px Inter, "Noto Sans JP", sans-serif`;let a=Math.ceil(o.measureText(n).width)+28,l=i+22;r.width=a,r.height=l,o.font=`600 ${i}px Inter, "Noto Sans JP", sans-serif`,o.fillStyle=e,o.strokeStyle=s,o.lineWidth=4;let c=12;o.beginPath(),o.roundRect(2,2,a-4,l-4,c),o.fill(),o.stroke(),o.fillStyle=t,o.textBaseline="middle",o.fillText(n,14,l/2+1);let h=new ca(r);h.colorSpace=je,h.anisotropy=4;let u=new sa(new Rr({map:h,depthTest:!1,transparent:!0,sizeAttenuation:!1}));return u.renderOrder=999,u.userData.aspect=a/l,u.scale.set(.026*a/l,.026,1),u}var ka=class{constructor(t){this.canvas=t,this.renderer=new ks({canvas:t,antialias:!0,alpha:!0,preserveDrawingBuffer:!1}),this.renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=zr,this.renderer.toneMapping=Hr,this.renderer.outputColorSpace=je,this.scene=new na,this.bg=new Wt(15856630),this.scene.background=this.bg,this.persp=new Ze(35,1,.05,200),this.ortho=new Os(-2,2,2,-2,-50,200),this.camera=this.persp,this.persp.position.set(1.2,1.4,-6.2),this.controls=new Oa(this.persp,t),this.controls.target.set(.9,.85,0),this.controls.enableDamping=!0,this.controls.dampingFactor=.12,this.controls.screenSpacePanning=!0,this.controls.update(),this.setupLights(),this.env=new Fe,this.scene.add(this.env),this.models=new Fe,this.scene.add(this.models)}setupLights(){let t=this.scene;t.add(new Sa(16777215,11450050,1.25));let e=new Hs(16777215,2.3);e.position.set(4,7,-5),e.castShadow=!0,e.shadow.mapSize.set(2048,2048),Object.assign(e.shadow.camera,{left:-3.5,right:4.5,top:3.5,bottom:-3.5,near:.5,far:25}),e.shadow.camera.updateProjectionMatrix(),e.shadow.bias=-4e-4,e.shadow.normalBias=.02,e.target.position.set(.9,0,0),t.add(e.target),t.add(e),this.key=e;let i=new Hs(14673909,.8);i.position.set(-5,3,4),t.add(i);let s=new Hs(16777215,.9);s.position.set(-3,5,-6),t.add(s)}buildEnv(t){let e=this.env;for(;e.children.length;)e.children.pop().traverse(p=>{p.geometry?.dispose(),p.material?.dispose?.()});let i=t==="mound"?js:0;this.envItems={};let s=new ne(new qi(60,60),new Fn({color:15198958,roughness:1}));s.rotation.x=-Math.PI/2,s.position.set(6,i-.001,0),s.receiveShadow=!0,e.add(s),this.envItems.ground=s;let r=new Ea(24,48,12042960,13884131);if(r.position.set(6,i+.001,0),e.add(r),this.envItems.grid=r,t==="mound"){let S=new ga(2.74,120,0,Math.PI*2),v=new qi(2*2.74,2*2.74,140,140),R=v.attributes.position,T=[],P=[];for(let b=0;b<R.count;b++){let C=R.getX(b)+.457,O=-R.getY(b),F=Math.hypot(C-.457,O)>2.74?js-.002:Zs(C,O);R.setXYZ(b,C,F+5e-4,O)}v.computeVertexNormals();let L=new ne(v,new Fn({color:13482394,roughness:1}));L.receiveShadow=!0,L.material.onBeforeCompile=b=>{};let M=[];for(let b=0;b<R.count;b++){let C=R.getX(b),O=R.getZ(b),F=Math.hypot(C-.457,O)>2.74?0:1;M.push(F?.8:.906,F?.725:.918,F?.6:.933)}v.setAttribute("color",new Xt(M,3)),L.material.vertexColors=!0,L.material.color.set(16777215),e.add(L),this.envItems.mound=L,S.dispose()}let o=0,a=new ne(new Xi(.152,.03,.61),new Fn({color:16777215,roughness:.5}));a.position.set(-.076,o-.012,0),a.receiveShadow=!0,e.add(a),this.envItems.rubber=a;let l=new di,c=.216;l.moveTo(0,0),l.lineTo(-c,.216),l.lineTo(-.432,.216),l.lineTo(-.432,-.216),l.lineTo(-c,-.216),l.lineTo(0,0);let h=new ne(new Br(l),new Fn({color:16777215}));h.rotation.x=-Math.PI/2,h.position.set(ts+.432,i+.004,0),e.add(h),this.envItems.plate=h;let u=new Or({color:464174,dashSize:.18,gapSize:.12,transparent:!0,opacity:.55}),d=new Nn(new de().setFromPoints([new Ie(0,o+.003,0),new Ie(3.4,(t==="mound"?Zs(3.4,0):0)+.003,0),new Ie(ts,i+.003,0)]),u);d.computeLineDistances(),e.add(d),this.envItems.pitchLine=d;let f=new Vs(new Ie(1,0,0),new Ie(2.2,(t==="mound"?Zs(2.2,0):0)+.01,-.9),.7,464174,.16,.08);e.add(f),this.envItems.pitchArrow=f;let g=nf("\u6295\u7403\u65B9\u5411 \u2192 \u672C\u5841",{size:28,border:"#CBD5E1"});g.position.set(2.55,(t==="mound"?Zs(2.5,0):0)+.18,-.9),e.add(g),this.envItems.pitchLabel=g;let _=new ne(new xa(.12,.16,32),new Mn({color:15255146,side:ln}));_.position.set(ts,i+.75,0),_.rotation.y=Math.PI/2,e.add(_),this.envItems.target=_}setProjection(t){let e=this.camera,i=t?this.ortho:this.persp;if(e!==i){if(i.position.copy(e.position),i.quaternion.copy(e.quaternion),t){let s=e.position.distanceTo(this.controls.target);this.ortho.zoom=1,this.orthoH=s*Math.tan(this.persp.fov*he/2)}this.camera=i,this.controls.object=i,this.resize(),this.controls.update()}}resize(t,e){if(t&&(this.w=t,this.h=e),t=this.w,e=this.h,!t)return;this.renderer.setSize(t,e,!1);let i=t/e;this.persp.aspect=i,this.persp.updateProjectionMatrix();let s=this.orthoH||2;Object.assign(this.ortho,{left:-s*i,right:s*i,top:s,bottom:-s}),this.ortho.updateProjectionMatrix()}view(t,e){let i=new Ie(.85,.95,0),s=e==="L"?-1:1,r={"1b":[.85,1.1,-5],"3b":[.85,1.1,5],catcher:[6.6,1.25,0],second:[-4.8,1.4,0],top:[.9,6.6,.001],arm:[.85,1.1,5*s],glove:[.85,1.1,-5*s],frontObl:[4.4,1.55,3.3*s],backObl:[-3.2,1.8,3.3*s]}[t];r&&this.tween(new Ie(...r),i)}tween(t,e,i=450){let s=this.camera,r=s.position.clone(),o=this.controls.target.clone(),a=performance.now(),l=()=>{let c=fe((performance.now()-a)/i,0,1),h=c*c*(3-2*c);if(s.position.lerpVectors(r,t,h),this.controls.target.lerpVectors(o,e,h),this.controls.update(),this.camera.isOrthographicCamera){let u=s.position.distanceTo(this.controls.target);this.orthoH=u*Math.tan(this.persp.fov*he/2),this.resize()}c<1&&requestAnimationFrame(l)};l()}},es=[["com","\u8EAB\u4F53\u91CD\u5FC3",464174],["head","\u982D\u90E8",6583435],["pelvis","\u9AA8\u76E4\u4E2D\u5FC3",1981066],["shR","\u6295\u7403\u5074\u80A9",959977],["shL","\u975E\u6295\u7403\u5074\u80A9",1357990],["elR","\u8098",16096779],["wrR","\u624B\u95A2\u7BC0",15680580],["ball","\u30DC\u30FC\u30EB",13111342],["kneeL","\u8E0F\u307F\u8FBC\u307F\u811A\u819D",9133302],["ankleL","\u8E0F\u307F\u8FBC\u307F\u811A\u8DB3\u95A2\u7BC0",6514417],["ankleR","\u8EF8\u811A\u8DB3\u95A2\u7BC0",2278750]];var tf=[["pelvis","L5"],["L5","T12"],["T12","C7"],["C7","head"],["hipR","hipL"],["shR","shL"],["shR","elR"],["elR","wrR"],["wrR","handR"],["shL","elL"],["elL","wrL"],["wrL","handL"],["hipR","kneeR"],["kneeR","ankleR"],["ankleR","heelR"],["ankleR","mtpR"],["mtpR","toeR"],["hipL","kneeL"],["kneeL","ankleL"],["ankleL","heelL"],["ankleL","mtpL"],["mtpL","toeL"]],ef=["head","C7","T12","L5","pelvis","shR","shL","elR","elL","wrR","wrL","hipR","hipL","kneeR","kneeL","ankleR","ankleL","mtpR","mtpL"],Zr=class{constructor(t,e="A"){this.stage=t,this.theme=e,this.root=new Fe,t.models.add(this.root),this.helpers=new Fe,this.root.add(this.helpers),this.ghostGroup=new Fe,this.root.add(this.ghostGroup),this.ghosts=[],this.trails={},this.opts={},this.labels=new Fe,this.root.add(this.labels),this.labelCache=new Map,this.buildHelpers()}setHand(t){this.root.scale.z=t==="L"?-1:1}setBody(t,e=1){this.body&&(this.root.remove(this.body.root),this.body.dispose()),this.A=t,this.body=Eh(t,this.theme,{opacity:e}),this.root.add(this.body.root),this.clearGhosts()}clearGhosts(){for(let t of this.ghosts)this.ghostGroup.remove(t.root),t.dispose();this.ghosts=[]}ensureGhosts(t,e){if(this.ghosts.length!==t||this.ghostOpacity!==e){this.clearGhosts();for(let i=0;i<t;i++){let s=Eh(this.A,this.theme,{ghost:!0,opacity:e});this.ghostGroup.add(s.root),this.ghosts.push(s)}this.ghostOpacity=e}}buildHelpers(){let t=this.helpers,e=(a,l=1)=>new Un({color:a,transparent:l<1,opacity:l,depthTest:!1});this.skel=new Cr(new de,e(464174,.9)),this.skel.renderOrder=10,this.skel.geometry.setAttribute("position",new Xt(new Float32Array(tf.length*6),3)),t.add(this.skel),this.jpts=new oa(new wn(.016,12,8),new Mn({color:15255146,depthTest:!1}),ef.length),this.jpts.renderOrder=11,t.add(this.jpts),this.com=new Fe;let i=new ne(new wn(.035,20,14),new Mn({color:464174,depthTest:!1})),s=new ne(new wn(.036,20,14,0,Math.PI/2,0,Math.PI/2),new Mn({color:15255146,depthTest:!1,side:ln}));i.renderOrder=s.renderOrder=12,this.com.add(i,s),this.comLine=new Nn(new de().setFromPoints([new Ie,new Ie]),new Or({color:464174,dashSize:.04,gapSize:.03})),t.add(this.com,this.comLine);let r=(a,l=1)=>{let c=new Nn(new de().setFromPoints([new Ie,new Ie]),e(a,l));return c.renderOrder=9,t.add(c),c};this.lines={shoulder:r(959977),pelvis:r(1981066),trunkAxis:r(15255146),vertical:r(6583435,.8),horizontal:r(6583435,.8)},this.contacts=new Fe,t.add(this.contacts),this.axes=new Fe,t.add(this.axes),this.grf=new Fe,t.add(this.grf),this.grfArrows={};let o={v:2450411,ap:1483594,ml:14251782,res:464174};for(let a of["piv","str"])for(let[l,c]of Object.entries(o)){let h=new Vs(new Ie(0,1,0),new Ie,.3,c,.07,.04);h.line.material.depthTest=!1,h.cone.material.depthTest=!1,h.renderOrder=20,h.line.renderOrder=20,h.cone.renderOrder=20,l==="res"&&(h.line.material.linewidth=2),this.grf.add(h),this.grfArrows[a+l]=h}for(let[a,,l]of es){let c=new Nn(new de,new Un({vertexColors:!0,transparent:!0,depthTest:!0}));c.frustumCulled=!1,c.userData.color=l,t.add(c),this.trails[a]=c}}setTrails(t){this.res=t;let e=t.n;for(let[a,,l]of es){let c=this.trails[a],h=new Float32Array(e*3),u=new Float32Array(e*3),d=new Wt(14541802),f=new Wt(l);for(let g=0;g<e;g++){let _=t.poses[g].j[a];h.set([_.x,_.y,_.z],g*3);let m=d.clone().lerp(f,Math.pow(g/(e-1),.8));u.set([m.r,m.g,m.b],g*3)}c.geometry.dispose(),c.geometry=new de,c.geometry.setAttribute("position",new Je(h,3)),c.geometry.setAttribute("color",new Je(u,3))}let i=this.contacts;for(;i.children.length;){let a=i.children.pop();a.geometry.dispose(),a.material.dispose()}let s=(a,l,c)=>{let h=new di,u=this.A.footLen;h.absellipse(0,u*.32,.05,u*.55,0,Math.PI*2);let f=new ne(new Br(h,32),new Mn({color:c,transparent:!0,opacity:.35,side:ln,depthWrite:!1}));f.rotation.order="YXZ",f.rotation.y=l*he,f.rotation.x=Math.PI/2,f.position.set(a.x,t.M.gfn(a.x,a.z)+.006,a.z),i.add(f)},r=t.poses[t.idx(0)],o=t.poses[t.idx(t.ev.mkh)];s(o.j.ankleR,t.M.C["piv.yaw"](t.ev.mkh),2278750),s(r.j.ankleL,t.M.C["str.yaw"](0),15255146)}setVisible(t){this.opts=t,this.skel.visible=t.skeleton,this.jpts.visible=t.joints,this.com.visible=t.com,this.comLine.visible=t.com;for(let[e,i]of Object.entries(this.lines))i.visible=!!t[e+"Line"];this.contacts.visible=t.contact,this.grf.visible=!!t.grf;for(let[e]of es)this.trails[e].visible=!!t["trail_"+e];this.body&&(this.body.root.visible=t.body!==!1)}update(t,e,i="upto"){this.body.update(t);let s=t.j,r=this.skel.geometry.attributes.position;tf.forEach(([d,f],g)=>{r.setXYZ(2*g,s[d].x,s[d].y,s[d].z),r.setXYZ(2*g+1,s[f].x,s[f].y,s[f].z)}),r.needsUpdate=!0,this.skel.geometry.computeBoundingSphere();let o=new ae;ef.forEach((d,f)=>{o.makeTranslation(s[d].x,s[d].y,s[d].z),this.jpts.setMatrixAt(f,o)}),this.jpts.instanceMatrix.needsUpdate=!0,this.com.position.copy(s.com);let a=this.res?this.res.M.gfn(s.com.x,s.com.z):0;this.comLine.geometry.setFromPoints([s.com,new Ie(s.com.x,a,s.com.z)]),this.comLine.computeLineDistances();let l=(d,f,g)=>{d.geometry.setFromPoints([f,g])},c=(d,f,g=.35)=>{let _=f.clone().sub(d);return[d.clone().sub(_.clone().multiplyScalar(g)),f.clone().add(_.multiplyScalar(g))]};l(this.lines.shoulder,...c(s.shR,s.shL)),l(this.lines.pelvis,...c(s.hipR,s.hipL,.8));let h=s.hipR.clone().add(s.hipL).multiplyScalar(.5),u=s.shR.clone().add(s.shL).multiplyScalar(.5);if(l(this.lines.trunkAxis,h,u.clone().add(u.clone().sub(h).multiplyScalar(.35))),l(this.lines.vertical,new Ie(h.x,a,h.z),new Ie(h.x,h.y+1.1,h.z)),l(this.lines.horizontal,new Ie(h.x-.8,h.y,h.z),new Ie(h.x+.8,h.y,h.z)),this.res&&e!=null)for(let[d]of es)this.trails[d].geometry.setDrawRange(0,i==="all"?this.res.n:e+1)}updateGRF(t,e,i){for(let s of["piv","str"]){let r=s==="piv"?"R":"L",o=t[s],a=e.j["heel"+r].clone().lerp(e.j["mtp"+r],.55),l={v:new Ie(0,o.y,0),ap:new Ie(o.x,0,0),ml:new Ie(0,0,o.z),res:o.clone()};for(let[c,h]of Object.entries(l)){let u=this.grfArrows[s+c],d=h.length()*i;u.visible=this.grf.visible&&d>.01&&this.opts["grf_"+c]!==!1,u.visible&&(u.position.copy(a),u.setDirection(h.clone().normalize()),u.setLength(d,Math.min(.08,d*.3),Math.min(.045,d*.18)))}}}label(t,e,i,s){let r=this.labelCache.get(t);return(!r||r.userData.text!==e)&&(r&&(this.labels.remove(r),r.material.map.dispose(),r.material.dispose()),r=nf(e,s),r.userData.text=e,this.labelCache.set(t,r),this.labels.add(r)),r.visible=!0,r.position.copy(i),r}hideLabels(){for(let t of this.labelCache.values())t.visible=!1}clearAxes(){let t=this.axes;for(;t.children.length;){let e=t.children.pop();e.geometry?.dispose(),e.material?.dispose()}}arc(t,e,i,s,r=15255146,o=!0){let a=e.clone().normalize(),l=i.clone().normalize(),c=new Ie().crossVectors(a,l),h=Math.acos(fe(a.dot(l),-1,1));c.lengthSq()<1e-8&&(c=new Ie(0,0,1)),c.normalize();let u=[t.clone()],d=40;for(let y=0;y<=d;y++)u.push(t.clone().add(a.clone().applyAxisAngle(c,h*y/d).multiplyScalar(s)));let f=[];for(let y=1;y<=d;y++)f.push(0,y,y+1);let g=new de().setFromPoints(u);g.setIndex(f);let _=new ne(g,new Mn({color:r,transparent:!0,opacity:.28,side:ln,depthTest:!1,depthWrite:!1}));_.renderOrder=30,this.axes.add(_);let m=new Nn(new de().setFromPoints(u.slice(1)),new Un({color:r,depthTest:!1}));m.renderOrder=31,this.axes.add(m);let p=(y,S)=>{let v=new Nn(new de().setFromPoints([t,t.clone().add(y.clone().multiplyScalar(s*1.6))]),new Un({color:S,depthTest:!1,transparent:!0,opacity:.9}));v.renderOrder=31,this.axes.add(v)};if(p(a,6583435),p(l,r),o){let y=new Vs(c,t.clone().sub(c.clone().multiplyScalar(s*.7)),s*1.4,14242639,s*.25,s*.12);y.line.material.depthTest=!1,y.cone.material.depthTest=!1,y.renderOrder=32,this.axes.add(y)}return{mid:t.clone().add(a.clone().applyAxisAngle(c,h/2).multiplyScalar(s*1.25)),angle:h*Re}}};var Qs=[{key:"pelvis",jp:"\u9AA8\u76E4\u56DE\u65CB",color:"#1E3A8A"},{key:"trunk",jp:"\u80F8\u90ED\u56DE\u65CB",color:"#0EA5E9"},{key:"elbowExt",jp:"\u8098\u4F38\u5C55",color:"#E8A21A"},{key:"ir",jp:"\u80A9\u5185\u65CB",color:"#D9534F"}];function sf(n,t,{t:e,mode:i="ms",range:s="focus",resB:r=null,offB:o=0,visible:a={}}={}){let l=Math.min(2,window.devicePixelRatio||1),c=n.clientWidth,h=n.clientHeight;if(!c||!h)return null;n.width=c*l,n.height=h*l;let u=n.getContext("2d");u.setTransform(l,0,0,l,0,0),u.clearRect(0,0,c,h);let d={l:52,r:12,t:12,b:30},f=t.M.tBR,g=s==="focus"?-250:t.t0,_=s==="focus"?f+150:t.t1,m=0;for(let M of Qs)if(a[M.key]!==!1)for(let b=t.idx(g);b<=t.idx(_);b++)m=Math.max(m,t.vel[M.key][b]);m=Math.ceil(m/1e3)*1e3||1e3;let p=-1e3,y=M=>d.l+(M-g)/(_-g)*(c-d.l-d.r),S=M=>d.t+(1-(M-p)/(m-p))*(h-d.t-d.b);u.font='11px Inter, "Noto Sans JP", sans-serif',u.strokeStyle="#E2E8F0",u.fillStyle="#64748B",u.lineWidth=1;for(let M=0;M<=m;M+=m>4e3?2e3:1e3)u.beginPath(),u.moveTo(d.l,S(M)),u.lineTo(c-d.r,S(M)),u.stroke(),u.textAlign="right",u.fillText(M.toLocaleString(),d.l-6,S(M)+4);u.save(),u.translate(12,h/2),u.rotate(-Math.PI/2),u.textAlign="center",u.fillText("\u89D2\u901F\u5EA6 [deg/s]",0,0),u.restore();let v=M=>i==="pct"?M/f*100:M,R=i==="pct"?s==="focus"?50:200:s==="focus"?50:250;u.textAlign="center";let T=v(g),P=v(_);for(let M=Math.ceil(T/R)*R;M<=P;M+=R){let b=i==="pct"?M/100*f:M;u.beginPath(),u.moveTo(y(b),h-d.b),u.lineTo(y(b),h-d.b+4),u.stroke(),u.fillText(i==="pct"?M+"%":M+"",y(b),h-d.b+16)}u.fillText(i==="pct"?"\u6B63\u898F\u5316\u6642\u9593\uFF08FC=0%, BR=100%\uFF09":"\u6642\u9593 [ms]\uFF08FC=0\uFF09",(d.l+c)/2,h-2);for(let[M,b]of[[0,"FC"],[f,"BR"],[t.ev.mer,"MER"]])u.strokeStyle="#CBD5E1",u.setLineDash([3,3]),u.beginPath(),u.moveTo(y(M),d.t),u.lineTo(y(M),h-d.b),u.stroke(),u.setLineDash([]),u.fillStyle="#94A3B8",u.fillText(b,y(M),d.t+9);u.strokeStyle="#CBD5E1",u.beginPath(),u.moveTo(d.l,S(0)),u.lineTo(c-d.r,S(0)),u.stroke();let L=(M,b,C)=>{for(let O of Qs){if(a[O.key]===!1)continue;u.strokeStyle=O.color,u.lineWidth=C?1.5:2.2,u.setLineDash(C?[5,4]:[]),u.beginPath();let k=!0;for(let H=0;H<M.n;H++){let z=M.times[H]-b;if(z<g||z>_)continue;let Q=y(z),lt=S(M.vel[O.key][H]);k?(u.moveTo(Q,lt),k=!1):u.lineTo(Q,lt)}u.stroke(),u.setLineDash([]);let F=M.peaks[O.key],Y=y(F.t-b),G=S(F.v);u.fillStyle=C?"#fff":O.color,u.strokeStyle=O.color,u.lineWidth=2,u.beginPath(),u.arc(Y,G,4.5,0,Math.PI*2),u.fill(),u.stroke()}};return r&&L(r,o,!0),L(t,0,!1),u.strokeStyle="#07152E",u.lineWidth=1.5,u.beginPath(),u.moveTo(y(e),d.t),u.lineTo(y(e),h-d.b),u.stroke(),{toTime:M=>g+(M-d.l)/(c-d.l-d.r)*(_-g)}}var Jr;async function Th(){if(Jr!==void 0)return Jr;try{Jr=window.claude&&typeof window.claude.use=="function"?await Promise.race([window.claude.use("downloads"),new Promise(n=>setTimeout(()=>n(null),4e3))]):null}catch{Jr=null}return Jr}async function Ri(n,t,e="application/octet-stream"){let i=await Th();if(i)try{let a=t instanceof Blob?t:new Blob([t],{type:e});return await i.save({filename:n,data:a}),"saved"}catch(a){return a&&a.code?a.code:"error"}let s=t instanceof Blob?t:new Blob([t],{type:e}),r=URL.createObjectURL(s),o=document.createElement("a");return o.href=r,o.download=n,document.body.appendChild(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(r),4e3),"saved"}function rf(n,t,e,i=7){let s=new Map;for(let f of n){let g=f.data;for(let _=0;_<g.length;_+=16){let m=g[_]>>3<<10|g[_+1]>>3<<5|g[_+2]>>3;s.set(m,(s.get(m)||0)+1)}}let r=[...s.entries()].sort((f,g)=>g[1]-f[1]).slice(0,256).map(f=>f[0]);for(;r.length<256;)r.push(0);let o=r.map(f=>[(f>>10&31)*8+4,(f>>5&31)*8+4,(f&31)*8+4]),a=new Int16Array(32768).fill(-1),l=f=>{if(a[f]>=0)return a[f];let g=(f>>10&31)*8+4,_=(f>>5&31)*8+4,m=(f&31)*8+4,p=0,y=1e9;for(let S=0;S<256;S++){let v=o[S],R=(v[0]-g)**2*2+(v[1]-_)**2*4+(v[2]-m)**2*3;R<y&&(y=R,p=S)}return a[f]=p,p},c=[],h=f=>c.push(f&255),u=f=>{c.push(f&255,f>>8&255)},d=f=>{for(let g of f)c.push(g.charCodeAt(0))};d("GIF89a"),u(t),u(e),h(247),h(0),h(0);for(let f of o)c.push(f[0],f[1],f[2]);h(33),h(255),h(11),d("NETSCAPE2.0"),h(3),h(1),u(0),h(0);for(let f of n){h(33),h(249),h(4),h(0),u(i),h(0),h(0),h(44),u(0),u(0),u(t),u(e),h(0);let g=f.data,_=new Uint8Array(t*e);for(let p=0,y=0;y<_.length;p+=4,y++)_[y]=l(g[p]>>3<<10|g[p+1]>>3<<5|g[p+2]>>3);let m=ey(_,8);h(8);for(let p=0;p<m.length;p+=255){let y=Math.min(255,m.length-p);h(y);for(let S=0;S<y;S++)c.push(m[p+S])}h(0)}return h(59),new Uint8Array(c)}function ey(n,t){let e=1<<t,i=e+1,s=t+1,r=i+1,o=new Map,a=[],l=0,c=0,h=d=>{for(l|=d<<c,c+=s;c>=8;)a.push(l&255),l>>>=8,c-=8};h(e);let u=n[0];for(let d=1;d<n.length;d++){let f=n[d],g=u<<8|f,_=o.get(g);if(_!==void 0){u=_;continue}h(u),r===4096?(h(e),o=new Map,s=t+1,r=i+1):(r>=1<<s&&s++,o.set(g,r++)),u=f}return h(u),h(i),c>0&&a.push(l&255),a}var ny=(()=>{let n=new Uint32Array(256);for(let t=0;t<256;t++){let e=t;for(let i=0;i<8;i++)e=e&1?3988292384^e>>>1:e>>>1;n[t]=e>>>0}return n})(),iy=n=>{let t=4294967295;for(let e=0;e<n.length;e++)t=ny[(t^n[e])&255]^t>>>8;return(t^4294967295)>>>0};function of(n){let t=new TextEncoder,e=[],i=[],s=0;for(let a of n){let l=t.encode(a.name),c=a.data,h=iy(c),u=new DataView(new ArrayBuffer(30));u.setUint32(0,67324752,!0),u.setUint16(4,20,!0),u.setUint16(6,2048,!0),u.setUint16(8,0,!0),u.setUint32(14,h,!0),u.setUint32(18,c.length,!0),u.setUint32(22,c.length,!0),u.setUint16(26,l.length,!0),e.push(new Uint8Array(u.buffer),l,c);let d=new DataView(new ArrayBuffer(46));d.setUint32(0,33639248,!0),d.setUint16(4,20,!0),d.setUint16(6,20,!0),d.setUint16(8,2048,!0),d.setUint32(16,h,!0),d.setUint32(20,c.length,!0),d.setUint32(24,c.length,!0),d.setUint16(28,l.length,!0),d.setUint32(42,s,!0),i.push(new Uint8Array(d.buffer),l),s+=30+l.length+c.length}let r=i.reduce((a,l)=>a+l.length,0),o=new DataView(new ArrayBuffer(22));return o.setUint32(0,101010256,!0),o.setUint16(8,n.length,!0),o.setUint16(10,n.length,!0),o.setUint32(12,r,!0),o.setUint32(16,s,!0),new Blob([...e,...i,new Uint8Array(o.buffer)],{type:"application/zip"})}var af=n=>n.map(t=>t.map(e=>typeof e=="number"?Number.isFinite(e)?+e.toFixed(4):"":/[",\n]/.test(String(e))?'"'+String(e).replace(/"/g,'""')+'"':e).join(",")).join(`
`);var lf={start:"\u6295\u7403\u52D5\u4F5C\u306E\u958B\u59CB\u3002\u30BB\u30C3\u30C8\u30DD\u30B8\u30B7\u30E7\u30F3\u3067\u306F\u9759\u6B62\u72B6\u614B\u304B\u3089\u8E0F\u307F\u8FBC\u307F\u811A\u3092\u6319\u4E0A\u3057\u59CB\u3081\u308B\u76F4\u524D\u3001\u30EF\u30A4\u30F3\u30C9\u30A2\u30C3\u30D7\u3067\u306F\u6700\u521D\u306E\u52D5\u4F5C\u306E\u958B\u59CB\u70B9\u3002\u6642\u9593\u6B63\u898F\u5316\u30E2\u30FC\u30C9A\u306E0%\u3002",mkh:"\u8E0F\u307F\u8FBC\u307F\u811A\u306E\u819D\u304C\u6700\u3082\u9AD8\u304F\u306A\u308B\u6642\u70B9\u3002\u8EF8\u811A\u4E00\u672C\u3067\u8EAB\u4F53\u3092\u652F\u3048\u308B\u5C40\u9762\u3067\u3001\u30EF\u30A4\u30F3\u30C9\u30A2\u30C3\u30D7\u671F\u3068\u30B9\u30C8\u30E9\u30A4\u30C9\u671F\u306E\u5883\u754C\u3068\u3057\u3066\u7528\u3044\u3089\u308C\u308B\uFF08Dillman et al., 1993\uFF09\u3002\u819D\u95A2\u7BC0\u4E2D\u5FC3\u306E\u9AD8\u3055\u306E\u6700\u5927\u5024\u304B\u3089\u81EA\u52D5\u691C\u51FA\u3002",hs:"\u30DC\u30FC\u30EB\u3092\u6301\u3064\u624B\u3068\u30B0\u30ED\u30FC\u30D6\u304C\u96E2\u308C\u308B\u6642\u70B9\u3002\u6295\u7403\u8155\u306E\u30C6\u30A4\u30AF\u30D0\u30C3\u30AF\uFF08\u30A2\u30FC\u30E0\u30B5\u30FC\u30AF\u30EB\uFF09\u304C\u59CB\u307E\u308B\u3002\u30DC\u30FC\u30EB\u4E2D\u5FC3\u3068\u30B0\u30ED\u30FC\u30D6\u4E2D\u5FC3\u306E\u8DDD\u96E2\u304C15 cm\u3092\u8D85\u3048\u305F\u6700\u521D\u306E\u6642\u70B9\u3068\u3057\u3066\u81EA\u52D5\u691C\u51FA\u3002",fc:"\u8E0F\u307F\u8FBC\u307F\u811A\u304C\u63A5\u5730\u3057\u305F\u77AC\u9593\u3002\u30A2\u30FC\u30E0\u30B3\u30C3\u30AD\u30F3\u30B0\u671F\u306E\u958B\u59CB\u3002\u63A5\u5730\u6642\u306E\u8DB3\u90E8\u4F4D\u7F6E\u30FB\u5411\u304D\u3001\u80A9\u5916\u8EE2\u30FB\u6C34\u5E73\u5185\u8EE2\u306F\u4E0A\u80A2\u306E\u904B\u52D5\u529B\u5B66\u3068\u95A2\u9023\u3059\u308B\u3068\u5831\u544A\u3055\u308C\u3066\u3044\u308B\uFF08Fortenbaugh et al., 2009\uFF09\u3002\u30E2\u30FC\u30C9B\u306E0%\u3001\u5B9F\u6642\u9593\u8868\u793A\u306E0 ms\u3002",ppv:"\u9AA8\u76E4\u306E\u9577\u8EF8\u307E\u308F\u308A\u306E\u56DE\u65CB\u89D2\u901F\u5EA6\u304C\u6700\u5927\u3068\u306A\u308B\u6642\u70B9\u3002\u904B\u52D5\u9023\u9396\uFF08\u30AD\u30CD\u30DE\u30C6\u30A3\u30C3\u30AF\u30B7\u30FC\u30AF\u30A8\u30F3\u30B9\uFF09\u306E\u8FD1\u4F4D\u5074\u306E\u30D4\u30FC\u30AF\u3067\u3001\u4E00\u822C\u306B\u63A5\u5730\u76F4\u5F8C\u306B\u73FE\u308C\u308B\u3002",mhss:"\u9AA8\u76E4\u56DE\u65CB\u89D2\u5EA6\u3068\u80F8\u90ED\u56DE\u65CB\u89D2\u5EA6\u306E\u5DEE\uFF08\u30D2\u30C3\u30D7\u30FB\u30B7\u30E7\u30EB\u30C0\u30FC\u30FB\u30BB\u30D1\u30EC\u30FC\u30B7\u30E7\u30F3\uFF09\u304C\u6700\u5927\u3068\u306A\u308B\u6642\u70B9\u3002\u9AA8\u76E4\u304C\u5148\u884C\u3057\u80F8\u90ED\u304C\u9045\u308C\u3066\u56DE\u65CB\u3059\u308B\u3053\u3068\u3067\u4F53\u5E79\u304C\u637B\u3089\u308C\u305F\u72B6\u614B\u3002",ptv:"\u80F8\u90ED\uFF08\u4E0A\u80F4\uFF09\u306E\u9577\u8EF8\u307E\u308F\u308A\u306E\u56DE\u65CB\u89D2\u901F\u5EA6\u304C\u6700\u5927\u3068\u306A\u308B\u6642\u70B9\u3002\u901A\u5E38\u306F\u9AA8\u76E4\u306E\u30D4\u30FC\u30AF\u3088\u308A\u5F8C\u306B\u73FE\u308C\u308B\u3002\u9AA8\u76E4\u3068\u80F8\u90ED\u306E\u30D4\u30FC\u30AF\u9806\u5E8F\u304C\u9006\u8EE2\u3057\u305F\u9AD8\u6821\u751F\u6295\u624B\u3067\u306F\u3001\u80A9\u6700\u5927\u5916\u65CB\u89D2\u5EA6\u3068\u80A9\u306E\u8FD1\u4F4D\u65B9\u5411\u306E\u529B\u304C\u5927\u304D\u304B\u3063\u305F\u3068\u5831\u544A\u3055\u308C\u3066\u3044\u308B\uFF08Oyama et al., 2014\uFF09\u3002",mer:"\u6295\u7403\u5074\u80A9\u95A2\u7BC0\u306E\u5916\u65CB\u89D2\u5EA6\u304C\u6700\u5927\u3068\u306A\u308B\u6642\u70B9\uFF08\u30A2\u30FC\u30E0\u30B3\u30C3\u30AD\u30F3\u30B0\u671F\u306E\u7D42\u308F\u308A\uFF09\u3002\u30A8\u30EA\u30FC\u30C8\u6295\u624B\u3067\u7D04175\xB0\u3068\u5831\u544A\u3055\u308C\u3066\u3044\u308B\uFF08Dillman et al., 1993\uFF09\u3002\u3053\u306E\u5024\u306F\u80F8\u90ED\u306B\u5BFE\u3059\u308B\u4E0A\u8155\u306E\u89D2\u5EA6\u3067\u3042\u308A\u3001\u80A9\u7532\u80F8\u90ED\u95A2\u7BC0\u3084\u80F8\u690E\u306E\u904B\u52D5\u3092\u542B\u3080\u3002",pev:"\u8098\u95A2\u7BC0\u306E\u4F38\u5C55\u89D2\u901F\u5EA6\u304C\u6700\u5927\u3068\u306A\u308B\u6642\u70B9\u3002\u30EA\u30EA\u30FC\u30B9\u306E\u76F4\u524D\u306B\u73FE\u308C\u308B\u3002",br:"\u30DC\u30FC\u30EB\u304C\u624B\u304B\u3089\u96E2\u308C\u308B\u77AC\u9593\uFF08\u30A2\u30FC\u30E0\u30A2\u30AF\u30BB\u30EC\u30EC\u30FC\u30B7\u30E7\u30F3\u671F\u306E\u7D42\u308F\u308A\uFF09\u3002\u30E2\u30FC\u30C9B\u306E100%\u3002\u672C\u30E2\u30C7\u30EB\u3067\u306F\u30EA\u30EA\u30FC\u30B9\u307E\u3067\u30DC\u30FC\u30EB\u3092\u624B\u90E8\u306B\u56FA\u5B9A\u3057\u3001\u30EA\u30EA\u30FC\u30B9\u5F8C\u306F\u5206\u96E2\u3057\u3066\u5F3E\u9053\u3092\u63CF\u304F\uFF08\u521D\u901F\u306F\u6559\u80B2\u7528\u306E\u4EEE\u5B9A\u5024\uFF09\u3002",pirv:"\u80A9\u95A2\u7BC0\u306E\u5185\u65CB\u89D2\u901F\u5EA6\u304C\u6700\u5927\u3068\u306A\u308B\u6642\u70B9\u3002\u30EA\u30EA\u30FC\u30B9\u4ED8\u8FD1\u306B\u73FE\u308C\u3001\u7D047000\xB0/s\u306B\u9054\u3059\u308B\u3068\u5831\u544A\u3055\u308C\u3066\u3044\u308B\uFF08Dillman et al., 1993\uFF09\u3002",mir:"\u6295\u7403\u5074\u80A9\u95A2\u7BC0\u304C\u6700\u3082\u5185\u65CB\u3057\u305F\u6642\u70B9\uFF08\u30A2\u30FC\u30E0\u30C7\u30A3\u30BB\u30EC\u30EC\u30FC\u30B7\u30E7\u30F3\u671F\u306E\u7D42\u308F\u308A\uFF09\u3002\u30EA\u30EA\u30FC\u30B9\u5F8C\u3001\u4E0A\u80A2\u306F\u6E1B\u901F\u3057\u306A\u304C\u3089\u4F53\u5E79\u306E\u524D\u3092\u6A2A\u5207\u308B\u3002",ft:"\u30D5\u30A9\u30ED\u30FC\u30B9\u30EB\u30FC\u306E\u7D42\u4E86\u3002\u672C\u30E2\u30C7\u30EB\u3067\u306F\u8EF8\u811A\u304C\u7740\u5730\u3057\u3001\u8EAB\u4F53\u306E\u6E1B\u901F\u304C\u7D42\u308F\u308B\u6642\u70B9\u3068\u3057\u3066\u5B9A\u7FA9\uFF08\u30E2\u30FC\u30C9A\u306E100%\uFF09\u3002"},cf=[{id:"Dillman1993",a:"Dillman CJ, Fleisig GS, Andrews JR",y:1993,t:"Biomechanics of pitching with emphasis upon shoulder kinematics",j:"Journal of Orthopaedic & Sports Physical Therapy, 18(2), 402\u2013408",doi:"10.2519/jospt.1993.18.2.402",use:"\u5C40\u9762\u533A\u5206\u3001MER\u7D04175\xB0\u3001\u30EA\u30EA\u30FC\u30B9\u524D\u7D0430 ms\u306E\u5185\u65CB\u3001\u5185\u65CB\u89D2\u901F\u5EA6\u7D047000\xB0/s\uFF08\u533A\u5206\u2461\uFF09"},{id:"Fleisig1995",a:"Fleisig GS, Andrews JR, Dillman CJ, Escamilla RF",y:1995,t:"Kinetics of baseball pitching with implications about injury mechanisms",j:"American Journal of Sports Medicine, 23(2), 233\u2013239",doi:"10.1177/036354659502300218",use:"\u5C40\u9762\u533A\u5206\u3068\u300CMER\u76F4\u524D\u30FB\u30EA\u30EA\u30FC\u30B9\u76F4\u5F8C\u300D\u304C\u529B\u5B66\u7684\u306B\u91CD\u8981\u306A\u6642\u70B9\u3067\u3042\u308B\u3053\u3068\u306E\u80CC\u666F\uFF08\u904B\u52D5\u529B\u5B66\u5024\u306F\u672C\u30A2\u30D7\u30EA\u3067\u306F\u7B97\u51FA\u3057\u306A\u3044\uFF09"},{id:"Fleisig1999",a:"Fleisig GS, Barrentine SW, Zheng N, Escamilla RF, Andrews JR",y:1999,t:"Kinematic and kinetic comparison of baseball pitching among various levels of development",j:"Journal of Biomechanics, 32(12), 1371\u20131375",doi:"10.1016/s0021-9290(99)00127-x",use:"\u4F4D\u7F6E\u30FB\u6642\u9593\u30D1\u30E9\u30E1\u30FC\u30BF\u304C\u7AF6\u6280\u30EC\u30D9\u30EB\u9593\u3067\u985E\u4F3C\u3057\u3001\u901F\u5EA6\u30D1\u30E9\u30E1\u30FC\u30BF\u304C\u7570\u306A\u308B\u3068\u3044\u3046\u77E5\u898B\uFF08\u521D\u671F\u5024\u306E\u8003\u3048\u65B9\u306E\u80CC\u666F\uFF09"},{id:"Werner1993",a:"Werner SL, Fleisig GS, Dillman CJ, Andrews JR",y:1993,t:"Biomechanics of the elbow during baseball pitching",j:"Journal of Orthopaedic & Sports Physical Therapy, 17(6), 274\u2013278",doi:"10.2519/jospt.1993.17.6.274",use:"\u8098\u95A2\u7BC0\u306E\u904B\u52D5\u5B66\uFF08\u4F38\u5C55\u3068\u30EA\u30EA\u30FC\u30B9\u306E\u95A2\u4FC2\uFF09"},{id:"MacWilliams1998",a:"MacWilliams BA, Choi T, Perezous MK, Chao EY, McFarland EG",y:1998,t:"Characteristic ground-reaction forces in baseball pitching",j:"American Journal of Sports Medicine, 26(1), 66\u201371",doi:"10.1177/03635465980260014101",use:"\u5730\u9762\u53CD\u529B\u306E\u6A21\u5F0F\u56F3\uFF1A\u8EF8\u811A\u306E\u6295\u7403\u65B9\u54110.35 BW\u3001\u8E0F\u307F\u8FBC\u307F\u811A\u306E\u5236\u52D50.72 BW\uFF08\u533A\u5206\u2461\uFF09"},{id:"Guido2012",a:"Guido JA, Werner SL",y:2012,t:"Lower-extremity ground reaction forces in collegiate baseball pitchers",j:"Journal of Strength and Conditioning Research, 26(7), 1782\u20131785",doi:"10.1519/JSC.0b013e31824e1211",use:"\u8E0F\u307F\u8FBC\u307F\u811A\u306E\u925B\u76F4\u529B\uFF08\u7D04202% BW\u3001\u63A5\u5730\u5F8C\u7D0445 ms\uFF09\u306E\u53C2\u8003\u3002\u5225\u6A19\u672C\u306E\u305F\u3081\u521D\u671F\u5024\u306B\u306F\u6DF7\u5728\u3055\u305B\u3066\u3044\u306A\u3044"},{id:"McNally2015",a:"McNally MP, Borstad JD, O\xF1ate JA, Chaudhari AMW",y:2015,t:"Stride leg ground reaction forces predict throwing velocity in adult recreational baseball pitchers",j:"Journal of Strength and Conditioning Research, 29(10), 2708\u20132715",doi:"10.1519/JSC.0000000000000937",use:"\u8E0F\u307F\u8FBC\u307F\u811A\u306E\u5730\u9762\u53CD\u529B\u3068\u7403\u901F\u306E\u95A2\u4FC2\uFF08\u89E3\u8AAC\uFF09"},{id:"Kageyama2014",a:"Kageyama M, Sugiyama T, Takai Y, Kanehisa H, Maeda A",y:2014,t:"Kinematic and kinetic profiles of trunk and lower limbs during baseball pitching in collegiate pitchers",j:"Journal of Sports Science and Medicine, 13(4), 742\u2013750",doi:null,url:"https://pubmed.ncbi.nlm.nih.gov/25435765/",use:"\u4E0B\u80A2\u30FB\u4F53\u5E79\u306E\u904B\u52D5\u5B66\u3068\u5730\u9762\u53CD\u529B\uFF08\u89E3\u8AAC\uFF09"},{id:"Werner2008",a:"Werner SL, Suri M, Guido JA, Meister K, Jones DG",y:2008,t:"Relationships between ball velocity and throwing mechanics in collegiate baseball pitchers",j:"Journal of Shoulder and Elbow Surgery, 17(6), 905\u2013908",doi:"10.1016/j.jse.2008.04.002",use:"\u6295\u7403\u901F\u5EA6\u3068\u52D5\u4F5C\u306E\u95A2\u4FC2\uFF08\u89E3\u8AAC\uFF09"},{id:"Fortenbaugh2009",a:"Fortenbaugh D, Fleisig GS, Andrews JR",y:2009,t:"Baseball pitching biomechanics in relation to injury risk and performance",j:"Sports Health, 1(4), 314\u2013320",doi:"10.1177/1941738109338546",use:"\u63A5\u5730\u6642\u306E\u8DB3\u90E8\u4F4D\u7F6E\u30FB\u5411\u304D\u3001\u80A9\u5916\u8EE2\u3001\u30B9\u30C6\u30C3\u30D7\u9577\u3001\u819D\u4F38\u5C55\u3001\u4F53\u5E79\u524D\u50BE\u3068\u7403\u901F\u30FB\u904B\u52D5\u529B\u5B66\u306E\u95A2\u4FC2\uFF08\u7DCF\u8AAC\uFF09"},{id:"Oyama2014",a:"Oyama S, Yu B, Blackburn JT, Padua DA, Li L, Myers JB",y:2014,t:"Improper trunk rotation sequence is associated with increased maximal shoulder external rotation angle and shoulder joint force in high school baseball pitchers",j:"American Journal of Sports Medicine, 42(9), 2089\u20132094",doi:"10.1177/0363546514536871",use:"\u9AA8\u76E4\u30FB\u80F8\u90ED\u306E\u56DE\u65CB\u9806\u5E8F\uFF08\u89E3\u8AAC\u3001\u6B63\u898F\u5316\u6642\u9593\u306E\xB13.7%\u306E\u5224\u5B9A\u5E45\uFF09"},{id:"Scarborough2020",a:"Scarborough DM, Bassett AJ, Mayer LW, Berkson EM",y:2020,t:"Kinematic sequence patterns in the overhead baseball pitch",j:"Sports Biomechanics, 19(5), 569\u2013586",doi:"10.1080/14763141.2018.1503321",use:"\u30AD\u30CD\u30DE\u30C6\u30A3\u30C3\u30AF\u30B7\u30FC\u30AF\u30A8\u30F3\u30B9\u306E\u591A\u69D8\u6027\uFF08\u5B8C\u5168\u306A\u8FD1\u4F4D\u2192\u9060\u4F4D\u9806\u5E8F\u306F\u5C11\u6570\uFF09"},{id:"Howenstein2019",a:"Howenstein J, Kipp K, Sabick MB",y:2019,t:"Energy flow analysis to investigate youth pitching velocity and efficiency",j:"Medicine & Science in Sports & Exercise, 51(3), 523\u2013531",doi:"10.1249/MSS.0000000000001813",use:"\u904B\u52D5\u9023\u9396\u306E\u30A8\u30CD\u30EB\u30AE\u30FC\u30D5\u30ED\u30FC\uFF08\u89E3\u8AAC\uFF09"},{id:"Crotin2014",a:"Crotin RL, Kozlowski K, Horvath P, Ramsey DK",y:2014,t:"Altered stride length in response to increasing exertion among baseball pitchers",j:"Medicine & Science in Sports & Exercise, 46(3), 565\u2013571",doi:"10.1249/MSS.0b013e3182a79cd9",use:"\u30B9\u30C6\u30C3\u30D7\u9577\u306E\u5909\u66F4\uFF08\xB125%\uFF09\u306E\u5B9F\u9A13\u4F8B\uFF08\u30B9\u30C6\u30C3\u30D7\u5E45\u30D1\u30CD\u30EB\u306E\u89E3\u8AAC\uFF09"},{id:"Wu2002",a:"Wu G, Siegler S, Allard P, et al.",y:2002,t:"ISB recommendation on definitions of joint coordinate system of various joints for the reporting of human joint motion\u2014part I: ankle, hip, and spine",j:"Journal of Biomechanics, 35(4), 543\u2013548",doi:"10.1016/s0021-9290(01)00222-6",use:"\u80A1\u95A2\u7BC0\u30FB\u4F53\u5E79\u306E\u95A2\u7BC0\u5EA7\u6A19\u7CFB\u306E\u53C2\u8003"},{id:"Wu2005",a:"Wu G, van der Helm FCT, Veeger HEJ, et al.",y:2005,t:"ISB recommendation on definitions of joint coordinate systems of various joints for the reporting of human joint motion\u2014Part II: shoulder, elbow, wrist and hand",j:"Journal of Biomechanics, 38(5), 981\u2013992",doi:"10.1016/j.jbiomech.2004.05.042",use:"\u80A9\u95A2\u7BC0\uFF08\u4E0A\u8155\u80F8\u90ED\uFF09\u306E\u56DE\u8EE2\u9806\u5E8F Y\u2013X\u2032\u2013Y\u2033 \u306E\u53C2\u8003"}],hf=["Winter DA (2009). Biomechanics and Motor Control of Human Movement, 4th ed. Wiley.\uFF08\u8EAB\u4F53\u90E8\u5206\u306E\u9577\u3055\u6BD4\u30FB\u8CEA\u91CF\u6BD4\u30FB\u91CD\u5FC3\u4F4D\u7F6E\u3002\u66F8\u7C4D\u306E\u305F\u3081\u67FB\u8AAD\u4ED8\u304D\u539F\u8457\u8AD6\u6587\u3067\u306F\u306A\u3044\uFF09","Drillis R, Contini R (1966). Body segment parameters. Report 1166-03, New York University.\uFF08\u8EAB\u9577\u6BD4\u306E\u51FA\u5178\u3002\u6280\u8853\u5831\u544A\uFF09","Dempster WT (1955). Space requirements of the seated operator. WADC Technical Report 55-159.\uFF08\u8CEA\u91CF\u6BD4\u306E\u51FA\u5178\u3002\u6280\u8853\u5831\u544A\uFF09","Official Baseball Rules\uFF08\u30DE\u30A6\u30F3\u30C9\u5BF8\u6CD5\uFF1A\u9AD8\u305510\u30A4\u30F3\u30C1\u3001\u6295\u624B\u677F\u524D\u65B96\u30A4\u30F3\u30C1\u304B\u30891\u30D5\u30A3\u30FC\u30C8\u306B\u3064\u304D1\u30A4\u30F3\u30C1\u306E\u50BE\u659C\u3001\u6295\u624B\u677F\u524D\u7E01\u304B\u3089\u672C\u5841\u307E\u306760\u30D5\u30A3\u30FC\u30C86\u30A4\u30F3\u30C1\uFF09"],uf=[["\u9AA8\u76E4\u56DE\u65CB\u89D2\u5EA6","\u5DE6\u53F3\u80A1\u95A2\u7BC0\u4E2D\u5FC3\u3092\u7D50\u3076\u7DDA\uFF08\u53F3\u2192\u5DE6\uFF09\u304B\u3089\u6C42\u3081\u305F\u9AA8\u76E4\u524D\u65B9\u30D9\u30AF\u30C8\u30EB\u3092\u6C34\u5E73\u9762\u306B\u6295\u5F71\u3057\u305F\u5411\u304D","\u524D\u65B9\u30D9\u30AF\u30C8\u30EB\u304C\u6295\u7403\u65B9\u5411\u306B\u76F4\u4EA4\uFF08\u4E09\u5841\u5074\u3092\u5411\u304F\u5B8C\u5168\u306A\u6A2A\u5411\u304D\uFF09","\u6295\u7403\u65B9\u5411\u3078\u958B\u304F\u5411\u304D\uFF08\u53F3\u6295\u3052\u3092\u4E0A\u304B\u3089\u898B\u3066\u53CD\u6642\u8A08\u56DE\u308A\uFF09","\u6C34\u5E73\u9762\u6295\u5F71"],["\u80F8\u90ED\u56DE\u65CB\u89D2\u5EA6","\u80F8\u90ED\u5EA7\u6A19\u7CFB\u306E\u5DE6\u53F3\u8EF8\u3092\u6C34\u5E73\u9762\u306B\u6295\u5F71\u3057\u305F\u5411\u304D","\u540C\u4E0A","\u540C\u4E0A","\u6C34\u5E73\u9762\u6295\u5F71"],["\u9AA8\u76E4\u3068\u80F8\u90ED\u306E\u56DE\u65CB\u89D2\u5EA6\u5DEE","\u9AA8\u76E4\u56DE\u65CB\u89D2\u5EA6 \u2212 \u80F8\u90ED\u56DE\u65CB\u89D2\u5EA6","0\uFF08\u540C\u3058\u5411\u304D\uFF09","\u9AA8\u76E4\u304C\u80F8\u90ED\u3088\u308A\u958B\u3044\u3066\u3044\u308B","\u2014"],["\u9AA8\u76E4\uFF0F\u80F8\u90ED\u306E\u56DE\u65CB\u89D2\u901F\u5EA6","\u30BB\u30B0\u30E1\u30F3\u30C8\u89D2\u901F\u5EA6\u30D9\u30AF\u30C8\u30EB\u306E\u9577\u8EF8\uFF08Y\u8EF8\uFF09\u6210\u5206\u3002\u96A3\u63A5\u30D5\u30EC\u30FC\u30E0\u306E\u59FF\u52E2\u56DB\u5143\u6570\u306E\u5DEE\u5206\u304B\u3089\u7B97\u51FA","\u2014","\u6295\u7403\u65B9\u5411\u3078\u958B\u304F\u56DE\u65CB","\u4E2D\u5FC3\u5DEE\u5206\uFF08\xB12 ms\uFF09"],["\u4F53\u5E79\u524D\u50BE\u89D2\u5EA6","\u80A1\u95A2\u7BC0\u4E2D\u5FC3\u306E\u4E2D\u70B9\u2192\u5DE6\u53F3\u80A9\u95A2\u7BC0\u4E2D\u5FC3\u306E\u4E2D\u70B9\u306E\u30D9\u30AF\u30C8\u30EB\u3092\u77E2\u72B6\u9762\uFF08X\u2013Y\uFF09\u306B\u6295\u5F71\u3057\u3001\u925B\u76F4\u304B\u3089\u306E\u89D2\u5EA6","\u76F4\u7ACB","\u672C\u5841\u65B9\u5411\u3078\u50BE\u304F","\u6295\u5F71\u89D2"],["\u4F53\u5E79\u5074\u5C48\u89D2\u5EA6","\u540C\u30D9\u30AF\u30C8\u30EB\u3092\u524D\u984D\u9762\uFF08Z\u2013Y\uFF09\u306B\u6295\u5F71\u3057\u3001\u925B\u76F4\u304B\u3089\u306E\u89D2\u5EA6","\u76F4\u7ACB","\u30B0\u30ED\u30FC\u30D6\u5074\uFF08\u975E\u6295\u7403\u5074\uFF09\u3078\u50BE\u304F","\u6295\u5F71\u89D2"],["\u9AA8\u76E4\u524D\u50BE\u30FB\u5074\u65B9\u50BE\u659C","\u9AA8\u76E4\u5EA7\u6A19\u7CFB\u306E\u30AA\u30A4\u30E9\u30FC\u89D2\uFF08Y\u56DE\u65CB\u2192Z\u5074\u65B9\u50BE\u659C\u2192X\u524D\u50BE\uFF09","\u89E3\u5256\u5B66\u7684\u7ACB\u4F4D","\u524D\u50BE\uFF1A\u524D\u65B9\u3078\uFF0F\u5074\u65B9\u50BE\u659C\uFF1A\u975E\u6295\u7403\u5074\u306E\u9AA8\u76E4\u304C\u4E0A\u304C\u308B","Y\u2013Z\u2013X"],["\u80A9\u95A2\u7BC0\u5916\u8EE2\uFF08\u6319\u4E0A\uFF09","\u80F8\u90ED\u306B\u5BFE\u3059\u308B\u4E0A\u8155\u3002ISB\u63A8\u5968\u306E\u4E0A\u8155\u80F8\u90ED\u7CFB Y\u2013X\u2032\u2013Y\u2033\uFF08\u6319\u4E0A\u9762\u2192\u6319\u4E0A\u2192\u8EF8\u56DE\u65CB\uFF09\u306E\u7B2C2\u89D2","\u4E0A\u8155\u304C\u4F53\u5E79\u306B\u6CBF\u3063\u3066\u4E0B\u5782","\u6319\u4E0A","Y\u2013X\u2032\u2013Y\u2033"],["\u80A9\u95A2\u7BC0\u6C34\u5E73\u5185\u8EE2","\u540C\u7B2C1\u89D2\uFF08\u6319\u4E0A\u9762\uFF09\u30020\xB0=\u4E0A\u8155\u304C\u80F8\u90ED\u306E\u524D\u984D\u9762\u5185","\u524D\u984D\u9762","\u524D\u65B9\uFF08\u6C34\u5E73\u5185\u8EE2\uFF09\u3002\u8CA0\u5024\u306F\u6C34\u5E73\u5916\u8EE2","Y\u2013X\u2032\u2013Y\u2033"],["\u80A9\u95A2\u7BC0\u5916\u65CB","\u540C\u7B2C3\u89D2\uFF08\u8EF8\u56DE\u65CB\uFF09","\u5916\u8EE290\xB0\u30FB\u8098\u5C48\u66F290\xB0\u3067\u524D\u8155\u304C\u80F8\u90ED\u524D\u65B9\u3092\u5411\u304F","\u5916\u65CB\uFF08\u524D\u8155\u304C\u5F8C\u65B9\u3078\u5012\u308C\u308B\u5411\u304D\uFF09\u3002\u8CA0\u5024\u306F\u5185\u65CB","Y\u2013X\u2032\u2013Y\u2033"],["\u80A9\u95A2\u7BC0\u5C48\u66F2\uFF08\u6D3E\u751F\u5024\uFF09","\u4E0A\u8155\u9577\u8EF8\u304C\u80F8\u90ED\u306E\u524D\u984D\u9762\u304B\u3089\u524D\u65B9\u3078\u50BE\u304F\u89D2\u5EA6 asin(\u4E0A\u8155\u5358\u4F4D\u30D9\u30AF\u30C8\u30EB\u306E\u80F8\u90ED\u524D\u65B9\u6210\u5206)\u3002\u72EC\u7ACB\u3057\u305F\u81EA\u7531\u5EA6\u3067\u306F\u306A\u304F\u8868\u793A\u306E\u307F\uFF08\u91CD\u8907\u6307\u5B9A\u3092\u907F\u3051\u308B\u305F\u3081\uFF09","\u4E0A\u8155\u304C\u524D\u984D\u9762\u5185","\u524D\u65B9\uFF08\u5C48\u66F2\uFF09","\u5916\u8EE2\u30FB\u6C34\u5E73\u5185\u8EE2\u304B\u3089\u6D3E\u751F"],["\u8098\u95A2\u7BC0\u5C48\u66F2","\u4E0A\u8155\u30D9\u30AF\u30C8\u30EB\uFF08\u80A9\u2192\u8098\uFF09\u3068\u524D\u8155\u30D9\u30AF\u30C8\u30EB\uFF08\u8098\u2192\u624B\u95A2\u7BC0\uFF09\u306E\u306A\u3059\u89D2","\u5B8C\u5168\u4F38\u5C55","\u5C48\u66F2","2\u30D9\u30AF\u30C8\u30EB\u89D2"],["\u524D\u8155\u56DE\u5185","\u4E0A\u8155\u5EA7\u6A19\u7CFB\u306B\u5BFE\u3059\u308B\u524D\u8155\u306E\u9577\u8EF8\u56DE\u65CB","\u4E2D\u9593\u4F4D\uFF08\u6BCD\u6307\u304C\u4E0A\u30FB\u624B\u638C\u304C\u5185\u5074\uFF09","\u56DE\u5185","\u2014"],["\u624B\u95A2\u7BC0\u638C\u5C48\u30FB\u6A48\u5C48","\u524D\u8155\u5EA7\u6A19\u7CFB\u306B\u5BFE\u3059\u308B\u624B\u90E8\u306E\u30AA\u30A4\u30E9\u30FC\u89D2\uFF08X\u2192Z\uFF09","\u4E2D\u9593\u4F4D","\u638C\u5C48\uFF0F\u6A48\u5C48","X\u2013Z\u2013Y"],["\u80A1\u95A2\u7BC0\u5C48\u66F2\u30FB\u5185\u5916\u8EE2\u30FB\u5185\u5916\u65CB","\u9AA8\u76E4\u5EA7\u6A19\u7CFB\u306B\u5BFE\u3059\u308B\u5927\u817F\u306E\u30AA\u30A4\u30E9\u30FC\u89D2\uFF08X\u5C48\u66F2\u2192Z\u5185\u5916\u8EE2\u2192Y\u56DE\u65CB\uFF09","\u89E3\u5256\u5B66\u7684\u7ACB\u4F4D","\u5C48\u66F2\uFF0F\u5916\u8EE2\uFF0F\u5185\u65CB","X\u2013Z\u2013Y\uFF08ISB 2002\u306B\u6E96\u3058\u305F\u9806\u5E8F\uFF09"],["\u819D\u95A2\u7BC0\u5C48\u66F2","\u5927\u817F\u30D9\u30AF\u30C8\u30EB\u3068\u4E0B\u817F\u30D9\u30AF\u30C8\u30EB\u306E\u306A\u3059\u89D2","\u5B8C\u5168\u4F38\u5C55","\u5C48\u66F2","2\u30D9\u30AF\u30C8\u30EB\u89D2"],["\u8DB3\u95A2\u7BC0\u5E95\u80CC\u5C48","\u4E0B\u817F\u9577\u8EF8\u3068\u8DB3\u90E8\u524D\u65B9\u8EF8\u306E\u306A\u3059\u89D2 \u2212 90\xB0","\u4E0B\u817F\u22A5\u8DB3\u5E95","\u5E95\u5C48","2\u30D9\u30AF\u30C8\u30EB\u89D2"],["\u8DB3\u90E8\u306E\u5411\u304D","\u8DB3\u90E8\u524D\u65B9\u8EF8\u3092\u6C34\u5E73\u9762\u306B\u6295\u5F71\u3057\u305F\u3001\u6295\u7403\u65B9\u5411\u304B\u3089\u306E\u89D2\u5EA6","\u6295\u7403\u65B9\u5411","\u6295\u7403\u8155\u5074\uFF08\u30AF\u30ED\u30FC\u30BA\u30C9\uFF09\u3078\u5411\u304F","\u6295\u5F71\u89D2"]],df=[["\u30B9\u30C6\u30C3\u30D7\u9577 [cm]","MKH\u6642\u306E\u8EF8\u811A\u8DB3\u95A2\u7BC0\u4E2D\u5FC3\u3068FC\u6642\u306E\u8E0F\u307F\u8FBC\u307F\u811A\u8DB3\u95A2\u7BC0\u4E2D\u5FC3\u306E\u6295\u7403\u65B9\u5411\uFF08X\uFF09\u8DDD\u96E2"],["\u30B9\u30C6\u30C3\u30D7\u9577\u8EAB\u9577\u6BD4 [%]","\u30B9\u30C6\u30C3\u30D7\u9577 \xF7 \u8EAB\u9577 \xD7 100"],["\u30B9\u30C6\u30C3\u30D7\u65B9\u5411 [deg]","atan2(\u5DE6\u53F3\u65B9\u5411\u8DDD\u96E2, \u30B9\u30C6\u30C3\u30D7\u9577)\u3002\u6B63\uFF1D\u30A4\u30F3\u30B9\u30C6\u30C3\u30D7\uFF08\u6295\u7403\u8155\u5074\u3078\u8E0F\u307F\u51FA\u3059\uFF09"],["\u8EAB\u4F53\u91CD\u5FC3 [m]","\u03A3(m_i\xB7r_i) \xF7 \u03A3m_i\u3002m_i\u306FDempster/Winter\u306E\u8CEA\u91CF\u6BD4\u3001r_i\u306F\u5404\u30BB\u30B0\u30E1\u30F3\u30C8\u91CD\u5FC3\uFF08\u56DB\u80A2\u306F\u8FD1\u4F4D\u7AEF\u304B\u3089\u306E\u6BD4\u3001\u4F8B\uFF1A\u4E0A\u81550.436\u3001\u5927\u817F0.433\uFF09"],["\u9AA8\u76E4\u30FB\u80F8\u90ED\u56DE\u65CB\u89D2\u5EA6 [deg]","a = Y \xD7 r\uFF08r\u306F\u53F3\u2192\u5DE6\u306E\u5DE6\u53F3\u8EF8\uFF09\u3001\u03B8 = atan2(a_x, a_z)"],["\u56DE\u65CB\u89D2\u901F\u5EA6 [deg/s]","\u03C9 = 2\xB7log(q(t+\u0394t)\xB7q(t\u2212\u0394t)\u207B\xB9) / (2\u0394t)\u3001\u9577\u8EF8\u6210\u5206 \u03C9\xB7\u0177_segment"],["\u80A9\u95A2\u7BC0\u5185\u65CB\u89D2\u901F\u5EA6 [deg/s]","\u2212d(\u5916\u65CB\u89D2\u5EA6)/dt\uFF08\u4E2D\u5FC3\u5DEE\u5206\u3001\u0394t = 2 ms\uFF09"],["\u8098\u95A2\u7BC0\u4F38\u5C55\u89D2\u901F\u5EA6 [deg/s]","\u2212d(\u8098\u5C48\u66F2\u89D2\u5EA6)/dt"],["\u4F53\u5E79\u524D\u50BE [deg]","atan2(\u0394x, \u0394y)\u3001\u0394 = \u80A9\u4E2D\u70B9 \u2212 \u80A1\u95A2\u7BC0\u4E2D\u70B9"],["\u4F53\u5E79\u5074\u5C48 [deg]","atan2(\u2212\u0394z, \u0394y)"],["\u80A9\u95A2\u7BC0\u89D2\u5EA6","R = R_thorax\u207B\xB9\xB7R_humerus \u3092 Ry(\u6C34\u5E73\u5185\u8EE2)\xB7Rz(\u2212\u5916\u8EE2)\xB7Ry(\u2212\u5916\u65CB)\uFF08\u53F3\uFF09\u306B\u5206\u89E3"],["\u30EA\u30EA\u30FC\u30B9\u9AD8 [cm]","BR\u6642\u306E\u30DC\u30FC\u30EB\u4E2D\u5FC3\u306E\u9AD8\u3055 \u2212 \u30D5\u30A3\u30FC\u30EB\u30C9\u9762\uFF08\u30DE\u30A6\u30F3\u30C9\u4F7F\u7528\u6642\u306F\u6295\u624B\u677F\u4E0A\u9762\u221225.4 cm\uFF09"],["\u30EA\u30EA\u30FC\u30B9\u306E\u5DE6\u53F3\u4F4D\u7F6E [cm]","BR\u6642\u306E\u30DC\u30FC\u30EB\u4E2D\u5FC3\u306EZ\u5EA7\u6A19\uFF08\u6295\u7403\u8155\u5074\u3092\u6B63\uFF09"],["\u30A8\u30AF\u30B9\u30C6\u30F3\u30B7\u30E7\u30F3 [cm]","BR\u6642\u306E\u30DC\u30FC\u30EB\u4E2D\u5FC3\u3068\u6295\u624B\u677F\u524D\u7E01\u306E\u6295\u7403\u65B9\u5411\u8DDD\u96E2"],["\u30A2\u30FC\u30E0\u30B9\u30ED\u30C3\u30C8 [deg]","BR\u6642\u306E\u300C\u6295\u7403\u5074\u80A9\u95A2\u7BC0\u4E2D\u5FC3\u2192\u30DC\u30FC\u30EB\u4E2D\u5FC3\u300D\u30D9\u30AF\u30C8\u30EB\u306E\u524D\u984D\u9762\u4E0A\u306E\u6C34\u5E73\u304B\u3089\u306E\u89D2\u5EA6\uFF0890\xB0\uFF1D\u771F\u4E0A\uFF09"]],ff=["\u672C\u30A2\u30D7\u30EA\u306E\u52D5\u4F5C\u306F\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u306A\u304F\u3001\u6587\u732E\u3067\u5831\u544A\u3055\u308C\u305F\u7BC4\u56F2\u3092\u53C2\u8003\u306B\u30D1\u30E9\u30E1\u30FC\u30BF\u304B\u3089\u751F\u6210\u3057\u305F\u6559\u80B2\u7528\u306E\u5408\u6210\u30E2\u30C7\u30EB\uFF08\u533A\u5206\u2463\u2464\uFF09\u3067\u3042\u308B\u3002\u7279\u5B9A\u306E\u6295\u624B\u3092\u518D\u73FE\u3057\u305F\u3082\u306E\u3067\u306F\u306A\u3044\u3002","\u5404\u95A2\u7BC0\u89D2\u5EA6\u30FB\u89D2\u901F\u5EA6\u30FB\u91CD\u5FC3\u306F\u5408\u6210\u30E2\u30C7\u30EB\u306E\u5EA7\u6A19\u304B\u3089\u8A08\u7B97\u3057\u305F\u5024\u3067\u3042\u308A\u3001\u305D\u306E\u5024\u304B\u3089\u7403\u901F\u30FB\u50B7\u5BB3\u30EA\u30B9\u30AF\u30FB\u95A2\u7BC0\u30C8\u30EB\u30AF\u30FB\u5730\u9762\u53CD\u529B\u3092\u63A8\u5B9A\u30FB\u65AD\u5B9A\u3059\u308B\u3053\u3068\u306F\u3067\u304D\u306A\u3044\u3002","\u5730\u9762\u53CD\u529B\u306F\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3092\u8AAD\u307F\u8FBC\u307E\u306A\u3044\u9650\u308A\u3001\u6587\u732E\u5024\u3092\u76EE\u5B89\u3068\u3057\u305F\u6A21\u5F0F\u56F3\uFF08\u6559\u80B2\u7528\uFF09\u3067\u3042\u308B\u3002\u904B\u52D5\u5B66\u30C7\u30FC\u30BF\u304B\u3089\u63A8\u5B9A\u3057\u305F\u3082\u306E\u3067\u306F\u306A\u3044\u3002","\u30EA\u30EA\u30FC\u30B9\u5F8C\u306E\u30DC\u30FC\u30EB\u306E\u521D\u901F\uFF08140 km/h\uFF09\u3068\u65B9\u5411\u306F\u8868\u793A\u7528\u306E\u4EEE\u5B9A\u5024\u3067\u3001\u30E2\u30C7\u30EB\u306E\u624B\u90E8\u901F\u5EA6\u304B\u3089\u8A08\u7B97\u3057\u305F\u3082\u306E\u3067\u306F\u306A\u3044\u3002","\u30BB\u30B0\u30E1\u30F3\u30C8\u306F\u525B\u4F53\u3067\u3001\u76AE\u819A\u30FB\u7B4B\u306E\u5909\u5F62\u3001\u80A9\u7532\u4E0A\u8155\u30EA\u30BA\u30E0\u3001\u810A\u67F1\u306E\u5206\u7BC0\u904B\u52D5\u3001\u8DB3\u90E8\u306E\u5185\u5916\u53CD\u306F\u7C21\u7565\u5316\u3057\u3066\u3044\u308B\u3002\u80A9\u7532\u9AA8\u306E\u89D2\u5EA6\u306F\u80A9\u95A2\u7BC0\u4E2D\u5FC3\u306E\u4F4D\u7F6E\u3068\u5916\u89B3\u306E\u307F\u306B\u53CD\u6620\u3055\u308C\u3001\u4E0A\u8155\u89D2\u5EA6\u306F\u80F8\u90ED\u57FA\u6E96\uFF08\u4E0A\u8155\u80F8\u90ED\u89D2\uFF09\u3067\u5B9A\u7FA9\u3057\u3066\u3044\u308B\u3002","\u4E21\u624B\u3092\u5408\u308F\u305B\u3066\u3044\u308B\u5C40\u9762\uFF08\u6295\u7403\u958B\u59CB\u301CHS\uFF09\u3067\u306F\u3001\u4E0A\u80A2\u306FIK\u306B\u3088\u308A\u4E21\u624B\u306E\u4F4D\u7F6E\u304B\u3089\u6C7A\u307E\u308B\u305F\u3081\u3001\u95A2\u7BC0\u89D2\u5EA6\u306E\u7DE8\u96C6\u306F\u53CD\u6620\u3055\u308C\u306B\u304F\u3044\u3002\u63A5\u5730\u4E2D\u306E\u4E0B\u80A2\u306FIK\uFF08\u9AA8\u76E4\u4F4D\u7F6E\u3068\u8DB3\u90E8\u4F4D\u7F6E\u304B\u3089\u6C7A\u5B9A\uFF09\u3067\u3042\u308A\u3001\u80A1\u95A2\u7BC0\u5C48\u66F2\u30FB\u5185\u5916\u8EE2\u306F\u8868\u793A\u306E\u307F\u3068\u306A\u308B\u3002","\u7814\u7A76\u9593\u3067\u89D2\u5EA6\u306E\u5B9A\u7FA9\u30FB\u5EA7\u6A19\u7CFB\u304C\u7570\u306A\u308B\u305F\u3081\u3001\u6587\u732E\u5024\u3068\u672C\u30A2\u30D7\u30EA\u306E\u5024\u3092\u76F4\u63A5\u6BD4\u8F03\u3059\u308B\u5834\u5408\u306F\u3001\u4E0A\u8A18\u306E\u5B9A\u7FA9\u306E\u9055\u3044\u306B\u6CE8\u610F\u3059\u308B\u3053\u3068\u3002"],pf=[["\u2460","\u672C\u4EBA\u306E\u5B9F\u6E2C\u30C7\u30FC\u30BF","\u8AAD\u307F\u8FBC\u3093\u3060\u5730\u9762\u53CD\u529BCSV\uFF0F\u30C1\u30E3\u30F3\u30CD\u30EBCSV\uFF08\u300C\u5B9F\u6E2C\u300D\u3068\u3057\u3066\u8AAD\u307F\u8FBC\u3093\u3060\u5834\u5408\uFF09"],["\u2461","\u7814\u7A76\u8AD6\u6587\u306B\u8A18\u8F09\u3055\u308C\u305F\u6570\u5024","MER 175\xB0\u3001\u5185\u65CB\u89D2\u901F\u5EA6\u30D4\u30FC\u30AF\u7D047000\xB0/s\u3001MER\u306FBR\u7D0430 ms\u524D\uFF08Dillman 1993\uFF09\u3001\u8EF8\u811A0.35 BW\u30FB\u8E0F\u307F\u8FBC\u307F\u811A0.72 BW\uFF08MacWilliams 1998\uFF09"],["\u2462","\u7814\u7A76\u8AD6\u6587\u304B\u3089\u7B97\u51FA\u3057\u305F\u6570\u5024","\u8EAB\u4F53\u90E8\u5206\u306E\u9577\u3055\u6BD4\u30FB\u8CEA\u91CF\u6BD4\u30FB\u91CD\u5FC3\u4F4D\u7F6E\u6BD4\uFF08Winter 2009\u306E\u8868\u304B\u3089\u7B97\u51FA\uFF09"],["\u2463","\u88DC\u9593\u306B\u3088\u3063\u3066\u751F\u6210\u3057\u305F\u6570\u5024","\u30AD\u30FC\u30D5\u30EC\u30FC\u30E0\u9593\u306EPCHIP\u88DC\u9593\u3001\u30D9\u30EB\u578B\u89D2\u901F\u5EA6\u30D7\u30ED\u30D5\u30A1\u30A4\u30EB\u3001500 Hz\u306E\u5168\u6642\u7CFB\u5217"],["\u2464","\u6559\u80B2\u76EE\u7684\u3067\u4EEE\u5B9A\u3057\u305F\u6570\u5024","\u30B9\u30C6\u30C3\u30D7\u957783%\u3001\u819D\u89D2\u5EA6\u3001\u4F53\u5E79\u524D\u50BE\u3001\u56DE\u65CB\u30BF\u30A4\u30DF\u30F3\u30B0\u3001\u9AA8\u76E4\u30FB\u80F8\u90ED\u30FB\u8098\u306E\u30D4\u30FC\u30AF\u89D2\u901F\u5EA6\u306A\u3069\uFF08\u6587\u732E\u306E\u5831\u544A\u7BC4\u56F2\u3092\u53C2\u8003\u306B\u8A2D\u5B9A\uFF09"]];var Ah=[{id:"piv",jp:"\u8EF8\u811A",en:"Pivot leg",joints:["hipR","kneeR","ankleR"]},{id:"str",jp:"\u8E0F\u307F\u8FBC\u307F\u811A",en:"Stride leg",joints:["hipL","kneeL","ankleL"]},{id:"pel",jp:"\u9AA8\u76E4",en:"Pelvis",joints:["pelvis"]},{id:"trk",jp:"\u4F53\u5E79\u30FB\u80F8\u90ED",en:"Trunk / Thorax",joints:["T12","C7"]},{id:"arm",jp:"\u6295\u7403\u5074\u4E0A\u80A2",en:"Throwing arm",joints:["shR","elR","wrR"]},{id:"glv",jp:"\u975E\u6295\u7403\u5074\u4E0A\u80A2",en:"Glove arm",joints:["shL","elL","wrL"]}],mf="\u63A5\u5730\u4E2D\u306FIK\uFF08\u9AA8\u76E4\u4F4D\u7F6E\u3068\u8DB3\u90E8\u4F4D\u7F6E\uFF09\u3067\u6C7A\u307E\u308B\u305F\u3081\u8868\u793A\u306E\u307F",sy=(n,t,e)=>n.C[(t==="R"?"piv":"str")+".hy"](e)<=.002,tr=(n,t)=>(e,i)=>{let s=n==="R"?"piv":"str",r=sy(e,n,i);switch(t){case"knee":return r?n==="R"&&i>=0?{ro:"\u63A5\u5730\u5F8C\u306E\u8EF8\u811A\u306F\u5F15\u304D\u305A\u308A\u5C40\u9762\u306E\u305F\u3081IK\u3067\u6C7A\u5B9A\uFF08\u8868\u793A\u306E\u307F\uFF09"}:{ch:"pelvis.y",step:.01}:{ch:s+".hy",step:.01};case"hipFlex":return r?{ro:mf}:{ch:s+".x",step:.02};case"hipAbd":return r?{ro:mf}:{ch:s+".z",step:.02};case"hipRot":return{ch:s+".swivel",step:5};case"ankle":return{ch:s+".pitch",step:5};case"footDir":return{ch:s+".yaw",step:5}}},Yn=n=>(t,e)=>t.C["hands.w"](e)>.5?{ro:"\u4E21\u624B\u3092\u5408\u308F\u305B\u3066\u3044\u308B\u5C40\u9762\u306F\u4E21\u624B\u306E\u4F4D\u7F6E\u304B\u3089IK\u3067\u6C7A\u5B9A\uFF08\u8868\u793A\u306E\u307F\uFF09"}:{ch:n,step:5},jn=n=>()=>({ch:n,step:5}),Rh=[...["R","L"].flatMap(n=>{let t=n==="R"?"piv":"str";return[{g:t,k:"hipFlex"+n,jp:"\u80A1\u95A2\u7BC0 \u5C48\u66F2(+)\u30FB\u4F38\u5C55(\u2212)",en:"Hip flexion / extension",min:-60,max:140,j:"hip"+n,h:tr(n,"hipFlex")},{g:t,k:"hipAbd"+n,jp:"\u80A1\u95A2\u7BC0 \u5916\u8EE2(+)\u30FB\u5185\u8EE2(\u2212)",en:"Hip abduction / adduction",min:-50,max:80,j:"hip"+n,h:tr(n,"hipAbd")},{g:t,k:"hipRot"+n,jp:"\u80A1\u95A2\u7BC0 \u5185\u65CB(+)\u30FB\u5916\u65CB(\u2212)",en:"Hip internal / external rotation",min:-70,max:70,j:"hip"+n,h:tr(n,"hipRot")},{g:t,k:"knee"+n,jp:"\u819D\u95A2\u7BC0 \u5C48\u66F2(+)\u30FB\u4F38\u5C55",en:"Knee flexion / extension",min:0,max:150,j:"knee"+n,h:tr(n,"knee")},{g:t,k:"ankle"+n,jp:"\u8DB3\u95A2\u7BC0 \u5E95\u5C48(+)\u30FB\u80CC\u5C48(\u2212)",en:"Ankle plantar / dorsiflexion",min:-40,max:80,j:"ankle"+n,h:tr(n,"ankle")},{g:t,k:"footDir"+n,jp:n==="R"?"\u8DB3\u90E8\u306E\u5411\u304D\uFF08\u6295\u7403\u65B9\u5411\u57FA\u6E96\uFF09":"\u8DB3\u90E8\u306E\u5411\u304D\uFF08\u63A5\u5730\u6642\u306E\u5411\u304D\uFF09",en:"Foot progression angle",min:-40,max:120,j:"ankle"+n,h:tr(n,"footDir")}]}),{g:"pel",k:"pelvisTilt",jp:"\u9AA8\u76E4 \u524D\u50BE(+)\u30FB\u5F8C\u50BE(\u2212)",en:"Pelvic anterior / posterior tilt",min:-30,max:60,j:"pelvis",h:jn("pelvis.tilt")},{g:"pel",k:"pelvisObl",jp:"\u9AA8\u76E4 \u5074\u65B9\u50BE\u659C\uFF08\u975E\u6295\u7403\u5074\u304C\u4E0A:+\uFF09",en:"Pelvic obliquity",min:-30,max:30,j:"pelvis",h:jn("pelvis.obl")},{g:"pel",k:"pelvisOpen",jp:"\u9AA8\u76E4 \u6C34\u5E73\u9762\u56DE\u65CB\uFF08\u958B\u304D:+\uFF09",en:"Pelvic rotation",min:-60,max:160,j:"pelvis",h:jn("pelvis.open")},{g:"trk",k:"trunkFwd",jp:"\u4F53\u5E79 \u524D\u50BE(+)\u30FB\u5F8C\u50BE(\u2212)",en:"Trunk forward / backward tilt",min:-30,max:80,j:"T12",h:jn("trunk.fwd")},{g:"trk",k:"trunkLat",jp:"\u4F53\u5E79 \u5074\u5C48\uFF08\u30B0\u30ED\u30FC\u30D6\u5074:+\uFF09",en:"Trunk lateral tilt",min:-50,max:60,j:"T12",h:jn("trunk.lat")},{g:"trk",k:"trunkOpen",jp:"\u80F8\u90ED \u6C34\u5E73\u9762\u56DE\u65CB\uFF08\u958B\u304D:+\uFF09",en:"Upper trunk rotation",min:-70,max:170,j:"T12",h:jn("trunk.open")},{g:"trk",k:"trunkRel",jp:"\u9AA8\u76E4\u306B\u5BFE\u3059\u308B\u80F8\u90ED\u306E\u76F8\u5BFE\u56DE\u65CB",en:"Thorax rotation relative to pelvis",min:-90,max:90,j:"T12",h:jn("trunk.open")},{g:"arm",k:"shFlexR",jp:"\u80A9\u95A2\u7BC0 \u5C48\u66F2(+)\u30FB\u4F38\u5C55(\u2212)\uFF08\u6D3E\u751F\u5024\uFF09",en:"Shoulder flexion / extension (derived)",min:-90,max:200,j:"shR",h:()=>({ro:"\u91CD\u8907\u6307\u5B9A\u3092\u907F\u3051\u308B\u305F\u3081\u3001\u5916\u8EE2\u30FB\u6C34\u5E73\u5185\u8EE2\u30FB\u5916\u65CB\u304B\u3089\u7B97\u51FA\u3057\u305F\u6D3E\u751F\u5024\uFF08\u8868\u793A\u306E\u307F\uFF09"})},{g:"arm",k:"abdR",jp:"\u80A9\u95A2\u7BC0 \u5916\u8EE2\uFF08\u6319\u4E0A\uFF09",en:"Shoulder abduction (elevation)",min:0,max:180,j:"shR",h:Yn("rArm.abd")},{g:"arm",k:"hzR",jp:"\u80A9\u95A2\u7BC0 \u6C34\u5E73\u5185\u8EE2(+)\u30FB\u6C34\u5E73\u5916\u8EE2(\u2212)",en:"Shoulder horizontal adduction / abduction",min:-90,max:140,j:"shR",h:Yn("rArm.hz")},{g:"arm",k:"erR",jp:"\u80A9\u95A2\u7BC0 \u5916\u65CB(+)\u30FB\u5185\u65CB(\u2212)",en:"Shoulder external / internal rotation",min:-90,max:190,j:"shR",h:Yn("rArm.er")},{g:"arm",k:"ch:rArm.scapPro",jp:"\u80A9\u7532\u9AA8 \u5916\u8EE2(+)\u30FB\u5185\u8EE2(\u2212)",en:"Scapular protraction / retraction",min:-40,max:40,j:"shR",h:jn("rArm.scapPro")},{g:"arm",k:"ch:rArm.scapUp",jp:"\u80A9\u7532\u9AA8 \u4E0A\u65B9\u56DE\u65CB(+)\u30FB\u4E0B\u65B9\u56DE\u65CB(\u2212)",en:"Scapular upward / downward rotation",min:-20,max:70,j:"shR",h:jn("rArm.scapUp")},{g:"arm",k:"ch:rArm.scapTilt",jp:"\u80A9\u7532\u9AA8 \u524D\u50BE(+)\u30FB\u5F8C\u50BE(\u2212)",en:"Scapular anterior / posterior tilt",min:-40,max:40,j:"shR",h:jn("rArm.scapTilt")},{g:"arm",k:"elbowR",jp:"\u8098\u95A2\u7BC0 \u5C48\u66F2(+)\u30FB\u4F38\u5C55",en:"Elbow flexion / extension",min:0,max:150,j:"elR",h:Yn("rArm.elbow")},{g:"arm",k:"pronR",jp:"\u524D\u8155 \u56DE\u5185(+)\u30FB\u56DE\u5916(\u2212)",en:"Forearm pronation / supination",min:-90,max:90,j:"elR",h:Yn("rArm.pron")},{g:"arm",k:"wflexR",jp:"\u624B\u95A2\u7BC0 \u638C\u5C48(+)\u30FB\u80CC\u5C48(\u2212)",en:"Wrist flexion / extension",min:-80,max:80,j:"wrR",h:Yn("rArm.wflex")},{g:"arm",k:"wdevR",jp:"\u624B\u95A2\u7BC0 \u6A48\u5C48(+)\u30FB\u5C3A\u5C48(\u2212)",en:"Wrist radial / ulnar deviation",min:-40,max:30,j:"wrR",h:Yn("rArm.wdev")},{g:"glv",k:"shFlexL",jp:"\u80A9\u95A2\u7BC0 \u5C48\u66F2(+)\u30FB\u4F38\u5C55(\u2212)\uFF08\u6D3E\u751F\u5024\uFF09",en:"Shoulder flexion / extension (derived)",min:-90,max:200,j:"shL",h:()=>({ro:"\u5916\u8EE2\u30FB\u6C34\u5E73\u5185\u8EE2\u304B\u3089\u7B97\u51FA\u3057\u305F\u6D3E\u751F\u5024\uFF08\u8868\u793A\u306E\u307F\uFF09"})},{g:"glv",k:"abdL",jp:"\u80A9\u95A2\u7BC0 \u5916\u8EE2\uFF08\u6319\u4E0A\uFF09",en:"Shoulder abduction",min:0,max:180,j:"shL",h:Yn("lArm.abd")},{g:"glv",k:"hzL",jp:"\u80A9\u95A2\u7BC0 \u6C34\u5E73\u5185\u8EE2(+)\u30FB\u6C34\u5E73\u5916\u8EE2(\u2212)",en:"Shoulder horizontal adduction",min:-90,max:140,j:"shL",h:Yn("lArm.hz")},{g:"glv",k:"elbowL",jp:"\u8098\u95A2\u7BC0 \u5C48\u66F2(+)\u30FB\u4F38\u5C55",en:"Elbow flexion / extension",min:0,max:150,j:"elL",h:Yn("lArm.elbow")}],Ch=Object.fromEntries(Ah.flatMap(n=>n.joints.map(t=>[t,n.id]))),gf=[["\u4EBA\u4F53",[["body","\u4EBA\u4F53\u30E2\u30C7\u30EB"],["joints","\u95A2\u7BC0\u4E2D\u5FC3\u70B9"],["skeleton","\u9AA8\u683C\u7DDA"],["com","\u8EAB\u4F53\u91CD\u5FC3"]]],["\u8ECC\u8DE1\uFF08\u6642\u9593\u7D4C\u904E\u3092\u30B0\u30E9\u30C7\u30FC\u30B7\u30E7\u30F3\u3067\u8868\u793A\uFF09",[["trail_com","\u8EAB\u4F53\u91CD\u5FC3"],["trail_head","\u982D\u90E8"],["trail_pelvis","\u9AA8\u76E4\u4E2D\u5FC3"],["trail_shR","\u6295\u7403\u5074\u306E\u80A9\u95A2\u7BC0"],["trail_shL","\u975E\u6295\u7403\u5074\u306E\u80A9\u95A2\u7BC0"],["trail_elR","\u8098\u95A2\u7BC0"],["trail_wrR","\u624B\u95A2\u7BC0"],["trail_ball","\u30DC\u30FC\u30EB"],["trail_kneeL","\u8E0F\u307F\u8FBC\u307F\u811A\u306E\u819D"],["trail_ankleL","\u8E0F\u307F\u8FBC\u307F\u811A\u306E\u8DB3\u95A2\u7BC0"],["trail_ankleR","\u8EF8\u811A\u306E\u8DB3\u95A2\u7BC0"]]],["\u88DC\u52A9\u7DDA",[["shoulderLine","\u80A9\u3092\u7D50\u3076\u30E9\u30A4\u30F3"],["pelvisLine","\u9AA8\u76E4\u3092\u7D50\u3076\u30E9\u30A4\u30F3"],["trunkAxisLine","\u4F53\u5E79\u306E\u9577\u8EF8"],["verticalLine","\u925B\u76F4\u7DDA"],["horizontalLine","\u6C34\u5E73\u7DDA"],["pitchLine","\u6295\u7403\u65B9\u5411\u7DDA"],["contact","\u63A5\u5730\u4F4D\u7F6E"],["axis","\u56DE\u8EE2\u8EF8\uFF08\u9078\u629E\u95A2\u7BC0\uFF09"],["arc","\u89D2\u5EA6\u3092\u793A\u3059\u5186\u5F27\uFF08\u9078\u629E\u95A2\u7BC0\uFF09"],["angleLabels","\u4E3B\u8981\u306A\u89D2\u5EA6\u30E9\u30D9\u30EB"]]],["\u74B0\u5883",[["ground","\u5730\u9762"],["grid","\u30B0\u30EA\u30C3\u30C9"],["mound","\u30DE\u30A6\u30F3\u30C9\u30FB\u6295\u624B\u677F"]]]],Ph={body:!0,joints:!1,skeleton:!1,com:!1,trail_ball:!0,trail_wrR:!0,pitchLine:!0,contact:!0,axis:!0,arc:!0,angleLabels:!1,ground:!0,grid:!0,mound:!0,grf:!1,grf_v:!0,grf_ap:!0,grf_ml:!0,grf_res:!0};var j=n=>document.querySelector(n),gt=(n,t={},e)=>{let i=document.createElement(n);for(let[s,r]of Object.entries(t))s==="class"?i.className=r:s.startsWith("on")?i.addEventListener(s.slice(2),r):i.setAttribute(s,r);return e!=null&&(i.innerHTML=e),i},ee=n=>String(n).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),nr=n=>JSON.parse(JSON.stringify(n)),Tf=(n,t)=>t.split(".").reduce((e,i)=>e?.[i],n),ry=(n,t,e)=>{let i=t.split("."),s=n;for(let r=0;r<i.length-1;r++)s=s[i[r]];s[i[i.length-1]]=e},_f,ke=n=>{let t=j("#toast");t.textContent=n,t.classList.add("on"),clearTimeout(_f),_f=setTimeout(()=>t.classList.remove("on"),2600)},Ci={get(n,t){try{let e=localStorage.getItem("pb3d."+n);return e?JSON.parse(e):t}catch{return t}},set(n,t){try{localStorage.setItem("pb3d."+n,JSON.stringify(t))}catch{}}},x={P:Ia(),PB:null,M:null,res:null,MB:null,resB:null,t:0,playing:!1,dir:1,speed:.25,dur:0,loop:!0,ab:{a:null,b:null},tmode:"A",selected:null,group:"arm",target:"A",editW:60,cmp:{on:!1,layout:"side",sync:"fc",preset:"same"},view:{...Ph,...Ci.get("view",{})},trailMode:"upto",proj:"persp",orbitSel:!1,ghost:{mode:"off",n:5,interval:40,opacity:.35,events:["mkh","fc","mer","br","ft"]},grfData:null,imported:null,importedLabel:null,ksRange:"focus",ksVis:{},dirty:!1};x.P.edits=[];var Ha=j("#c3d"),kt=new ka(Ha),zt=new Zr(kt,"A"),be=new Zr(kt,"B");be.root.visible=!1;function ss(n="A",t=!0){let e=n==="A"?x.P:x.PB,i=Vd(e,n==="A"?x.imported:null);if(!t)return n==="A"?x.M=i:x.MB=i,i;let s=Xd(i);return n==="A"?(x.M=i,x.res=s):(x.MB=i,x.resB=s),s}var Dh={A:"",B:""};function Kr(n="A"){let t=n==="A"?x.res:x.resB,e=n==="A"?x.P:x.PB,i=n==="A"?zt:be,s=JSON.stringify(e.body);s!==Dh[n]&&(i.setBody(t.M.A,n==="B"&&x.cmp.on&&x.cmp.layout==="overlay"?.5:1),Dh[n]=s),i.setHand(e.hand),i.setTrails(t),i.setVisible(x.view)}function ze(n={}){ss("A"),Kr("A"),x.cmp.on&&(ss("B"),Kr("B")),n.keepTime||(x.t=fe(x.t,x.res.t0,x.res.t1)),kt.buildEnv(x.P.env),Af(),Wa(),eo(),Uf(),Vh(),x.dirty=!0}function Af(){let n=kt.envItems||{};n.ground&&(n.ground.visible=x.view.ground),n.grid&&(n.grid.visible=x.view.grid),n.mound&&(n.mound.visible=x.view.mound),n.rubber&&(n.rubber.visible=x.view.mound||x.P.env==="flat");for(let t of["pitchLine","pitchArrow","pitchLabel"])n[t]&&(n[t].visible=x.view.pitchLine)}var oy=()=>x.res.M.tBR;function Li(n,t=x.tmode,e=x.res){return t==="A"?Bt((n-e.t0)/(e.t1-e.t0)*100,1)+"%":t==="B"?Bt(n/e.M.tBR*100,1)+"%":(n>=0?"+":"")+Math.round(n)+" ms"}var Ga=(n,t=x.res)=>(n-t.t0)/(t.t1-t.t0)*100,rs=(n,t=x.res)=>n/t.M.tBR*100;function Wa(){let n=x.res,t=n.t1-n.t0,e=h=>(h-n.t0)/t*100+"%",i=j("#tlPhases");i.innerHTML="";for(let h of Js){let u=n.ev[h.from],d=n.ev[h.to],f=gt("div",{title:`${h.jp} / ${h.en}`},ee(h.jp));f.style.width=(d-u)/t*100+"%",f.style.background=h.color,h.id==="cock"&&(f.style.color="#07152E"),i.appendChild(f)}let s=j("#tlEvents");s.innerHTML="";let r=j("#timeline").clientWidth||1e3,o=-1e9,a=-1e9;for(let h of[...n.events].sort((u,d)=>u.t-d.t)){let u=(h.t-n.t0)/t*r,d=0;u-o<30&&(d=u-a<30?2:1),d===0?o=u:d===1&&(a=u);let f=gt("div",{class:"tl-ev"+(h.detected?" det":"")+(d===2?" nolab":d===1?" lv1":""),title:`${h.jp}\uFF08${h.en}\uFF09${Li(h.t)}`},`<i></i><span>${ee(h.ab)}</span>`);f.style.left=e(h.t),f.addEventListener("pointerdown",g=>{g.stopPropagation(),En(h.t),Qr(h.id)}),s.appendChild(f)}let l=j("#tlAxis");l.innerHTML="";let c=[];if(x.tmode==="A")for(let h=0;h<=100;h+=10)c.push([n.t0+h/100*t,h+"%"]);else if(x.tmode==="B")for(let h=Math.ceil(rs(n.t0)/100)*100;h<=rs(n.t1);h+=100)c.push([h/100*oy(),h+"%"]);else for(let h=Math.ceil(n.t0/250)*250;h<=n.t1;h+=250)c.push([h,h+""]);for(let[h,u]of c){let d=gt("span",{},u);d.style.left=e(h),l.appendChild(d)}zh()}function zh(){let n=j("#tlAB"),t=x.res;if(x.ab.a==null||x.ab.b==null){n.hidden=!0;return}let e=t.t1-t.t0;n.hidden=!1,n.style.left=(x.ab.a-t.t0)/e*100+"%",n.style.width=(x.ab.b-x.ab.a)/e*100+"%"}{let n=j("#timeline"),t=e=>{let i=n.getBoundingClientRect(),s=fe((e.clientX-i.left)/i.width,0,1);En(x.res.t0+s*(x.res.t1-x.res.t0))};n.addEventListener("pointerdown",e=>{n.setPointerCapture(e.pointerId),x.playing=!1,Zn(),t(e)}),n.addEventListener("pointermove",e=>{e.buttons&&t(e)})}function En(n){x.t=fe(Math.round(n/Qe)*Qe,x.res.t0,x.res.t1),x.dirty=!0}function Zn(){j("#bPlay").textContent=x.playing?"\u275A\u275A":"\u25B6\uFE0E",j("#bRev").setAttribute("aria-pressed",x.playing&&x.dir<0)}j("#bPlay").onclick=()=>{x.playing=!x.playing,x.playing&&(x.dir=1),x.playing&&x.t>=x.res.t1&&!x.loop&&(x.t=x.res.t0),Zn()};j("#bRev").onclick=()=>{x.playing&&x.dir<0?x.playing=!1:(x.playing=!0,x.dir=-1),Zn()};j("#bStepF").onclick=()=>{x.playing=!1,Zn(),En(x.t+Qe)};j("#bStepB").onclick=()=>{x.playing=!1,Zn(),En(x.t-Qe)};var Rf=()=>[...new Set(x.res.events.map(n=>n.t))].sort((n,t)=>n-t);j("#bNextEv").onclick=()=>{let n=Rf().find(t=>t>x.t+.5);n!=null&&(En(n),If())};j("#bPrevEv").onclick=()=>{let n=Rf().reverse().find(t=>t<x.t-.5);n!=null&&(En(n),If())};j("#bLoop").onclick=n=>{x.loop=!x.loop,n.target.setAttribute("aria-pressed",x.loop)};j("#bA").onclick=n=>{x.ab.a!=null&&Math.abs(x.ab.a-x.t)<1?x.ab.a=null:x.ab.a=x.t,x.ab.b!=null&&x.ab.a!=null&&x.ab.b<=x.ab.a&&(x.ab.b=null),n.target.setAttribute("aria-pressed",x.ab.a!=null),zh(),ke(x.ab.a!=null?`\u533A\u9593\u306E\u958B\u59CB\u70B9\uFF1A${Li(x.ab.a)}`:"\u958B\u59CB\u70B9\u3092\u89E3\u9664")};j("#bB").onclick=n=>{x.ab.b!=null&&Math.abs(x.ab.b-x.t)<1?x.ab.b=null:x.ab.b=x.t,x.ab.a!=null&&x.ab.b!=null&&x.ab.b<=x.ab.a&&(ke("B\u70B9\u306FA\u70B9\u3088\u308A\u5F8C\u306B\u8A2D\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044"),x.ab.b=null),n.target.setAttribute("aria-pressed",x.ab.b!=null),zh(),x.ab.b!=null&&ke(`\u533A\u9593\u30EA\u30D4\u30FC\u30C8\uFF1A${Li(x.ab.a??x.res.t0)} \u301C ${Li(x.ab.b)}`)};j("#speedSel").onchange=n=>{x.speed=+n.target.value,j("#durSel").value="0",x.dur=0};j("#durSel").onchange=n=>{x.dur=+n.target.value};j("#tmodeSeg").addEventListener("click",n=>{let t=n.target.closest("button");if(t){x.tmode=t.dataset.v;for(let e of j("#tmodeSeg").children)e.setAttribute("aria-pressed",e===t);Wa(),zf(),x.dirty=!0}});document.addEventListener("keydown",n=>{n.target.matches("input,select,textarea")||(n.code==="Space"?(n.preventDefault(),j("#bPlay").click()):n.key==="ArrowRight"?(En(x.t+(n.shiftKey?10:Qe)),x.playing=!1,Zn()):n.key==="ArrowLeft"?(En(x.t-(n.shiftKey?10:Qe)),x.playing=!1,Zn()):n.key==="]"?j("#bNextEv").click():n.key==="["&&j("#bPrevEv").click())});function Cf(){return x.dur>0?(x.res.t1-x.res.t0)/(x.dur*1e3):x.speed}j("#handSeg").addEventListener("click",n=>{let t=n.target.closest("button");if(t){for(let e of j("#handSeg").children)e.setAttribute("aria-pressed",e===t);x.P.hand=t.dataset.v,x.PB&&(x.PB.hand=t.dataset.v),ze({keepTime:!0})}});j("#styleSel").onchange=n=>{let t=qe();ay(t,n.target.value),ze(),x.t=x.res.t0};j("#slotSel").onchange=n=>{let t=qe();Pf(t,n.target.value),ze({keepTime:!0})};j("#envSel").onchange=n=>{x.P.env=n.target.value,x.PB&&(x.PB.env=n.target.value),ze({keepTime:!0})};j("#panelToggle").onclick=()=>{j("#work").classList.toggle("nopanel"),setTimeout(ro,30)};j("#fsBtn").onclick=()=>{let n=document;try{n.fullscreenElement?n.exitFullscreen?.():n.documentElement.requestFullscreen?.()}catch{ke("\u5168\u753B\u9762\u8868\u793A\u306F\u3053\u306E\u74B0\u5883\u3067\u306F\u5229\u7528\u3067\u304D\u307E\u305B\u3093")}};function ay(n,t){n.style=t;let e=fh[t];for(let i of["tStart","tLift","tMKH","tHS","legLift"])n[i]=e[i]}function Pf(n,t){n.slot=t;let e=La[t];for(let i of["latBR","abdBR","fwdBR","hzBR","pronBR"])n[i]=e[i]}var qe=()=>x.target==="B"&&x.cmp.on?x.PB:x.P;j("#tabs").addEventListener("click",n=>{let t=n.target.closest("button");if(t){for(let e of j("#tabs").children)e.setAttribute("aria-selected",e===t);for(let e of document.querySelectorAll(".pane"))e.hidden=e.id!=="pane-"+t.dataset.tab;x.tab=t.dataset.tab,x.dirty=!0,x.tab==="ks"&&requestAnimationFrame(io)}});x.tab="ov";var ly=[["\u30B9\u30C6\u30C3\u30D7\u9577","strideLen","cm",!0],["\u30B9\u30C6\u30C3\u30D7\u9577\u8EAB\u9577\u6BD4","strideRatio","%",!0],["\u8EAB\u4F53\u91CD\u5FC3 X\uFF08\u6295\u7403\u65B9\u5411\uFF09","comX","cm"],["\u8EAB\u4F53\u91CD\u5FC3 \u9AD8\u3055","comY","cm"],["\u9AA8\u76E4\u56DE\u65CB\u89D2\u5EA6","pelvisOpen","deg"],["\u80F8\u90ED\u56DE\u65CB\u89D2\u5EA6","trunkOpen","deg"],["\u9AA8\u76E4\u3068\u80F8\u90ED\u306E\u56DE\u65CB\u89D2\u5EA6\u5DEE","sep","deg"],["\u9AA8\u76E4\u56DE\u65CB\u89D2\u901F\u5EA6","vPelvis","deg/s"],["\u80F8\u90ED\u56DE\u65CB\u89D2\u901F\u5EA6","vTrunk","deg/s"],["\u4F53\u5E79\u524D\u50BE\u89D2\u5EA6","trunkFwd","deg"],["\u4F53\u5E79\u5074\u5C48\u89D2\u5EA6\uFF08\u30B0\u30ED\u30FC\u30D6\u5074+\uFF09","trunkLat","deg"],["\u80A9\u95A2\u7BC0\u5916\u65CB\u89D2\u5EA6","erR","deg"],["\u80A9\u95A2\u7BC0\u5916\u8EE2\u89D2\u5EA6","abdR","deg"],["\u8098\u95A2\u7BC0\u5C48\u66F2\u89D2\u5EA6","elbowR","deg"],["\u8E0F\u307F\u8FBC\u307F\u811A \u819D\u95A2\u7BC0\u5C48\u66F2\u89D2\u5EA6","kneeL","deg"],["\u30EA\u30EA\u30FC\u30B9\u9AD8\uFF08\u30D5\u30A3\u30FC\u30EB\u30C9\u9762\u304B\u3089\uFF09","relHeight","cm",!0],["\u30EA\u30EA\u30FC\u30B9\u306E\u5DE6\u53F3\u4F4D\u7F6E\uFF08\u6295\u7403\u8155\u5074+\uFF09","relSide","cm",!0],["\u30A8\u30AF\u30B9\u30C6\u30F3\u30B7\u30E7\u30F3","extension","cm",!0],["\u30A2\u30FC\u30E0\u30B9\u30ED\u30C3\u30C8\uFF08BR\uFF09","slot","deg",!0],["\u8EAB\u4F53\u91CD\u5FC3 \u5DE6\u53F3\uFF08\u6295\u7403\u8155\u5074+\uFF09","comZ","cm"]],Lf=[["\u80A9 \u6C34\u5E73\u5185\u8EE2","hzR"],["\u80A9 \u5C48\u66F2\uFF08\u6D3E\u751F\uFF09","shFlexR"],["\u524D\u8155 \u56DE\u5185","pronR"],["\u8EF8\u811A \u819D\u5C48\u66F2","kneeR"],["\u8E0F\u307F\u8FBC\u307F\u811A \u80A1\u95A2\u7BC0\u5C48\u66F2","hipFlexL"],["\u9AA8\u76E4 \u524D\u50BE","pelvisTilt"],["\u80F8\u90ED\u306E\u76F8\u5BFE\u56DE\u65CB","trunkRel"],["\u8DB3\u90E8\u306E\u5411\u304D\uFF08\u8E0F\u8FBC\uFF09","footDirL"]];function cy(){j("#metrics").innerHTML=ly.map(([n,t,e,i])=>`<div class="metric${i?" static":""}" title="${i?"\u6295\u7403\u3054\u3068\u306E\u4EE3\u8868\u5024\uFF08FC\u307E\u305F\u306FBR\u6642\u70B9\uFF09":"\u73FE\u5728\u30D5\u30EC\u30FC\u30E0\u306E\u5024"}"><div class="k">${ee(n)}</div><div class="v"><span id="m_${t}">\u2014</span><small>${e}</small></div></div>`).join(""),j("#angleQuick").innerHTML=Lf.map(([n,t])=>`<div class="metric"><div class="k">${ee(n)}</div><div class="v"><span id="q_${t}">\u2014</span><small>deg</small></div></div>`).join("")}cy();var Hh=null;function hy(){let n=x.res,t=n.idx(x.t),e=Hh.m,i=n.stat,s=(l,c,h=1)=>{let u=document.getElementById(l);u&&(u.textContent=Bt(c,h))},r=x.P.hand==="L"?-1:1;s("m_strideLen",i.strideLen),s("m_strideRatio",i.strideRatio),s("m_comX",e.com.x*100),s("m_comY",(e.com.y-n.M.field)*100),s("m_comZ",e.com.z*100),s("m_pelvisOpen",e.pelvisOpen),s("m_trunkOpen",e.trunkOpen),s("m_sep",e.pelvisOpen-e.trunkOpen),s("m_vPelvis",n.vel.pelvis[t],0),s("m_vTrunk",n.vel.trunk[t],0),s("m_trunkFwd",e.trunkFwd),s("m_trunkLat",e.trunkLat),s("m_erR",e.erR),s("m_abdR",e.abdR),s("m_elbowR",e.elbowR),s("m_kneeL",e.kneeL),s("m_relHeight",i.relHeight),s("m_relSide",i.relSide),s("m_extension",i.extension),s("m_slot",i.slot);for(let[,l]of Lf)s("q_"+l,e[l]);let o=qd(n,x.t);j("#phaseJp").textContent=o.jp,j("#phaseEn").textContent=o.en,j("#phaseChip").style.borderLeftColor=o.color,j("#pcJp").textContent=o.jp,j("#pcEn").textContent=o.en,j("#pcDot").style.background=o.color,j("#pcTime").innerHTML=`<div><dt>\u5168\u4F53 %\uFF08\u30E2\u30FC\u30C9A\uFF09</dt><dd>${Bt(Ga(x.t),1)}%</dd></div><div><dt>FC\u2192BR %\uFF08\u30E2\u30FC\u30C9B\uFF09</dt><dd>${Bt(rs(x.t),1)}%</dd></div><div><dt>\u5B9F\u6642\u9593\uFF08FC=0\uFF09</dt><dd>${x.t>=0?"+":""}${Math.round(x.t)} ms</dd></div>`,j("#timeChip").textContent=`${Li(x.t)}\u3000|\u3000${x.t>=0?"+":""}${Math.round(x.t)} ms`,j("#tRead").textContent=`${Li(x.t)}\uFF08${x.t>=0?"+":""}${Math.round(x.t)} ms\uFF09\uFF0F\u518D\u751F \xD7${Bt(Cf(),3)}`;let a=n.t1-n.t0;j("#tlHead").style.left=(x.t-n.t0)/a*100+"%";for(let l of document.querySelectorAll(".thumb"))l.setAttribute("aria-current",Math.abs(+l.dataset.t-x.t)<1.5);x.tab==="jt"&&Of(),x.tab==="ks"&&io()}function uy(){j("#qcList").innerHTML=x.res.qc.map(n=>`<li class="${n.ok?"":"ng"}"><b>${n.ok?"\u2713":"!"}</b><span>${ee(n.jp)}<small>${ee(n.val)}</small></span></li>`).join("")}function Qr(n,t=x.res){let e=t.events.find(r=>r.id===n);if(!e)return;let i=Uh[n]||"",s=j("#evCard");s.hidden=!1,s.dataset.id=n,s.innerHTML=`${i?`<img src="${i}" alt="${ee(e.jp)}\u306E\u59FF\u52E2">`:"<div></div>"}<div><h4>${ee(e.jp)} <small>${ee(e.en)}\uFF08${ee(e.ab)}\uFF09</small></h4>
  <div class="meta">\u7D4C\u904E\u6642\u9593 ${Math.round(e.t-t.t0)} ms\uFF08\u958B\u59CB\u304B\u3089\uFF09\uFF0F ${e.t>=0?"+":""}${Math.round(e.t)} ms\uFF08FC\u57FA\u6E96\uFF09\uFF0F \u5168\u4F53 ${Bt(Ga(e.t,t),1)}% \uFF0F FC\u2192BR ${Bt(rs(e.t,t),1)}%\u3000${e.detected?"\uFF3B\u6642\u7CFB\u5217\u304B\u3089\u81EA\u52D5\u691C\u51FA\uFF3D":"\uFF3B\u5B9A\u7FA9\u30A4\u30D9\u30F3\u30C8\uFF3D"}</div>
  <p>${ee(lf[n])}</p></div>`}function If(){let n=x.res.events.find(t=>Math.abs(t.t-x.t)<1.5);n&&Qr(n.id)}function Vh(){let n=[...x.res.M.warn,...x.cmp.on&&x.resB?x.resB.M.warn.map(i=>"B\uFF1A"+i):[]],t=j("#warnBox");t.hidden=!n.length,t.innerHTML=n.map(ee).join("<br>"),uy();let e=j("#dataBadge");x.imported?(e.textContent=`\u5916\u90E8\u30C7\u30FC\u30BF\uFF1A${x.importedLabel}`,e.classList.add("measured")):(e.textContent="\u6559\u80B2\u7528\u5408\u6210\u30E2\u30C7\u30EB\uFF08\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u3042\u308A\u307E\u305B\u3093\uFF09",e.classList.remove("measured"))}var ns=null,Uh={},xf;function Df(){if(!ns){let n=document.createElement("canvas");ns=new ks({canvas:n,antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),ns.shadowMap.enabled=!0,ns.shadowMap.type=zr,ns.toneMapping=Hr,ns.outputColorSpace=je}return ns}function Uf(){clearTimeout(xf),xf=setTimeout(dy,350)}function dy(){let n=Df(),t=224,e=124;n.setPixelRatio(1),n.setSize(t,e,!1);let i=new Ze(30,t/e,.05,100),s=x.P.hand==="L"?-1:1;i.position.set(3.9,1.5,3.4*s),i.lookAt(.75,.9,0);let r=Nf();Bf("model");let o=j("#thumbs");o.innerHTML="",Uh={};for(let l of x.res.events){zt.update(un(x.M,l.t),null),n.render(kt.scene,i);let c=n.domElement.toDataURL("image/jpeg",.85);Uh[l.id]=c;let h=gt("button",{class:"thumb","data-t":l.t,title:`${l.jp}\uFF08${l.en}\uFF09`},`<img alt="" src="${c}"><b>${ee(l.ab)}</b><span>${ee(l.jp)}</span><br><span>${Li(l.t)}</span>`);h.onclick=()=>{En(l.t),Qr(l.id),x.playing=!1,Zn()},o.appendChild(h)}Ff(r),x.dirty=!0;let a=j("#evCard").dataset.id;a&&Qr(a)}function Nf(){return{a:zt.root.visible,b:be.root.visible,helpers:zt.helpers.visible,hb:be.helpers.visible,ghosts:zt.ghostGroup.visible,gb:be.ghostGroup.visible,labels:zt.labels.visible,axes:zt.axes.visible}}function Ff(n){zt.root.visible=n.a,be.root.visible=n.b,zt.helpers.visible=n.helpers,be.helpers.visible=n.hb,zt.ghostGroup.visible=n.ghosts,be.ghostGroup.visible=n.gb,zt.labels.visible=n.labels,zt.axes.visible=n.axes}function Bf(n){zt.helpers.visible=n!=="model",be.helpers.visible=n!=="model",zt.ghostGroup.visible=n==="ghost"||n!=="model"&&x.ghost.mode!=="off",be.ghostGroup.visible=zt.ghostGroup.visible&&x.cmp.on,zt.labels.visible=n==="angles",zt.axes.visible=n==="angles"||n==="helpers",be.root.visible=x.cmp.on&&n!=="model",n==="model"&&(be.root.visible=!1)}function Xa(){let n=j("#jointGroups");n.innerHTML="";for(let e of Ah){let i=gt("button",{"aria-pressed":e.id===x.group},`${ee(e.jp)} <small>${ee(e.en)}</small>`);i.onclick=()=>{x.group=e.id,Xa()},n.appendChild(i)}let t=j("#jointRows");t.innerHTML="";for(let e of Rh.filter(i=>i.g===x.group)){let i=gt("div",{class:"jrow",id:"jr_"+e.k.replace(/[:.]/g,"_")});i.innerHTML=`<div class="jl">${ee(e.jp)}<br><small>${ee(e.en)}</small></div><input type="number" step="1" min="${e.min}" max="${e.max}"><input type="range" step="1" min="${e.min}" max="${e.max}"><div class="why"></div>`;let s=i.querySelector("input[type=number]"),r=i.querySelector("input[type=range]"),o=l=>py(e,+l),a;r.addEventListener("input",()=>{s.value=r.value,clearTimeout(a),a=setTimeout(()=>o(r.value),60)}),r.addEventListener("change",()=>o(r.value)),s.addEventListener("change",()=>{r.value=s.value,o(s.value)}),t.appendChild(i)}if(x.group==="glv"){let e=gt("div",{class:"jrow"});e.innerHTML='<div class="jl">\u30B0\u30ED\u30FC\u30D6\u306E\u4F4D\u7F6E\uFF08\u80F8\u90ED\u5EA7\u6A19\u7CFB\u3001cm\uFF09<br><small>Glove position relative to thorax</small></div><div></div><div class="why" id="glovePos"></div>',t.appendChild(e);let i=se({k:"gloveTuck",jp:"\u30B0\u30ED\u30FC\u30D6\u306E\u5F15\u304D\u3064\u3051\u91CF",en:"Glove tuck",min:0,max:2,step:.05,unit:"\u500D"});t.appendChild(i)}Of(!0),no()}function fy(n,t,e){return n.startsWith("ch:")?e.C[n.slice(3)](t.t):Ks(t,e)[n]}function Of(n){let t=x.target==="B"&&x.cmp.on?x.MB:x.M,e=un(t,x.t),i=Ks(e,t);for(let r of Rh.filter(o=>o.g===x.group)){let o=document.getElementById("jr_"+r.k.replace(/[:.]/g,"_"));if(!o)continue;let a=r.k.startsWith("ch:")?t.C[r.k.slice(3)](x.t):i[r.k],l=o.querySelector("input[type=number]"),c=o.querySelector("input[type=range]");document.activeElement!==l&&document.activeElement!==c&&(l.value=Math.round(a),c.value=Math.round(a));let h=r.h(t,x.t);o.classList.toggle("ro",!!h.ro),l.disabled=c.disabled=!!h.ro,o.querySelector(".why").textContent=h.ro||""}let s=document.getElementById("glovePos");s&&(s.textContent=`\u5DE6\u53F3 ${Bt(i.gloveX,0)}\uFF0F\u4E0A\u4E0B ${Bt(i.gloveY,0)}\uFF0F\u524D\u65B9 ${Bt(i.gloveZ,0)} cm\uFF08\u80F8\u90ED\u4E0B\u7AEFT12\u57FA\u6E96\u3002\u524D\u65B9\u304C\u6B63\uFF09`)}function py(n,t){let e=qe(),i=e===x.P?"A":"B",s=i==="A"?x.M:x.MB,r=n.h(s,x.t);if(r.ro)return;let o=Math.round(x.t/Qe)*Qe;Gd(e,r.ch,o,x.editW,l=>fy(n.k,l,i==="A"?x.M:x.MB),t,()=>ss(i,!1),r.step)||ke("\u3053\u306E\u5C40\u9762\u3067\u306F\u6307\u5B9A\u3057\u305F\u89D2\u5EA6\u306B\u5230\u9054\u3067\u304D\u307E\u305B\u3093\uFF08\u63A5\u5730\u30FBIK\u306E\u5236\u7D04\uFF09"),ss(i),Kr(i),Wa(),no(),Uf(),Vh(),x.dirty=!0}function no(){let n=qe(),t=j("#editList");if(!n.edits.length){t.innerHTML='<p class="note">\u307E\u3060\u7DE8\u96C6\u306F\u3042\u308A\u307E\u305B\u3093\u3002</p>';return}t.innerHTML="",n.edits.forEach((e,i)=>{let s=gt("div",{},`<span>${Li(e.t)}\uFF08${e.t>=0?"+":""}${e.t} ms\uFF09\u30FB${ee(e.ch)}\u30FB\u5DEE\u5206 ${Bt(e.d,Math.abs(e.d)<1?3:1)}\u30FB\xB1${e.w} ms</span>`),r=gt("button",{title:"\u3053\u306E\u6642\u523B\u3078\u79FB\u52D5"},"\u79FB\u52D5");r.style.color="#1D4ED8",r.onclick=()=>En(e.t);let o=gt("button",{},"\u524A\u9664");o.onclick=()=>{n.edits.splice(i,1),ze({keepTime:!0}),no()};let a=gt("span");a.append(r,o),s.appendChild(a),t.appendChild(s)})}j("#editWidth").oninput=n=>{x.editW=+n.target.value,j("#ewOut").textContent=x.editW+" ms"};j("#clearEditsHere").onclick=()=>{let n=qe();n.edits=n.edits.filter(t=>Math.abs(t.t-x.t)>1),ze({keepTime:!0}),no()};j("#clearEdits").onclick=()=>{qe().edits=[],ze({keepTime:!0}),no()};function Nh(n){if(x.selected=n,zt.body.setSelected(n),n&&Ch[n]&&(x.group=Ch[n],Xa()),n&&x.orbitSel){let t=un(x.M,x.t).j[n==="pelvis"?"pelvis":n];if(t){let e=t.clone();x.P.hand==="L"&&(e.z*=-1),kt.tween(kt.camera.position.clone().add(e.clone().sub(kt.controls.target)),e,300)}}x.dirty=!0}function se(n,t=null){let e=gt("div",{class:"prow"}),i="p_"+n.k.replace(/\./g,"_");e.innerHTML=`<label for="${i}">${ee(n.jp)}${n.en?` <small>${ee(n.en)}</small>`:""}${n.cat?` <span class="cat">${n.cat}</span>`:""}</label><input type="number" id="${i}" step="${n.step||1}" min="${n.min}" max="${n.max}"><input type="range" step="${n.step||1}" min="${n.min}" max="${n.max}" aria-label="${ee(n.jp)}">`;let s=e.querySelector("input[type=number]"),r=e.querySelector("input[type=range]");e.dataset.k=n.k;let o=a=>{a=fe(+a,n.min,n.max);let l=qe();n.set?n.set(l,a):ry(l,n.k,a),kf()};return r.addEventListener("input",()=>{s.value=r.value,o(r.value)}),s.addEventListener("change",()=>{r.value=s.value,o(s.value)}),e.refresh=()=>{let a=qe(),l=n.get?n.get(a):Tf(a,n.k);document.activeElement!==s&&(s.value=+(+l).toFixed(3)),document.activeElement!==r&&(r.value=l)},e.classList.add("param"),e}var vf;function kf(){clearTimeout(vf),vf=setTimeout(()=>{ze({keepTime:!0})},90)}function is(n,t,...e){let i=gt("details",{class:"acc"});t&&(i.open=!0),i.appendChild(gt("summary",{},n));let s=gt("div",{class:"accb"});return e.forEach(r=>r&&s.appendChild(r)),i.appendChild(s),i}var za=n=>gt("div",{class:"readout",id:n});function nn(n){let t=gt("div",{class:"btnrow"});for(let[e,i,s]of n){let r=gt("button",s?{class:s}:{},e);r.onclick=i,t.appendChild(r)}return t}function my(){let n=j("#adjBox");n.innerHTML="";let t=gt("p",{class:"note",id:"adjTarget"});n.appendChild(t);let e=[["height","\u8EAB\u9577","Height",140,210,"cm"],["weight","\u4F53\u91CD","Body mass",45,130,"kg"],["upperArm","\u4E0A\u8155\u9577","Upper arm",22,42,"cm"],["forearm","\u524D\u8155\u9577","Forearm",18,34,"cm"],["thigh","\u5927\u817F\u9577","Thigh",32,56,"cm"],["shank","\u4E0B\u817F\u9577","Shank",32,56,"cm"],["trunk","\u4F53\u5E79\u9577\uFF08\u80A1\u95A2\u7BC0\u4E2D\u70B9\u301C\u80A9\uFF09","Trunk",40,66,"cm"],["shoulderW","\u80A9\u5E45\uFF08\u80A9\u5CF0\u9593\uFF09","Shoulder width",34,56,"cm"],["pelvisW","\u9AA8\u76E4\u5E45","Pelvis width",26,42,"cm"]],i=gt("label",{class:"tgl"},'<input type="checkbox" id="propChk" checked> \u8EAB\u9577\u306E\u5909\u66F4\u6642\u306B\u5404\u30BB\u30B0\u30E1\u30F3\u30C8\u9577\u3092\u8EAB\u9577\u6BD4\u3067\u518D\u8A08\u7B97\u3059\u308B');n.appendChild(is("\u8EAB\u4F53\u5BF8\u6CD5 <small>Anthropometrics</small>",!1,gt("p",{class:"note"},"\u5909\u66F4\u3057\u305F\u5BF8\u6CD5\u306F3D\u30E2\u30C7\u30EB\u306B\u53CD\u6620\u3055\u308C\u3001\u63A5\u5730\u6761\u4EF6\u30FB\u95A2\u7BC0\u4F4D\u7F6E\u30FB\u9AA8\u76E4\u9AD8\u3092\u518D\u8A08\u7B97\u3057\u307E\u3059\u3002\u521D\u671F\u5024\u306F\u8EAB\u9577\u6BD4\uFF08Drillis & Contini 1966\uFF0FWinter 2009\uFF09\u3002"),i,...e.map(([a,l,c,h,u,d])=>se({k:"body."+a,jp:`${l}\uFF08${d}\uFF09`,en:c,min:h,max:u,step:a==="weight"||a==="height"?1:.5,set:(f,g)=>{if(a==="height"&&j("#propChk").checked){let _=Gr(g,f.body.weight);Object.assign(f.body,_)}else f.body[a]=g}})),nn([["\u8EAB\u4F53\u5BF8\u6CD5\u3092\u521D\u671F\u5024\u306B\u623B\u3059",()=>{qe().body=Gr(180,80),ze({keepTime:!0})}]]))),n.appendChild(is("\u2460 \u30B9\u30C6\u30C3\u30D7\u5E45 <small>Stride</small>",!0,se({k:"strideRatio",jp:"\u30B9\u30C6\u30C3\u30D7\u9577\uFF08\u8EAB\u9577\u6BD4 %\uFF09",en:"Stride length / height",min:60,max:110,step:.5,cat:"\u2464"}),se({k:"strideCm",jp:"\u30B9\u30C6\u30C3\u30D7\u9577\uFF08cm\uFF09",en:"Stride length",min:80,max:230,step:1,get:a=>+(a.strideRatio*a.body.height/100).toFixed(1),set:(a,l)=>{a.strideRatio=fe(l/a.body.height*100,60,110)}}),se({k:"strideLateral",jp:"\u4E21\u811A\u306E\u5DE6\u53F3\u65B9\u5411\u306E\u8DDD\u96E2\uFF08\u30A4\u30F3\u30B9\u30C6\u30C3\u30D7+ / \u30AA\u30FC\u30D7\u30F3\u2212, cm\uFF09",en:"Lateral foot offset",min:-40,max:40,step:1}),nn([["\u30A4\u30F3\u30B9\u30C6\u30C3\u30D7",()=>{qe().strideLateral=20,ze({keepTime:!0})}],["\u30CB\u30E5\u30FC\u30C8\u30E9\u30EB",()=>{qe().strideLateral=0,ze({keepTime:!0})}],["\u30AA\u30FC\u30D7\u30F3\u30B9\u30C6\u30C3\u30D7",()=>{qe().strideLateral=-20,ze({keepTime:!0})}]]),se({k:"footAngle",jp:"\u8E0F\u307F\u8FBC\u307F\u8DB3\u306E\u63A5\u5730\u89D2\u5EA6\uFF08\u30AF\u30ED\u30FC\u30BA\u30C9+, deg\uFF09",en:"Front foot angle",min:-20,max:45,step:1}),za("roStride"),gt("p",{class:"note"},"\u6559\u80B2\u7528\u306E\u521D\u671F\u64CD\u4F5C\u7BC4\u56F2\u306F\u8EAB\u9577\u306E60\u301C110%\u3002\u30B9\u30C6\u30C3\u30D7\u9577\u3092\xB125%\u5909\u3048\u305F\u5B9F\u9A13\u4F8B\uFF1ACrotin et al. (2014)\u3002\u5230\u9054\u3067\u304D\u306A\u3044\u59FF\u52E2\u306B\u306A\u308B\u3068\u753B\u9762\u5DE6\u4E0B\u306B\u8B66\u544A\u304C\u8868\u793A\u3055\u308C\u307E\u3059\u3002"))),n.appendChild(is("\u2461 \u4E0B\u534A\u8EAB <small>Lower body</small>",!1,se({k:"pivotSink",jp:"\u8EF8\u811A\u306E\u6C88\u307F\u8FBC\u307F\u91CF\uFF08\u819D\u5C48\u66F2, deg\uFF09",en:"Pivot-leg sink",min:5,max:70}),se({k:"pelvisShift",jp:"\u9AA8\u76E4\u306E\u4E26\u9032\u79FB\u52D5\uFF08\u524D\u65B9+, cm\uFF09",en:"Pelvis translation",min:-25,max:25}),se({k:"kneeFC",jp:"\u8E0F\u307F\u8FBC\u307F\u811A \u63A5\u5730\u6642\u306E\u819D\u5C48\u66F2\uFF08deg\uFF09",en:"Lead knee flexion at FC",min:15,max:85,cat:"\u2464"}),se({k:"kneeBR",jp:"\u8E0F\u307F\u8FBC\u307F\u811A \u30EA\u30EA\u30FC\u30B9\u6642\u306E\u819D\u5C48\u66F2\uFF08deg\uFF09",en:"Lead knee flexion at BR",min:0,max:85,cat:"\u2464"}),se({k:"kneeExt",jp:"\u8E0F\u307F\u8FBC\u307F\u811A\u306E\u819D\u95A2\u7BC0\u4F38\u5C55\u91CF\uFF08FC\u2192BR, deg\uFF09",en:"Lead knee extension",min:-30,max:60,get:a=>a.kneeFC-a.kneeBR,set:(a,l)=>{a.kneeBR=fe(a.kneeFC-l,0,85)}}),se({k:"tKE",jp:"\u819D\u95A2\u7BC0\u4F38\u5C55\u958B\u59CB\u30BF\u30A4\u30DF\u30F3\u30B0\uFF08ms, FC=0\uFF09",en:"Knee extension onset",min:5,max:130}),za("roLower"))),n.appendChild(is("\u2462 \u9AA8\u76E4\u3068\u4F53\u5E79 <small>Pelvis & trunk</small>",!1,se({k:"tPS",jp:"\u9AA8\u76E4\u56DE\u65CB\u958B\u59CB\u30BF\u30A4\u30DF\u30F3\u30B0\uFF08ms\uFF09",en:"Pelvis rotation onset",min:-350,max:60}),se({k:"tTS",jp:"\u80F8\u90ED\u56DE\u65CB\u958B\u59CB\u30BF\u30A4\u30DF\u30F3\u30B0\uFF08ms\uFF09",en:"Trunk rotation onset",min:-250,max:110}),se({k:"pelvisVp",jp:"\u9AA8\u76E4\u6700\u5927\u56DE\u65CB\u89D2\u901F\u5EA6\uFF08deg/s\uFF09",en:"Peak pelvis angular velocity",min:300,max:1100,step:10,cat:"\u2464"}),se({k:"trunkVp",jp:"\u80F8\u90ED\u6700\u5927\u56DE\u65CB\u89D2\u901F\u5EA6\uFF08deg/s\uFF09",en:"Peak trunk angular velocity",min:500,max:1700,step:10,cat:"\u2464"}),se({k:"tPP",jp:"\u9AA8\u76E4\u30D4\u30FC\u30AF\u6642\u523B\uFF08ms\uFF09",en:"Pelvis peak time",min:-100,max:120}),se({k:"dPT",jp:"\u9AA8\u76E4\u3068\u80F8\u90ED\u306E\u6700\u5927\u89D2\u901F\u5EA6\u306E\u6642\u9593\u5DEE\uFF08ms\uFF09",en:"Pelvis\u2192trunk peak delay",min:-60,max:120,get:a=>a.tTP-a.tPP,set:(a,l)=>{a.tTP=a.tPP+l}}),se({k:"trunkCoil",jp:"\u80F8\u90ED\u306E\u9589\u3058\uFF08\u63A5\u5730\u524D\u306E\u56DE\u65CB, deg\uFF09\uFF1D\u56DE\u65CB\u89D2\u5EA6\u5DEE\u306B\u5F71\u97FF",en:"Trunk counter-rotation",min:-50,max:10}),se({k:"fwdBR",jp:"\u4F53\u5E79\u524D\u50BE\u89D2\u5EA6\uFF08\u30EA\u30EA\u30FC\u30B9\u6642, deg\uFF09",en:"Trunk forward tilt at BR",min:-10,max:65,cat:"\u2464"}),se({k:"latBR",jp:"\u4F53\u5E79\u5074\u5C48\u89D2\u5EA6\uFF08\u30EA\u30EA\u30FC\u30B9\u6642, \u30B0\u30ED\u30FC\u30D6\u5074+, deg\uFF09",en:"Trunk lateral tilt at BR",min:-40,max:50,cat:"\u2464"}),se({k:"fwdFC",jp:"\u4F53\u5E79\u524D\u50BE\u89D2\u5EA6\uFF08\u63A5\u5730\u6642, deg\uFF09",en:"Trunk forward tilt at FC",min:-25,max:30}),za("roTrunk")));let s=gt("div",{class:"prow"},`<label>\u30A2\u30FC\u30E0\u30B9\u30ED\u30C3\u30C8 <small>Arm slot</small></label><select id="slotSel2">${Object.entries(La).map(([a,l])=>`<option value="${a}">${l.label}</option>`).join("")}</select>`);s.querySelector("select").onchange=a=>{Pf(qe(),a.target.value),j("#slotSel").value=a.target.value,ze({keepTime:!0})},n.appendChild(is("\u2463 \u4E0A\u534A\u8EAB <small>Upper body</small>",!1,se({k:"takeback",jp:"\u30C6\u30A4\u30AF\u30D0\u30C3\u30AF\u306E\u5927\u304D\u3055\uFF08\u500D\uFF09",en:"Take-back size",min:.3,max:1.6,step:.05}),se({k:"armCircle",jp:"\u30A2\u30FC\u30E0\u30B5\u30FC\u30AF\u30EB\u306E\u5927\u304D\u3055\uFF08\u500D\uFF09",en:"Arm circle size",min:.3,max:1.4,step:.05}),se({k:"abdFC",jp:"\u63A5\u5730\u6642\u306E\u80A9\u95A2\u7BC0\u5916\u8EE2\uFF08deg\uFF09",en:"Shoulder abduction at FC",min:40,max:130,cat:"\u2464"}),se({k:"erFC",jp:"\u63A5\u5730\u6642\u306E\u80A9\u95A2\u7BC0\u5916\u65CB\uFF08deg\uFF09",en:"Shoulder ER at FC",min:-30,max:130,cat:"\u2464"}),se({k:"elbowFC",jp:"\u63A5\u5730\u6642\u306E\u8098\u95A2\u7BC0\u5C48\u66F2\uFF08deg\uFF09",en:"Elbow flexion at FC",min:40,max:140,cat:"\u2464"}),se({k:"MER",jp:"\u80A9\u95A2\u7BC0\u6700\u5927\u5916\u65CB\u89D2\u5EA6\uFF08deg\uFF09",en:"Maximum external rotation",min:120,max:190,cat:"\u2461"}),se({k:"tES",jp:"\u8098\u95A2\u7BC0\u4F38\u5C55\u958B\u59CB\u30BF\u30A4\u30DF\u30F3\u30B0\uFF08ms\uFF09",en:"Elbow extension onset",min:40,max:140}),s,se({k:"abdBR",jp:"\u30EA\u30EA\u30FC\u30B9\u6642\u306E\u80A9\u95A2\u7BC0\u5916\u8EE2\uFF08deg\uFF09",en:"Shoulder abduction at BR",min:60,max:130}),se({k:"releaseFwd",jp:"\u30EA\u30EA\u30FC\u30B9\u4F4D\u7F6E\uFF08\u524D\u65B9+, cm\uFF09",en:"Release point shift",min:-25,max:25}),za("roUpper")));let r=gt("div",{id:"timingBox"});n.appendChild(is("\u2464 \u30BF\u30A4\u30DF\u30F3\u30B0 <small>Timing</small>",!1,gt("p",{class:"note"},"\u5404\u30A4\u30D9\u30F3\u30C8\u3092\u6642\u9593\u8EF8\u4E0A\u3067\u524D\u5F8C\u306B\u79FB\u52D5\u3067\u304D\u307E\u3059\uFF08ms\u307E\u305F\u306FFC\u2192BR\u306E\u6B63\u898F\u5316\u6642\u9593%\uFF09\u3002\u300C\u5F8C\u7D9A\u30A4\u30D9\u30F3\u30C8\u3082\u9023\u52D5\u300D\u3092\u30AA\u30F3\u306B\u3059\u308B\u3068\u3001\u79FB\u52D5\u91CF\u3060\u3051\u5F8C\u7D9A\u306E\u4E0A\u80A2\u30A4\u30D9\u30F3\u30C8\u3082\u79FB\u52D5\u3057\u307E\u3059\u3002"),gt("label",{class:"tgl"},'<input type="checkbox" id="linkChk" checked> \u5F8C\u7D9A\u30A4\u30D9\u30F3\u30C8\u3082\u9023\u52D5'),r));let o=gt("div");n.appendChild(is("\u2465 \u5730\u9762\u53CD\u529B <small>Ground reaction force</small>",!1,o)),vy(o),xy()}var gy=[["tHS","HS \u4E21\u624B\u306E\u5206\u96E2","Hand separation",["tHS"]],["FC","FC \u8E0F\u307F\u8FBC\u307F\u811A\u63A5\u5730\uFF08\u958B\u59CB\u304B\u3089\u306E\u6642\u9593\uFF09","Foot contact",null],["tPS","\u9AA8\u76E4\u56DE\u65CB\u958B\u59CB","Pelvis rotation onset",["tPS"]],["tTS","\u80F8\u90ED\u56DE\u65CB\u958B\u59CB","Trunk rotation onset",["tTS"]],["tMER","\u80A9\u95A2\u7BC0\u6700\u5927\u5916\u65CB\uFF08MER\uFF09","Max. external rotation",["tMER"]],["tES","\u8098\u95A2\u7BC0\u4F38\u5C55\u958B\u59CB","Elbow extension onset",["tES"]],["tBR","BR \u30DC\u30FC\u30EB\u30EA\u30EA\u30FC\u30B9","Ball release",["tBR"]]],_y={tPS:["tPP"],tTS:["tTP"],tMER:["tES","tEP","tBR"],tES:["tEP"],tBR:[]};function xy(){let n=j("#timingBox");if(n){n.innerHTML="";for(let[t,e,i]of gy){let s=gt("div",{class:"prow"});s.innerHTML=`<label>${ee(e)} <small>${ee(i)}</small></label><div style="display:flex;gap:4px;grid-column:2"><input type="number" data-u="ms" style="width:72px" title="ms"></div><div style="grid-column:1/-1;display:flex;gap:8px;align-items:center"><input type="range" style="flex:1"><input type="number" data-u="pct" step="0.5" style="width:70px;min-height:32px;border:1px solid var(--aux);border-radius:6px;text-align:right" title="FC\u2192BR %"><small>%</small></div>`;let r=s.querySelector("[data-u=ms]"),o=s.querySelector("[data-u=pct]"),a=s.querySelector("input[type=range]"),l=()=>qe(),c=()=>t==="FC"?-l().tStart:l()[t],h=()=>t==="FC"?[300,2600]:t==="tHS"?[l().tMKH-200,-150]:t==="tPS"?[-350,60]:t==="tTS"?[-250,110]:t==="tMER"?[40,l().tBR-5]:t==="tES"?[20,l().tBR-5]:[60,320],u=d=>{let f=l(),[g,_]=h();d=fe(Math.round(d),g,_);let m=d-c();if(t==="FC")for(let p of["tStart","tLift","tMKH","tHS"])f[p]-=m;else{if(f[t]=d,j("#linkChk")?.checked)for(let p of _y[t]||[])f[p]+=m;t==="tBR"&&(f.tEP=Math.min(f.tEP,f.tBR-2))}f.tEP<=f.tES+5&&(f.tEP=f.tES+10),f.tMER>=f.tBR&&(f.tMER=f.tBR-10),kf()};s.refresh=()=>{let[d,f]=h();a.min=d,a.max=f;let g=c();document.activeElement!==a&&(a.value=g),document.activeElement!==r&&(r.value=Math.round(g));let _=t==="FC"?0:g;document.activeElement!==o&&(o.value=t==="FC"?Bt(0,1):Bt(_/l().tBR*100,1)),o.disabled=t==="FC"},a.oninput=()=>{r.value=a.value,u(+a.value)},r.onchange=()=>u(+r.value),o.onchange=()=>u(+o.value/100*l().tBR),s.classList.add("param"),n.appendChild(s)}}}function zf(){for(let n of document.querySelectorAll("#timingBox .param"))n.refresh?.()}function vy(n){n.appendChild(gt("div",{class:"warn",id:"grfLabel"},"\u6559\u80B2\u7528\u306E\u6A21\u5F0F\u56F3\uFF1A\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002\u904B\u52D5\u5B66\u7684\u306A\u59FF\u52E2\u60C5\u5831\u304B\u3089\u5730\u9762\u53CD\u529B\u3092\u63A8\u5B9A\u30FB\u65AD\u5B9A\u3059\u308B\u3082\u306E\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002"));let t=gt("label",{class:"tgl"},`<input type="checkbox" id="grfChk" ${x.view.grf?"checked":""}> \u5730\u9762\u53CD\u529B\u30D9\u30AF\u30C8\u30EB\u3092\u8868\u793A`);t.querySelector("input").onchange=r=>{x.view.grf=r.target.checked,zt.setVisible(x.view),be.setVisible(x.view),x.dirty=!0},n.appendChild(t);let e=gt("div",{class:"grid2"});for(let[r,o,a]of[["v","\u925B\u76F4\u65B9\u5411","#2563eb"],["ap","\u6295\u7403\u65B9\u5411","#16a34a"],["ml","\u5DE6\u53F3\u65B9\u5411","#d97706"],["res","\u5408\u6210\u5730\u9762\u53CD\u529B","#07152e"]]){let l=gt("label",{class:"tgl"},`<input type="checkbox" ${x.view["grf_"+r]!==!1?"checked":""}> <i style="width:14px;height:4px;background:${a};display:inline-block"></i> ${o}`);l.querySelector("input").onchange=c=>{x.view["grf_"+r]=c.target.checked,zt.opts=x.view,x.dirty=!0},e.appendChild(l)}n.appendChild(e),n.appendChild(se({k:"grf.scale",jp:"\u77E2\u5370\u306E\u9577\u3055\uFF08m / BW\uFF09",en:"Arrow scale",min:.1,max:1,step:.05})),n.appendChild(gt("h4",{},"\u6A21\u5F0F\u56F3\u306E\u5927\u304D\u3055\uFF08\u4F53\u91CD\u6BD4 BW\uFF09")),n.appendChild(se({k:"grf.pivotVert",jp:"\u8EF8\u811A \u925B\u76F4\uFF08\u7247\u811A\u652F\u6301\u6642\uFF09",min:.5,max:2,step:.05})),n.appendChild(se({k:"grf.pivotAP",jp:"\u8EF8\u811A \u6295\u7403\u65B9\u5411\u30D4\u30FC\u30AF",min:0,max:1,step:.01,cat:"\u2461"})),n.appendChild(se({k:"grf.strideVert",jp:"\u8E0F\u307F\u8FBC\u307F\u811A \u925B\u76F4\u30D4\u30FC\u30AF",min:.5,max:3,step:.05,cat:"\u2464"})),n.appendChild(se({k:"grf.strideBrake",jp:"\u8E0F\u307F\u8FBC\u307F\u811A \u5236\u52D5\uFF08\u6295\u7403\u65B9\u5411\u3068\u9006\uFF09\u30D4\u30FC\u30AF",min:0,max:2.5,step:.01,cat:"\u2461"})),n.appendChild(se({k:"grf.strideML",jp:"\u8E0F\u307F\u8FBC\u307F\u811A \u5DE6\u53F3\u65B9\u5411\u30D4\u30FC\u30AF",min:-.6,max:.6,step:.01})),n.appendChild(gt("p",{class:"note"},"\u521D\u671F\u5024\uFF1A\u8EF8\u811A\u306E\u6295\u7403\u65B9\u54110.35 BW\u30FB\u8E0F\u307F\u8FBC\u307F\u811A\u306E\u5236\u52D50.72 BW\uFF08MacWilliams et al., 1998\uFF09\u3002\u925B\u76F41.5 BW\u306F\u4EEE\u5B9A\u5024\uFF08Guido & Werner 2012\u306F\u7D042.0 BW\u3092\u5831\u544A\u3002\u6A19\u672C\u304C\u7570\u306A\u308B\u305F\u3081\u6DF7\u5728\u3055\u305B\u3066\u3044\u307E\u305B\u3093\uFF09\u3002"));let i=gt("input",{type:"file",accept:".csv,text/csv"});i.onchange=async()=>{let r=i.files[0];if(r)try{x.grfData=by(await r.text()),ke("\u5730\u9762\u53CD\u529B\u306E\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3092\u8AAD\u307F\u8FBC\u307F\u307E\u3057\u305F"),x.view.grf=!0,j("#grfChk").checked=!0,zt.setVisible(x.view),yf()}catch(o){ke("\u8AAD\u307F\u8FBC\u307F\u306B\u5931\u6557\uFF1A"+o.message)}};let s=gt("label",{class:"btn"},"\u5B9F\u6E2C\u30C7\u30FC\u30BF\uFF08CSV\uFF09\u3092\u8AAD\u307F\u8FBC\u3080");s.appendChild(i),i.style.display="none",n.appendChild(nn([]).appendChild(s).parentNode),n.appendChild(nn([["\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3092\u89E3\u9664",()=>{x.grfData=null,yf()}],["CSV\u306E\u66F8\u5F0F\u898B\u672C\u3092\u4FDD\u5B58",()=>Ri("grf_template.csv",yy(),"text/csv")]]))}function yf(){let n=j("#grfLabel");n&&(x.grfData?(n.className="ok",n.textContent=`\u5B9F\u6E2C\u30C7\u30FC\u30BF\uFF08\u533A\u5206\u2460\uFF09\uFF1A${x.grfData.n}\u884C\u3001\u5358\u4F4D ${x.grfData.unit}\u3002\u8AAD\u307F\u8FBC\u3093\u3060\u6570\u5024\u3092\u305D\u306E\u307E\u307E\u8868\u793A\u3057\u3066\u3044\u307E\u3059\u3002`):(n.className="warn",n.textContent="\u6559\u80B2\u7528\u306E\u6A21\u5F0F\u56F3\uFF1A\u5B9F\u6E2C\u30C7\u30FC\u30BF\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002\u904B\u52D5\u5B66\u7684\u306A\u59FF\u52E2\u60C5\u5831\u304B\u3089\u5730\u9762\u53CD\u529B\u3092\u63A8\u5B9A\u30FB\u65AD\u5B9A\u3059\u308B\u3082\u306E\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002"))}function yy(){return`# PITCHING BIOMECHANICS 3D - ground reaction force import
# unit: BW (or N)
# axes: X = toward home plate, Y = vertical up, Z = third-base side (world)
time_ms_from_FC,piv_Fx,piv_Fy,piv_Fz,str_Fx,str_Fy,str_Fz
-200,0.30,1.00,0.00,0,0,0
0,0.20,0.60,0.00,0,0,0
45,0.00,0.10,0.00,-0.70,1.50,0.10
145,0,0,0,-0.30,1.10,0.05
`}function by(n){let t=n.split(/\r?\n/).filter(l=>l.trim()),e="BW",i=[],s=null;for(let l of t){if(l.startsWith("#")){/unit\s*:\s*N\b/i.test(l)&&(e="N");continue}let c=l.split(",").map(h=>h.trim());if(!s){s=c;continue}i.push(c.map(Number))}if(!s||!i.length)throw new Error("\u30C7\u30FC\u30BF\u884C\u304C\u3042\u308A\u307E\u305B\u3093");let r=l=>s.indexOf(l),o=["time_ms_from_FC","piv_Fx","piv_Fy","piv_Fz","str_Fx","str_Fy","str_Fz"];for(let l of o)if(r(l)<0)throw new Error("\u5217 "+l+" \u304C\u3042\u308A\u307E\u305B\u3093");let a=i.map(l=>o.map(c=>l[r(c)])).sort((l,c)=>l[0]-c[0]);return{rows:a,unit:e,n:a.length}}function bf(n,t,e="A"){let i=e==="A"?x.P:x.PB,s=i.grf,r=D;if(x.grfData&&e==="A"){let m=x.grfData.rows,p=x.grfData.unit==="N"?1/(i.body.weight*9.81):1,y=m.findIndex(P=>P[0]>=n);y<0&&(y=m.length-1);let S=Math.max(0,y-1),v=m[y][0]===m[S][0]?0:(n-m[S][0])/(m[y][0]-m[S][0]),R=P=>(m[S][P]+(m[y][P]-m[S][P])*fe(v,0,1))*p,T=i.hand==="L"?-1:1;return{piv:new r(R(1),R(2),R(3)*T),str:new r(R(4),R(5),R(6)*T)}}let o=t.C["piv.hy"](n)<=.002,a=t.C["str.hy"](n)<=.002,l=(m,p,y)=>{let S=fe((y-m)/(p-m),0,1);return S*S*(3-2*S)},c=(m,p,y)=>Math.exp(-(((y-m)/p)**2)),h=0,u=0,d=0,f=0,g=0,_=o&&a&&n<0;return o&&(h=_?.5:s.pivotVert*(1-.45*l(-150,30,n))*(1-l(30,t.tBR+30,n)),u=n<0||n<t.tBR?s.pivotAP*c(-150,120,n)*(_?0:1):0,n>t.tBR+60&&(h=.5*l(t.tBR+60,t.tEnd,n),u=0)),a&&(n<0?d=_?.5:0:(d=s.strideVert*l(0,45,n)-(s.strideVert-1)*l(45,t.tBR+120,n),f=-s.strideBrake*c(40,45,n)-.15*l(40,t.tBR,n)*(1-l(t.tBR,t.tEnd,n)),g=s.strideML*c(60,60,n)),n>t.tBR+60&&o&&(d*=.6)),{piv:new r(u,h,0),str:new r(f,d,g)}}var Fh=null;function My(){j("#ksLegend").innerHTML=Qs.map(n=>`<label><input type="checkbox" data-k="${n.key}" ${x.ksVis[n.key]!==!1?"checked":""}><i style="background:${n.color}"></i>${n.jp}</label>`).join("");for(let n of j("#ksLegend").querySelectorAll("input"))n.onchange=()=>{x.ksVis[n.dataset.k]=n.checked,io()}}My();j("#ksRange").addEventListener("click",n=>{let t=n.target.closest("button");if(t){x.ksRange=t.dataset.v;for(let e of j("#ksRange").children)e.setAttribute("aria-pressed",e===t);io()}});function io(){if(x.tab!=="ks")return;let n=x.cmp.on&&x.resB?Gh():0;Fh=sf(j("#ksCanvas"),x.res,{t:x.t,mode:x.tmode==="B"?"pct":"ms",range:x.ksRange,resB:x.cmp.on?x.resB:null,offB:n,visible:x.ksVis})}j("#ksCanvas").addEventListener("pointerdown",n=>{if(!Fh)return;let t=n.target.getBoundingClientRect();En(Fh.toTime(n.clientX-t.left)),x.playing=!1,Zn()});function Sy(){let n=x.res.peaks,t=x.cmp.on&&x.resB?x.resB.peaks:null,e=[...Qs].sort((o,a)=>n[o.key].t-n[a.key].t).map(o=>o.jp),i=["\u9AA8\u76E4\u56DE\u65CB","\u80F8\u90ED\u56DE\u65CB","\u8098\u4F38\u5C55","\u80A9\u5185\u65CB"],s=Qs.map(o=>`<tr><td><i style="display:inline-block;width:10px;height:10px;border-radius:2px;background:${o.color}"></i> ${o.jp}</td><td class="n">${Bt(n[o.key].v,0)}</td><td class="n">${Math.round(n[o.key].t)}</td><td class="n">${Bt(rs(n[o.key].t),1)}</td>${t?`<td class="n">${Bt(t[o.key].v,0)}</td><td class="n">${Math.round(t[o.key].t)}</td>`:""}</tr>`).join(""),r=(o,a)=>Math.round(n[a].t-n[o].t);j("#ksTable").innerHTML=`<h3>\u30D4\u30FC\u30AF\u5024\u3068\u30BF\u30A4\u30DF\u30F3\u30B0 <small>Peak angular velocity</small></h3><div class="scroll"><table><tr><th>\u30BB\u30B0\u30E1\u30F3\u30C8</th><th>\u30D4\u30FC\u30AF [deg/s]</th><th>\u6642\u523B [ms]</th><th>FC\u2192BR [%]</th>${t?"<th>B \u30D4\u30FC\u30AF</th><th>B \u6642\u523B</th>":""}</tr>${s}</table></div>
  <h3>\u30D4\u30FC\u30AF\u51FA\u73FE\u6642\u9593\u5DEE <small>Peak timing differences</small></h3><table><tr><td>\u9AA8\u76E4 \u2192 \u80F8\u90ED</td><td class="n">${r("pelvis","trunk")} ms</td></tr><tr><td>\u80F8\u90ED \u2192 \u8098\u4F38\u5C55</td><td class="n">${r("trunk","elbowExt")} ms</td></tr><tr><td>\u8098\u4F38\u5C55 \u2192 \u80A9\u5185\u65CB</td><td class="n">${r("elbowExt","ir")} ms</td></tr><tr><td>\u9AA8\u76E4 \u2192 \u80A9\u5185\u65CB\uFF08\u5168\u4F53\uFF09</td><td class="n">${r("pelvis","ir")} ms</td></tr></table>
  <p class="note">\u51FA\u73FE\u9806\u5E8F\uFF1A${e.join(" \u2192 ")}${e.join()===i.join()?"\uFF08\u8FD1\u4F4D\u304B\u3089\u9060\u4F4D\u3078\u306E\u9806\u5E8F\uFF09":"\uFF08\u8FD1\u4F4D\u2192\u9060\u4F4D\u306E\u9806\u5E8F\u3068\u7570\u306A\u308B\uFF09"}\u3002Scarborough et al. (2020) \u306F\u5B9F\u969B\u306E\u6295\u7403\u3067\u306F\u5B8C\u5168\u306A\u8FD1\u4F4D\u2192\u9060\u4F4D\u306E\u9806\u5E8F\u306F\u5C11\u306A\u3044\u3068\u5831\u544A\u3057\u3066\u3044\u307E\u3059\u3002\u9AA8\u76E4\u30FB\u80F8\u90ED\u306E\u5024\u306F\u30BB\u30B0\u30E1\u30F3\u30C8\u89D2\u901F\u5EA6\u306E\u9577\u8EF8\u6210\u5206\u3001\u80A9\u5185\u65CB\u30FB\u8098\u4F38\u5C55\u306F\u95A2\u7BC0\u89D2\u5EA6\u306E\u6642\u9593\u5FAE\u5206\uFF08500 Hz, \u4E2D\u5FC3\u5DEE\u5206\uFF09\u3002</p>`}function to(){let n=j("#dispBox");n.innerHTML="";for(let[c,h]of gf){n.appendChild(gt("h3",{},ee(c)));let u=gt("div",{class:"grid2"});for(let[d,f]of h){let g=gt("label",{class:"tgl"},`<input type="checkbox" ${x.view[d]?"checked":""}> ${ee(f)}`);g.querySelector("input").onchange=_=>{x.view[d]=_.target.checked,Ci.set("view",x.view),zt.setVisible(x.view),be.setVisible(x.view),Af(),x.dirty=!0},u.appendChild(g)}n.appendChild(u)}let t=gt("div",{class:"prow"},'<label>\u8ECC\u8DE1\u306E\u8868\u793A\u7BC4\u56F2</label><select><option value="upto">\u73FE\u5728\u6642\u523B\u307E\u3067</option><option value="all">\u5168\u4F53</option></select>');t.querySelector("select").value=x.trailMode,t.querySelector("select").onchange=c=>{x.trailMode=c.target.value,x.dirty=!0},n.appendChild(t),n.appendChild(nn([["\u8ECC\u8DE1\u3092\u3059\u3079\u3066\u8868\u793A",()=>{for(let[c]of es)x.view["trail_"+c]=!0;to(),zt.setVisible(x.view),x.dirty=!0}],["\u8ECC\u8DE1\u3092\u3059\u3079\u3066\u6D88\u3059",()=>{for(let[c]of es)x.view["trail_"+c]=!1;to(),zt.setVisible(x.view),x.dirty=!0}]])),n.appendChild(gt("h3",{},"\u6B8B\u50CF\u8868\u793A <small>Afterimages</small>"));let e=gt("div",{class:"prow"},'<label>\u8868\u793A\u65B9\u6CD5</label><select><option value="off">\u306A\u3057</option><option value="frames">\u76F4\u524D\u306E\u30B3\u30DE</option><option value="events">\u30A4\u30D9\u30F3\u30C8\u306E\u91CD\u306D\u5408\u308F\u305B</option></select>');e.querySelector("select").value=x.ghost.mode,e.querySelector("select").onchange=c=>{x.ghost.mode=c.target.value,x.dirty=!0},n.appendChild(e);let i=gt("div",{class:"prow"},`<label>\u30B3\u30DE\u6570</label><select>${[3,5,10,15].map(c=>`<option value="${c}">${c}\u30B3\u30DE</option>`).join("")}</select>`);i.querySelector("select").value=x.ghost.n,i.querySelector("select").onchange=c=>{x.ghost.n=+c.target.value,x.dirty=!0},n.appendChild(i);let s=(c,h,u,d,f,g)=>{let _=gt("div",{class:"prow"},`<label>${h}</label><input type="number" step="${f}" min="${u}" max="${d}" value="${x.ghost[c]}"><input type="range" step="${f}" min="${u}" max="${d}" value="${x.ghost[c]}">`),[m,p]=_.querySelectorAll("input"),y=S=>{x.ghost[c]=+S,m.value=S,p.value=S,x.dirty=!0};return m.onchange=()=>y(m.value),p.oninput=()=>y(p.value),_};n.appendChild(s("interval","\u8868\u793A\u9593\u9694\uFF08ms\uFF09",4,200,2)),n.appendChild(s("opacity","\u900F\u660E\u5EA6\uFF08\u6700\u3082\u65B0\u3057\u3044\u6B8B\u50CF\u306E\u4E0D\u900F\u660E\u5EA6\uFF09",.05,.8,.05));let r=gt("div",{class:"grid2"});for(let c of bh){let h=gt("label",{class:"tgl"},`<input type="checkbox" ${x.ghost.events.includes(c.id)?"checked":""}> ${c.ab} ${ee(c.jp)}`);h.querySelector("input").onchange=u=>{x.ghost.events=u.target.checked?[...x.ghost.events,c.id]:x.ghost.events.filter(d=>d!==c.id),x.dirty=!0},r.appendChild(h)}n.appendChild(gt("h4",{},"\u91CD\u306D\u5408\u308F\u305B\u308B\u30A4\u30D9\u30F3\u30C8")),n.appendChild(r),n.appendChild(gt("h3",{},"\u30AB\u30E1\u30E9 <small>Camera</small>"));let o=gt("div",{class:"prow"},'<label>\u6295\u5F71\u65B9\u6CD5</label><select><option value="persp">\u900F\u8996\u6295\u5F71</option><option value="ortho">\u5E73\u884C\u6295\u5F71</option></select>');o.querySelector("select").value=x.proj,o.querySelector("select").onchange=c=>{x.proj=c.target.value,kt.setProjection(x.proj==="ortho"),x.dirty=!0},n.appendChild(o);let a=gt("label",{class:"tgl"},`<input type="checkbox" ${x.orbitSel?"checked":""}> \u9078\u629E\u3057\u305F\u95A2\u7BC0\u3092\u4E2D\u5FC3\u306B\u30AB\u30E1\u30E9\u3092\u56DE\u8EE2\u3059\u308B`);a.querySelector("input").onchange=c=>{x.orbitSel=c.target.checked,x.selected&&Nh(x.selected)},n.appendChild(a),n.appendChild(nn([["\u8996\u70B9\u3092\u30EA\u30BB\u30C3\u30C8",()=>kt.view("1b",x.P.hand)],["\u30AB\u30E1\u30E9\u4F4D\u7F6E\u3092\u4FDD\u5B58",wy]]));let l=Ci.get("cams",[]);l.length&&n.appendChild(nn(l.map((c,h)=>[`\u4FDD\u5B58\u4F4D\u7F6E${h+1}`,()=>kt.tween(new D(...c.p),new D(...c.t))]))),n.appendChild(gt("p",{class:"note"},"\u8996\u70B9\u306E\u30EF\u30F3\u30AF\u30EA\u30C3\u30AF\u5207\u66FF\u306F3D\u753B\u9762\u53F3\u4E0A\u306E\u30DC\u30BF\u30F3\u304B\u3089\u884C\u3048\u307E\u3059\u3002"))}function wy(){let n=Ci.get("cams",[]);for(n.push({p:kt.camera.position.toArray(),t:kt.controls.target.toArray()});n.length>4;)n.shift();Ci.set("cams",n),to(),ke("\u30AB\u30E1\u30E9\u4F4D\u7F6E\u3092\u4FDD\u5B58\u3057\u307E\u3057\u305F\uFF08\u3053\u306E\u30D6\u30E9\u30A6\u30B6\u5185\uFF09")}j("#viewBar").addEventListener("click",n=>{let t=n.target.closest("button");t&&kt.view(t.dataset.view,x.P.hand)});var Bh={same:["\u540C\u4E00\uFF08A\u306E\u30B3\u30D4\u30FC\uFF09",n=>n],shortStride:["\u30B9\u30C6\u30C3\u30D7\u5E45\u304C\u72ED\u3044\uFF08\u8EAB\u9577\u6BD470%\uFF09",n=>{n.strideRatio=70}],longStride:["\u30B9\u30C6\u30C3\u30D7\u5E45\u304C\u5E83\u3044\uFF08\u8EAB\u9577\u6BD495%\uFF09",n=>{n.strideRatio=95}],earlyPelvis:["\u9AA8\u76E4\u56DE\u65CB\u306E\u30BF\u30A4\u30DF\u30F3\u30B0\u304C\u65E9\u3044",n=>{n.tPS-=80,n.tPP-=40}],earlyTrunk:["\u80F8\u90ED\u56DE\u65CB\u304C\u65E9\u3044\uFF08\u9AA8\u76E4\u3068\u306E\u30D4\u30FC\u30AF\u9806\u5E8F\u304C\u9006\u8EE2\uFF09",n=>{n.tTS=n.tPS+20,n.tTP=n.tPP-12,n.trunkCoil=-5}],lessTilt:["\u30EA\u30EA\u30FC\u30B9\u6642\u306E\u4F53\u5E79\u524D\u50BE\u304C\u5C0F\u3055\u3044\uFF0820\xB0\uFF09",n=>{n.fwdBR=20}],noKneeExt:["\u8E0F\u307F\u8FBC\u307F\u811A\u306E\u819D\u304C\u4F38\u5C55\u3057\u306A\u3044\uFF08FC 45\xB0\u2192BR 55\xB0\uFF09",n=>{n.kneeFC=45,n.kneeBR=55}],lowMER:["\u80A9\u95A2\u7BC0\u6700\u5927\u5916\u65CB\u304C\u5C0F\u3055\u3044\uFF08150\xB0\uFF09",n=>{n.MER=150}],side:["\u30B5\u30A4\u30C9\u30CF\u30F3\u30C9",n=>{Object.assign(n,{slot:"side"});for(let t of["latBR","abdBR","fwdBR","hzBR","pronBR"])n[t]=La.side[t]}],fwdRelease:["\u30EA\u30EA\u30FC\u30B9\u4F4D\u7F6E\u304C\u524D\u65B9\uFF08+15 cm\uFF09",n=>{n.releaseFwd=15}]};function Hf(){let n=j("#cmpBox");n.innerHTML="";let t=gt("label",{class:"tgl"},`<input type="checkbox" ${x.cmp.on?"checked":""}> 2\u753B\u9762\u6BD4\u8F03\u3092\u6709\u52B9\u306B\u3059\u308B\uFF08A\uFF1A\u30CD\u30A4\u30D3\u30FC\uFF0FB\uFF1A\u30EC\u30C3\u30C9\uFF09`);if(t.querySelector("input").onchange=o=>qa(o.target.checked),n.appendChild(t),!x.cmp.on){n.appendChild(gt("p",{class:"note"},"\u30E2\u30C7\u30EBA\u3068\u30E2\u30C7\u30EBB\u3092\u540C\u6642\u306B\u8868\u793A\u3057\u3001\u8996\u70B9\u3068\u62E1\u5927\u7387\u3092\u540C\u671F\u3055\u305B\u3066\u6BD4\u8F03\u3057\u307E\u3059\u3002"));return}let e=gt("div",{class:"prow"},'<label>\u8868\u793A\u65B9\u6CD5</label><select><option value="side">\u5DE6\u53F3\u4E26\u5217</option><option value="stack">\u4E0A\u4E0B\u4E26\u5217</option><option value="overlay">\u534A\u900F\u660E\u91CD\u306D\u5408\u308F\u305B</option></select>');e.querySelector("select").value=x.cmp.layout,e.querySelector("select").onchange=o=>{x.cmp.layout=o.target.value,be.body.setOpacity(x.cmp.layout==="overlay"?.5:1),ro()},n.appendChild(e);let i=gt("div",{class:"prow"},'<label>\u540C\u671F\u306E\u57FA\u6E96</label><select><option value="start">\u6295\u7403\u958B\u59CB</option><option value="fc">\u8E0F\u307F\u8FBC\u307F\u811A\u63A5\u5730</option><option value="mer">\u6700\u5927\u5916\u65CB</option><option value="br">\u30EA\u30EA\u30FC\u30B9</option></select>');i.querySelector("select").value=x.cmp.sync,i.querySelector("select").onchange=o=>{x.cmp.sync=o.target.value,x.dirty=!0,Va()},n.appendChild(i);let s=gt("div",{class:"prow"},`<label>\u30E2\u30C7\u30EBB\u306E\u30D7\u30EA\u30BB\u30C3\u30C8</label><select>${Object.entries(Bh).map(([o,a])=>`<option value="${o}">${a[0]}</option>`).join("")}</select>`);s.querySelector("select").value=x.cmp.preset,s.querySelector("select").onchange=o=>{x.cmp.preset=o.target.value,x.PB=nr(x.P),x.PB.edits=nr(x.P.edits),Bh[o.target.value][1](x.PB),ss("B"),Kr("B"),Va(),eo(),x.dirty=!0},n.appendChild(s);let r=gt("div",{class:"prow"},'<label>\u7DE8\u96C6\u5BFE\u8C61\uFF08\u95A2\u7BC0\u89D2\u5EA6\u30FB\u8ABF\u6574\u30BF\u30D6\uFF09</label><select><option value="A">\u30E2\u30C7\u30EBA</option><option value="B">\u30E2\u30C7\u30EBB</option></select>');r.querySelector("select").value=x.target,r.querySelector("select").onchange=o=>{x.target=o.target.value,eo(),Xa()},n.appendChild(r),n.appendChild(gt("div",{id:"diffTable"})),Va()}function qa(n){x.cmp.on=n,n?(x.PB||(x.PB=nr(x.P),x.PB.edits=nr(x.P.edits),Bh[x.cmp.preset][1](x.PB)),ss("B"),Dh.B="",Kr("B"),be.body.setOpacity(x.cmp.layout==="overlay"?.5:1)):x.target="A",be.root.visible=n,Hf(),ro(),Vh(),eo(),x.dirty=!0}function Gh(){let n=x.cmp.sync;return(x.resB.ev[n]??0)-(x.res.ev[n]??0)}function Va(){let n=j("#diffTable");if(!n||!x.cmp.on||!x.resB)return;let t=x.res,e=x.resB,i=(r,o,a)=>r.meas[r.idx(o)][a],s=[["\u30B9\u30C6\u30C3\u30D7\u9577","cm",r=>r.stat.strideLen],["\u30B9\u30C6\u30C3\u30D7\u9577\u8EAB\u9577\u6BD4","%",r=>r.stat.strideRatio],["\u9AA8\u76E4\u56DE\u65CB\u958B\u59CB","ms",r=>r.M.P.tPS],["\u80F8\u90ED\u56DE\u65CB\u958B\u59CB","ms",r=>r.M.P.tTS],["\u9AA8\u76E4 \u6700\u5927\u89D2\u901F\u5EA6\u306E\u6642\u523B","ms",r=>r.peaks.pelvis.t],["\u80F8\u90ED \u6700\u5927\u89D2\u901F\u5EA6\u306E\u6642\u523B","ms",r=>r.peaks.trunk.t],["\u9AA8\u76E4\u2192\u80F8\u90ED \u30D4\u30FC\u30AF\u6642\u9593\u5DEE","ms",r=>r.peaks.trunk.t-r.peaks.pelvis.t],["\u6700\u5927\u56DE\u65CB\u89D2\u5EA6\u5DEE","deg",r=>i(r,r.ev.mhss,"sep")],["\u4F53\u5E79\u524D\u50BE\uFF08BR\uFF09","deg",r=>i(r,r.M.tBR,"trunkFwd")],["\u4F53\u5E79\u5074\u5C48\uFF08BR\uFF09","deg",r=>i(r,r.M.tBR,"trunkLat")],["\u8E0F\u307F\u8FBC\u307F\u811A \u819D\u5C48\u66F2\uFF08FC\uFF09","deg",r=>i(r,0,"kneeL")],["\u8E0F\u307F\u8FBC\u307F\u811A \u819D\u5C48\u66F2\uFF08BR\uFF09","deg",r=>i(r,r.M.tBR,"kneeL")],["\u819D\u95A2\u7BC0\u4F38\u5C55\u91CF\uFF08FC\u2192BR\uFF09","deg",r=>i(r,0,"kneeL")-i(r,r.M.tBR,"kneeL")],["\u80A9\u95A2\u7BC0\u6700\u5927\u5916\u65CB","deg",r=>i(r,r.ev.mer,"erR")],["\u30A2\u30FC\u30E0\u30B9\u30ED\u30C3\u30C8","deg",r=>r.stat.slot],["\u30EA\u30EA\u30FC\u30B9\u9AD8","cm",r=>r.stat.relHeight],["\u30EA\u30EA\u30FC\u30B9\u5DE6\u53F3\u4F4D\u7F6E","cm",r=>r.stat.relSide],["\u30A8\u30AF\u30B9\u30C6\u30F3\u30B7\u30E7\u30F3","cm",r=>r.stat.extension]];n.innerHTML=`<h3>\u6570\u5024\u306E\u6BD4\u8F03 <small>A vs B</small></h3><div class="scroll"><table><tr><th>\u9805\u76EE</th><th>A</th><th>B</th><th>B\u2212A</th></tr>${s.map(([r,o,a])=>{let l=a(t),c=a(e);return`<tr><td>${r} <small>[${o}]</small></td><td class="n">${Bt(l,1)}</td><td class="n">${Bt(c,1)}</td><td class="n" style="color:${Math.abs(c-l)>.05?"#B4232A":"inherit"}">${c-l>=0?"+":""}${Bt(c-l,1)}</td></tr>`}).join("")}</table></div><p class="note">\u540C\u671F\u57FA\u6E96\uFF1A${{start:"\u6295\u7403\u958B\u59CB",fc:"\u8E0F\u307F\u8FBC\u307F\u811A\u63A5\u5730",mer:"\u6700\u5927\u5916\u65CB",br:"\u30EA\u30EA\u30FC\u30B9"}[x.cmp.sync]}\u3002\u4E21\u30E2\u30C7\u30EB\u306E\u30AB\u30E1\u30E9\uFF08\u8996\u70B9\u30FB\u62E1\u5927\u7387\uFF09\u306F\u5E38\u306B\u540C\u671F\u3057\u3066\u3044\u307E\u3059\u3002</p>`}var so={"1920x1080":[1920,1080],"3840x2160":[3840,2160],"1080x1080":[1080,1080],"1080x1920":[1080,1920]};function Oh(){let n=j("#outBox");n.innerHTML="",n.appendChild(gt("h3",{},"\u753B\u50CF\u30FB\u52D5\u753B <small>Image / video</small>"));let t=(u,d,f)=>{let g=gt("div",{class:"prow"},`<label for="${u}">${d}</label><select id="${u}">${f.map(([_,m])=>`<option value="${_}">${m}</option>`).join("")}</select>`);n.appendChild(g)};t("oBg","\u80CC\u666F",[["white","\u767D\u80CC\u666F"],["transparent","\u80CC\u666F\u900F\u904E"],["black","\u9ED2\u80CC\u666F"],["scene","\u753B\u9762\u3068\u540C\u3058"]]),t("oRes","\u89E3\u50CF\u5EA6",Object.keys(so).map(u=>[u,u.replace("x","\xD7")])),t("oContent","\u5185\u5BB9",[["model","\u4EBA\u4F53\u30E2\u30C7\u30EB\u306E\u307F"],["helpers","\u88DC\u52A9\u7DDA\u4ED8\u304D\uFF08\u8868\u793A\u30BF\u30D6\u306E\u8A2D\u5B9A\uFF09"],["angles","\u89D2\u5EA6\u8868\u793A\u4ED8\u304D"],["ghost","\u6B8B\u50CF\u4ED8\u304D"],["compare","\u6BD4\u8F03\u753B\u50CF\uFF08A\u30FBB\uFF09"]]),n.appendChild(nn([["PNG\u3092\u4FDD\u5B58",()=>Mf(),"pri"],["\u9AD8\u89E3\u50CF\u5EA6PNG\uFF083840\xD72160\uFF09",()=>Mf("3840x2160")]])),n.appendChild(gt("p",{class:"note"},"\u64CD\u4F5C\u30D1\u30CD\u30EB\u306F\u51FA\u529B\u304B\u3089\u9664\u5916\u3055\u308C\u30013D\u30B7\u30FC\u30F3\u306E\u307F\u304C\u63CF\u753B\u3055\u308C\u307E\u3059\u3002"));let e=gt("div",{class:"prow"},'<label>\u9023\u7D9A\u9759\u6B62\u753B\uFF08ZIP\uFF09\u306E\u30B3\u30DE\u9593\u9694</label><select id="oSeqInt"><option value="10">10 ms</option><option value="20" selected>20 ms</option><option value="50">50 ms</option><option value="events">\u30A4\u30D9\u30F3\u30C8\u306E\u307F</option></select>');n.appendChild(e),n.appendChild(nn([["\u9023\u7D9A\u9759\u6B62\u753B\uFF08PNG\u30FBZIP\uFF09",Ey]]));let i=gt("div",{class:"prow"},'<label>GIF\u30FB\u52D5\u753B\u306E\u9577\u3055\uFF08\u518D\u751F\u6642\u9593\uFF09</label><select id="oDur"><option value="3">3\u79D2</option><option value="5" selected>5\u79D2</option><option value="10">10\u79D2</option><option value="15">15\u79D2</option></select>');n.appendChild(i),n.appendChild(nn([["GIF\u3092\u4FDD\u5B58",Ty],["\u52D5\u753B\uFF08WebM\uFF0FMP4\uFF09\u3092\u4FDD\u5B58",Ay]])),n.appendChild(gt("p",{class:"note",id:"oProg"},"GIF\u306F\u6700\u5927\u5E45960 px\u306B\u7E2E\u5C0F\u3057\u3066\u4F5C\u6210\u3057\u307E\u3059\u3002\u52D5\u753B\u306F\u30D6\u30E9\u30A6\u30B6\u304C\u5BFE\u5FDC\u3059\u308B\u5F62\u5F0F\uFF08Safari\uFF1AMP4\u3001Chrome\u30FBEdge\u30FBFirefox\uFF1AWebM\uFF09\u3067\u4FDD\u5B58\u3057\u307E\u3059\u3002")),n.appendChild(gt("h3",{},"\u30C7\u30FC\u30BF <small>Data</small>")),n.appendChild(nn([["\u95A2\u7BC0\u89D2\u5EA6 CSV",()=>er("angles")],["\u95A2\u7BC0\u89D2\u901F\u5EA6 CSV",()=>er("vel")],["3\u6B21\u5143\u5EA7\u6A19 CSV",()=>er("coords")],["\u30A4\u30D9\u30F3\u30C8 CSV",()=>er("events")],["\u30C1\u30E3\u30F3\u30CD\u30EB CSV\uFF08\u518D\u8AAD\u8FBC\u7528\uFF09",()=>er("channels")]])),n.appendChild(nn([["\u8A2D\u5B9A\u3092 JSON \u3067\u4FDD\u5B58",Py,"pri"]]));let s=gt("input",{type:"file",accept:".json,application/json"});s.style.display="none",s.onchange=async()=>{try{Ly(JSON.parse(await s.files[0].text())),ke("\u8A2D\u5B9A\u3092\u8AAD\u307F\u8FBC\u307F\u307E\u3057\u305F")}catch(u){ke("JSON\u306E\u8AAD\u307F\u8FBC\u307F\u306B\u5931\u6557\uFF1A"+u.message)}};let r=gt("label",{class:"btn"},"\u8A2D\u5B9A JSON \u3092\u8AAD\u307F\u8FBC\u3080");r.appendChild(s);let o=gt("input",{type:"file",accept:".csv,text/csv"});o.style.display="none",o.onchange=async()=>{try{Cy(await o.files[0].text(),o.files[0].name)}catch(u){ke("CSV\u306E\u8AAD\u307F\u8FBC\u307F\u306B\u5931\u6557\uFF1A"+u.message)}};let a=gt("label",{class:"btn"},"\u30C1\u30E3\u30F3\u30CD\u30EB CSV \u3092\u8AAD\u307F\u8FBC\u3080");a.appendChild(o);let l=gt("div",{class:"btnrow"});l.append(r,a),n.appendChild(l),n.appendChild(nn([["\u5916\u90E8\u30C7\u30FC\u30BF\u3092\u89E3\u9664",()=>{x.imported=null,x.importedLabel=null,ze({keepTime:!0})}]])),n.appendChild(gt("p",{class:"note"},"\u30C1\u30E3\u30F3\u30CD\u30EBCSV\u306F\u6642\u7CFB\u5217\uFF08time_ms_from_FC \u3068\u5404\u30C1\u30E3\u30F3\u30CD\u30EB\u5217\uFF09\u3067\u3001\u30E2\u30FC\u30B7\u30E7\u30F3\u30AD\u30E3\u30D7\u30C1\u30E3\u7B49\u304B\u3089\u5909\u63DB\u3057\u305F\u30C7\u30FC\u30BF\u3092\u8AAD\u307F\u8FBC\u3080\u5165\u53E3\u3067\u3059\u3002\u8AAD\u307F\u8FBC\u3093\u3060\u5217\u306F\u5408\u6210\u30E2\u30C7\u30EB\u306E\u30C1\u30E3\u30F3\u30CD\u30EB\u3092\u7F6E\u304D\u63DB\u3048\u307E\u3059\u3002\u5217\u540D\u306F\u300C\u30C1\u30E3\u30F3\u30CD\u30EB CSV\u300D\u306E\u51FA\u529B\u3092\u53C2\u7167\u3057\u3066\u304F\u3060\u3055\u3044\u3002")),n.appendChild(gt("h3",{},"\u30AB\u30B9\u30BF\u30E0\u6295\u7403\u30D5\u30A9\u30FC\u30E0 <small>Saved forms\uFF08\u3053\u306E\u30D6\u30E9\u30A6\u30B6\u5185\uFF09</small>"));let c=Ci.get("forms",[]),h=gt("div",{class:"prow"},'<label>\u540D\u524D</label><input type="text" id="formName" placeholder="\u4F8B\uFF1A\u30B9\u30C6\u30C3\u30D7\u5E83\u3081" style="grid-column:1/-1;min-height:36px;border:1px solid var(--aux);border-radius:6px;padding:0 8px">');n.appendChild(h),n.appendChild(nn([["\u73FE\u5728\u306E\u30D5\u30A9\u30FC\u30E0\u3092\u4FDD\u5B58",()=>{let u=j("#formName").value.trim()||`\u30D5\u30A9\u30FC\u30E0 ${c.length+1}`;c.push({n:u,P:nr(qe())}),Ci.set("forms",c),Oh(),ke("\u4FDD\u5B58\u3057\u307E\u3057\u305F\uFF08\u3053\u306E\u30D6\u30E9\u30A6\u30B6\u5185\u306E\u307F\uFF09")}]])),c.length&&n.appendChild(nn(c.flatMap((u,d)=>[[`\u8AAD\u8FBC\uFF1A${u.n}`,()=>{Object.assign(qe(),nr(u.P)),kh(),ze()}],["\u524A\u9664",()=>{c.splice(d,1),Ci.set("forms",c),Oh()}]]))),n.appendChild(gt("h3",{},"\u30EA\u30BB\u30C3\u30C8")),n.appendChild(nn([["\u521D\u671F\u8A2D\u5B9A\u306B\u623B\u3059",()=>{let u=x.P.hand;x.P=Ia(),x.P.hand=u,x.PB=null,x.imported=null,x.grfData=null,x.ab={a:null,b:null},x.cmp.on&&qa(!0),kh(),ze(),x.t=x.res.t0,ke("\u521D\u671F\u8A2D\u5B9A\u306B\u623B\u3057\u307E\u3057\u305F")}]])),Th().then(u=>{let d=j("#oProg");d&&u===null&&window.parent!==window&&(d.textContent+="\uFF08\u3053\u306E\u8868\u793A\u74B0\u5883\u3067\u306F\u30D5\u30A1\u30A4\u30EB\u4FDD\u5B58\u304C\u5236\u9650\u3055\u308C\u308B\u5834\u5408\u304C\u3042\u308A\u307E\u3059\uFF09")})}function $a(n,t,e,i){let s=Df();s.setPixelRatio(1),s.setSize(e,i,!1);let r=Nf(),o=kt.scene.background,a={...Object.fromEntries(Object.entries(kt.envItems).map(([c,h])=>[c,h.visible]))};if(t==="transparent"){kt.scene.background=null,s.setClearColor(0,0);for(let c of["ground","grid"])kt.envItems[c].visible=!1}else t==="white"?kt.scene.background=new Wt(16777215):t==="black"&&(kt.scene.background=new Wt(0),kt.envItems.grid.visible=!1,kt.envItems.ground.visible=!1);return Bf(n==="compare"?"helpers":n),n==="model"&&(zt.axes.visible=!1,zt.labels.visible=!1),{r:s,restore:()=>{kt.scene.background=o,Ff(r);for(let[c,h]of Object.entries(a))kt.envItems[c].visible=h;x.dirty=!0}}}function Ya(n,t,e,i,s){s!=null&&Vf(s,i==="angles"||i==="helpers");let r=kt.camera;if(i==="compare"&&x.cmp.on&&x.cmp.layout!=="overlay"){n.setScissorTest(!0),n.autoClear=!1,n.clear();let a=x.cmp.layout==="side"?[[0,0,t/2,e],[t/2,0,t/2,e]]:[[0,e/2,t,e/2],[0,0,t,e/2]];[[zt,be],[be,zt]].forEach(([l,c],h)=>{let[u,d,f,g]=a[h];l.root.visible=!0,c.root.visible=!1,Pi(f/g),n.setViewport(u,d,f,g),n.setScissor(u,d,f,g),n.render(kt.scene,r)}),zt.root.visible=!0,be.root.visible=!0,n.setScissorTest(!1),n.autoClear=!0}else i==="compare"&&(be.root.visible=x.cmp.on),Pi(t/e),n.setViewport(0,0,t,e),n.render(kt.scene,r);Pi(kt.w/kt.h)}function Pi(n){kt.persp.aspect=n,kt.persp.updateProjectionMatrix();let t=kt.orthoH||2;Object.assign(kt.ortho,{left:-t*n,right:t*n}),kt.ortho.updateProjectionMatrix()}async function Mf(n){let[t,e]=so[n||j("#oRes").value],i=j("#oContent").value,s=j("#oBg").value;try{let{r,restore:o}=$a(i,s,t,e);Ya(r,t,e,i,x.t);let a=await new Promise(c=>r.domElement.toBlob(c,"image/png"));o();let l=await Ri(`pitching_${i}_${t}x${e}_${Math.round(x.t)}ms.png`,a,"image/png");ke(l==="saved"?"PNG\u3092\u4FDD\u5B58\u3057\u307E\u3057\u305F":`\u4FDD\u5B58\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\uFF08${l}\uFF09`)}catch(r){ke("\u753B\u50CF\u306E\u4F5C\u6210\u306B\u5931\u6557\u3057\u307E\u3057\u305F\uFF1A"+r.message)}}async function Ey(){let[n,t]=so[j("#oRes").value],e=j("#oContent").value,i=j("#oBg").value,s=j("#oSeqInt").value,r=s==="events"?x.res.events.map(u=>u.t):(()=>{let u=[];for(let d=x.res.t0;d<=x.res.t1;d+=+s)u.push(d);return u})(),o=j("#oProg"),{r:a,restore:l}=$a(e,i,n,t),c=[];for(let u=0;u<r.length;u++){Ya(a,n,t,e,r[u]);let d=await new Promise(f=>a.domElement.toBlob(f,"image/png"));c.push({name:`frame_${String(u).padStart(4,"0")}_${Math.round(r[u])}ms.png`,data:new Uint8Array(await d.arrayBuffer())}),o&&(o.textContent=`\u9023\u7D9A\u9759\u6B62\u753B\u3092\u4F5C\u6210\u4E2D\u2026 ${u+1}/${r.length}`),await new Promise(f=>setTimeout(f,0))}l();let h=await Ri(`pitching_sequence_${n}x${t}.zip`,of(c),"application/zip");o&&(o.textContent=h==="saved"?`ZIP\u3092\u4FDD\u5B58\u3057\u307E\u3057\u305F\uFF08${c.length}\u679A\uFF09`:`\u4FDD\u5B58\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\uFF08${h}\uFF09`)}async function Ty(){let[n,t]=so[j("#oRes").value],e=Math.min(1,960/Math.max(n,t));n=Math.round(n*e/2)*2,t=Math.round(t*e/2)*2;let i=j("#oContent").value,s=j("#oBg").value==="transparent"?"white":j("#oBg").value,r=+j("#oDur").value,o=15,a=Math.round(r*o),l=j("#oProg"),{r:c,restore:h}=$a(i,s,n,t),u=document.createElement("canvas");u.width=n,u.height=t;let d=u.getContext("2d",{willReadFrequently:!0}),f=[];for(let m=0;m<a;m++){let p=x.res.t0+(x.res.t1-x.res.t0)*m/(a-1);Ya(c,n,t,i,p),d.fillStyle=s==="black"?"#000":"#fff",d.fillRect(0,0,n,t),d.drawImage(c.domElement,0,0),f.push(d.getImageData(0,0,n,t)),l&&(l.textContent=`GIF\u3092\u4F5C\u6210\u4E2D\u2026 ${m+1}/${a}`),await new Promise(y=>setTimeout(y,0))}h(),l&&(l.textContent="GIF\u3092\u30A8\u30F3\u30B3\u30FC\u30C9\u4E2D\u2026"),await new Promise(m=>setTimeout(m,20));let g=rf(f,n,t,Math.round(100/o)),_=await Ri(`pitching_${r}s.gif`,new Blob([g],{type:"image/gif"}),"image/gif");l&&(l.textContent=_==="saved"?`GIF\u3092\u4FDD\u5B58\u3057\u307E\u3057\u305F\uFF08${n}\xD7${t}, ${a}\u30B3\u30DE\uFF09`:`\u4FDD\u5B58\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\uFF08${_}\uFF09`)}async function Ay(){let[n,t]=so[j("#oRes").value],e=j("#oContent").value,i=j("#oBg").value==="transparent"?"white":j("#oBg").value,s=+j("#oDur").value,r=j("#oProg");if(!window.MediaRecorder){ke("\u3053\u306E\u30D6\u30E9\u30A6\u30B6\u306F\u52D5\u753B\u306E\u66F8\u304D\u51FA\u3057\u306B\u5BFE\u5FDC\u3057\u3066\u3044\u307E\u305B\u3093");return}let a=["video/mp4;codecs=avc1","video/mp4","video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"].find(y=>MediaRecorder.isTypeSupported(y));if(!a){ke("\u5BFE\u5FDC\u3059\u308B\u52D5\u753B\u5F62\u5F0F\u304C\u3042\u308A\u307E\u305B\u3093");return}let{r:l,restore:c}=$a(e,i,n,t),h=l.domElement.captureStream(30),u=new MediaRecorder(h,{mimeType:a,videoBitsPerSecond:n>2e3?24e6:1e7}),d=[];u.ondataavailable=y=>y.data.size&&d.push(y.data);let f=new Promise(y=>u.onstop=y);u.start();let g=s*30,_=performance.now();for(let y=0;y<=g;y++){let S=x.res.t0+(x.res.t1-x.res.t0)*y/g;Ya(l,n,t,e,S),r&&(r.textContent=`\u52D5\u753B\u3092\u8A18\u9332\u4E2D\u2026 ${Math.round(y/g*100)}%`);let v=_+(y+1)*1e3/30;await new Promise(R=>setTimeout(R,Math.max(0,v-performance.now())))}u.stop(),await f,c();let m=a.includes("mp4")?"mp4":"webm",p=await Ri(`pitching_${s}s_${n}x${t}.${m}`,new Blob(d,{type:a.split(";")[0]}),a.split(";")[0]);r&&(r.textContent=p==="saved"?`\u52D5\u753B\uFF08${m.toUpperCase()}\uFF09\u3092\u4FDD\u5B58\u3057\u307E\u3057\u305F`:`\u4FDD\u5B58\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\uFF08${p}\uFF09`)}function Ry(n){let t=x.P;return[["# PITCHING BIOMECHANICS 3D export: "+n],["# data_category: "+(x.imported?`external data (${x.importedLabel}) + synthetic model`:"synthetic educational model (categories 4 & 5) - NOT measured data")],["# coordinate_system: right-handed, world-fixed; origin = front edge centre of the pitcher's plate (top surface); +X = toward home plate; +Y = vertical up; +Z = third-base side"],["# handedness: "+(t.hand==="R"?"right (throwing arm on +Z side)":"left (model mirrored; throwing arm on -Z side)")],["# time: time_ms_from_FC (stride-foot contact = 0 ms); time_ms_from_start; pct_A (start=0%, follow-through end=100%); pct_B (FC=0%, BR=100%)"],["# units: angle = deg, angular velocity = deg/s, length = m, time = ms"],["# sampling_frequency_Hz: "+Fa],[`# body: height_cm=${t.body.height}, mass_kg=${t.body.weight}, style=${t.style}, arm_slot=${t.slot}, environment=${t.env}`]]}function Lh(n){return[n,n-x.res.t0,Ga(n),rs(n)]}var Ih=[["pelvisOpen","\u9AA8\u76E4\u56DE\u65CB"],["trunkOpen","\u80F8\u90ED\u56DE\u65CB"],["sep","\u9AA8\u76E4-\u80F8\u90ED\u56DE\u65CB\u89D2\u5EA6\u5DEE"],["trunkRel","\u9AA8\u76E4\u306B\u5BFE\u3059\u308B\u80F8\u90ED\u76F8\u5BFE\u56DE\u65CB"],["trunkFwd","\u4F53\u5E79\u524D\u50BE"],["trunkLat","\u4F53\u5E79\u5074\u5C48(\u30B0\u30ED\u30FC\u30D6\u5074+)"],["pelvisTilt","\u9AA8\u76E4\u524D\u50BE"],["pelvisObl","\u9AA8\u76E4\u5074\u65B9\u50BE\u659C"],["abdR","\u6295\u7403\u5074\u80A9\u5916\u8EE2"],["hzR","\u6295\u7403\u5074\u80A9\u6C34\u5E73\u5185\u8EE2"],["erR","\u6295\u7403\u5074\u80A9\u5916\u65CB"],["shFlexR","\u6295\u7403\u5074\u80A9\u5C48\u66F2(\u6D3E\u751F)"],["elbowR","\u6295\u7403\u5074\u8098\u5C48\u66F2"],["pronR","\u6295\u7403\u5074\u524D\u8155\u56DE\u5185"],["wflexR","\u6295\u7403\u5074\u624B\u95A2\u7BC0\u638C\u5C48"],["wdevR","\u6295\u7403\u5074\u624B\u95A2\u7BC0\u6A48\u5C48"],["abdL","\u975E\u6295\u7403\u5074\u80A9\u5916\u8EE2"],["hzL","\u975E\u6295\u7403\u5074\u80A9\u6C34\u5E73\u5185\u8EE2"],["erL","\u975E\u6295\u7403\u5074\u80A9\u5916\u65CB"],["elbowL","\u975E\u6295\u7403\u5074\u8098\u5C48\u66F2"],["hipFlexR","\u8EF8\u811A\u80A1\u95A2\u7BC0\u5C48\u66F2"],["hipAbdR","\u8EF8\u811A\u80A1\u95A2\u7BC0\u5916\u8EE2"],["hipRotR","\u8EF8\u811A\u80A1\u95A2\u7BC0\u5185\u65CB"],["kneeR","\u8EF8\u811A\u819D\u5C48\u66F2"],["ankleR","\u8EF8\u811A\u8DB3\u95A2\u7BC0\u5E95\u5C48"],["footDirR","\u8EF8\u811A\u8DB3\u90E8\u306E\u5411\u304D"],["hipFlexL","\u8E0F\u8FBC\u811A\u80A1\u95A2\u7BC0\u5C48\u66F2"],["hipAbdL","\u8E0F\u8FBC\u811A\u80A1\u95A2\u7BC0\u5916\u8EE2"],["hipRotL","\u8E0F\u8FBC\u811A\u80A1\u95A2\u7BC0\u5185\u65CB"],["kneeL","\u8E0F\u8FBC\u811A\u819D\u5C48\u66F2"],["ankleL","\u8E0F\u8FBC\u811A\u8DB3\u95A2\u7BC0\u5E95\u5C48"],["footDirL","\u8E0F\u8FBC\u811A\u8DB3\u90E8\u306E\u5411\u304D"],["slot","\u30A2\u30FC\u30E0\u30B9\u30ED\u30C3\u30C8(\u624B\u90E8)"]],Sf=["head","C7","T12","L5","pelvis","shR","elR","wrR","handR","shL","elL","wrL","handL","hipR","kneeR","ankleR","heelR","mtpR","toeR","hipL","kneeL","ankleL","heelL","mtpL","toeL","ball","glove","com"];async function er(n){let t=x.res,e=Ry(n),i=x.P.hand==="L"?-1:1,s=["time_ms_from_FC","time_ms_from_start","pct_A","pct_B"];if(n==="angles"){e.push(["# columns: "+Ih.map(([o,a])=>`${o}=${a}`).join("; ")]),e.push([...s,...Ih.map(o=>o[0]+"_deg")]);for(let o=0;o<t.n;o++)e.push([...Lh(t.times[o]),...Ih.map(([a])=>t.series[a][o])])}else if(n==="vel"){e.push(["# pelvis/trunk: axial component of segment angular velocity; shoulder_IR = -d(ER)/dt; elbow_ext = -d(elbow flexion)/dt; lead_knee_ext = -d(knee flexion)/dt"]),e.push([...s,"pelvis_rot_degps","trunk_rot_degps","shoulder_IR_degps","elbow_ext_degps","lead_knee_ext_degps"]);for(let o=0;o<t.n;o++)e.push([...Lh(t.times[o]),t.vel.pelvis[o],t.vel.trunk[o],t.vel.ir[o],t.vel.elbowExt[o],t.vel.knee[o]])}else if(n==="coords"){e.push(["# R = throwing side, L = glove side (semantic). com = whole-body centre of mass. ball = ball centre."]),e.push([...s,...Sf.flatMap(o=>[o+"_x_m",o+"_y_m",o+"_z_m"])]);for(let o=0;o<t.n;o++){let a=t.poses[o].j;e.push([...Lh(t.times[o]),...Sf.flatMap(l=>[a[l].x,a[l].y,a[l].z*i])])}}else if(n==="events"){e.push(["no","id","abbr","name_jp","name_en","time_ms_from_FC","time_ms_from_start","pct_A","pct_B","source"]);for(let o of t.events)e.push([o.no,o.id,o.ab,o.jp,o.en,o.t,o.t-t.t0,Ga(o.t),rs(o.t),o.detected?"auto-detected from time series":"defined"]);e.push([]),e.push(["phase","name_jp","name_en","from","to","duration_ms"]);for(let o of Js)e.push([o.id,o.jp,o.en,o.from,o.to,t.ev[o.to]-t.ev[o.from]])}else if(n==="channels"){let o=Object.keys(x.M.C).sort();e.push(["# model input channels (before IK). Angles in deg, positions in m (model-internal right-handed frame). Re-importable."]),e.push(["time_ms_from_FC",...o]);for(let a=0;a<t.n;a++){let l=t.times[a];e.push([l,...o.map(c=>x.M.C[c](l))])}}let r=await Ri(`pitching_${n}.csv`,"\uFEFF"+af(e),"text/csv");ke(r==="saved"?"CSV\u3092\u4FDD\u5B58\u3057\u307E\u3057\u305F":`\u4FDD\u5B58\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\uFF08${r}\uFF09`)}function Cy(n,t){let e=n.replace(/^﻿/,"").split(/\r?\n/).filter(l=>l.trim()&&!l.startsWith("#")),i=e[0].split(",").map(l=>l.trim());if(i[0]!=="time_ms_from_FC")throw new Error("1\u5217\u76EE\u306F time_ms_from_FC \u306B\u3057\u3066\u304F\u3060\u3055\u3044");let s=new Set(Object.keys(x.M.C)),r=i.slice(1).map((l,c)=>[l,c+1]).filter(([l])=>s.has(l));if(!r.length)throw new Error("\u65E2\u77E5\u306E\u30C1\u30E3\u30F3\u30CD\u30EB\u5217\u304C\u3042\u308A\u307E\u305B\u3093");let o=e.slice(1).map(l=>l.split(",").map(Number)),a={};for(let[l,c]of r)a[l]=o.map(h=>[h[0],h[c]]).filter(h=>Number.isFinite(h[0])&&Number.isFinite(h[1]));x.imported=a,x.importedLabel=`${t}\uFF08${r.length}\u5217\uFF09`,ze({keepTime:!0}),ke(`${r.length}\u30C1\u30E3\u30F3\u30CD\u30EB\u3092\u8AAD\u307F\u8FBC\u307F\u307E\u3057\u305F`)}async function Py(){let n={app:"PITCHING BIOMECHANICS 3D",version:1,saved:new Date().toString(),P:x.P,PB:x.PB,cmp:x.cmp,view:x.view,ghost:x.ghost,camera:{p:kt.camera.position.toArray(),t:kt.controls.target.toArray(),proj:x.proj}},t=await Ri("pitching_settings.json",JSON.stringify(n,null,2),"application/json");ke(t==="saved"?"\u8A2D\u5B9A\u3092\u4FDD\u5B58\u3057\u307E\u3057\u305F":`\u4FDD\u5B58\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\uFF08${t}\uFF09`)}function Ly(n){if(!n||!n.P)throw new Error("\u5F62\u5F0F\u304C\u9055\u3044\u307E\u3059");let t=Ia();x.P={...t,...n.P,body:{...t.body,...n.P.body},grf:{...t.grf,...n.P.grf||{}},edits:n.P.edits||[]},x.PB=n.PB?{...t,...n.PB,body:{...t.body,...n.PB.body},grf:{...t.grf,...n.PB.grf||{}},edits:n.PB.edits||[]}:null,n.view&&(x.view={...Ph,...n.view}),n.ghost&&(x.ghost={...x.ghost,...n.ghost}),kh(),n.cmp&&(x.cmp={...x.cmp,...n.cmp},qa(!!n.cmp.on)),ze(),n.camera&&kt.tween(new D(...n.camera.p),new D(...n.camera.t)),to()}function kh(){for(let n of j("#handSeg").children)n.setAttribute("aria-pressed",n.dataset.v===x.P.hand);j("#styleSel").value=qe().style,j("#slotSel").value=qe().slot,j("#envSel").value=x.P.env}function Iy(){let n=j("#docBox"),t=cf.map(i=>`<li><b>${ee(i.a)}</b> (${i.y}). ${ee(i.t)}. <i>${ee(i.j)}</i>. ${i.doi?`<a href="https://doi.org/${i.doi}" target="_blank" rel="noopener">https://doi.org/${i.doi}</a>`:`<a href="${i.url}" target="_blank" rel="noopener">${i.url}</a>`}<br><small>\u4F7F\u7528\u7B87\u6240\uFF1A${ee(i.use)}</small></li>`).join(""),e=Fd.map(([i,s,r,o,a])=>`<tr><td>${ee(s)}</td><td class="n">${i.includes("*")?"\u2014":Bt(Tf(x.P,i),i.startsWith("grf")?2:0)}</td><td>${r}</td><td><span class="cat">${o}</span></td><td>${ee(a)}</td></tr>`).join("");n.innerHTML=`
  <div class="warn">\u672C\u30A2\u30D7\u30EA\u306E\u52D5\u4F5C\u306F<b>\u6559\u80B2\u7528\u306E\u5408\u6210\u30E2\u30C7\u30EB</b>\u3067\u3059\u3002\u5B9F\u6E2C\u30C7\u30FC\u30BF\u304C\u8AAD\u307F\u8FBC\u307E\u308C\u3066\u3044\u306A\u3044\u9650\u308A\u3001\u7279\u5B9A\u306E\u6295\u624B\u306E\u52D5\u4F5C\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002\u95A2\u7BC0\u89D2\u5EA6\u306E\u5909\u66F4\u3060\u3051\u304B\u3089\u7403\u901F\u30FB\u50B7\u5BB3\u30EA\u30B9\u30AF\u30FB\u95A2\u7BC0\u30C8\u30EB\u30AF\u30FB\u5730\u9762\u53CD\u529B\u3092\u63A8\u5B9A\u30FB\u65AD\u5B9A\u3059\u308B\u3053\u3068\u306F\u3067\u304D\u307E\u305B\u3093\u3002</div>
  <h3>\u30C7\u30FC\u30BF\u306E\u533A\u5206 <small>Data categories</small></h3>
  <table>${pf.map(([i,s,r])=>`<tr><td><span class="cat">${i}</span></td><td><b>${s}</b><br><small>${ee(r)}</small></td></tr>`).join("")}</table>
  <h3>\u5EA7\u6A19\u7CFB <small>Coordinate system</small></h3>
  <p class="note">\u53F3\u624B\u7CFB\u30FB\u5730\u9762\u56FA\u5B9A\u3002\u539F\u70B9\uFF1D\u6295\u624B\u677F\u524D\u7E01\u4E2D\u592E\u306E\u4E0A\u9762\u3001+X\uFF1D\u672C\u5841\u65B9\u5411\uFF08\u6295\u7403\u65B9\u5411\uFF09\u3001+Y\uFF1D\u925B\u76F4\u4E0A\u5411\u304D\u3001+Z\uFF1D\u4E09\u5841\u5074\u3002\u30BB\u30B0\u30E1\u30F3\u30C8\u5EA7\u6A19\u7CFB\u306F +Y\uFF1D\u8FD1\u4F4D\uFF08\u4E0A\u65B9\uFF09\u3001+Z\uFF1D\u524D\u65B9\u3001+X\uFF1D\u5DE6\u65B9\u3002\u5DE6\u6295\u3052\u306F\u53F3\u6295\u3052\u30E2\u30C7\u30EB\u3092 Z \u65B9\u5411\u306B\u93E1\u6620\u3057\u3066\u8868\u793A\u3057\u307E\u3059\uFF08\u5DE6\u53F3\u306E\u540D\u79F0\u306F\u300C\u6295\u7403\u5074\uFF0F\u975E\u6295\u7403\u5074\u300D\u3067\u7D71\u4E00\uFF09\u3002\u6642\u9593\u306F\u8E0F\u307F\u8FBC\u307F\u811A\u63A5\u5730\uFF08FC\uFF09\u30920 ms\u3068\u3057\u3001\u89E3\u6790\u306F\u518D\u751F\u901F\u5EA6\u3068\u72EC\u7ACB\u306B ${Fa} Hz \u3067\u884C\u3044\u307E\u3059\u3002</p>
  <h3>\u95A2\u7BC0\u89D2\u5EA6\u306E\u5B9A\u7FA9 <small>Joint angle definitions</small></h3>
  <div class="scroll"><table><tr><th>\u89D2\u5EA6</th><th>\u5B9A\u7FA9</th><th>\u57FA\u6E96\u59FF\u52E2\uFF080\xB0\uFF09</th><th>\u6B63\u306E\u65B9\u5411</th><th>\u56DE\u8EE2\u9806\u5E8F\uFF0F\u7B97\u51FA</th></tr>${uf.map(i=>`<tr>${i.map(s=>`<td>${ee(s)}</td>`).join("")}</tr>`).join("")}</table></div>
  <h3>\u7B97\u51FA\u5F0F <small>Formulas</small></h3>
  <table>${df.map(([i,s])=>`<tr><td><b>${ee(i)}</b></td><td>${ee(s)}</td></tr>`).join("")}</table>
  <h3>\u521D\u671F\u8A2D\u5B9A\u306B\u4F7F\u7528\u3057\u305F\u6570\u5024 <small>Default values</small></h3>
  <div class="scroll"><table><tr><th>\u9805\u76EE</th><th>\u5024</th><th>\u5358\u4F4D</th><th>\u533A\u5206</th><th>\u6839\u62E0</th></tr>${e}</table></div>
  <h3>\u53C2\u7167\u3057\u305F\u7814\u7A76\u8AD6\u6587 <small>References\uFF08PubMed\u3067\u66F8\u8A8C\u30FBDOI\u3092\u7167\u5408\uFF09</small></h3>
  <ol class="refs">${t}</ol>
  <h4>\u305D\u306E\u4ED6\u306E\u8CC7\u6599\uFF08\u66F8\u7C4D\u30FB\u6280\u8853\u5831\u544A\u30FB\u898F\u5247\uFF09</h4><ul class="refs">${hf.map(i=>`<li>${ee(i)}</li>`).join("")}</ul>
  <h3>\u8A08\u7B97\u65B9\u6CD5\u3068\u30E2\u30C7\u30EB\u306E\u9650\u754C <small>Methods & limitations</small></h3>
  <ul class="refs">${ff.map(i=>`<li>${ee(i)}</li>`).join("")}</ul>
  <h3>\u64CD\u4F5C\u306E\u30D2\u30F3\u30C8</h3>
  <ul class="refs"><li>Space\uFF1A\u518D\u751F\uFF0F\u4E00\u6642\u505C\u6B62\u3001\u2190\u2192\uFF1A\u30B3\u30DE\u9001\u308A\uFF08Shift\u306710 ms\uFF09\u3001[ ]\uFF1A\u524D\u5F8C\u306E\u30A4\u30D9\u30F3\u30C8</li><li>3D\u753B\u9762\uFF1A\u30C9\u30E9\u30C3\u30B0\u3067\u56DE\u8EE2\u3001\u53F3\u30C9\u30E9\u30C3\u30B0\uFF082\u672C\u6307\uFF09\u3067\u5E73\u884C\u79FB\u52D5\u3001\u30DB\u30A4\u30FC\u30EB\uFF08\u30D4\u30F3\u30C1\uFF09\u3067\u62E1\u5927\u7E2E\u5C0F\u3001\u95A2\u7BC0\u3084\u8EAB\u4F53\u3092\u30AF\u30EA\u30C3\u30AF\u3067\u9078\u629E</li><li>\u30BF\u30A4\u30E0\u30E9\u30A4\u30F3\u306E\u30A4\u30D9\u30F3\u30C8\uFF08\u25C6\uFF09\u3092\u30AF\u30EA\u30C3\u30AF\u3059\u308B\u3068\u305D\u306E\u77AC\u9593\u306E\u59FF\u52E2\u306B\u79FB\u52D5\u3057\u307E\u3059\u3002\u91D1\u8272\u306E\u25C6\u306F\u6642\u7CFB\u5217\u304B\u3089\u81EA\u52D5\u691C\u51FA\u3057\u305F\u30A4\u30D9\u30F3\u30C8\u3067\u3059\u3002</li></ul>`}function eo(){for(let t of document.querySelectorAll("#adjBox .param"))t.refresh?.();zf();let n=j("#adjTarget");if(n&&(n.textContent=x.cmp.on?`\u7DE8\u96C6\u5BFE\u8C61\uFF1A\u30E2\u30C7\u30EB${x.target}\uFF08\u6BD4\u8F03\u30BF\u30D6\u3067\u5207\u66FF\uFF09`:"\u5024\u3092\u5909\u66F4\u3059\u308B\u3068\u52D5\u4F5C\u5168\u4F53\u3092\u518D\u8A08\u7B97\u3057\u3001\u89D2\u901F\u5EA6\u30B0\u30E9\u30D5\u30FB\u30A4\u30D9\u30F3\u30C8\u30FB\u6307\u6A19\u3082\u66F4\u65B0\u3055\u308C\u307E\u3059\u3002"),x.res){let t=x.res.stat,e=a=>x.res.meas[x.res.idx(a)],i=j("#roStride");i&&(i.innerHTML=`\u30B9\u30C6\u30C3\u30D7\u9577 ${Bt(t.strideLen,1)} cm\uFF08\u8EAB\u9577\u6BD4 ${Bt(t.strideRatio,1)}%\uFF09\uFF0F\u30B9\u30C6\u30C3\u30D7\u65B9\u5411 ${Bt(t.strideDir,1)}\xB0\uFF08${t.strideLat>2?"\u30A4\u30F3\u30B9\u30C6\u30C3\u30D7":t.strideLat<-2?"\u30AA\u30FC\u30D7\u30F3\u30B9\u30C6\u30C3\u30D7":"\u307B\u307C\u30B9\u30C8\u30EC\u30FC\u30C8"}\uFF09\uFF0F\u4E21\u811A\u306E\u5DE6\u53F3\u8DDD\u96E2 ${Bt(t.strideLat,1)} cm`);let s=j("#roLower");s&&(s.innerHTML=`FC\u6642\uFF1A\u8EF8\u811A \u80A1\u95A2\u7BC0\u5C48\u66F2 ${Bt(e(0).hipFlexR,0)}\xB0\uFF08\u8CA0\uFF1D\u4F38\u5C55\uFF09\u30FB\u819D\u5C48\u66F2 ${Bt(e(0).kneeR,0)}\xB0\uFF0F\u8E0F\u8FBC\u811A \u819D\u5C48\u66F2 ${Bt(e(0).kneeL,0)}\xB0 \u2192 BR\u6642 ${Bt(e(x.M.tBR).kneeL,0)}\xB0`);let r=j("#roTrunk");r&&(r.innerHTML=`\u6700\u5927\u56DE\u65CB\u89D2\u5EA6\u5DEE ${Bt(x.res.meas[x.res.idx(x.res.ev.mhss)].sep,0)}\xB0\uFF08${Math.round(x.res.ev.mhss)} ms\uFF09\uFF0F\u9AA8\u76E4\u30D4\u30FC\u30AF ${Bt(x.res.peaks.pelvis.v,0)} deg/s @${Math.round(x.res.peaks.pelvis.t)} ms\uFF0F\u80F8\u90ED\u30D4\u30FC\u30AF ${Bt(x.res.peaks.trunk.v,0)} deg/s @${Math.round(x.res.peaks.trunk.t)} ms`);let o=j("#roUpper");o&&(o.innerHTML=`MER ${Bt(x.res.meas[x.res.idx(x.res.ev.mer)].erR,0)}\xB0 @${Math.round(x.res.ev.mer)} ms\uFF0F\u30A2\u30FC\u30E0\u30B9\u30ED\u30C3\u30C8 ${Bt(t.slot,0)}\xB0\uFF0F\u30EA\u30EA\u30FC\u30B9\u9AD8 ${Bt(t.relHeight,0)} cm\u30FB\u5DE6\u53F3 ${Bt(t.relSide,0)} cm\u30FB\u30A8\u30AF\u30B9\u30C6\u30F3\u30B7\u30E7\u30F3 ${Bt(t.extension,0)} cm`),Sy(),Va()}j("#slotSel2")&&(j("#slotSel2").value=qe().slot)}{let n=new wa,t=null;Ha.addEventListener("pointerdown",e=>{t=[e.clientX,e.clientY]}),Ha.addEventListener("pointerup",e=>{if(!t||Math.hypot(e.clientX-t[0],e.clientY-t[1])>5)return;let i=Ha.getBoundingClientRect(),s=(e.clientX-i.left)/i.width,r=(e.clientY-i.top)/i.height;if(x.cmp.on&&x.cmp.layout==="side"){if(s>.5)return;s*=2,Pi(i.width/2/i.height)}if(x.cmp.on&&x.cmp.layout==="stack"){if(r>.5)return;r*=2,Pi(i.width/(i.height/2))}n.setFromCamera(new it(s*2-1,-(r*2-1)),kt.camera),Pi(kt.w/kt.h);let o=[...Object.values(zt.body.joints)];zt.body.parts.forEach(h=>{h.obj.isMesh&&o.push(h.obj)});let a=n.intersectObjects(o,!1)[0],l={humR:"shR",faR:"elR",handR:"wrR",humL:"shL",faL:"elL",handL:"wrL",thighR:"hipR",shankR:"kneeR",footR:"ankleR",toeR:"ankleR",thighL:"hipL",shankL:"kneeL",footL:"ankleL",toeL:"ankleL",thorax:"T12",lumbar:"T12",pelvis:"pelvis",neck:"C7",head:"C7",scapR:"shR",scapL:"shL"};if(!a){Nh(null);return}let c=a.object.userData.joint;if(!c){let h=zt.body.parts.find(u=>u.obj===a.object);c=h?l[h.seg]:null}Nh(c),c&&j("#tabs").querySelector("[data-tab=jt]").click()})}function Vf(n,t=!0){let e=un(x.M,n);if(zt.update(e,x.res.idx(n),x.trailMode),x.cmp.on&&x.MB){let i=fe(n+Gh(),x.resB.t0,x.resB.t1),s=un(x.MB,i);be.update(s,x.resB.idx(i),x.trailMode),x.view.grf&&be.updateGRF(bf(i,x.MB,"B"),s,x.PB.grf.scale)}return x.view.grf&&zt.updateGRF(bf(n,x.M,"A"),e,x.P.grf.scale),Dy(n),zt.clearAxes(),zt.hideLabels(),t&&Uy(e),e}function Dy(n){let t=x.ghost,e=x.cmp.on?[[zt,x.M,0],[be,x.MB,Gh()]]:[[zt,x.M,0]];for(let[i,s,r]of e){if(t.mode==="off"){i.ghostGroup.visible=!1;continue}i.ghostGroup.visible=!0;let o=i===zt?x.res:x.resB,a=t.mode==="frames"?Array.from({length:t.n},(l,c)=>n+r-(c+1)*t.interval):o.events.filter(l=>t.events.includes(l.id)).map(l=>l.t);i.ensureGhosts(a.length,t.opacity),a.forEach((l,c)=>{let h=i.ghosts[c],u=l>=o.t0&&l<=o.t1;if(h.root.visible=u,!u)return;h.update(un(s,l));let d=t.mode==="frames"?t.opacity*(1-c/(a.length+1)):t.opacity;h._op!==d&&(h.setOpacity(d),h._op=d)})}}function Uy(n){let t=n.j,e=n.seg,i=Hh?.m||Ks(n,x.M),s=D,r=x.selected,o=x.view.arc,a=x.view.axis,l=(h,u,d)=>zt.label(h,u,d),c=(h,u,d,f,g,_)=>{if(!o&&!a)return;let m=zt.arc(u,d,f,g,15255146,a);o||zt.axes.children.filter(p=>!p.isArrowHelper).forEach(p=>p.visible=!1),l(h,_,m.mid)};if(r){if(r==="elR"||r==="elL"){let h=r.slice(2);c("sel",t["el"+h],t["el"+h].clone().sub(t["sh"+h]),t["wr"+h].clone().sub(t["el"+h]),.09,`\u8098\u5C48\u66F2 ${Bt(i["elbow"+h],0)}\xB0`)}else if(r==="shR"||r==="shL"){let h=r.slice(2),u=new s(0,-1,0).applyQuaternion(e.thorax.q);if(c("sel",t["sh"+h],u,t["el"+h].clone().sub(t["sh"+h]),.12,`\u80A9\u5916\u8EE2 ${Bt(i["abd"+h],0)}\xB0`),h==="R"){let d=t.elR.clone().sub(t.shR).normalize(),f=e.thorax.q.clone().multiply(new Oe().setFromAxisAngle(new s(0,1,0),i.hzR*he)).multiply(new Oe().setFromAxisAngle(new s(0,0,1),-i.abdR*he)),g=new s(0,0,1).applyQuaternion(f),_=t.wrR.clone().sub(t.elR);_.sub(d.clone().multiplyScalar(_.dot(d)));let m=zt.arc(t.elR,g,_,.11,14242639,a);l("sel2",`\u80A9\u5916\u65CB ${Bt(i.erR,0)}\xB0`,m.mid)}}else if(r.startsWith("knee")){let h=r.slice(4);c("sel",t["knee"+h],t["knee"+h].clone().sub(t["hip"+h]),t["ankle"+h].clone().sub(t["knee"+h]),.1,`\u819D\u5C48\u66F2 ${Bt(i["knee"+h],0)}\xB0`)}else if(r.startsWith("hip")){let h=r.slice(3);c("sel",t["hip"+h],new s(0,-1,0).applyQuaternion(e.pelvis.q),t["knee"+h].clone().sub(t["hip"+h]),.13,`\u80A1\u95A2\u7BC0\u5C48\u66F2 ${Bt(i["hipFlex"+h],0)}\xB0`)}else if(r.startsWith("ankle")){let h=r.slice(5);c("sel",t["ankle"+h],t["ankle"+h].clone().sub(t["knee"+h]),new s(0,0,1).applyQuaternion(e["foot"+h].q),.08,`\u8DB3\u95A2\u7BC0 ${Bt(i["ankle"+h],0)}\xB0\uFF08\u5E95\u5C48+\uFF09`)}else if(r.startsWith("wr")){let h=r.slice(2);c("sel",t["wr"+h],t["wr"+h].clone().sub(t["el"+h]),t["hand"+h].clone().sub(t["wr"+h]),.06,`\u624B\u95A2\u7BC0 \u638C\u5C48 ${Bt(i["wflex"+h],0)}\xB0`)}else if(r==="T12"||r==="C7"){let h=t.hipR.clone().add(t.hipL).multiplyScalar(.5),u=t.shR.clone().add(t.shL).multiplyScalar(.5);c("sel",h,new s(0,1,0),u.clone().sub(h),.3,`\u4F53\u5E79\u524D\u50BE ${Bt(i.trunkFwd,0)}\xB0`)}else if(r==="pelvis"){let h=t.pelvis.clone(),u=new s().crossVectors(new s(0,1,0),t.hipR.clone().sub(t.hipL)).setY(0),d=new s(-1,0,0).applyQuaternion(e.thorax.q),f=new s().crossVectors(new s(0,1,0),d).setY(0),g=zt.arc(h.clone().setY(h.y+.02),u,f,.32,15255146,a);l("sel",`\u9AA8\u76E4\u2212\u80F8\u90ED ${Bt(i.pelvisOpen-i.trunkOpen,0)}\xB0`,g.mid);let _=zt.arc(h.clone().setY(h.y-.02),new s(0,0,1),u,.24,1981066,!1);l("sel2",`\u9AA8\u76E4\u56DE\u65CB ${Bt(i.pelvisOpen,0)}\xB0`,_.mid)}}if(x.view.angleLabels){let h=new s(0,.08,0);l("L_el",`\u8098 ${Bt(i.elbowR,0)}\xB0`,t.elR.clone().add(h)),l("L_er",`\u80A9\u5916\u65CB ${Bt(i.erR,0)}\xB0`,t.shR.clone().add(new s(0,.16,0))),l("L_kn",`\u819D ${Bt(i.kneeL,0)}\xB0`,t.kneeL.clone().add(h)),l("L_tr",`\u4F53\u5E79\u524D\u50BE ${Bt(i.trunkFwd,0)}\xB0`,t.C7.clone().add(new s(0,.3,0))),l("L_sp",`\u9AA8\u76E4\u2212\u80F8\u90ED ${Bt(i.pelvisOpen-i.trunkOpen,0)}\xB0`,t.pelvis.clone().add(new s(0,-.22,0)))}}var wf=performance.now(),Ef=0;function Gf(n){let t=Math.min(100,n-wf);if(wf=n,x.playing){let e=x.t+t*Cf()*x.dir,i=x.ab.a??x.res.t0,s=x.ab.b??x.res.t1;x.ab.a!=null||x.ab.b!=null?(e>s&&(e=x.loop?i+(e-s)%Math.max(1,s-i):(x.playing=!1,s)),e<i&&(e=x.loop?s-(i-e)%Math.max(1,s-i):(x.playing=!1,i))):(e>x.res.t1&&(e=x.loop?x.res.t0:x.res.t1,x.loop||(x.playing=!1)),e<x.res.t0&&(e=x.loop?x.res.t1:x.res.t0,x.loop||(x.playing=!1))),x.t=e,x.dirty=!0,x.playing||Zn()}if(kt.controls.update(),x.dirty||x.playing){let e=un(x.M,x.t);Hh={pose:e,m:Ks(e,x.M)},Vf(x.t),(!x.playing||n-Ef>66)&&(hy(),Ef=n),x.dirty=!1}Ny(),requestAnimationFrame(Gf)}function Ny(){let n=kt.renderer,t=kt.w,e=kt.h;if(!t)return;let i=x.cmp.on&&x.cmp.layout!=="overlay";if(j("#cmpLabA").hidden=j("#cmpLabB").hidden=!i,i){n.setScissorTest(!0);let s=x.cmp.layout==="side"?[[0,0,t/2,e],[t/2,0,t/2,e]]:[[0,e/2,t,e/2],[0,0,t,e/2]];[[zt,be],[be,zt]].forEach(([a,l],c)=>{let[h,u,d,f]=s[c];a.root.visible=!0,l.root.visible=!1,Pi(d/f),n.setViewport(h,u,d,f),n.setScissor(h,u,d,f),n.render(kt.scene,kt.camera)}),zt.root.visible=!0,be.root.visible=!0,n.setScissorTest(!1),Pi(t/e);let r=j("#cmpLabB"),o=j("#cmpLabA");x.cmp.layout==="side"?(o.style.cssText="top:50%;left:12px",r.style.cssText="top:50%;left:calc(50% + 12px)"):(o.style.cssText="top:25%;left:12px",r.style.cssText="top:75%;left:12px")}else n.setViewport(0,0,t,e),n.render(kt.scene,kt.camera)}function ro(){let n=j("#stage").getBoundingClientRect();kt.resize(Math.max(50,n.width),Math.max(50,n.height)),x.res&&Wa(),x.dirty=!0,io()}new ResizeObserver(ro).observe(j("#stage"));function Fy(){ze(),x.t=x.res.t0,Xa(),my(),to(),Hf(),Oh(),Iy(),eo(),ro(),kt.view("frontObl",x.P.hand),Qr("fc"),requestAnimationFrame(Gf),window.__pb3d={S:x,stage:kt,viewA:zt,viewB:be,seek:En,rebuild:ss,fullRebuild:ze,setCompare:qa,exportCSV:er}}Fy();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
