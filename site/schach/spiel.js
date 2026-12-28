var Wi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ws={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Fm=0,If=1,Bm=2;var Mr=1,km=2,Ta=3,Xi=0,mn=1,jt=2,Ss=0,Aa=1,Yt=2,Lf=3,Df=4,zm=5;var br=100,Hm=101,Gm=102,Vm=103,Wm=104,Xm=200,qm=201,Ym=202,Zm=203,Nf=204,Uf=205,Km=206,$m=207,Jm=208,jm=209,Qm=210,e0=211,t0=212,n0=213,i0=214,Uc=0,Oc=1,Fc=2,ra=3,Bc=4,kc=5,zc=6,Hc=7,lh=0,s0=1,r0=2,qi=0,al=1,ol=2,ll=3,Sr=4,cl=5,hl=6,ul=7,mf="attached",a0="detached",Of=300,ws=301,Xs=302,fl=303,dl=304,Ui=1e3,ri=1001,aa=1002,Gt=1003,Ra=1004;var pl=1005;var dn=1006,ch=1007;var Yi=1008;var Yn=1009,Ff=1010,Bf=1011,Ca=1012,hh=1013,Ei=1014,Dn=1015,gn=1016,uh=1017,fh=1018,wr=1020,kf=35902,zf=35899,Hf=1021,Gf=1022,li=1023,Oi=1026,Zi=1027,dh=1028,ph=1029,qs=1030,mh=1031;var gh=1033,ml=33776,gl=33777,_l=33778,xl=33779,_h=35840,xh=35841,yh=35842,vh=35843,Mh=36196,bh=37492,Sh=37496,wh=37488,Eh=37489,yl=37490,Th=37491,Ah=37808,Rh=37809,Ch=37810,Ph=37811,Ih=37812,Lh=37813,Dh=37814,Nh=37815,Uh=37816,Oh=37817,Fh=37818,Bh=37819,kh=37820,zh=37821,Hh=36492,Gh=36494,Vh=36495,Wh=36283,Xh=36284,vl=36285,qh=36286;var cr=2300,hr=2301,Dc=2302,gf=2303,_f=2400,xf=2401,yf=2402,o0=2500;var Vf=0,Ml=1,Pa=2,l0=3200,Wf=3201;var bl=0,c0=1,Es="",Lt="srgb",Bn="srgb-linear",Ao="linear",At="srgb";var Nc=7680;var h0=519,u0=512,f0=513,d0=514,Xf=515,p0=516,m0=517,qf=518,Yf=519,Zf=35044;var Kf="300 es",ai=2e3,oa=2001;function P_(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var I_={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(I_.Float16Array=Float16Array);function L_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function la(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function g0(){let i=la("canvas");return i.style.display="block",i}var Bp={},ca=null;function Ro(...i){let e="THREE."+i.shift();ca?ca("log",e,...i):console.log(e,...i)}function _0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ye(...i){i=_0(i);let e="THREE."+i.shift();if(ca)ca("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function tt(...i){i=_0(i);let e="THREE."+i.shift();if(ca)ca("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function oi(...i){let e=i.join(" ");e in Bp||(Bp[e]=!0,Ye(...i))}function x0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var y0={[Uc]:Uc,[Fc]:zc,[Bc]:Bc,[ra]:kc,[Oc]:Oc,[zc]:Fc,[Hc]:Hc,[kc]:ra},vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kp=1234567,So=Math.PI/180,ur=180/Math.PI;function Ti(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]+"-"+Pn[e&255]+Pn[e>>8&255]+"-"+Pn[e>>16&15|64]+Pn[e>>24&255]+"-"+Pn[t&63|128]+Pn[t>>8&255]+"-"+Pn[t>>16&255]+Pn[t>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function $f(i,e){return(i%e+e)%e}function D_(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function N_(i,e,t){return i!==e?(t-i)/(e-i):0}function wo(i,e,t){return(1-t)*i+t*e}function U_(i,e,t,n){return wo(i,e,1-Math.exp(-t*n))}function O_(i,e=1){return e-Math.abs($f(i,e*2)-e)}function F_(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function B_(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function k_(i,e){return i+Math.floor(Math.random()*(e-i+1))}function z_(i,e){return i+Math.random()*(e-i)}function H_(i){return i*(.5-Math.random())}function G_(i){i!==void 0&&(kp=i);let e=kp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function V_(i){return i*So}function W_(i){return i*ur}function X_(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function q_(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Sl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Y_(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),u=a((e-n)/2),d=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*f,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*h,o*c);break;default:Ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Yh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function jf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Yh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ci={DEG2RAD:So,RAD2DEG:ur,generateUUID:Ti,clamp:ht,euclideanModulo:$f,mapLinear:D_,inverseLerp:N_,lerp:wo,damp:U_,pingpong:O_,smoothstep:F_,smootherstep:B_,randInt:k_,randFloat:z_,randFloatSpread:H_,seededRandom:G_,degToRad:V_,radToDeg:W_,isPowerOfTwo:X_,ceilPowerOfTwo:q_,floorPowerOfTwo:Sl,setQuaternionFromProperEuler:Y_,normalize:jf,denormalize:Jf},ne=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},St=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(f!==x||l!==u||c!==d||h!==p){let g=l*u+c*d+h*p+f*x;g<0&&(u=-u,d=-d,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let y=Math.acos(g),v=Math.sin(y);m=Math.sin(m*y)/v,o=Math.sin(o*y)/v,l=l*m+u*o,c=c*m+d*o,h=h*m+p*o,f=f*m+x*o}else{l=l*m+u*o,c=c*m+d*o,h=h*m+p*o,f=f*m+x*o;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+h*f+l*d-c*u,e[t+1]=l*p+h*u+c*f-o*d,e[t+2]=c*p+h*d+o*u-l*f,e[t+3]=h*p-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Bu.copy(this).projectOnVector(e),this.sub(Bu)}reflect(e){return this.sub(Bu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bu=new L,zp=new St,ot=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],x=s[0],g=s[3],m=s[6],y=s[1],v=s[4],M=s[7],w=s[2],S=s[5],_=s[8];return r[0]=a*x+o*y+l*w,r[3]=a*g+o*v+l*S,r[6]=a*m+o*M+l*_,r[1]=c*x+h*y+f*w,r[4]=c*g+h*v+f*S,r[7]=c*m+h*M+f*_,r[2]=u*x+d*y+p*w,r[5]=u*g+d*v+p*S,r[8]=u*m+d*M+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,p=t*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=f*x,e[1]=(s*c-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=u*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return oi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ku.makeScale(e,t)),this}rotate(e){return oi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ku.makeRotation(-e)),this}translate(e,t){return oi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ku.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ku=new ot,Hp=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gp=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Z_(){let i={enabled:!0,workingColorSpace:Bn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===At&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===At&&(s.r=sa(s.r),s.g=sa(s.g),s.b=sa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Es?Ao:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Bn]:{primaries:e,whitePoint:n,transfer:Ao,toXYZ:Hp,fromXYZ:Gp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:n,transfer:At,toXYZ:Hp,fromXYZ:Gp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),i}var ft=Z_();function hs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function sa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zr,Gc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{zr===void 0&&(zr=la("canvas")),zr.width=e.width,zr.height=e.height;let s=zr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=zr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=la("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=hs(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(hs(t[n]/255)*255):t[n]=hs(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},K_=0,ha=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:K_++}),this.uuid=Ti(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(zu(s[a].image)):r.push(zu(s[a]))}else r=zu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function zu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Gc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var $_=0,Hu=new L,pn=class i extends vi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ri,s=ri,r=dn,a=Yi,o=li,l=Yn,c=i.DEFAULT_ANISOTROPY,h=Es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$_++}),this.uuid=Ti(),this.name="",this.source=new ha(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hu).x}get height(){return this.source.getSize(Hu).y}get depth(){return this.source.getSize(Hu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Of)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ui:e.x=e.x-Math.floor(e.x);break;case ri:e.x=e.x<0?0:1;break;case aa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ui:e.y=e.y-Math.floor(e.y);break;case ri:e.y=e.y<0?0:1;break;case aa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=Of;pn.DEFAULT_ANISOTROPY=1;var Tt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ht(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,M=(d+1)/2,w=(m+1)/2,S=(h+u)/4,_=(f+x)/4,b=(p+g)/4;return v>M&&v>w?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=S/n,r=_/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=b/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=_/r,s=b/r),this.set(n,s,r,t),this}let y=Math.sqrt((g-p)*(g-p)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(f-x)/y,this.z=(u-h)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vc=class extends vi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new pn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ha(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends Vc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Co=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wc=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Je=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,f,u,d,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,u,d,p,x,g)}set(e,t,n,s,r,a,o,l,c,h,f,u,d,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Hr.setFromMatrixColumn(e,0).length(),r=1/Hr.setFromMatrixColumn(e,1).length(),a=1/Hr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,p=o*h,x=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,p=c*h,x=c*f;t[0]=u+x*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,p=c*h,x=c*f;t[0]=u-x*o,t[4]=-a*f,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,d=a*f,p=o*h,x=o*f;t[0]=l*h,t[4]=p*c-d,t[8]=u*c+x,t[1]=l*f,t[5]=x*c+u,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=x-u*f,t[8]=p*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+p,t[10]=u-x*f}else if(e.order==="XZY"){let u=a*l,d=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+x,t[5]=a*h,t[9]=d*f-p,t[2]=p*f-d,t[6]=o*h,t[10]=x*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(J_,e,j_)}lookAt(e,t,n){let s=this.elements;return Jn.subVectors(e,t),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),Ds.crossVectors(n,Jn),Ds.lengthSq()===0&&(Math.abs(n.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),Ds.crossVectors(n,Jn)),Ds.normalize(),jl.crossVectors(Jn,Ds),s[0]=Ds.x,s[4]=jl.x,s[8]=Jn.x,s[1]=Ds.y,s[5]=jl.y,s[9]=Jn.y,s[2]=Ds.z,s[6]=jl.z,s[10]=Jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],y=n[3],v=n[7],M=n[11],w=n[15],S=s[0],_=s[4],b=s[8],C=s[12],T=s[1],I=s[5],O=s[9],D=s[13],U=s[2],k=s[6],W=s[10],z=s[14],J=s[3],Z=s[7],ae=s[11],ue=s[15];return r[0]=a*S+o*T+l*U+c*J,r[4]=a*_+o*I+l*k+c*Z,r[8]=a*b+o*O+l*W+c*ae,r[12]=a*C+o*D+l*z+c*ue,r[1]=h*S+f*T+u*U+d*J,r[5]=h*_+f*I+u*k+d*Z,r[9]=h*b+f*O+u*W+d*ae,r[13]=h*C+f*D+u*z+d*ue,r[2]=p*S+x*T+g*U+m*J,r[6]=p*_+x*I+g*k+m*Z,r[10]=p*b+x*O+g*W+m*ae,r[14]=p*C+x*D+g*z+m*ue,r[3]=y*S+v*T+M*U+w*J,r[7]=y*_+v*I+M*k+w*Z,r[11]=y*b+v*O+M*W+w*ae,r[15]=y*C+v*D+M*z+w*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],p=e[3],x=e[7],g=e[11],m=e[15],y=l*d-c*u,v=o*d-c*f,M=o*u-l*f,w=a*d-c*h,S=a*u-l*h,_=a*f-o*h;return t*(x*y-g*v+m*M)-n*(p*y-g*w+m*S)+s*(p*v-x*w+m*_)-r*(p*M-x*S+g*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],p=e[12],x=e[13],g=e[14],m=e[15],y=t*o-n*a,v=t*l-s*a,M=t*c-r*a,w=n*l-s*o,S=n*c-r*o,_=s*c-r*l,b=h*x-f*p,C=h*g-u*p,T=h*m-d*p,I=f*g-u*x,O=f*m-d*x,D=u*m-d*g,U=y*D-v*O+M*I+w*T-S*C+_*b;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/U;return e[0]=(o*D-l*O+c*I)*k,e[1]=(s*O-n*D-r*I)*k,e[2]=(x*_-g*S+m*w)*k,e[3]=(u*S-f*_-d*w)*k,e[4]=(l*T-a*D-c*C)*k,e[5]=(t*D-s*T+r*C)*k,e[6]=(g*M-p*_-m*v)*k,e[7]=(h*_-u*M+d*v)*k,e[8]=(a*O-o*T+c*b)*k,e[9]=(n*T-t*O-r*b)*k,e[10]=(p*S-x*M+m*y)*k,e[11]=(f*M-h*S-d*y)*k,e[12]=(o*C-a*I-l*b)*k,e[13]=(t*I-n*C+s*b)*k,e[14]=(x*v-p*w-g*y)*k,e[15]=(h*w-f*v+u*y)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,p=r*f,x=a*h,g=a*f,m=o*f,y=l*c,v=l*h,M=l*f,w=n.x,S=n.y,_=n.z;return s[0]=(1-(x+m))*w,s[1]=(d+M)*w,s[2]=(p-v)*w,s[3]=0,s[4]=(d-M)*S,s[5]=(1-(u+m))*S,s[6]=(g+y)*S,s[7]=0,s[8]=(p+v)*_,s[9]=(g-y)*_,s[10]=(1-(u+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Hr.set(s[0],s[1],s[2]).length(),o=Hr.set(s[4],s[5],s[6]).length(),l=Hr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),gi.copy(this);let c=1/a,h=1/o,f=1/l;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=h,gi.elements[5]*=h,gi.elements[6]*=h,gi.elements[8]*=f,gi.elements[9]*=f,gi.elements[10]*=f,t.setFromRotationMatrix(gi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=ai,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===ai)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===oa)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ai,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===ai)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===oa)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Hr=new L,gi=new Je,J_=new L(0,0,0),j_=new L(1,1,1),Ds=new L,jl=new L,Jn=new L,Vp=new Je,Wp=new St,rn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ht(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wp.setFromEuler(this),this.setFromQuaternion(Wp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rn.DEFAULT_ORDER="XYZ";var ua=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Q_=0,Xp=new L,Gr=new St,ss=new Je,Ql=new L,lo=new L,ex=new L,tx=new St,qp=new L(1,0,0),Yp=new L(0,1,0),Zp=new L(0,0,1),Kp={type:"added"},nx={type:"removed"},Vr={type:"childadded",child:null},Gu={type:"childremoved",child:null},Vu=!0,Wu=!0,Xt=class i extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Q_++}),this.uuid=Ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new rn,n=new St,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new ot}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=Vu,this.matrixWorldAutoUpdate=Wu,this.matrixWorldNeedsUpdate=!1,this.layers=new ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gr.setFromAxisAngle(e,t),this.quaternion.multiply(Gr),this}rotateOnWorldAxis(e,t){return Gr.setFromAxisAngle(e,t),this.quaternion.premultiply(Gr),this}rotateX(e){return this.rotateOnAxis(qp,e)}rotateY(e){return this.rotateOnAxis(Yp,e)}rotateZ(e){return this.rotateOnAxis(Zp,e)}translateOnAxis(e,t){return Xp.copy(e).applyQuaternion(this.quaternion),this.position.add(Xp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qp,e)}translateY(e){return this.translateOnAxis(Yp,e)}translateZ(e){return this.translateOnAxis(Zp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ss.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ql.copy(e):Ql.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ss.lookAt(lo,Ql,this.up):ss.lookAt(Ql,lo,this.up),this.quaternion.setFromRotationMatrix(ss),s&&(ss.extractRotation(s.matrixWorld),Gr.setFromRotationMatrix(ss),this.quaternion.premultiply(Gr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kp),Vr.child=e,this.dispatchEvent(Vr),Vr.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nx),Gu.child=e,this.dispatchEvent(Gu),Gu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ss.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ss.multiply(e.parent.matrixWorld)),e.applyMatrix4(ss),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kp),Vr.child=e,this.dispatchEvent(Vr),Vr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,e,ex),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,tx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wu=e}};Xt.DEFAULT_UP=new L(0,1,0);var Dt=class extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ix={type:"move"},fa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ix)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},v0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},sr={h:0,s:0,l:0};function Xu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ie=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=$f(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Xu(a,r,e+1/3),this.g=Xu(a,r,e),this.b=Xu(a,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=Lt){function n(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){let n=v0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hs(e.r),this.g=hs(e.g),this.b=hs(e.b),this}copyLinearToSRGB(e){return this.r=sa(e.r),this.g=sa(e.g),this.b=sa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return ft.workingToColorSpace(In.copy(this),e),Math.round(ht(In.r*255,0,255))*65536+Math.round(ht(In.g*255,0,255))*256+Math.round(ht(In.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(In.copy(this),t);let n=In.r,s=In.g,r=In.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=Lt){ft.workingToColorSpace(In.copy(this),e);let t=In.r,n=In.g,s=In.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(_i),this.setHSL(_i.h+e,_i.s+t,_i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_i),e.getHSL(sr),_i.s===0&&(_i.h=sr.h),sr.s===0&&(sr.h=_i.h);let n=wo(_i.h,sr.h,t),s=wo(_i.s,sr.s,t),r=wo(_i.l,sr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new Ie;Ie.NAMES=v0;var Po=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ie(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var fr=class extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xi=new L,rs=new L,qu=new L,as=new L,Wr=new L,Xr=new L,$p=new L,Yu=new L,Zu=new L,Ku=new L,$u=new Tt,Ju=new Tt,ju=new Tt,da=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),xi.subVectors(e,t),s.cross(xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){xi.subVectors(s,t),rs.subVectors(n,t),qu.subVectors(e,t);let a=xi.dot(xi),o=xi.dot(rs),l=xi.dot(qu),c=rs.dot(rs),h=rs.dot(qu),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,as)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,as.x),l.addScaledVector(a,as.y),l.addScaledVector(o,as.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return $u.setScalar(0),Ju.setScalar(0),ju.setScalar(0),$u.fromBufferAttribute(e,t),Ju.fromBufferAttribute(e,n),ju.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector($u,r.x),a.addScaledVector(Ju,r.y),a.addScaledVector(ju,r.z),a}static isFrontFacing(e,t,n,s){return xi.subVectors(n,t),rs.subVectors(e,t),xi.cross(rs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),rs.subVectors(this.a,this.b),xi.cross(rs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Wr.subVectors(s,n),Xr.subVectors(r,n),Yu.subVectors(e,n);let l=Wr.dot(Yu),c=Xr.dot(Yu);if(l<=0&&c<=0)return t.copy(n);Zu.subVectors(e,s);let h=Wr.dot(Zu),f=Xr.dot(Zu);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Wr,a);Ku.subVectors(e,r);let d=Wr.dot(Ku),p=Xr.dot(Ku);if(p>=0&&d<=p)return t.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Xr,o);let g=h*p-d*f;if(g<=0&&f-h>=0&&d-p>=0)return $p.subVectors(r,s),o=(f-h)/(f-h+(d-p)),t.copy(s).addScaledVector($p,o);let m=1/(g+x+u);return a=x*m,o=u*m,t.copy(n).addScaledVector(Wr,a).addScaledVector(Xr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,yi):yi.fromBufferAttribute(r,a),yi.applyMatrix4(e.matrixWorld),this.expandByPoint(yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ec.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ec.copy(n.boundingBox)),ec.applyMatrix4(e.matrixWorld),this.union(ec)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,yi),yi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(co),tc.subVectors(this.max,co),qr.subVectors(e.a,co),Yr.subVectors(e.b,co),Zr.subVectors(e.c,co),!Qu(sx,qr,Yr,Zr,tc)))return!1;Ns.subVectors(Yr,qr),Us.subVectors(Zr,Yr),rr.subVectors(qr,Zr);let t=[0,-Ns.z,Ns.y,0,-Us.z,Us.y,0,-rr.z,rr.y,Ns.z,0,-Ns.x,Us.z,0,-Us.x,rr.z,0,-rr.x,-Ns.y,Ns.x,0,-Us.y,Us.x,0,-rr.y,rr.x,0];return Qu(t,qr,Yr,Zr,tc)?(nc.crossVectors(Ns,Us),t=[nc.x,nc.y,nc.z],Qu(t,qr,Yr,Zr,tc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(os[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),os[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),os[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),os[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),os[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),os[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),os[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),os[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(os),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},os=[new L,new L,new L,new L,new L,new L,new L,new L],yi=new L,ec=new Qn,qr=new L,Yr=new L,Zr=new L,Ns=new L,Us=new L,rr=new L,co=new L,tc=new L,nc=new L,ar=new L,sx=[1,0,0,0,1,0,0,0,1];function Qu(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ar.fromArray(i,r);let o=s.x*Math.abs(ar.x)+s.y*Math.abs(ar.y)+s.z*Math.abs(ar.z),l=e.dot(ar),c=t.dot(ar),h=n.dot(ar);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var sn=new L,ic=new ne,rx=0,bt=class extends vi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zf,this.updateRanges=[],this.gpuType=Dn,this.version=0,this._normalizationScale=e!==void 0?Yh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ic.fromBufferAttribute(this,t),ic.applyMatrix3(e),this.setXY(t,ic.x,ic.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):jf(e,this.array)}};var pa=class extends bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ma=class extends bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var at=class extends bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},ax=new Qn,ho=new L,ef=new L,Vn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ax.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ho.subVectors(e,this.center);let t=ho.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ho,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ef.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ho.copy(e.center).add(ef)),this.expandByPoint(ho.copy(e.center).sub(ef))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ox=0,si=new Je,tf=new Xt,Kr=new L,jn=new Qn,uo=new Qn,Ii=new L,sc=new L,rc=new L,Mt=class i extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=Ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(P_(e)?ma:pa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ot().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return si.makeRotationFromQuaternion(e),this.applyMatrix4(si),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,t,n){return si.makeTranslation(e,t,n),this.applyMatrix4(si),this}scale(e,t,n){return si.makeScale(e,t,n),this.applyMatrix4(si),this}lookAt(e){return tf.lookAt(e),tf.updateMatrix(),this.applyMatrix4(tf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kr).negate(),this.translate(Kr.x,Kr.y,Kr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new at(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(sc.addVectors(this.boundingBox.min,jn.min),rc.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(sc),this.boundingBox.expandByPoint(rc)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(jn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];uo.setFromBufferAttribute(o),this.morphTargetsRelative?(sc.addVectors(jn.min,uo.min),rc.addVectors(jn.max,uo.max),jn.expandByPoint(sc),jn.expandByPoint(rc)):(jn.expandByPoint(uo.min),jn.expandByPoint(uo.max))}jn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ii.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ii));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ii.fromBufferAttribute(o,c),l&&(Kr.fromBufferAttribute(e,c),Ii.add(Kr)),s=Math.max(s,n.distanceToSquared(Ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new bt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new L,l[C]=new L;let h=new L,f=new L,u=new L,d=new ne,p=new ne,x=new ne,g=new L,m=new L;function y(C,T,I){c[C]=c[T]=c[I]=1,h.fromBufferAttribute(n,C),f.fromBufferAttribute(n,T),u.fromBufferAttribute(n,I),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,T),x.fromBufferAttribute(r,I),f.sub(h),u.sub(h),p.sub(d),x.sub(d);let O=1/(p.x*x.y-x.x*p.y);isFinite(O)&&(g.copy(f).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(O),m.copy(u).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(O),o[C].add(g),o[T].add(g),o[I].add(g),l[C].add(m),l[T].add(m),l[I].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let C=0,T=v.length;C<T;++C){let I=v[C],O=I.start,D=I.count;for(let U=O,k=Math.min(e.count,O+D);U<k;U+=3)y(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let M=new L,w=new L,S=new L,_=new L;function b(C){S.fromBufferAttribute(s,C),_.copy(S);let T=o[C];M.copy(T),M.sub(S.multiplyScalar(S.dot(T))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),w.crossVectors(_,T);let O=w.dot(l[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,O)}for(let C=0,T=n.count;C<T;++C)c[C]&&b(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,f=new L;if(e)for(let u=0,d=e.count;u<d;u+=3){let p=e.getX(u+0),x=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ii.fromBufferAttribute(e,t),Ii.normalize(),e.setXYZ(t,Ii.x,Ii.y,Ii.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let m=0;m<h;m++)u[p++]=c[d++]}return new bt(u,h,f)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},dr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Zf,this.updateRanges=[],this.version=0,this.uuid=Ti()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Jp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Jp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Jp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ti()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var On=new L,Bs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Yh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)On.fromBufferAttribute(this,t),On.applyMatrix4(e),this.setXYZ(t,On.x,On.y,On.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)On.fromBufferAttribute(this,t),On.applyNormalMatrix(e),this.setXYZ(t,On.x,On.y,On.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)On.fromBufferAttribute(this,t),On.transformDirection(e),this.setXYZ(t,On.x,On.y,On.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ro("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ro("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):jf(e,this.data.array)}},nf=new L,lx=new L,cx=new ot,Fn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=nf.subVectors(n,t).cross(lx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(nf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||cx.getNormalMatrix(e),s=this.coplanarPoint(nf).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},hx=0,Ln=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hx++}),this.uuid=Ti(),this.name="",this.type="Material",this.blending=Aa,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nf,this.blendDst=Uf,this.blendEquation=br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=ra,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=h0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nc,this.stencilZFail=Nc,this.stencilZPass=Nc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ie().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Fn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ne().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},kn=class extends Ln{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$r,fo=new L,Jr=new L,jr=new L,Qr=new ne,po=new ne,M0=new Je,ac=new L,mo=new L,oc=new L,jp=new ne,sf=new ne,Qp=new ne,Wn=class extends Xt{constructor(e=new kn){if(super(),this.isSprite=!0,this.type="Sprite",$r===void 0){$r=new Mt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new dr(t,5);$r.setIndex([0,1,2,0,2,3]),$r.setAttribute("position",new Bs(n,3,0,!1)),$r.setAttribute("uv",new Bs(n,2,3,!1))}this.geometry=$r,this.material=e,this.center=new ne(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&tt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Jr.setFromMatrixScale(this.matrixWorld),M0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),jr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Jr.multiplyScalar(-jr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;lc(ac.set(-.5,-.5,0),jr,a,Jr,s,r),lc(mo.set(.5,-.5,0),jr,a,Jr,s,r),lc(oc.set(.5,.5,0),jr,a,Jr,s,r),jp.set(0,0),sf.set(1,0),Qp.set(1,1);let o=e.ray.intersectTriangle(ac,mo,oc,!1,fo);if(o===null&&(lc(mo.set(-.5,.5,0),jr,a,Jr,s,r),sf.set(0,1),o=e.ray.intersectTriangle(ac,oc,mo,!1,fo),o===null))return;let l=e.ray.origin.distanceTo(fo);l<e.near||l>e.far||t.push({distance:l,point:fo.clone(),uv:da.getInterpolation(fo,ac,mo,oc,jp,sf,Qp,new ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function lc(i,e,t,n,s,r){Qr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(po.x=r*Qr.x-s*Qr.y,po.y=s*Qr.x+r*Qr.y):po.copy(Qr),i.copy(e),i.x+=po.x,i.y+=po.y,i.applyMatrix4(M0)}var ls=new L,rf=new L,cc=new L,hc=new L,Fi=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ls)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ls.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ls.copy(this.origin).addScaledVector(this.direction,t),ls.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){rf.copy(e).add(t).multiplyScalar(.5),cc.copy(t).sub(e).normalize(),hc.copy(this.origin).sub(rf);let r=e.distanceTo(t)*.5,a=-this.direction.dot(cc),o=hc.dot(this.direction),l=-hc.dot(cc),c=hc.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*l-o,u=a*o-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let x=1/h;f*=x,u*=x,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(rf).addScaledVector(cc,u),d}intersectSphere(e,t){if(e.radius<0)return null;ls.subVectors(e.center,this.origin);let n=ls.dot(this.direction),s=ls.dot(ls)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ls)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,d=e.z-a.z,p=t.x-a.x,x=t.y-a.y,g=t.z-a.z,m=n.x-a.x,y=n.y-a.y,v=n.z-a.z,M=Math.abs(l),w=Math.abs(c),S=Math.abs(h),_,b,C,T,I,O,D,U,k,W,z,J;if(M>=w&&M>=S?(C=l,O=f,k=p,J=m,l>=0?(_=c,b=h,T=u,I=d,D=x,U=g,W=y,z=v):(_=h,b=c,T=d,I=u,D=g,U=x,W=v,z=y)):w>=S?(C=c,O=u,k=x,J=y,c>=0?(_=h,b=l,T=d,I=f,D=g,U=p,W=v,z=m):(_=l,b=h,T=f,I=d,D=p,U=g,W=m,z=v)):(C=h,O=d,k=g,J=v,h>=0?(_=l,b=c,T=f,I=u,D=p,U=x,W=m,z=y):(_=c,b=l,T=u,I=f,D=x,U=p,W=y,z=m)),C===0)return null;let Z=_/C,ae=b/C,ue=1/C,be=T-Z*O,qe=I-ae*O,te=D-Z*k,ye=U-ae*k,Ae=W-Z*J,Fe=z-ae*J,Te=Ae*ye-Fe*te,ke=be*Fe-qe*Ae,yt=te*qe-ye*be;if(s){if(Te<0||ke<0||yt<0)return null}else if((Te<0||ke<0||yt<0)&&(Te>0||ke>0||yt>0))return null;let Ve=Te+ke+yt;if(Ve===0)return null;let Ke=ue*(Te*O+ke*k+yt*J);return(Ve>0?Ke<0:Ke>0)?null:this.at(Ke/Ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ut=class extends Ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},em=new Je,or=new Fi,uc=new Vn,tm=new L,fc=new L,dc=new L,pc=new L,nm=new L,im=new L,sm=new L,mc=new ne,gc=new ne,_c=new ne,af=new Tt,xc=new Tt,rm=new L,yc=new L,We=class extends Xt{constructor(e=new Mt,t=new Ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){xc.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(af.fromBufferAttribute(a[c],t),o?xc.addScaledVector(af,f):xc.addScaledVector(af.sub(n),f))}n.add(xc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),uc.copy(n.boundingSphere),uc.applyMatrix4(r),or.copy(e.ray).recast(e.near),!(uc.containsPoint(or.origin)===!1&&(or.intersectSphere(uc,tm)===null||or.origin.distanceToSquared(tm)>(e.far-e.near)**2))&&(em.copy(r).invert(),or.copy(e.ray).applyMatrix4(em),!(n.boundingBox!==null&&or.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,or)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=a[g.materialIndex],y=Math.max(g.start,d.start),v=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let M=y,w=v;M<w;M+=3){let S=o.getX(M),_=o.getX(M+1),b=o.getX(M+2);s=vc(this,m,e,n,c,h,f,S,_,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let y=o.getX(g),v=o.getX(g+1),M=o.getX(g+2);s=vc(this,a,e,n,c,h,f,y,v,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=a[g.materialIndex],y=Math.max(g.start,d.start),v=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=y,w=v;M<w;M+=3){let S=M,_=M+1,b=M+2;s=vc(this,m,e,n,c,h,f,S,_,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let y=g,v=g+1,M=g+2;s=vc(this,a,e,n,c,h,f,y,v,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function ux(i,e,t,n,s,r,a,o){let l;if(e.side===mn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Xi,o),l===null)return null;yc.copy(o),yc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(yc);return c<t.near||c>t.far?null:{distance:c,point:yc.clone(),object:i}}function vc(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,fc),i.getVertexAttribute("position",l,dc),i.getVertexAttribute("position",c,pc);let h=ux(i,e,t,n,fc,dc,pc,rm);if(h){let f=new L;da.getBarycoord(rm,fc,dc,pc,f),s&&(i.getVertexAttribute("uv",o,mc),i.getVertexAttribute("uv",l,gc),i.getVertexAttribute("uv",c,_c),h.uv=new ne().addScaledVector(mc,f.x).addScaledVector(gc,f.y).addScaledVector(_c,f.z)),r&&(i.getVertexAttribute("uv1",o,mc),i.getVertexAttribute("uv1",l,gc),i.getVertexAttribute("uv1",c,_c),h.uv1=new ne().addScaledVector(mc,f.x).addScaledVector(gc,f.y).addScaledVector(_c,f.z)),a&&(i.getVertexAttribute("normal",o,nm),i.getVertexAttribute("normal",l,im),i.getVertexAttribute("normal",c,sm),h.normal=new L().addScaledVector(nm,f.x).addScaledVector(im,f.y).addScaledVector(sm,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new L,materialIndex:0};da.getNormal(fc,dc,pc,u.normal),h.face=u,h.barycoord=f}return h}var go=new Tt,am=new Tt,om=new Tt,lm=new Tt,_o=new Tt,Mc=new L,of=new Vn,cm=new Je,lf=new Fi,Io=class extends We{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=mf,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Qn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Mc),this.boundingBox.expandByPoint(Mc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Vn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Mc),this.boundingSphere.expandByPoint(Mc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),of.copy(this.boundingSphere),of.applyMatrix4(s),e.ray.intersectsSphere(of)!==!1&&(cm.copy(s).invert(),lf.copy(e.ray).applyMatrix4(cm),!(this.boundingBox!==null&&lf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,lf)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(_o.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,_o),n.x=_o.x,n.y=_o.y,n.z=_o.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Tt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===mf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===a0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ye("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;am.fromBufferAttribute(s.attributes.skinIndex,e),om.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(go.copy(t),t.set(0,0,0,0)):(go.set(t.x,t.y,t.z,1),t.set(0,0,0)),go.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=om.getComponent(r);if(a!==0){let o=am.getComponent(r);lm.copy(go).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(lm,a)}}return t.isVector4&&(t.w=go.w),t.applyMatrix4(this.bindMatrixInverse)}},ga=class extends Xt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ks=class extends pn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Gt,h=Gt,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hm=new Je,fx=new Je,Lo=class i{constructor(e=[],t=[]){this.uuid=Ti(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ye("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:fx;hm.multiplyMatrices(o,t[r]),hm.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ks(t,e,e,li,Dn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ye("Skeleton: No bone found with UUID:",r),a=new ga),this.bones.push(a),this.boneInverses.push(new Je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},us=class extends bt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ea=new Je,um=new Je,bc=[],fm=new Qn,dx=new Je,xo=new We,yo=new Vn,Mi=class extends We{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new us(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,dx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ea),fm.copy(e.boundingBox).applyMatrix4(ea),this.boundingBox.union(fm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ea),yo.copy(e.boundingSphere).applyMatrix4(ea),this.boundingSphere.union(yo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(xo.geometry=this.geometry,xo.material=this.material,xo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yo.copy(this.boundingSphere),yo.applyMatrix4(n),e.ray.intersectsSphere(yo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ea),um.multiplyMatrices(n,ea),xo.matrixWorld=um,xo.raycast(e,bc);for(let a=0,o=bc.length;a<o;a++){let l=bc[a];l.instanceId=r,l.object=this,t.push(l)}bc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new us(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ks(new Float32Array(s*this.count),s,this.count,dh,Dn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},lr=new Vn,px=new ne(.5,.5),Sc=new L,zs=class{constructor(e=new Fn,t=new Fn,n=new Fn,s=new Fn,r=new Fn,a=new Fn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ai,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],y=r[12],v=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-a,d-h,m-p,w-y).normalize(),s[1].setComponents(c+a,d+h,m+p,w+y).normalize(),s[2].setComponents(c+o,d+f,m+x,w+v).normalize(),s[3].setComponents(c-o,d-f,m-x,w-v).normalize(),n)s[4].setComponents(l,u,g,M).normalize(),s[5].setComponents(c-l,d-u,m-g,w-M).normalize();else if(s[4].setComponents(c-l,d-u,m-g,w-M).normalize(),t===ai)s[5].setComponents(c+l,d+u,m+g,w+M).normalize();else if(t===oa)s[5].setComponents(l,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),lr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),lr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(lr)}intersectsSprite(e){lr.center.set(0,0,0);let t=px.distanceTo(e.center);return lr.radius=.7071067811865476+t,lr.applyMatrix4(e.matrixWorld),this.intersectsSphere(lr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Sc.x=s.normal.x>0?e.max.x:e.min.x,Sc.y=s.normal.y>0?e.max.y:e.min.y,Sc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Sc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},dm=new Je,Xc=class i{constructor(){this.coordinateSystem=ai,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];dm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new zs),n[s].setFromProjectionMatrix(dm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new zs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var _a=class extends Ln{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},qc=new L,Yc=new L,pm=new Je,vo=new Fi,wc=new Vn,cf=new L,mm=new L,pr=class extends Xt{constructor(e=new Mt,t=new _a){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)qc.fromBufferAttribute(t,s-1),Yc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=qc.distanceTo(Yc);e.setAttribute("lineDistance",new at(n,1))}else Ye("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wc.copy(n.boundingSphere),wc.applyMatrix4(s),wc.radius+=r,e.ray.intersectsSphere(wc)===!1)return;pm.copy(s).invert(),vo.copy(e.ray).applyMatrix4(pm);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=c){let m=h.getX(x),y=h.getX(x+1),v=Ec(this,e,vo,l,m,y,x);v&&t.push(v)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(d),m=Ec(this,e,vo,l,x,g,p-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=c){let m=Ec(this,e,vo,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=Ec(this,e,vo,l,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ec(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(qc.fromBufferAttribute(o,s),Yc.fromBufferAttribute(o,r),t.distanceSqToSegment(qc,Yc,cf,mm)>n)return;cf.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(cf);if(!(c<e.near||c>e.far))return{distance:c,point:mm.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var gm=new L,_m=new L,mr=class extends pr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)gm.fromBufferAttribute(t,s),_m.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+gm.distanceTo(_m);e.setAttribute("lineDistance",new at(n,1))}else Ye("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Do=class extends pr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Bi=class extends Ln{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xm=new Je,vf=new Fi,Tc=new Vn,Ac=new L,bi=class extends Xt{constructor(e=new Mt,t=new Bi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tc.copy(n.boundingSphere),Tc.applyMatrix4(s),Tc.radius+=r,e.ray.intersectsSphere(Tc)===!1)return;xm.copy(s).invert(),vf.copy(e.ray).applyMatrix4(xm);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,x=d;p<x;p++){let g=c.getX(p);Ac.fromBufferAttribute(f,g),ym(Ac,g,l,s,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,x=d;p<x;p++)Ac.fromBufferAttribute(f,p),ym(Ac,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ym(i,e,t,n,s,r,a){let o=vf.distanceSqToPoint(i);if(o<t){let l=new L;vf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var No=class extends pn{constructor(e=[],t=ws,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Tn=class extends pn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fs=class extends pn{constructor(e,t,n=Ei,s,r,a,o=Gt,l=Gt,c,h=Oi,f=1){if(h!==Oi&&h!==Zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ha(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Uo=class extends fs{constructor(e,t=Ei,n=ws,s,r,a=Gt,o=Gt,l,c=Oi){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Oo=class extends pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Xn=class i extends Mt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(f,2));function p(x,g,m,y,v,M,w,S,_,b,C){let T=M/_,I=w/b,O=M/2,D=w/2,U=S/2,k=_+1,W=b+1,z=0,J=0,Z=new L;for(let ae=0;ae<W;ae++){let ue=ae*I-D;for(let be=0;be<k;be++){let qe=be*T-O;Z[x]=qe*y,Z[g]=ue*v,Z[m]=U,c.push(Z.x,Z.y,Z.z),Z[x]=0,Z[g]=0,Z[m]=S>0?1:-1,h.push(Z.x,Z.y,Z.z),f.push(be/_),f.push(1-ae/b),z+=1}}for(let ae=0;ae<b;ae++)for(let ue=0;ue<_;ue++){let be=u+ue+k*ae,qe=u+ue+k*(ae+1),te=u+(ue+1)+k*(ae+1),ye=u+(ue+1)+k*ae;l.push(be,qe,ye),l.push(qe,te,ye),J+=6}o.addGroup(d,J,C),d+=J,u+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Hs=class i extends Mt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new L,h=new ne;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=n+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(o,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Pt=class i extends Mt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,x=[],g=n/2,m=0;y(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new at(f,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(d,2));function y(){let M=new L,w=new L,S=0,_=(t-e)/n;for(let b=0;b<=r;b++){let C=[],T=b/r,I=T*(t-e)+e;for(let O=0;O<=s;O++){let D=O/s,U=D*l+o,k=Math.sin(U),W=Math.cos(U);w.x=I*k,w.y=-T*n+g,w.z=I*W,f.push(w.x,w.y,w.z),M.set(k,_,W).normalize(),u.push(M.x,M.y,M.z),d.push(D,1-T),C.push(p++)}x.push(C)}for(let b=0;b<s;b++)for(let C=0;C<r;C++){let T=x[C][b],I=x[C+1][b],O=x[C+1][b+1],D=x[C][b+1];(e>0||C!==0)&&(h.push(T,I,D),S+=3),(t>0||C!==r-1)&&(h.push(I,O,D),S+=3)}c.addGroup(m,S,0),m+=S}function v(M){let w=p,S=new ne,_=new L,b=0,C=M===!0?e:t,T=M===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,g*T,0),u.push(0,T,0),d.push(.5,.5),p++;let I=p;for(let O=0;O<=s;O++){let U=O/s*l+o,k=Math.cos(U),W=Math.sin(U);_.x=C*W,_.y=g*T,_.z=C*k,f.push(_.x,_.y,_.z),u.push(0,T,0),S.x=k*.5+.5,S.y=W*.5*T+.5,d.push(S.x,S.y),p++}for(let O=0;O<s;O++){let D=w+O,U=I+O;M===!0?h.push(U,U+1,D):h.push(U+1,U,D),b+=3}c.addGroup(m,b,M===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ds=class i extends Pt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},gr=class i extends Mt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(r.slice(),3)),this.setAttribute("uv",new at(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let v=new L,M=new L,w=new L;for(let S=0;S<t.length;S+=3)d(t[S+0],v),d(t[S+1],M),d(t[S+2],w),l(v,M,w,y)}function l(y,v,M,w){let S=w+1,_=[];for(let b=0;b<=S;b++){_[b]=[];let C=y.clone().lerp(M,b/S),T=v.clone().lerp(M,b/S),I=S-b;for(let O=0;O<=I;O++)O===0&&b===S?_[b][O]=C:_[b][O]=C.clone().lerp(T,O/I)}for(let b=0;b<S;b++)for(let C=0;C<2*(S-b)-1;C++){let T=Math.floor(C/2);C%2===0?(u(_[b][T+1]),u(_[b+1][T]),u(_[b][T])):(u(_[b][T+1]),u(_[b+1][T+1]),u(_[b+1][T]))}}function c(y){let v=new L;for(let M=0;M<r.length;M+=3)v.x=r[M+0],v.y=r[M+1],v.z=r[M+2],v.normalize().multiplyScalar(y),r[M+0]=v.x,r[M+1]=v.y,r[M+2]=v.z}function h(){let y=new L;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let M=g(y)/2/Math.PI+.5,w=m(y)/Math.PI+.5;a.push(M,1-w)}p(),f()}function f(){for(let y=0;y<a.length;y+=6){let v=a[y+0],M=a[y+2],w=a[y+4],S=Math.max(v,M,w),_=Math.min(v,M,w);S>.9&&_<.1&&(v<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),w<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function d(y,v){let M=y*3;v.x=e[M+0],v.y=e[M+1],v.z=e[M+2]}function p(){let y=new L,v=new L,M=new L,w=new L,S=new ne,_=new ne,b=new ne;for(let C=0,T=0;C<r.length;C+=9,T+=6){y.set(r[C+0],r[C+1],r[C+2]),v.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),S.set(a[T+0],a[T+1]),_.set(a[T+2],a[T+3]),b.set(a[T+4],a[T+5]),w.copy(y).add(v).add(M).divideScalar(3);let I=g(w);x(S,T+0,y,I),x(_,T+2,v,I),x(b,T+4,M,I)}}function x(y,v,M,w){w<0&&y.x===1&&(a[v]=y.x-1),M.x===0&&M.z===0&&(a[v]=w/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},ps=class i extends gr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ne:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],a=[],o=new L,l=new Je;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ht(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ht(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},xa=class extends ei{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ne){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Zc=class extends xa{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Qf(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var vm=new L,Mm=new L,hf=new Qf,uf=new Qf,ff=new Qf,_r=class extends ei{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Mm.subVectors(s[0],s[1]).add(s[0]),c=Mm);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(vm.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=vm),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),hf.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,x,g),uf.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,x,g),ff.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(hf.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),uf.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),ff.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(hf.calc(l),uf.calc(l),ff.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bm(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function mx(i,e){let t=1-i;return t*t*e}function gx(i,e){return 2*(1-i)*i*e}function _x(i,e){return i*i*e}function Eo(i,e,t,n){return mx(i,e)+gx(i,t)+_x(i,n)}function xx(i,e){let t=1-i;return t*t*t*e}function yx(i,e){let t=1-i;return 3*t*t*i*e}function vx(i,e){return 3*(1-i)*i*i*e}function Mx(i,e){return i*i*i*e}function To(i,e,t,n,s){return xx(i,e)+yx(i,t)+vx(i,n)+Mx(i,s)}var Fo=class extends ei{constructor(e=new ne,t=new ne,n=new ne,s=new ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ne){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(To(e,s.x,r.x,a.x,o.x),To(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Kc=class extends ei{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(To(e,s.x,r.x,a.x,o.x),To(e,s.y,r.y,a.y,o.y),To(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bo=class extends ei{constructor(e=new ne,t=new ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ne){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$c=class extends ei{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends ei{constructor(e=new ne,t=new ne,n=new ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ne){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Eo(e,s.x,r.x,a.x),Eo(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zo=class extends ei{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Eo(e,s.x,r.x,a.x),Eo(e,s.y,r.y,a.y),Eo(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ho=class extends ei{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ne){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(bm(o,l.x,c.x,h.x,f.x),bm(o,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ne().fromArray(s))}return this}},Jc=Object.freeze({__proto__:null,ArcCurve:Zc,CatmullRomCurve3:_r,CubicBezierCurve:Fo,CubicBezierCurve3:Kc,EllipseCurve:xa,LineCurve:Bo,LineCurve3:$c,QuadraticBezierCurve:ko,QuadraticBezierCurve3:zo,SplineCurve:Ho}),jc=class extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Jc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ki=class extends jc{constructor(e){super(),this.type="Path",this.currentPoint=new ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Bo(this.currentPoint.clone(),new ne(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ko(this.currentPoint.clone(),new ne(e,t),new ne(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Fo(this.currentPoint.clone(),new ne(e,t),new ne(n,s),new ne(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ho(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new xa(e,t,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Si=class extends ki{constructor(e){super(e),this.uuid=Ti(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ki().fromJSON(s))}return this}};function bx(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=b0(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Ax(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,f=l;for(let u=t;u<s;u+=t){let d=i[u],p=i[u+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return Go(r,a,t,o,l,c,0),a}function b0(i,e,t,n,s){let r;if(s===Bx(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Sm(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Sm(a/n|0,i[a],i[a+1],r);return r&&ya(r,r.next)&&(Wo(r),r=r.next),r}function xr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ya(t,t.next)||Zt(t.prev,t,t.next)===0)){if(Wo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Go(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Lx(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?wx(i,n,s,r):Sx(i)){e.push(l.i,i.i,c.i),Wo(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Ex(xr(i),e),Go(i,e,t,n,s,r,2)):a===2&&Tx(i,e,t,n,s,r):Go(xr(i),e,t,n,s,r,1);break}}}function Sx(i){let e=i.prev,t=i,n=i.next;if(Zt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&Mo(s,o,r,l,a,c,p.x,p.y)&&Zt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function wx(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Zt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),p=Math.min(h,f,u),x=Math.max(o,l,c),g=Math.max(h,f,u),m=Mf(d,p,e,t,n),y=Mf(x,g,e,t,n),v=i.prevZ,M=i.nextZ;for(;v&&v.z>=m&&M&&M.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&Mo(o,h,l,f,c,u,v.x,v.y)&&Zt(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=d&&M.x<=x&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&Mo(o,h,l,f,c,u,M.x,M.y)&&Zt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=m;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&Mo(o,h,l,f,c,u,v.x,v.y)&&Zt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=y;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&Mo(o,h,l,f,c,u,M.x,M.y)&&Zt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Ex(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ya(n,s)&&w0(n,t,t.next,s)&&Vo(n,s)&&Vo(s,n)&&(e.push(n.i,t.i,s.i),Wo(t),Wo(t.next),t=i=s),t=t.next}while(t!==i);return xr(t)}function Tx(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ux(a,o)){let l=E0(a,o);a=xr(a,a.next),l=xr(l,l.next),Go(a,e,t,n,s,r,0),Go(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Ax(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=b0(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Nx(c))}s.sort(Rx);for(let r=0;r<s.length;r++)t=Cx(s[r],t);return t}function Rx(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Cx(i,e){let t=Px(i,e);if(!t)return e;let n=E0(t,i);return xr(n,n.next),xr(t,t.next)}function Px(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(ya(i,t))return t;do{if(ya(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&S0(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);Vo(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&Ix(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function Ix(i,e){return Zt(i.prev,i,e.prev)<0&&Zt(e.next,i,i.next)<0}function Lx(i,e,t,n){let s=i;do s.z===0&&(s.z=Mf(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Dx(s)}function Dx(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Mf(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Nx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function S0(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Mo(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&S0(i,e,t,n,s,r,a,o)}function Ux(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Ox(i,e)&&(Vo(i,e)&&Vo(e,i)&&Fx(i,e)&&(Zt(i.prev,i,e.prev)||Zt(i,e.prev,e))||ya(i,e)&&Zt(i.prev,i,i.next)>0&&Zt(e.prev,e,e.next)>0)}function Zt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ya(i,e){return i.x===e.x&&i.y===e.y}function w0(i,e,t,n){let s=Cc(Zt(i,e,t)),r=Cc(Zt(i,e,n)),a=Cc(Zt(t,n,i)),o=Cc(Zt(t,n,e));return!!(s!==r&&a!==o||s===0&&Rc(i,t,e)||r===0&&Rc(i,n,e)||a===0&&Rc(t,i,n)||o===0&&Rc(t,e,n))}function Rc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Cc(i){return i>0?1:i<0?-1:0}function Ox(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&w0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Vo(i,e){return Zt(i.prev,i,i.next)<0?Zt(i,e,i.next)>=0&&Zt(i,i.prev,e)>=0:Zt(i,e,i.prev)<0||Zt(i,i.next,e)<0}function Fx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function E0(i,e){let t=bf(i.i,i.x,i.y),n=bf(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Sm(i,e,t,n){let s=bf(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Wo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function bf(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bx(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Sf=class{static triangulate(e,t,n=2){return bx(e,t,n)}},Di=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];wm(e),Em(n,e);let a=e.length;t.forEach(wm);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Em(n,t[l]);let o=Sf.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function wm(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Em(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ms=class i extends Mt{constructor(e=new Si([new ne(.5,.5),new ne(-.5,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new at(s,3)),this.setAttribute("uv",new at(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:kx,v,M=!1,w,S,_,b;if(m){v=m.getSpacedPoints(h),M=!0,u=!1;let re=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,re),S=new L,_=new L,b=new L}u||(g=0,d=0,p=0,x=0);let C=o.extractPoints(c),T=C.shape,I=C.holes;!Di.isClockWise(T)&&(T=T.reverse());for(let re=0,xe=I.length;re<xe;re++){let X=I[re];Di.isClockWise(X)&&(I[re]=X.reverse())}function D(re){let X=10000000000000001e-36,ce=re[0];for(let pe=1;pe<=re.length;pe++){let Be=pe%re.length,Ne=re[Be],Le=Ne.x-ce.x,Ze=Ne.y-ce.y,lt=Le*Le+Ze*Ze,F=Math.max(Math.abs(Ne.x),Math.abs(Ne.y),Math.abs(ce.x),Math.abs(ce.y)),Ft=X*F*F;if(lt<=Ft){re.splice(Be,1),pe--;continue}ce=Ne}}D(T),I.forEach(D);let U=I.length,k=T;for(let re=0;re<U;re++){let xe=I[re];T=T.concat(xe)}function W(re,xe,X){return xe||tt("ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(xe,X)}let z=T.length;function J(re,xe,X){let ce,pe,Be,Ne=re.x-xe.x,Le=re.y-xe.y,Ze=X.x-re.x,lt=X.y-re.y,F=Ne*Ne+Le*Le,Ft=Ne*lt-Le*Ze;if(Math.abs(Ft)>Number.EPSILON){let ct=Math.sqrt(F),ut=Math.sqrt(Ze*Ze+lt*lt),ve=xe.x-Le/ct,Ot=xe.y+Ne/ct,Qe=X.x-lt/ut,nt=X.y+Ze/ut,P=((Qe-ve)*lt-(nt-Ot)*Ze)/(Ne*lt-Le*Ze);ce=ve+Ne*P-re.x,pe=Ot+Le*P-re.y;let E=ce*ce+pe*pe;if(E<=2)return new ne(ce,pe);Be=Math.sqrt(E/2)}else{let ct=!1;Ne>Number.EPSILON?Ze>Number.EPSILON&&(ct=!0):Ne<-Number.EPSILON?Ze<-Number.EPSILON&&(ct=!0):Math.sign(Le)===Math.sign(lt)&&(ct=!0),ct?(ce=-Le,pe=Ne,Be=Math.sqrt(F)):(ce=Ne,pe=Le,Be=Math.sqrt(F/2))}return new ne(ce/Be,pe/Be)}let Z=[];for(let re=0,xe=k.length,X=xe-1,ce=re+1;re<xe;re++,X++,ce++)X===xe&&(X=0),ce===xe&&(ce=0),Z[re]=J(k[re],k[X],k[ce]);let ae=[],ue,be=Z.concat();for(let re=0,xe=U;re<xe;re++){let X=I[re];ue=[];for(let ce=0,pe=X.length,Be=pe-1,Ne=ce+1;ce<pe;ce++,Be++,Ne++)Be===pe&&(Be=0),Ne===pe&&(Ne=0),ue[ce]=J(X[ce],X[Be],X[Ne]);ae.push(ue),be=be.concat(ue)}let qe;if(g===0)qe=Di.triangulateShape(k,I);else{let re=[],xe=[];for(let X=0;X<g;X++){let ce=X/g,pe=d*Math.cos(ce*Math.PI/2),Be=p*Math.sin(ce*Math.PI/2)+x;for(let Ne=0,Le=k.length;Ne<Le;Ne++){let Ze=W(k[Ne],Z[Ne],Be);ke(Ze.x,Ze.y,-pe),ce===0&&re.push(Ze)}for(let Ne=0,Le=U;Ne<Le;Ne++){let Ze=I[Ne];ue=ae[Ne];let lt=[];for(let F=0,Ft=Ze.length;F<Ft;F++){let ct=W(Ze[F],ue[F],Be);ke(ct.x,ct.y,-pe),ce===0&&lt.push(ct)}ce===0&&xe.push(lt)}}qe=Di.triangulateShape(re,xe)}let te=qe.length,ye=p+x;for(let re=0;re<z;re++){let xe=u?W(T[re],be[re],ye):T[re];M?(_.copy(w.normals[0]).multiplyScalar(xe.x),S.copy(w.binormals[0]).multiplyScalar(xe.y),b.copy(v[0]).add(_).add(S),ke(b.x,b.y,b.z)):ke(xe.x,xe.y,0)}for(let re=1;re<=h;re++)for(let xe=0;xe<z;xe++){let X=u?W(T[xe],be[xe],ye):T[xe];M?(_.copy(w.normals[re]).multiplyScalar(X.x),S.copy(w.binormals[re]).multiplyScalar(X.y),b.copy(v[re]).add(_).add(S),ke(b.x,b.y,b.z)):ke(X.x,X.y,f/h*re)}for(let re=g-1;re>=0;re--){let xe=re/g,X=d*Math.cos(xe*Math.PI/2),ce=p*Math.sin(xe*Math.PI/2)+x;for(let pe=0,Be=k.length;pe<Be;pe++){let Ne=W(k[pe],Z[pe],ce);ke(Ne.x,Ne.y,f+X)}for(let pe=0,Be=I.length;pe<Be;pe++){let Ne=I[pe];ue=ae[pe];for(let Le=0,Ze=Ne.length;Le<Ze;Le++){let lt=W(Ne[Le],ue[Le],ce);M?ke(lt.x,lt.y+v[h-1].y,v[h-1].x+X):ke(lt.x,lt.y,f+X)}}}Ae(),Fe();function Ae(){let re=s.length/3;if(u){let xe=0,X=z*xe;for(let ce=0;ce<te;ce++){let pe=qe[ce];yt(pe[2]+X,pe[1]+X,pe[0]+X)}xe=h+g*2,X=z*xe;for(let ce=0;ce<te;ce++){let pe=qe[ce];yt(pe[0]+X,pe[1]+X,pe[2]+X)}}else{for(let xe=0;xe<te;xe++){let X=qe[xe];yt(X[2],X[1],X[0])}for(let xe=0;xe<te;xe++){let X=qe[xe];yt(X[0]+z*h,X[1]+z*h,X[2]+z*h)}}n.addGroup(re,s.length/3-re,0)}function Fe(){let re=s.length/3,xe=0;Te(k,xe),xe+=k.length;for(let X=0,ce=I.length;X<ce;X++){let pe=I[X];Te(pe,xe),xe+=pe.length}n.addGroup(re,s.length/3-re,1)}function Te(re,xe){let X=re.length;for(;--X>=0;){let ce=X,pe=X-1;pe<0&&(pe=re.length-1);for(let Be=0,Ne=h+g*2;Be<Ne;Be++){let Le=z*Be,Ze=z*(Be+1),lt=xe+ce+Le,F=xe+pe+Le,Ft=xe+pe+Ze,ct=xe+ce+Ze;Ve(lt,F,Ft,ct)}}}function ke(re,xe,X){l.push(re),l.push(xe),l.push(X)}function yt(re,xe,X){Ke(re),Ke(xe),Ke(X);let ce=s.length/3,pe=y.generateTopUV(n,s,ce-3,ce-2,ce-1);rt(pe[0]),rt(pe[1]),rt(pe[2])}function Ve(re,xe,X,ce){Ke(re),Ke(xe),Ke(ce),Ke(xe),Ke(X),Ke(ce);let pe=s.length/3,Be=y.generateSideWallUV(n,s,pe-6,pe-3,pe-2,pe-1);rt(Be[0]),rt(Be[1]),rt(Be[3]),rt(Be[1]),rt(Be[2]),rt(Be[3])}function Ke(re){s.push(l[re*3+0]),s.push(l[re*3+1]),s.push(l[re*3+2])}function rt(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return zx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Jc[s.type]().fromJSON(s)),new i(n,e.options)}},kx={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ne(r,a),new ne(o,l),new ne(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[s*3],d=e[s*3+1],p=e[s*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ne(a,1-l),new ne(c,1-f),new ne(u,1-p),new ne(x,1-m)]:[new ne(o,1-l),new ne(h,1-f),new ne(d,1-p),new ne(g,1-m)]}};function zx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Xo=class i extends gr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var qo=class i extends gr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},qt=class i extends Mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=t/l,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let y=m*u-a;for(let v=0;v<c;v++){let M=v*f-r;p.push(M,-y,0),x.push(0,0,1),g.push(v/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let v=y+c*m,M=y+c*(m+1),w=y+1+c*(m+1),S=y+1+c*m;d.push(v,M,S),d.push(M,w,S)}this.setIndex(d),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},zi=class i extends Mt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=e,u=(t-e)/s,d=new L,p=new ne;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let m=r+g/n*a;d.x=f*Math.cos(m),d.y=f*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}f+=u}for(let x=0;x<s;x++){let g=x*(n+1);for(let m=0;m<n;m++){let y=m+g,v=y,M=y+n+1,w=y+n+2,S=y+1;o.push(v,M,S),o.push(M,w,S)}}this.setIndex(o),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Yo=class i extends Mt{constructor(e=new Si([new ne(0,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new at(s,3)),this.setAttribute("normal",new at(r,3)),this.setAttribute("uv",new at(a,2));function c(h){let f=s.length/3,u=h.extractPoints(t),d=u.shape,p=u.holes;Di.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let y=p[g];Di.isClockWise(y)===!0&&(p[g]=y.reverse())}let x=Di.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let y=p[g];d=d.concat(y)}for(let g=0,m=d.length;g<m;g++){let y=d[g];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let g=0,m=x.length;g<m;g++){let y=x[g],v=y[0]+f,M=y[1]+f,w=y[2]+f;n.push(v,M,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Hx(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function Hx(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var wi=class i extends Mt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new L,u=new L,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let y=[],v=m/n,M=a+v*o,w=e*Math.cos(M),S=Math.sqrt(e*e-w*w),_=0;m===0&&a===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){let C=b/t,T=s+C*r;f.x=-S*Math.cos(T),f.y=w,f.z=S*Math.sin(T),p.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),g.push(C+_,1-v),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){let v=h[m][y+1],M=h[m][y],w=h[m+1][y],S=h[m+1][y+1];(m!==0||a>0)&&d.push(v,M,S),(m!==n-1||l<Math.PI)&&d.push(M,w,S)}this.setIndex(d),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Zo=class i extends gr{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},yr=class i extends Mt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new L,d=new L,p=new L;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let m=0;m<=s;m++){let y=m/s*r;d.x=(e+t*Math.cos(g))*Math.cos(y),d.y=(e+t*Math.cos(g))*Math.sin(y),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(m/s),f.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,y=(s+1)*(x-1)+g-1,v=(s+1)*(x-1)+g,M=(s+1)*x+g;l.push(m,y,M),l.push(y,v,M)}this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var va=class i extends Mt{constructor(e=new zo(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,l=new L,c=new ne,h=new L,f=[],u=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new at(f,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(d,2));function x(){for(let v=0;v<t;v++)g(v);g(r===!1?t:0),y(),m()}function g(v){h=e.getPointAt(v/t,h);let M=a.normals[v],w=a.binormals[v];for(let S=0;S<=s;S++){let _=S/s*Math.PI*2,b=Math.sin(_),C=-Math.cos(_);l.x=C*M.x+b*w.x,l.y=C*M.y+b*w.y,l.z=C*M.z+b*w.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function m(){for(let v=1;v<=t;v++)for(let M=1;M<=s;M++){let w=(s+1)*(v-1)+(M-1),S=(s+1)*v+(M-1),_=(s+1)*v+M,b=(s+1)*(v-1)+M;p.push(w,S,b),p.push(S,_,b)}}function y(){for(let v=0;v<=t;v++)for(let M=0;M<=s;M++)c.x=v/t,c.y=M/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Jc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Er(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Tm(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Tm(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Nn(i){let e={};for(let t=0;t<i.length;t++){let n=Er(i[t]);for(let s in n)e[s]=n[s]}return e}function Tm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Gx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ed(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var Ts={clone:Er,merge:Nn},Vx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends Ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vx,this.fragmentShader=Wx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Er(e.uniforms),this.uniformsGroups=Gx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ie().setHex(s.value);break;case"v2":this.uniforms[n].value=new ne().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Tt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ot().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Je().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ma=class extends an{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Nt=class extends Ln{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bl,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zn=class extends Nt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ne(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ht(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return oi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){oi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ko=class extends Ln{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bl,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=lh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ba=class extends Ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=l0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qc=class extends Ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Fs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function bo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Xx(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Am(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function qx(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Hi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},eh=class extends Hi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_f,endingEnd:_f}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case xf:r=e,o=2*t-n;break;case yf:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xf:a=e,l=2*n-t;break;case yf:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),x=p*p,g=x*p,m=-u*g+2*u*x-u*p,y=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*p+1,v=(-1-d)*g+(1.5+d)*x+.5*p,M=d*g-d*x;for(let w=0;w!==o;++w)r[w]=m*a[h+w]+y*a[c+w]+v*a[l+w]+M*a[f+w];return r}},th=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},nh=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ih=class extends Hi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-t)/(s-t),x=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*p;return r}let u=o*2,d=e-1;for(let p=0;p!==o;++p){let x=a[c+p],g=a[l+p],m=d*u+p*2,y=f[m],v=f[m+1],M=e*u+p*2,w=h[M],S=h[M+1],_=Zx(n,t,y,w,s);r[p]=T0(_,x,v,S,g)}return r}};function T0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Yx(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Zx(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=T0(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Yx(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var qn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fs(t,this.TimeBufferType),this.values=Fs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Fs(e.times,Array),values:Fs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),bo(e.settings)&&(n.settings={inTangents:Fs(e.settings.inTangents,Array),outTangents:Fs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new nh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new th(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new eh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ih(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case cr:t=this.InterpolantFactoryMethodDiscrete;break;case hr:t=this.InterpolantFactoryMethodLinear;break;case Dc:t=this.InterpolantFactoryMethodSmooth;break;case gf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ye("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cr;case this.InterpolantFactoryMethodLinear:return hr;case this.InterpolantFactoryMethodSmooth:return Dc;case this.InterpolantFactoryMethodBezier:return gf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;bo(this.settings)&&(Rm(this.settings.inTangents,e),Rm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;bo(this.settings)&&(Cm(this.settings.inTangents,e),Cm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){tt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){tt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&L_(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){tt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Dc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let x=t[f+p];if(x!==t[u+p]||x!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,bo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Rm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Cm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=hr;var gs=class extends qn{constructor(e,t,n){super(e,t,n)}};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=cr;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}};$o.prototype.ValueTypeName="color";var _s=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}};_s.prototype.ValueTypeName="number";var sh=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)St.slerpFlat(r,0,a,c-o,a,c,l);return r}},xs=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new sh(this.times,this.values,this.getValueSize(),e)}};xs.prototype.ValueTypeName="quaternion";xs.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends qn{constructor(e,t,n){super(e,t,n)}};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=cr;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Gs=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}};Gs.prototype.ValueTypeName="vector";var Jo=class{constructor(e="",t=-1,n=[],s=o0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ti(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push($x(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(qn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=Xx(l);l=Am(l,1,h),c=Am(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new _s(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let f=h[1],u=s[f];u||(s[f]=u=[]),u.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Kx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return _s;case"vector":case"vector2":case"vector3":case"vector4":return Gs;case"color":return $o;case"quaternion":return xs;case"bool":case"boolean":return gs;case"string":return ys}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function $x(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Kx(i.type);if(i.times===void 0){let n=[],s=[];qx(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),bo(i.settings)&&(t.settings={inTangents:Fs(i.settings.inTangents,Float32Array),outTangents:Fs(i.settings.outTangents,Float32Array)}),t}var Ni={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Pm(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Pm(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Pm(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var rh=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},A0=new rh,Gi=class{constructor(e){this.manager=e!==void 0?e:A0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Gi.DEFAULT_MATERIAL_NAME="__DEFAULT";var cs={},wf=class extends Error{constructor(e,t){super(e),this.response=t}},Sa=class extends Gi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ni.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(cs[e]!==void 0){cs[e].push({onLoad:t,onProgress:n,onError:s});return}cs[e]=[],cs[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ye("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=cs[e],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=u?parseInt(u):0,p=d!==0,x=0,g=new ReadableStream({start(m){y();function y(){f.read().then(({done:v,value:M})=>{if(v)m.close();else{x+=M.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let S=0,_=h.length;S<_;S++){let b=h[S];b.onProgress&&b.onProgress(w)}m.enqueue(M),y()}},v=>{m.error(v)})}}});return new Response(g)}else throw new wf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Ni.add(`file:${e}`,c);let h=cs[e];delete cs[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=cs[e];if(h===void 0)throw this.manager.itemError(e),c;delete cs[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ta=new WeakMap,ah=class extends Gi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ni.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=ta.get(a);f===void 0&&(f=[],ta.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=la("img");function l(){h(),t&&t(this);let f=ta.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}ta.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),Ni.remove(`image:${e}`);let u=ta.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(f)}ta.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ni.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var jo=class extends Gi{constructor(e){super(e)}load(e,t,n,s){let r=new pn,a=new ah(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},vr=class extends Xt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Qo=class extends vr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},df=new Je,Im=new L,Lm=new L,wa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zs,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Im.setFromMatrixPosition(e.matrixWorld),t.position.copy(Im),Lm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){df.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(df,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===oa||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(df)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Pc=new L,Ic=new St,Li=new L,el=class extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Pc,Ic,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pc,Ic,Li.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Pc,Ic,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pc,Ic,Li.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Os=new L,Dm=new ne,Nm=new ne,fn=class extends el{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ur*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(So*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ur*2*Math.atan(Math.tan(So*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Os.x,Os.y).multiplyScalar(-e/Os.z),Os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Os.x,Os.y).multiplyScalar(-e/Os.z)}getViewSize(e,t){return this.getViewBounds(e,Dm,Nm),t.subVectors(Nm,Dm)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(So*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ef=class extends wa{constructor(){super(new fn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ur*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},tl=class extends vr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Ef}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Tf=class extends wa{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0}},vs=class extends vr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Tf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ms=class extends el{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Af=class extends wa{constructor(){super(new Ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vs=class extends vr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new Af}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var bs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var pf=new WeakMap,nl=class extends Gi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ye("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ye("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ni.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{pf.has(a)===!0?(s&&s(pf.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ni.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),pf.set(l,c),Ni.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ni.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var na=-90,ia=1,Ea=class extends Xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(na,ia,e,t);s.layers=this.layers,this.add(s);let r=new fn(na,ia,e,t);r.layers=this.layers,this.add(r);let a=new fn(na,ia,e,t);a.layers=this.layers,this.add(a);let o=new fn(na,ia,e,t);o.layers=this.layers,this.add(o);let l=new fn(na,ia,e,t);l.layers=this.layers,this.add(l);let c=new fn(na,ia,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===oa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},oh=class extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},il=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Jx.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Jx(){this._document.hidden===!1&&this.reset()}var td="\\[\\]\\.:\\/",jx=new RegExp("["+td+"]","g"),nd="[^"+td+"]",Qx="[^"+td.replace("\\.","")+"]",ey=/((?:WC+[\/:])*)/.source.replace("WC",nd),ty=/(WCOD+)?/.source.replace("WCOD",Qx),ny=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nd),iy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nd),sy=new RegExp("^"+ey+ty+ny+iy+"$"),ry=["material","materials","bones","map"],Lc=["__proto__","constructor","prototype"],Rf=class{constructor(e,t,n){let s=n||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},kt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(jx,"")}static parseTrackName(e){let t=sy.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ry.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(Lc.includes(n)||Lc.includes(t.objectIndex)||Lc.includes(s)||Lc.includes(r)){tt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){tt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=Rf;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xw=new Float32Array(1);var Um=new Je,sl=class{constructor(e,t,n=0,s=1/0){this.ray=new Fi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ua,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):tt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Um.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Um),this}intersectObject(e,t=!0,n=[]){return Cf(e,this,n,t),n.sort(Om),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Cf(e[s],this,n,t);return n.sort(Om),n}};function Om(i,e){return i.distance-e.distance}function Cf(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Cf(r[a],e,t,!0)}}var Vi=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ht(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(ht(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Pf=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var rl=class extends vi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function id(i,e,t,n){let s=ay(n);switch(t){case Hf:return i*e;case dh:return i*e/s.components*s.byteLength;case ph:return i*e/s.components*s.byteLength;case qs:return i*e*2/s.components*s.byteLength;case mh:return i*e*2/s.components*s.byteLength;case Gf:return i*e*3/s.components*s.byteLength;case li:return i*e*4/s.components*s.byteLength;case gh:return i*e*4/s.components*s.byteLength;case ml:case gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _l:case xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xh:case vh:return Math.max(i,16)*Math.max(e,8)/4;case _h:case yh:return Math.max(i,8)*Math.max(e,8)/2;case Mh:case bh:case wh:case Eh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sh:case yl:case Th:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ah:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Rh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ch:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ph:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ih:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Lh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Dh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Nh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Uh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Oh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Fh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Bh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case kh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case zh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Hh:case Gh:case Vh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Wh:case Xh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case vl:case qh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ay(i){switch(i){case Yn:case Ff:return{byteLength:1,components:1};case Ca:case Bf:case gn:return{byteLength:2,components:1};case uh:case fh:return{byteLength:2,components:4};case Ei:case hh:case Dn:return{byteLength:4,components:1};case kf:case zf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function K0(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ly(i){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){let x=u[d],g=u[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,u[d]=g)}u.length=d+1;for(let p=0,x=u.length;p<x;p++){let g=u[p];i.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var cy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hy=`#ifdef USE_ALPHAHASH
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
#endif`,uy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,py=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,my=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,gy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_y=`#ifdef USE_BATCHING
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
#endif`,xy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,My=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,by=`#ifdef USE_IRIDESCENCE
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
#endif`,Sy=`#ifdef USE_BUMPMAP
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
#endif`,wy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ey=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ty=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ay=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ry=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Py=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Iy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ly=`#define PI 3.141592653589793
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
} // validated`,Dy=`vec3 transformedNormal = objectNormal;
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
#endif`,Ny=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Uy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Oy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,By="gl_FragColor = linearToOutputTexel( gl_FragColor );",ky=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zy=`#ifdef USE_ENVMAP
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
#endif`,Hy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Gy=`#ifdef USE_ENVMAP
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
#endif`,Vy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wy=`#ifdef USE_ENVMAP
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
#endif`,Xy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ky=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,$y=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qy=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,ev=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,tv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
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
#endif`,av=`uniform sampler2D dfgLUT;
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,ov=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,cv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hv=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,uv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_v=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xv=`#if defined( USE_POINTS_UV )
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
#endif`,yv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bv=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wv=`#ifdef USE_MORPHTARGETS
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
#endif`,Ev=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Av=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Iv=`#ifdef USE_NORMALMAP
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
#endif`,Lv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Uv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ov=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Xv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yv=`float getShadowMask() {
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
}`,Zv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kv=`#ifdef USE_SKINNING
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
#endif`,$v=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jv=`#ifdef USE_SKINNING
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
#endif`,jv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,n1=`#ifdef USE_TRANSMISSION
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
#endif`,i1=`#ifdef USE_TRANSMISSION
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
#endif`,s1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,r1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,a1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,o1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,l1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,c1=`uniform sampler2D t2D;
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
}`,h1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p1=`#include <common>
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
}`,m1=`#if DEPTH_PACKING == 3200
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
}`,g1=`#define DISTANCE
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
}`,_1=`#define DISTANCE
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
}`,x1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,y1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v1=`uniform float scale;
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
}`,M1=`uniform vec3 diffuse;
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
}`,b1=`#include <common>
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
}`,S1=`uniform vec3 diffuse;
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
}`,w1=`#define LAMBERT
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
}`,E1=`#define LAMBERT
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
}`,T1=`#define MATCAP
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
}`,A1=`#define MATCAP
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
}`,R1=`#define NORMAL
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
}`,C1=`#define NORMAL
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
}`,P1=`#define PHONG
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
}`,I1=`#define PHONG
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
}`,L1=`#define STANDARD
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
}`,D1=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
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
}`,N1=`#define TOON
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
}`,U1=`#define TOON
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
}`,O1=`uniform float size;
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
}`,F1=`uniform vec3 diffuse;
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
}`,B1=`#include <common>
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
}`,k1=`uniform vec3 color;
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
}`,z1=`uniform float rotation;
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
}`,H1=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:cy,alphahash_pars_fragment:hy,alphamap_fragment:uy,alphamap_pars_fragment:fy,alphatest_fragment:dy,alphatest_pars_fragment:py,aomap_fragment:my,aomap_pars_fragment:gy,batching_pars_vertex:_y,batching_vertex:xy,begin_vertex:yy,beginnormal_vertex:vy,bsdfs:My,iridescence_fragment:by,bumpmap_pars_fragment:Sy,clipping_planes_fragment:wy,clipping_planes_pars_fragment:Ey,clipping_planes_pars_vertex:Ty,clipping_planes_vertex:Ay,color_fragment:Ry,color_pars_fragment:Cy,color_pars_vertex:Py,color_vertex:Iy,common:Ly,defaultnormal_vertex:Dy,displacementmap_pars_vertex:Ny,displacementmap_vertex:Uy,emissivemap_fragment:Oy,emissivemap_pars_fragment:Fy,colorspace_fragment:By,colorspace_pars_fragment:ky,envmap_fragment:zy,envmap_common_pars_fragment:Hy,envmap_pars_fragment:Gy,envmap_pars_vertex:Vy,envmap_physical_pars_fragment:ev,envmap_vertex:Wy,fog_vertex:Xy,fog_pars_vertex:qy,fog_fragment:Yy,fog_pars_fragment:Zy,gradientmap_pars_fragment:Ky,lightmap_pars_fragment:$y,lights_lambert_fragment:Jy,lights_lambert_pars_fragment:jy,lights_pars_begin:Qy,lights_toon_fragment:tv,lights_toon_pars_fragment:nv,lights_phong_fragment:iv,lights_phong_pars_fragment:sv,lights_physical_fragment:rv,lights_physical_pars_fragment:av,lights_fragment_begin:ov,lights_fragment_maps:lv,lights_fragment_end:cv,lightprobes_pars_fragment:hv,logdepthbuf_fragment:uv,logdepthbuf_pars_fragment:fv,logdepthbuf_pars_vertex:dv,logdepthbuf_vertex:pv,map_fragment:mv,map_pars_fragment:gv,map_particle_fragment:_v,map_particle_pars_fragment:xv,metalnessmap_fragment:yv,metalnessmap_pars_fragment:vv,morphinstance_vertex:Mv,morphcolor_vertex:bv,morphnormal_vertex:Sv,morphtarget_pars_vertex:wv,morphtarget_vertex:Ev,normal_fragment_begin:Tv,normal_fragment_maps:Av,normal_pars_fragment:Rv,normal_pars_vertex:Cv,normal_vertex:Pv,normalmap_pars_fragment:Iv,clearcoat_normal_fragment_begin:Lv,clearcoat_normal_fragment_maps:Dv,clearcoat_pars_fragment:Nv,iridescence_pars_fragment:Uv,opaque_fragment:Ov,packing:Fv,premultiplied_alpha_fragment:Bv,project_vertex:kv,dithering_fragment:zv,dithering_pars_fragment:Hv,roughnessmap_fragment:Gv,roughnessmap_pars_fragment:Vv,shadowmap_pars_fragment:Wv,shadowmap_pars_vertex:Xv,shadowmap_vertex:qv,shadowmask_pars_fragment:Yv,skinbase_vertex:Zv,skinning_pars_vertex:Kv,skinning_vertex:$v,skinnormal_vertex:Jv,specularmap_fragment:jv,specularmap_pars_fragment:Qv,tonemapping_fragment:e1,tonemapping_pars_fragment:t1,transmission_fragment:n1,transmission_pars_fragment:i1,uv_pars_fragment:s1,uv_pars_vertex:r1,uv_vertex:a1,worldpos_vertex:o1,background_vert:l1,background_frag:c1,backgroundCube_vert:h1,backgroundCube_frag:u1,cube_vert:f1,cube_frag:d1,depth_vert:p1,depth_frag:m1,distance_vert:g1,distance_frag:_1,equirect_vert:x1,equirect_frag:y1,linedashed_vert:v1,linedashed_frag:M1,meshbasic_vert:b1,meshbasic_frag:S1,meshlambert_vert:w1,meshlambert_frag:E1,meshmatcap_vert:T1,meshmatcap_frag:A1,meshnormal_vert:R1,meshnormal_frag:C1,meshphong_vert:P1,meshphong_frag:I1,meshphysical_vert:L1,meshphysical_frag:D1,meshtoon_vert:N1,meshtoon_frag:U1,points_vert:O1,points_frag:F1,shadow_vert:B1,shadow_frag:k1,sprite_vert:z1,sprite_frag:H1},Tl=class extends tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new No(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xn(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:Er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:Ss});r.uniforms.tEquirect.value=t;let a=new We(s,r),o=t.minFilter;return t.minFilter===Yi&&(t.minFilter=dn),new Ea(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},$h=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ea(1,10,null),this._boxMesh=new We(new Xn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ws||e.mapping===Xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=C0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=R0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=C0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=R0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Jh(i,e,t){return new Tl(i,{minFilter:Yi,generateMipmaps:e,type:gn,colorSpace:Bn,depthBuffer:t})}function Da(i,e,t){return new an({name:i,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:t,side:mn,blending:Ss,depthTest:!1,depthWrite:!1})}function R0(i){return Da(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function C0(i){return Da(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var G1=256,P0=256,V1=512,ad=class{constructor(e){this._cubeMapGenerator=new $h(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Sl(6/r),16),G1),o=Math.min(2*a,P0),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Jh(a,!1,!1),n.texture.minFilter=dn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=W1());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ws||e.mapping===Xs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Sl(s),P0),V1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Jh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function W1(){return Da("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var De={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},$i={basic:{uniforms:Nn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Nn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Nn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Nn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Nn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Ie(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Nn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Nn([De.points,De.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Nn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Nn([De.common,De.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Nn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Nn([De.sprite,De.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:Nn([De.common,De.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:Nn([De.lights,De.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};$i.physical={uniforms:Nn([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var Zh={r:0,b:0,g:0},X1=new Je,$0=new ot;$0.set(-1,0,0,0,1,0,0,0,1);function q1(i,e,t,n,s,r){let a=new Ie(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,p=null;function x(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let _=S.mapping;(_===ws||_===Xs||_===fl||_===dl)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(w):S=e.get(S)}return S}function g(w){let S=w.background,_=d.get(w);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(w,_));let b=w.backgroundBlurriness;if(_.texture!==S||_.version!==S.pmremVersion||_.blurriness!==b){let C=S.image;if(!(C&&(S.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new ad(i)),_.renderTarget=p.fromTexture(S,b,_.renderTarget),_.texture!==S&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),S.addEventListener("dispose",_.onTextureDispose),_.texture=S),_.version=S.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function m(w){let S=!1,_=x(w);_===null?v(a,o):_&&_.isColor&&(v(_,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(w,S){let _=x(S);_&&_.isCubeTexture?(c===void 0&&(c=new We(new Xn(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:Er($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,C,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(X1.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply($0),c.material.toneMapped=ft.getTransfer(_.colorSpace)!==At,(h!==_||f!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new We(new qt(2,2),new an({name:"BackgroundMaterial",uniforms:Er($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ft.getTransfer(_.colorSpace)!==At,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function v(w,S){w.getRGB(Zh,ed(i)),t.buffers.color.setClear(Zh.r,Zh.g,Zh.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,S=1){a.set(w),o=S,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,v(a,o)},render:m,addToRenderList:y,dispose:M}}function Y1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(I,O,D,U,k){let W=!1,z=f(I,U,D,O);r!==z&&(r=z,c(r.object)),W=d(I,U,D,k),W&&p(I,U,D,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,M(I,O,D,U),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function f(I,O,D,U){let k=U.wireframe===!0,W=n[O.id];W===void 0&&(W={},n[O.id]=W);let z=I.isInstancedMesh===!0?I.id:0,J=W[z];J===void 0&&(J={},W[z]=J);let Z=J[D.id];Z===void 0&&(Z={},J[D.id]=Z);let ae=Z[k];return ae===void 0&&(ae=u(l()),Z[k]=ae),ae}function u(I){let O=[],D=[],U=[];for(let k=0;k<t;k++)O[k]=0,D[k]=0,U[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:D,attributeDivisors:U,object:I,attributes:{},index:null}}function d(I,O,D,U){let k=r.attributes,W=O.attributes,z=0,J=D.getAttributes();for(let Z in J)if(J[Z].location>=0){let ue=k[Z],be=W[Z];if(be===void 0&&(Z==="instanceMatrix"&&I.instanceMatrix&&(be=I.instanceMatrix),Z==="instanceColor"&&I.instanceColor&&(be=I.instanceColor)),ue===void 0||ue.attribute!==be||be&&ue.data!==be.data)return!0;z++}return r.attributesNum!==z||r.index!==U}function p(I,O,D,U){let k={},W=O.attributes,z=0,J=D.getAttributes();for(let Z in J)if(J[Z].location>=0){let ue=W[Z];ue===void 0&&(Z==="instanceMatrix"&&I.instanceMatrix&&(ue=I.instanceMatrix),Z==="instanceColor"&&I.instanceColor&&(ue=I.instanceColor));let be={};be.attribute=ue,ue&&ue.data&&(be.data=ue.data),k[Z]=be,z++}r.attributes=k,r.attributesNum=z,r.index=U}function x(){let I=r.newAttributes;for(let O=0,D=I.length;O<D;O++)I[O]=0}function g(I){m(I,0)}function m(I,O){let D=r.newAttributes,U=r.enabledAttributes,k=r.attributeDivisors;D[I]=1,U[I]===0&&(i.enableVertexAttribArray(I),U[I]=1),k[I]!==O&&(i.vertexAttribDivisor(I,O),k[I]=O)}function y(){let I=r.newAttributes,O=r.enabledAttributes;for(let D=0,U=O.length;D<U;D++)O[D]!==I[D]&&(i.disableVertexAttribArray(D),O[D]=0)}function v(I,O,D,U,k,W,z){z===!0?i.vertexAttribIPointer(I,O,D,k,W):i.vertexAttribPointer(I,O,D,U,k,W)}function M(I,O,D,U){x();let k=U.attributes,W=D.getAttributes(),z=O.defaultAttributeValues;for(let J in W){let Z=W[J];if(Z.location>=0){let ae=k[J];if(ae===void 0&&(J==="instanceMatrix"&&I.instanceMatrix&&(ae=I.instanceMatrix),J==="instanceColor"&&I.instanceColor&&(ae=I.instanceColor)),ae!==void 0){let ue=ae.normalized,be=ae.itemSize,qe=e.get(ae);if(qe===void 0)continue;let te=qe.buffer,ye=qe.type,Ae=qe.bytesPerElement,Fe=ye===i.INT||ye===i.UNSIGNED_INT||ae.gpuType===hh;if(ae.isInterleavedBufferAttribute){let Te=ae.data,ke=Te.isInterleavedBuffer===!0?Te.stride:Te.itemSize,yt=ae.offset;if(Te.isInstancedInterleavedBuffer||Te.isInstancedBufferAttribute){for(let Ve=0;Ve<Z.locationSize;Ve++)m(Z.location+Ve,Te.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let Ve=0;Ve<Z.locationSize;Ve++)g(Z.location+Ve);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Ve=0;Ve<Z.locationSize;Ve++)v(Z.location+Ve,be/Z.locationSize,ye,ue,ke*Ae,(yt+be/Z.locationSize*Ve)*Ae,Fe)}else{if(ae.isInstancedBufferAttribute){for(let Te=0;Te<Z.locationSize;Te++)m(Z.location+Te,ae.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Te=0;Te<Z.locationSize;Te++)g(Z.location+Te);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Te=0;Te<Z.locationSize;Te++)v(Z.location+Te,be/Z.locationSize,ye,ue,be*Ae,be/Z.locationSize*Te*Ae,Fe)}}else if(z!==void 0){let ue=z[J];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv(Z.location,ue);break;case 3:i.vertexAttrib3fv(Z.location,ue);break;case 4:i.vertexAttrib4fv(Z.location,ue);break;default:i.vertexAttrib1fv(Z.location,ue)}}}}y()}function w(){C();for(let I in n){let O=n[I];for(let D in O){let U=O[D];for(let k in U){let W=U[k];for(let z in W)h(W[z].object),delete W[z];delete U[k]}}delete n[I]}}function S(I){if(n[I.id]===void 0)return;let O=n[I.id];for(let D in O){let U=O[D];for(let k in U){let W=U[k];for(let z in W)h(W[z].object),delete W[z];delete U[k]}}delete n[I.id]}function _(I){for(let O in n){let D=n[O];for(let U in D){let k=D[U];if(k[I.id]===void 0)continue;let W=k[I.id];for(let z in W)h(W[z].object),delete W[z];delete k[I.id]}}}function b(I){for(let O in n){let D=n[O],U=I.isInstancedMesh===!0?I.id:0,k=D[U];if(k!==void 0){for(let W in k){let z=k[W];for(let J in z)h(z[J].object),delete z[J];delete k[W]}delete D[U],Object.keys(D).length===0&&delete n[O]}}}function C(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function Z1(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function K1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==li&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let b=_===gn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Yn&&_!==Dn&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ye("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:M,maxSamples:w,samples:S}}function $1(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Fn,o=new ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let y=r?0:n,v=y*4,M=m.clippingState||null;l.value=M,M=h(p,u,v,d);for(let w=0;w!==v;++w)M[w]=t[w];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,p){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,M=d;v!==x;++v,M+=4)a.copy(f[v]).applyMatrix4(y,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var I0=256,J1=3,j1=20,J0=256,j0=16,Q1=3,eM=new L,tM=new Ie,La=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new $h(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=eM}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(tM));let g=new Ea(n,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(I0,Sl(e))}_fromTexture(e,t){e.mapping===ws||e.mapping===Xs?this._setSize(e.image.length===0?I0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Jh(e,!1,!1),n=Math.log2(e)-J1;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Jh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=nM(),this._integrationMaterial=iM());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/j0);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Q1)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(J0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=sM());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function nM(){return Da("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${J0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function iM(){return Da("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:j0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function sM(){return Da("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${j1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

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

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function rM(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===fl||d===dl)if(e.has(u)){let p=e.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new Tl(p.height);return x.fromEquirectangularTexture(i,u),e.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===fl||d===dl,x=d===ws||d===Xs;if(p||x){let g=t.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new La(i)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let y=u.image;return p&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new La(i)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,d){return d===fl?u.mapping=ws:d===dl&&(u.mapping=Xs),u}function l(u){let d=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function aM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&oi("WebGLRenderer: "+n+" extension not supported."),s}}}function oM(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)e.update(x[g],i.ARRAY_BUFFER)}function f(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let y=x!==null?x.count:g.count-1,v=g.count>=65535?ma:pa,M=new v(Math.ceil(y/3)*6,1),w=M.array;if(x!==null){let _=x.array;m=x.version;for(let b=0,C=0;b<y;b+=3){let T=_[b+0],I=_[b+1],O=_[b+2];w[C++]=T,w[C++]=I,w[C++]=I,w[C++]=O,w[C++]=O,w[C++]=T}}else{m=g.version;for(let _=0,b=0;_<y;_+=3){let C=_+0,T=_+1,I=_+2;w[b++]=C,w[b++]=T,w[b++]=T,w[b++]=I,w[b++]=I,w[b++]=C}}M.version=m;let S=r.get(p);S&&e.remove(S),r.set(p,M)}function u(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function lM(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),t.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let x=0;for(let g=0;g<d;g++)x+=u[g];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function cM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:tt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function hM(i,e,t){let n=new WeakMap,s=new Tt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let C=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let M=o.attributes.position.count*v,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let S=new Float32Array(M*w*4*f),_=new Co(S,M,w,f);_.type=Dn,_.needsUpdate=!0;let b=v*4;for(let T=0;T<f;T++){let I=g[T],O=m[T],D=y[T],U=M*w*4*T;for(let k=0;k<I.count;k++){let W=k*b;d===!0&&(s.fromBufferAttribute(I,k),S[U+W+0]=s.x,S[U+W+1]=s.y,S[U+W+2]=s.z,S[U+W+3]=0),p===!0&&(s.fromBufferAttribute(O,k),S[U+W+4]=s.x,S[U+W+5]=s.y,S[U+W+6]=s.z,S[U+W+7]=0),x===!0&&(s.fromBufferAttribute(D,k),S[U+W+8]=s.x,S[U+W+9]=s.y,S[U+W+10]=s.z,S[U+W+11]=D.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new ne(M,w)},n.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function uM(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var fM={[al]:"LINEAR_TONE_MAPPING",[ol]:"REINHARD_TONE_MAPPING",[ll]:"CINEON_TONE_MAPPING",[Sr]:"ACES_FILMIC_TONE_MAPPING",[hl]:"AGX_TONE_MAPPING",[ul]:"NEUTRAL_TONE_MAPPING",[cl]:"CUSTOM_TONE_MAPPING"};function dM(i,e,t,n,s,r){let a=new tn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Mt;h.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new at([0,2,0,0,2,0],2));let f=new Ma({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new We(h,f),d=new Ms(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,y=null,v=[],M=!1,w=performance.now();this.setSize=function(S,_){a.setSize(S,_),o!==null&&o.setSize(S,_),l!==null&&l.setSize(S,_);for(let b=0;b<v.length;b++){let C=v[b];C.setSize&&C.setSize(S,_)}},this.setEffects=function(S){v=S,M=v.length>0&&v[0].isRenderPass===!0;let _=a.width,b=a.height;v.length>0&&o===null&&(o=new tn(_,b,{type:gn,depthBuffer:!1,stencilBuffer:!1}),l=new tn(_,b,{type:gn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&v.some(T=>T.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new fs(_,b),r===!0&&(c.format=Zi,c.type=wr)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let T=0;T<v.length;T++){let I=v[T];I.setSize&&I.setSize(_,b),C&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(S,_){if(g||S.toneMapping===qi&&v.length===0)return!1;if(y=_,_!==null){let b=_.width,C=_.height;(a.width!==b||a.height!==C)&&this.setSize(b,C)}return M===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=qi,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=m,g=!0;let _=performance.now(),b=(_-w)/1e3;w=_;let C=a,T=o;for(let I=0;I<v.length;I++){let O=v[I];O.enabled!==!1&&(O.render(S,T,C,b),O.needsSwap!==!1&&(C=T,T=T===o?l:o))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,f.defines={},ft.getTransfer(p)===At&&(f.defines.SRGB_TRANSFER="");let I=fM[x];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,S.setRenderTarget(y),S.render(u,d),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Q0=new pn,eg=new fs(1,1),tg=new Uo(1),ng=new Co,ig=new Wc,sg=new No,L0=[],D0=[],N0=new Float32Array(16),U0=new Float32Array(9),O0=new Float32Array(4);function Na(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=L0[s];if(r===void 0&&(r=new Float32Array(s),L0[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function _n(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function xn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Qh(i,e){let t=D0[e];t===void 0&&(t=new Int32Array(e),D0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function pM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function mM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2fv(this.addr,e),xn(t,e)}}function gM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_n(t,e))return;i.uniform3fv(this.addr,e),xn(t,e)}}function _M(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4fv(this.addr,e),xn(t,e)}}function xM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(_n(t,n))return;O0.set(n),i.uniformMatrix2fv(this.addr,!1,O0),xn(t,n)}}function yM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(_n(t,n))return;U0.set(n),i.uniformMatrix3fv(this.addr,!1,U0),xn(t,n)}}function vM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(_n(t,n))return;N0.set(n),i.uniformMatrix4fv(this.addr,!1,N0),xn(t,n)}}function MM(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function bM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2iv(this.addr,e),xn(t,e)}}function SM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;i.uniform3iv(this.addr,e),xn(t,e)}}function wM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4iv(this.addr,e),xn(t,e)}}function EM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function TM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2uiv(this.addr,e),xn(t,e)}}function AM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;i.uniform3uiv(this.addr,e),xn(t,e)}}function RM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4uiv(this.addr,e),xn(t,e)}}function eu(i){return i.version===0&&(i.compareFunction=Yf,i.needsUpdate=!0),i}function CM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=eu(eg):r=Q0,t.setTexture2D(e||r,s)}function PM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ig,s)}function IM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=eu(tg):r=sg,t.setTextureCube(e||r,s)}function LM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ng,s)}function DM(i){switch(i){case 5126:return pM;case 35664:return mM;case 35665:return gM;case 35666:return _M;case 35674:return xM;case 35675:return yM;case 35676:return vM;case 5124:case 35670:return MM;case 35667:case 35671:return bM;case 35668:case 35672:return SM;case 35669:case 35673:return wM;case 5125:return EM;case 36294:return TM;case 36295:return AM;case 36296:return RM;case 35678:case 36198:case 36298:case 36306:case 35682:return CM;case 35679:case 36299:case 36307:return PM;case 35680:case 36300:case 36308:case 36293:return IM;case 36289:case 36303:case 36311:case 36292:return LM}}function NM(i,e){i.uniform1fv(this.addr,e)}function UM(i,e){let t=Na(e,this.size,2);i.uniform2fv(this.addr,t)}function OM(i,e){let t=Na(e,this.size,3);i.uniform3fv(this.addr,t)}function FM(i,e){let t=Na(e,this.size,4);i.uniform4fv(this.addr,t)}function BM(i,e){let t=Na(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function kM(i,e){let t=Na(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function zM(i,e){let t=Na(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function HM(i,e){i.uniform1iv(this.addr,e)}function GM(i,e){i.uniform2iv(this.addr,e)}function VM(i,e){i.uniform3iv(this.addr,e)}function WM(i,e){i.uniform4iv(this.addr,e)}function XM(i,e){i.uniform1uiv(this.addr,e)}function qM(i,e){i.uniform2uiv(this.addr,e)}function YM(i,e){i.uniform3uiv(this.addr,e)}function ZM(i,e){i.uniform4uiv(this.addr,e)}function KM(i,e,t){let n=this.cache,s=e.length,r=Qh(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=eu(eg):a=Q0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function $M(i,e,t){let n=this.cache,s=e.length,r=Qh(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ig,r[a])}function JM(i,e,t){let n=this.cache,s=e.length,r=Qh(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=eu(tg):a=sg;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function jM(i,e,t){let n=this.cache,s=e.length,r=Qh(t,s);_n(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ng,r[a])}function QM(i){switch(i){case 5126:return NM;case 35664:return UM;case 35665:return OM;case 35666:return FM;case 35674:return BM;case 35675:return kM;case 35676:return zM;case 5124:case 35670:return HM;case 35667:case 35671:return GM;case 35668:case 35672:return VM;case 35669:case 35673:return WM;case 5125:return XM;case 36294:return qM;case 36295:return YM;case 36296:return ZM;case 35678:case 36198:case 36298:case 36306:case 35682:return KM;case 35679:case 36299:case 36307:return $M;case 35680:case 36300:case 36308:case 36293:return JM;case 36289:case 36303:case 36311:case 36292:return jM}}var od=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=DM(t.type)}},ld=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=QM(t.type)}},cd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},sd=/(\w+)(\])?(\[|\.)?/g;function F0(i,e){i.seq.push(e),i.map[e.id]=e}function eb(i,e,t){let n=i.name,s=n.length;for(sd.lastIndex=0;;){let r=sd.exec(n),a=sd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){F0(t,c===void 0?new od(o,i,e):new ld(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new cd(o),F0(t,f)),t=f}}}var Ia=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);eb(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function B0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var tb=37297,nb=0;function ib(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var k0=new ot;function sb(i){ft._getMatrix(k0,ft.workingColorSpace,i);let e=`mat3( ${k0.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case Ao:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function z0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ib(i.getShaderSource(e),o)}else return r}function rb(i,e){let t=sb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ab={[al]:"Linear",[ol]:"Reinhard",[ll]:"Cineon",[Sr]:"ACESFilmic",[hl]:"AgX",[ul]:"Neutral",[cl]:"Custom"};function ob(i,e){let t=ab[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Kh=new L;function lb(){ft.getLuminanceCoefficients(Kh);let i=Kh.x.toFixed(4),e=Kh.y.toFixed(4),t=Kh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(El).join(`
`)}function hb(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ub(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function El(i){return i!==""}function H0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function G0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var fb=/^[ \t]*#include +<([\w\d./]+)>/gm;function hd(i){return i.replace(fb,db)}function db(i,e){let t=dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return hd(t)}var pb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function V0(i){return i.replace(pb,mb)}function mb(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function W0(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var gb={[Mr]:"SHADOWMAP_TYPE_PCF",[Ta]:"SHADOWMAP_TYPE_VSM"};function _b(i){return gb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var xb={[Xs]:"ENVMAP_MODE_REFRACTION"};function yb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":xb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var vb={[lh]:"ENVMAP_BLENDING_MULTIPLY",[s0]:"ENVMAP_BLENDING_MIX",[r0]:"ENVMAP_BLENDING_ADD"};function Mb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":vb[i.combine]||"ENVMAP_BLENDING_NONE"}function bb(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=_b(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=yb(t),f=Mb(t),u=cb(t),d=hb(r),p=s.createProgram(),x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(El).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(El).join(`
`),g.length>0&&(g+=`
`)):(x=[W0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(El).join(`
`),g=[W0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qi?"#define TONE_MAPPING":"",t.toneMapping!==qi?dt.tonemapping_pars_fragment:"",t.toneMapping!==qi?ob("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,rb("linearToOutputTexel",t.outputColorSpace),lb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(El).join(`
`)),a=hd(a),a=H0(a,t),a=G0(a,t),o=hd(o),o=H0(o,t),o=G0(o,t),a=V0(a),o=V0(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Kf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+x+a,v=m+g+o,M=B0(s,s.VERTEX_SHADER,y),w=B0(s,s.FRAGMENT_SHADER,v);s.attachShader(p,M),s.attachShader(p,w),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(T){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(w)||"",U=I.trim(),k=O.trim(),W=D.trim(),z=!0,J=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,w);else{let Z=z0(s,M,"vertex"),ae=z0(s,w,"fragment");tt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+U+`
`+Z+`
`+ae)}else U!==""?Ye("WebGLProgram: Program Info Log:",U):(k===""||W==="")&&(J=!1);J&&(T.diagnostics={runnable:z,programLog:U,vertexShader:{log:k,prefix:x},fragmentShader:{log:W,prefix:g}})}s.deleteShader(M),s.deleteShader(w),_=new Ia(s,p),b=ub(s,p)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,tb)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=nb++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=w,this}var Sb=0,ud=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fd(e),t.set(e,n)),n}},fd=class{constructor(e){this.id=Sb++,this.code=e,this.usedTimes=0}};function wb(i){return i===qs||i===yl||i===vl}function Eb(i,e,t,n,s,r){let a=new ua,o=new ud,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,b,C,T,I,O){let D=T.fog,U=I.geometry,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=e.get(_.envMap||k,W),J=u[_.type],Z=n.precision;_.precision!==null&&(Z=n.getMaxPrecision(_.precision),Z!==_.precision&&Ye("WebGLProgram.getParameters:",_.precision,"not supported, using",Z,"instead."));let ae=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ue=ae!==void 0?ae.length:0,be=0;U.morphAttributes.position!==void 0&&(be=1),U.morphAttributes.normal!==void 0&&(be=2),U.morphAttributes.color!==void 0&&(be=3);let qe,te,ye,Ae;if(J){let me=$i[J];qe=me.vertexShader,te=me.fragmentShader}else{qe=_.vertexShader,te=_.fragmentShader;let me=o.getVertexShaderStage(_),$e=o.getFragmentShaderStage(_);o.update(_,me,$e),ye=me.id,Ae=$e.id}let Fe=i.getRenderTarget(),Te=i.state.buffers.depth.getReversed(),ke=I.isInstancedMesh===!0,yt=I.isBatchedMesh===!0,Ve=!!_.map,Ke=!!_.matcap,rt=!!z,re=rt&&z.isPMREMTexture===!0,xe=!!_.aoMap,X=!!_.lightMap,ce=!!_.bumpMap&&_.wireframe===!1,pe=!!_.normalMap,Be=!!_.displacementMap,Ne=!!_.emissiveMap,Le=!!_.metalnessMap,Ze=!!_.roughnessMap,lt=_.anisotropy>0,F=_.clearcoat>0,Ft=_.diffuseRoughness>0,ct=_.dispersion>0,ut=_.retroreflectivity>0,ve=_.iridescence>0,Ot=_.sheen>0,Qe=_.transmission>0,nt=lt&&!!_.anisotropyMap,P=F&&!!_.clearcoatMap,E=F&&!!_.clearcoatNormalMap,G=F&&!!_.clearcoatRoughnessMap,fe=Ft&&!!_.diffuseRoughnessMap,oe=ve&&!!_.iridescenceMap,Se=ve&&!!_.iridescenceThicknessMap,Me=Ot&&!!_.sheenColorMap,ie=Ot&&!!_.sheenRoughnessMap,se=!!_.specularMap,we=!!_.specularColorMap,Oe=!!_.specularIntensityMap,N=Qe&&!!_.transmissionMap,ee=Qe&&!!_.thicknessMap,de=!!_.gradientMap,H=!!_.alphaMap,$=_.alphaTest>0,he=!!_.alphaHash,Ee=!!_.extensions,Q=qi;_.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(Q=i.toneMapping);let ze=re?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,ge={shaderID:J,shaderType:_.type,shaderName:_.name,vertexShader:qe,fragmentShader:te,defines:_.defines,customVertexShaderID:ye,customFragmentShaderID:Ae,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Z,batching:yt,batchingColor:yt&&I._colorsTexture!==null,instancing:ke,instancingColor:ke&&I.instanceColor!==null,instancingMorph:ke&&I.morphTexture!==null,outputColorSpace:Fe===null?i.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ve,matcap:Ke,envMap:rt,envMapMode:rt&&z.mapping,envMapPMREM:re,envMapMaxLod:re?ze.length-1:null,envMapSize:re?ze[0].width:null,aoMap:xe,lightMap:X,bumpMap:ce,normalMap:pe,displacementMap:Be,emissiveMap:Ne,normalMapObjectSpace:pe&&_.normalMapType===c0,normalMapTangentSpace:pe&&_.normalMapType===bl,packedNormalMap:pe&&_.normalMapType===bl&&wb(_.normalMap.format),metalnessMap:Le,roughnessMap:Ze,anisotropy:lt,anisotropyMap:nt,clearcoat:F,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:G,diffuseRoughness:Ft,diffuseRoughnessMap:fe,dispersion:ct,retroreflection:ut,iridescence:ve,iridescenceMap:oe,iridescenceThicknessMap:Se,sheen:Ot,sheenColorMap:Me,sheenRoughnessMap:ie,specularMap:se,specularColorMap:we,specularIntensityMap:Oe,transmission:Qe,transmissionMap:N,thicknessMap:ee,gradientMap:de,opaque:_.transparent===!1&&_.blending===Aa&&_.alphaToCoverage===!1,alphaMap:H,alphaTest:$,alphaHash:he,combine:_.combine,mapUv:Ve&&d(_.map.channel),aoMapUv:xe&&d(_.aoMap.channel),lightMapUv:X&&d(_.lightMap.channel),bumpMapUv:ce&&d(_.bumpMap.channel),normalMapUv:pe&&d(_.normalMap.channel),displacementMapUv:Be&&d(_.displacementMap.channel),emissiveMapUv:Ne&&d(_.emissiveMap.channel),metalnessMapUv:Le&&d(_.metalnessMap.channel),roughnessMapUv:Ze&&d(_.roughnessMap.channel),anisotropyMapUv:nt&&d(_.anisotropyMap.channel),clearcoatMapUv:P&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:ie&&d(_.sheenRoughnessMap.channel),specularMapUv:se&&d(_.specularMap.channel),specularColorMapUv:we&&d(_.specularColorMap.channel),specularIntensityMapUv:Oe&&d(_.specularIntensityMap.channel),transmissionMapUv:N&&d(_.transmissionMap.channel),thicknessMapUv:ee&&d(_.thicknessMap.channel),alphaMapUv:H&&d(_.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(pe||lt),vertexNormals:!!U.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!U.attributes.uv&&(Ve||H),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||U.attributes.normal===void 0&&pe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Te,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:be,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(me=>me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Q,decodeVideoTexture:Ve&&_.map.isVideoTexture===!0&&ft.getTransfer(_.map.colorSpace)===At,decodeVideoTextureEmissive:Ne&&_.emissiveMap.isVideoTexture===!0&&ft.getTransfer(_.emissiveMap.colorSpace)===At,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===jt,flipSided:_.side===mn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ee&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&_.extensions.multiDraw===!0||yt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ge.vertexUv1s=l.has(1),ge.vertexUv2s=l.has(2),ge.vertexUv3s=l.has(3),l.clear(),ge}function x(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)b.push(C),b.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(g(b,_),m(b,_)),b.push(_.customProgramCacheKey),b.join()}function g(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function m(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let b=u[_.type],C;if(b){let T=$i[b];C=Ts.clone(T.uniforms)}else C=_.uniforms;return C}function v(_,b){let C=h.get(b);return C!==void 0?++C.usedTimes:(C=new bb(i,b,_,s),c.push(C),h.set(b,C)),C}function M(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:v,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:S}}function Tb(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ab(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function X0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function q0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,x,g,m){let y=i[e];return y===void 0?(y={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},i[e]=y):(y.id=u.id,y.object=u,y.geometry=d,y.material=p,y.materialVariant=a(u),y.groupOrder=x,y.renderOrder=u.renderOrder,y.z=g,y.group=m),e++,y}function l(u,d,p,x,g,m,y){y.reversedDepth===!0&&(g=-g);let v=o(u,d,p,x,g,m);p.transmission>0?n.push(v):p.transparent===!0?s.push(v):t.push(v)}function c(u,d,p,x,g,m){let y=o(u,d,p,x,g,m);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function h(u,d){t.length>1&&t.sort(u||Ab),n.length>1&&n.sort(d||X0),s.length>1&&s.sort(d||X0)}function f(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Rb(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new q0,i.set(n,[a])):s>=r.length?(a=new q0,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Cb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Ie};break;case"SpotLight":t={position:new L,direction:new L,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function Pb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ib=0;function Lb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Db(i){let e=new Cb,t=Pb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new Je,a=new Je;function o(c){let h=0,f=0,u=0,d=0,p=0,x=0,g=0,m=0,y=0,v=0,M=0,w=0,S=0,_=0,b=0,C=0;c.sort(Lb);for(let I=0,O=c.length;I<O;I++){let D=c[I],U=D.color,k=D.intensity,W=D.distance,z=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===qs?z=D.shadow.map.texture:z=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=U.r*k,f+=U.g*k,u+=U.b*k;else if(D.isSunLight){let J=e.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Z=D.shadow,ae=t.get(D);ae.shadowIntensity=Z.intensity,ae.shadowBias=Z.bias,ae.shadowNormalBias=Z.normalBias,ae.shadowRadius=Z.radius,ae.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[p]=ae,n.sunShadowMap[p]=z;let ue=Z.getViewportCount();for(let be=0;be<ue;be++)n.sunShadowMatrix[x+be]=Z.getMatrix(be),n.sunShadowCascade[x+be]=Z._cascadeData[be];x+=ue,p++}n.sun[d]=J,d++}else if(D.isDirectionalLight){let J=e.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Z=D.shadow,ae=t.get(D);ae.shadowIntensity=Z.intensity,ae.shadowBias=Z.bias,ae.shadowNormalBias=Z.normalBias,ae.shadowRadius=Z.radius,ae.shadowMapSize=Z.mapSize,n.directionalShadow[g]=ae,n.directionalShadowMap[g]=z,n.directionalShadowMatrix[g]=D.shadow.matrix,w++}n.directional[g]=J,g++}else if(D.isSpotLight){let J=e.get(D);J.position.setFromMatrixPosition(D.matrixWorld),J.color.copy(U).multiplyScalar(k),J.distance=W,J.coneCos=Math.cos(D.angle),J.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),J.decay=D.decay,n.spot[y]=J;let Z=D.shadow;if(D.map&&(n.spotLightMap[b]=D.map,b++,Z.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[y]=Z.matrix,D.castShadow){let ae=t.get(D);ae.shadowIntensity=Z.intensity,ae.shadowBias=Z.bias,ae.shadowNormalBias=Z.normalBias,ae.shadowRadius=Z.radius,ae.shadowMapSize=Z.mapSize,n.spotShadow[y]=ae,n.spotShadowMap[y]=z,_++}y++}else if(D.isRectAreaLight){let J=e.get(D);J.color.copy(U).multiplyScalar(k),J.halfWidth.set(D.width*.5,0,0),J.halfHeight.set(0,D.height*.5,0),n.rectArea[v]=J,v++}else if(D.isPointLight){let J=e.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),J.distance=D.distance,J.decay=D.decay,D.castShadow){let Z=D.shadow,ae=t.get(D);ae.shadowIntensity=Z.intensity,ae.shadowBias=Z.bias,ae.shadowNormalBias=Z.normalBias,ae.shadowRadius=Z.radius,ae.shadowMapSize=Z.mapSize,ae.shadowCameraNear=Z.camera.near,ae.shadowCameraFar=Z.camera.far,n.pointShadow[m]=ae,n.pointShadowMap[m]=z,n.pointShadowMatrix[m]=D.shadow.matrix,S++}n.point[m]=J,m++}else if(D.isHemisphereLight){let J=e.get(D);J.skyColor.copy(D.color).multiplyScalar(k),J.groundColor.copy(D.groundColor).multiplyScalar(k),n.hemi[M]=J,M++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let T=n.hash;(T.sunLength!==d||T.directionalLength!==g||T.pointLength!==m||T.spotLength!==y||T.rectAreaLength!==v||T.hemiLength!==M||T.numSunShadows!==p||T.numDirectionalShadows!==w||T.numPointShadows!==S||T.numSpotShadows!==_||T.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=g,n.spot.length=y,n.rectArea.length=v,n.point.length=m,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-C,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=C,T.sunLength=d,T.directionalLength=g,T.pointLength=m,T.spotLength=y,T.rectAreaLength=v,T.hemiLength=M,T.numSunShadows=p,T.numDirectionalShadows=w,T.numPointShadows=S,T.numSpotShadows=_,T.numSpotMaps=b,n.version=Ib++)}function l(c,h){let f=0,u=0,d=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let y=0,v=c.length;y<v;y++){let M=c[y];if(M.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),f++}else if(M.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),u++}else if(M.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Y0(i){let e=new Db(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Nb(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Y0(i),e.set(s,[o])):r>=a.length?(o=new Y0(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ub=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ob=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Fb=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Bb=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Z0=new Je,wl=new L,rd=new L;function kb(i,e,t){let n=new zs,s=new ne,r=new ne,a=new Tt,o=new ba,l=new Qc,c={},h=t.maxTextureSize,f={[Xi]:mn,[mn]:Xi,[jt]:jt},u=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:Ub,fragmentShader:Ob}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Mt;p.setAttribute("position",new bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new We(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mr;let m=this.type;this.render=function(S,_,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===km&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Mr);let C=i.getRenderTarget(),T=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ss),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let D=m!==this.type;D&&_.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(k=>k.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,k=S.length;U<k;U++){let W=S[U],z=W.shadow;if(z===void 0){Ye("WebGLShadowMap:",W,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let J=z.getFrameExtents();s.multiply(J),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,z.mapSize.y=r.y));let Z=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=Z,z.map===null||D===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Ta){if(W.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new tn(s.x,s.y,{format:qs,type:gn,minFilter:dn,magFilter:dn,generateMipmaps:!1}),z.map.texture.name=W.name+".shadowMap",z.map.depthTexture=new fs(s.x,s.y,Dn),z.map.depthTexture.name=W.name+".shadowMapDepth",z.map.depthTexture.format=Oi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Gt,z.map.depthTexture.magFilter=Gt}else W.isPointLight?(z.map=new Tl(s.x),z.map.depthTexture=new Uo(s.x,Ei)):(z.map=new tn(s.x,s.y),z.map.depthTexture=new fs(s.x,s.y,Ei)),z.map.depthTexture.name=W.name+".shadowMap",z.map.depthTexture.format=Oi,this.type===Mr?(z.map.depthTexture.compareFunction=Z?qf:Xf,z.map.depthTexture.minFilter=dn,z.map.depthTexture.magFilter=dn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Gt,z.map.depthTexture.magFilter=Gt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let ae=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();W.isPointLight!==!0&&z.updateMatrices(W,b);let ue=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let be=0;be<ae;be++){let qe=z.getCamera(be);if(W.isPointLight){let te=z.camera,ye=z.matrix,Ae=W.distance||te.far;Ae!==te.far&&(te.far=Ae,te.updateProjectionMatrix()),wl.setFromMatrixPosition(W.matrixWorld),te.position.copy(wl),rd.copy(te.position),rd.add(Fb[be]),te.up.copy(Bb[be]),te.lookAt(rd),te.updateMatrixWorld(),ye.makeTranslation(-wl.x,-wl.y,-wl.z),Z0.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Z0,te.coordinateSystem,te.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,be),i.clear();else{be===0&&(i.setRenderTarget(z.map),i.clear());let te=z.getViewport(be);a.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),O.viewport(a)}n=z.getFrustum(be),M(_,b,qe,W,ue,this.type)}z.isPointLightShadow!==!0&&this.type===Ta&&y(z,b),z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(C,T,I)};function y(S,_){let b=e.update(x);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new tn(s.x,s.y,{format:qs,type:gn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(_,null,b,u,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(_,null,b,d,x,null)}function v(S,_,b,C){let T=null,I=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)T=I;else if(T=b.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let O=T.uuid,D=_.uuid,U=c[O];U===void 0&&(U={},c[O]=U);let k=U[D];k===void 0&&(k=T.clone(),U[D]=k,_.addEventListener("dispose",w)),T=k}if(T.visible=_.visible,T.wireframe=_.wireframe,C===Ta?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:f[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,b.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let O=i.properties.get(T);O.light=b}return T}function M(S,_,b,C,T,I){if(S.visible===!1)return;if(S.layers.test(T)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===Ta)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let U=e.update(S),k=S.material;if(Array.isArray(k)){let W=U.groups;for(let z=0,J=W.length;z<J;z++){let Z=W[z],ae=k[Z.materialIndex];if(ae&&ae.visible){let ue=v(S,ae,C,I);S.onBeforeShadow(i,S,_,b,U,ue,Z),i.renderBufferDirect(b,null,U,ue,S,Z),S.onAfterShadow(i,S,_,b,U,ue,Z)}}}else if(k.visible){let W=v(S,k,C,I);S.onBeforeShadow(i,S,_,b,U,W,null),i.renderBufferDirect(b,null,U,W,S,null),S.onAfterShadow(i,S,_,b,U,W,null)}}let D=S.children;for(let U=0,k=D.length;U<k;U++)M(D[U],_,b,C,T,I)}function w(S){S.target.removeEventListener("dispose",w);for(let b in c){let C=c[b],T=S.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}function zb(i,e){function t(){let N=!1,ee=new Tt,de=null,H=new Tt(0,0,0,0);return{setMask:function($){de!==$&&!N&&(i.colorMask($,$,$,$),de=$)},setLocked:function($){N=$},setClear:function($,he,Ee,Q,ze){ze===!0&&($*=Q,he*=Q,Ee*=Q),ee.set($,he,Ee,Q),H.equals(ee)===!1&&(i.clearColor($,he,Ee,Q),H.copy(ee))},reset:function(){N=!1,de=null,H.set(-1,0,0,0)}}}function n(){let N=!1,ee=!1,de=null,H=null,$=null;return{setReversed:function(he){if(ee!==he){let Ee=e.get("EXT_clip_control");he?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),ee=he;let Q=$;$=null,this.setClear(Q)}},getReversed:function(){return ee},setTest:function(he){he?Te(i.DEPTH_TEST):ke(i.DEPTH_TEST)},setMask:function(he){de!==he&&!N&&(i.depthMask(he),de=he)},setFunc:function(he){if(ee&&(he=y0[he]),H!==he){switch(he){case Uc:i.depthFunc(i.NEVER);break;case Oc:i.depthFunc(i.ALWAYS);break;case Fc:i.depthFunc(i.LESS);break;case ra:i.depthFunc(i.LEQUAL);break;case Bc:i.depthFunc(i.EQUAL);break;case kc:i.depthFunc(i.GEQUAL);break;case zc:i.depthFunc(i.GREATER);break;case Hc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}H=he}},setLocked:function(he){N=he},setClear:function(he){$!==he&&($=he,ee&&(he=1-he),i.clearDepth(he))},reset:function(){N=!1,de=null,H=null,$=null,ee=!1}}}function s(){let N=!1,ee=null,de=null,H=null,$=null,he=null,Ee=null,Q=null,ze=null;return{setTest:function(ge){N||(ge?Te(i.STENCIL_TEST):ke(i.STENCIL_TEST))},setMask:function(ge){ee!==ge&&!N&&(i.stencilMask(ge),ee=ge)},setFunc:function(ge,me,$e){(de!==ge||H!==me||$!==$e)&&(i.stencilFunc(ge,me,$e),de=ge,H=me,$=$e)},setOp:function(ge,me,$e){(he!==ge||Ee!==me||Q!==$e)&&(i.stencilOp(ge,me,$e),he=ge,Ee=me,Q=$e)},setLocked:function(ge){N=ge},setClear:function(ge){ze!==ge&&(i.clearStencil(ge),ze=ge)},reset:function(){N=!1,ee=null,de=null,H=null,$=null,he=null,Ee=null,Q=null,ze=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],x=null,g=!1,m=null,y=null,v=null,M=null,w=null,S=null,_=null,b=new Ie(0,0,0),C=0,T=!1,I=null,O=null,D=null,U=null,k=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,J=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(Z)[1]),z=J>=1):Z.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),z=J>=2);let ae=null,ue={},be=i.getParameter(i.SCISSOR_BOX),qe=i.getParameter(i.VIEWPORT),te=new Tt().fromArray(be),ye=new Tt().fromArray(qe);function Ae(N,ee,de,H){let $=new Uint8Array(4),he=i.createTexture();i.bindTexture(N,he),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ee=0;Ee<de;Ee++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,H,0,i.RGBA,i.UNSIGNED_BYTE,$):i.texImage2D(ee+Ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,$);return he}let Fe={};Fe[i.TEXTURE_2D]=Ae(i.TEXTURE_2D,i.TEXTURE_2D,1),Fe[i.TEXTURE_CUBE_MAP]=Ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[i.TEXTURE_2D_ARRAY]=Ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Fe[i.TEXTURE_3D]=Ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Te(i.DEPTH_TEST),a.setFunc(ra),pe(!1),Be(If),Te(i.CULL_FACE),X(Ss);function Te(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function ke(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function yt(N,ee){return N===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===ee&&u[i.READ_FRAMEBUFFER]===ee?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ee),u[i.DRAW_FRAMEBUFFER]=ee,u[i.READ_FRAMEBUFFER]=ee,!0):u[N]===ee?!1:(i.bindFramebuffer(N,ee),u[N]=ee,!0)}function Ve(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),u[N]||null}function Ke(N,ee){let de=p,H=!1;if(N){de=d.get(ee),de===void 0&&(de=[],d.set(ee,de));let $=N.textures;if(de.length!==$.length||de[0]!==i.COLOR_ATTACHMENT0){for(let he=0,Ee=$.length;he<Ee;he++)de[he]=i.COLOR_ATTACHMENT0+he;de.length=$.length,H=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,H=!0);H&&i.drawBuffers(de)}function rt(N){return x!==N?(i.useProgram(N),x=N,!0):!1}let re={[br]:i.FUNC_ADD,[Hm]:i.FUNC_SUBTRACT,[Gm]:i.FUNC_REVERSE_SUBTRACT};re[Vm]=i.MIN,re[Wm]=i.MAX;let xe={[Xm]:i.ZERO,[qm]:i.ONE,[Ym]:i.SRC_COLOR,[Nf]:i.SRC_ALPHA,[Qm]:i.SRC_ALPHA_SATURATE,[Jm]:i.DST_COLOR,[Km]:i.DST_ALPHA,[Zm]:i.ONE_MINUS_SRC_COLOR,[Uf]:i.ONE_MINUS_SRC_ALPHA,[jm]:i.ONE_MINUS_DST_COLOR,[$m]:i.ONE_MINUS_DST_ALPHA,[e0]:i.CONSTANT_COLOR,[t0]:i.ONE_MINUS_CONSTANT_COLOR,[n0]:i.CONSTANT_ALPHA,[i0]:i.ONE_MINUS_CONSTANT_ALPHA};function X(N,ee,de,H,$,he,Ee,Q,ze,ge){if(N===Ss){g===!0&&(ke(i.BLEND),g=!1);return}if(g===!1&&(Te(i.BLEND),g=!0),N!==zm){if(N!==m||ge!==T){if((y!==br||w!==br)&&(i.blendEquation(i.FUNC_ADD),y=br,w=br),ge)switch(N){case Aa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yt:i.blendFunc(i.ONE,i.ONE);break;case Lf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Df:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:tt("WebGLState: Invalid blending: ",N);break}else switch(N){case Aa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yt:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Lf:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Df:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",N);break}v=null,M=null,S=null,_=null,b.set(0,0,0),C=0,m=N,T=ge}return}$=$||ee,he=he||de,Ee=Ee||H,(ee!==y||$!==w)&&(i.blendEquationSeparate(re[ee],re[$]),y=ee,w=$),(de!==v||H!==M||he!==S||Ee!==_)&&(i.blendFuncSeparate(xe[de],xe[H],xe[he],xe[Ee]),v=de,M=H,S=he,_=Ee),(Q.equals(b)===!1||ze!==C)&&(i.blendColor(Q.r,Q.g,Q.b,ze),b.copy(Q),C=ze),m=N,T=!1}function ce(N,ee){N.side===jt?ke(i.CULL_FACE):Te(i.CULL_FACE);let de=N.side===mn;ee&&(de=!de),pe(de),N.blending===Aa&&N.transparent===!1?X(Ss):X(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let H=N.stencilWrite;o.setTest(H),H&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Le(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Te(i.SAMPLE_ALPHA_TO_COVERAGE):ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function pe(N){I!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),I=N)}function Be(N){N!==Fm?(Te(i.CULL_FACE),N!==O&&(N===If?i.cullFace(i.BACK):N===Bm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ke(i.CULL_FACE),O=N}function Ne(N){N!==D&&(z&&i.lineWidth(N),D=N)}function Le(N,ee,de){N?(Te(i.POLYGON_OFFSET_FILL),(U!==ee||k!==de)&&(U=ee,k=de,a.getReversed()&&(ee=-ee,de=-de),i.polygonOffset(ee,de))):ke(i.POLYGON_OFFSET_FILL)}function Ze(N){N?Te(i.SCISSOR_TEST):ke(i.SCISSOR_TEST)}function lt(N){N===void 0&&(N=i.TEXTURE0+W-1),ae!==N&&(i.activeTexture(N),ae=N)}function F(N,ee,de){de===void 0&&(ae===null?de=i.TEXTURE0+W-1:de=ae);let H=ue[de];H===void 0&&(H={type:void 0,texture:void 0},ue[de]=H),(H.type!==N||H.texture!==ee)&&(ae!==de&&(i.activeTexture(de),ae=de),i.bindTexture(N,ee||Fe[N]),H.type=N,H.texture=ee)}function Ft(){let N=ue[ae];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ct(){try{i.compressedTexImage2D(...arguments)}catch(N){tt("WebGLState:",N)}}function ut(){try{i.compressedTexImage3D(...arguments)}catch(N){tt("WebGLState:",N)}}function ve(){try{i.texSubImage2D(...arguments)}catch(N){tt("WebGLState:",N)}}function Ot(){try{i.texSubImage3D(...arguments)}catch(N){tt("WebGLState:",N)}}function Qe(){try{i.compressedTexSubImage2D(...arguments)}catch(N){tt("WebGLState:",N)}}function nt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){tt("WebGLState:",N)}}function P(){try{i.texStorage2D(...arguments)}catch(N){tt("WebGLState:",N)}}function E(){try{i.texStorage3D(...arguments)}catch(N){tt("WebGLState:",N)}}function G(){try{i.texImage2D(...arguments)}catch(N){tt("WebGLState:",N)}}function fe(){try{i.texImage3D(...arguments)}catch(N){tt("WebGLState:",N)}}function oe(N){return f[N]!==void 0?f[N]:i.getParameter(N)}function Se(N,ee){f[N]!==ee&&(i.pixelStorei(N,ee),f[N]=ee)}function Me(N){te.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),te.copy(N))}function ie(N){ye.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),ye.copy(N))}function se(N,ee){let de=c.get(ee);de===void 0&&(de=new WeakMap,c.set(ee,de));let H=de.get(N);H===void 0&&(H=i.getUniformBlockIndex(ee,N.name),i.uniformBlockBinding(ee,H,H),de.set(N,H))}function we(N,ee,de){let $=c.get(ee).get(N);l[$]!==de&&(i.bindBufferBase(i.UNIFORM_BUFFER,$,de),l[$]=de)}function Oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},ae=null,ue={},u={},l={},d=new WeakMap,p=[],x=null,g=!1,m=null,y=null,v=null,M=null,w=null,S=null,_=null,b=new Ie(0,0,0),C=0,T=!1,I=null,O=null,D=null,U=null,k=null,te.set(0,0,i.canvas.width,i.canvas.height),ye.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Te,disable:ke,bindFramebuffer:yt,getBoundFramebuffer:Ve,drawBuffers:Ke,useProgram:rt,setBlending:X,setMaterial:ce,setFlipSided:pe,setCullFace:Be,setLineWidth:Ne,setPolygonOffset:Le,setScissorTest:Ze,activeTexture:lt,bindTexture:F,unbindTexture:Ft,compressedTexImage2D:ct,compressedTexImage3D:ut,texImage2D:G,texImage3D:fe,pixelStorei:Se,getParameter:oe,updateUBOMapping:se,uniformBlockBinding:we,texStorage2D:P,texStorage3D:E,texSubImage2D:ve,texSubImage3D:Ot,compressedTexSubImage2D:Qe,compressedTexSubImage3D:nt,scissor:Me,viewport:ie,reset:Oe}}function Hb(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ne,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,x=new FinalizationRegistry(P=>p.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,E){return g?new OffscreenCanvas(P,E):la("canvas")}function y(P,E,G){let fe=1,oe=nt(P);if((oe.width>G||oe.height>G)&&(fe=G/Math.max(oe.width,oe.height)),fe<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Se=Math.floor(fe*oe.width),Me=Math.floor(fe*oe.height);u===void 0&&(u=m(Se,Me));let ie=E?m(Se,Me):u;return ie.width=Se,ie.height=Me,ie.getContext("2d").drawImage(P,0,0,Se,Me),Ye("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+Se+"x"+Me+")."),ie}else return"data"in P&&Ye("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),P;return P}function v(P){return P.type===Dn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function M(P){i.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(P,E,G,fe,oe,Se=!1){if(P!==null){if(i[P]!==void 0)return i[P];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Me;fe&&(Me=e.get("EXT_texture_norm16"),Me||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=E;if(E===i.RED&&(G===i.FLOAT&&(ie=i.R32F),G===i.HALF_FLOAT&&(ie=i.R16F),G===i.UNSIGNED_BYTE&&(ie=i.R8),G===i.UNSIGNED_SHORT&&Me&&(ie=Me.R16_EXT),G===i.SHORT&&Me&&(ie=Me.R16_SNORM_EXT)),E===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(ie=i.R8UI),G===i.UNSIGNED_SHORT&&(ie=i.R16UI),G===i.UNSIGNED_INT&&(ie=i.R32UI),G===i.BYTE&&(ie=i.R8I),G===i.SHORT&&(ie=i.R16I),G===i.INT&&(ie=i.R32I)),E===i.RG&&(G===i.FLOAT&&(ie=i.RG32F),G===i.HALF_FLOAT&&(ie=i.RG16F),G===i.UNSIGNED_BYTE&&(ie=i.RG8),G===i.UNSIGNED_SHORT&&Me&&(ie=Me.RG16_EXT),G===i.SHORT&&Me&&(ie=Me.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(ie=i.RG8UI),G===i.UNSIGNED_SHORT&&(ie=i.RG16UI),G===i.UNSIGNED_INT&&(ie=i.RG32UI),G===i.BYTE&&(ie=i.RG8I),G===i.SHORT&&(ie=i.RG16I),G===i.INT&&(ie=i.RG32I)),E===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),G===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),G===i.UNSIGNED_INT&&(ie=i.RGB32UI),G===i.BYTE&&(ie=i.RGB8I),G===i.SHORT&&(ie=i.RGB16I),G===i.INT&&(ie=i.RGB32I)),E===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),G===i.UNSIGNED_INT&&(ie=i.RGBA32UI),G===i.BYTE&&(ie=i.RGBA8I),G===i.SHORT&&(ie=i.RGBA16I),G===i.INT&&(ie=i.RGBA32I)),E===i.RGB&&(G===i.UNSIGNED_SHORT&&Me&&(ie=Me.RGB16_EXT),G===i.SHORT&&Me&&(ie=Me.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),E===i.RGBA){let se=Se?Ao:ft.getTransfer(oe);G===i.FLOAT&&(ie=i.RGBA32F),G===i.HALF_FLOAT&&(ie=i.RGBA16F),G===i.UNSIGNED_BYTE&&(ie=se===At?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&Me&&(ie=Me.RGBA16_EXT),G===i.SHORT&&Me&&(ie=Me.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function _(P,E){let G;return P?E===null||E===Ei||E===wr?G=i.DEPTH24_STENCIL8:E===Dn?G=i.DEPTH32F_STENCIL8:E===Ca&&(G=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ei||E===wr?G=i.DEPTH_COMPONENT24:E===Dn?G=i.DEPTH_COMPONENT32F:E===Ca&&(G=i.DEPTH_COMPONENT16),G}function b(P,E){return v(P)===!0||P.isFramebufferTexture&&P.minFilter!==Gt&&P.minFilter!==dn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function C(P){let E=new WeakRef(P);n.get(P).__ref=E,p.add(E),x.register(P,E,E)}function T(P){let E=n.get(P).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function I(P){D(P.target)}function O(P){U(P.target)}function D(P){P.removeEventListener("dispose",I),T(P),W(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&f.delete(P)}function U(P){P.removeEventListener("dispose",O),T(P),J(P)}function k(){for(let P of p){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?U(E):D(E))}p.clear(),f.clear()}function W(P){let E=n.get(P);if(E.__webglInit===void 0)return;let G=P.source,fe=d.get(G);if(fe){let oe=fe[E.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&z(P),Object.keys(fe).length===0&&d.delete(G)}n.remove(P)}function z(P){let E=n.get(P);i.deleteTexture(E.__webglTexture);let G=P.source,fe=d.get(G);delete fe[E.__cacheKey],a.memory.textures--}function J(P){let E=n.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let G=P.depthTexture;if(G&&G.renderTarget===P&&D(G),P.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(E.__webglFramebuffer[oe]))for(let Se=0;Se<E.__webglFramebuffer[oe].length;Se++)i.deleteFramebuffer(E.__webglFramebuffer[oe][Se]);else i.deleteFramebuffer(E.__webglFramebuffer[oe]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[oe])}else{if(Array.isArray(E.__webglFramebuffer))for(let oe=0;oe<E.__webglFramebuffer.length;oe++)i.deleteFramebuffer(E.__webglFramebuffer[oe]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let oe=0;oe<E.__webglColorRenderbuffer.length;oe++)E.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[oe]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let fe=P.textures;for(let oe=0,Se=fe.length;oe<Se;oe++){let Me=n.get(fe[oe]);Me.__webglTexture&&(i.deleteTexture(Me.__webglTexture),a.memory.textures--),n.remove(fe[oe])}n.remove(P)}let Z=0;function ae(){Z=0}function ue(){return Z}function be(P){Z=P}function qe(){let P=Z;return P>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,P}function te(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function ye(P,E){let G=n.get(P);if(P.isVideoTexture&&Ot(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){let fe=P.image;if(fe===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{X(G,P,E);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+E)}function Ae(P,E){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){X(G,P,E);return}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+E)}function Fe(P,E){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){X(G,P,E);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+E)}function Te(P,E){let G=n.get(P);if(P.version>0&&G.__version!==P.version){ce(G,P,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+E)}let ke={[Ui]:i.REPEAT,[ri]:i.CLAMP_TO_EDGE,[aa]:i.MIRRORED_REPEAT},yt={[Gt]:i.NEAREST,[Ra]:i.NEAREST_MIPMAP_NEAREST,[pl]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[ch]:i.LINEAR_MIPMAP_NEAREST,[Yi]:i.LINEAR_MIPMAP_LINEAR},Ve={[u0]:i.NEVER,[Yf]:i.ALWAYS,[f0]:i.LESS,[Xf]:i.LEQUAL,[d0]:i.EQUAL,[qf]:i.GEQUAL,[p0]:i.GREATER,[m0]:i.NOTEQUAL};function Ke(P,E){let G=E.magFilter,fe=E.minFilter;if(E.type===Dn&&E.format!==Oi&&E.format!==Zi&&e.has("OES_texture_float_linear")===!1&&((G!==Gt||fe!==Gt&&fe!==Ra)&&oi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Gt,fe=fe!==Gt&&fe!==dn&&E.mipmaps.length>0?Ra:Gt),i.texParameteri(P,i.TEXTURE_WRAP_S,ke[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ke[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ke[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,yt[G]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,yt[fe]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Ve[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Gt||E.minFilter!==pl&&E.minFilter!==Yi||E.type===Dn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let oe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function rt(P,E){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",I),C(E));let fe=E.source,oe=d.get(fe);oe===void 0&&(oe={},d.set(fe,oe));let Se=te(E);if(Se!==P.__cacheKey){oe[Se]===void 0&&(oe[Se]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),oe[Se].usedTimes++;let Me=oe[P.__cacheKey];Me!==void 0&&(oe[P.__cacheKey].usedTimes--,Me.usedTimes===0&&z(E)),P.__cacheKey=Se,P.__webglTexture=oe[Se].texture}return G}function re(P,E,G){return Math.floor(Math.floor(P/G)/E)}function xe(P,E,G,fe){let Se=P.updateRanges;if(Se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,G,fe,E.data);else{Se.sort((Oe,N)=>Oe.start-N.start);let Me=0;for(let Oe=1;Oe<Se.length;Oe++){let N=Se[Me],ee=Se[Oe],de=N.start+N.count,H=re(ee.start,E.width,4),$=re(N.start,E.width,4);ee.start<=de+1&&H===$&&re(ee.start+ee.count-1,E.width,4)===H?N.count=Math.max(N.count,ee.start+ee.count-N.start):(++Me,Se[Me]=ee)}Se.length=Me+1;let ie=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),we=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Oe=0,N=Se.length;Oe<N;Oe++){let ee=Se[Oe],de=Math.floor(ee.start/4),H=Math.ceil(ee.count/4),$=de%E.width,he=Math.floor(de/E.width),Ee=H,Q=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,$),t.pixelStorei(i.UNPACK_SKIP_ROWS,he),t.texSubImage2D(i.TEXTURE_2D,0,$,he,Ee,Q,G,fe,E.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,we)}}function X(P,E,G){let fe=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(fe=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(fe=i.TEXTURE_3D);let oe=rt(P,E),Se=E.source;t.bindTexture(fe,P.__webglTexture,i.TEXTURE0+G);let Me=n.get(Se);if(Se.version!==Me.__version||oe===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let Q=ft.getPrimaries(ft.workingColorSpace),ze=E.colorSpace===Es?null:ft.getPrimaries(E.colorSpace),ge=E.colorSpace===Es||Q===ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let se=y(E.image,!1,s.maxTextureSize);se=Qe(E,se);let we=r.convert(E.format,E.colorSpace),Oe=r.convert(E.type),N=S(E.internalFormat,we,Oe,E.normalized,E.colorSpace,E.isVideoTexture);Ke(fe,E);let ee,de=E.mipmaps,H=E.isVideoTexture!==!0,$=Me.__version===void 0||oe===!0,he=Se.dataReady,Ee=b(E,se);if(E.isDepthTexture)N=_(E.format===Zi,E.type),$&&(H?t.texStorage2D(i.TEXTURE_2D,1,N,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,N,se.width,se.height,0,we,Oe,null));else if(E.isDataTexture)if(de.length>0){H&&$&&t.texStorage2D(i.TEXTURE_2D,Ee,N,de[0].width,de[0].height);for(let Q=0,ze=de.length;Q<ze;Q++)ee=de[Q],H?he&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,ee.width,ee.height,we,Oe,ee.data):t.texImage2D(i.TEXTURE_2D,Q,N,ee.width,ee.height,0,we,Oe,ee.data);E.generateMipmaps=!1}else H?($&&t.texStorage2D(i.TEXTURE_2D,Ee,N,se.width,se.height),he&&xe(E,se,we,Oe)):t.texImage2D(i.TEXTURE_2D,0,N,se.width,se.height,0,we,Oe,se.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){H&&$&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,N,de[0].width,de[0].height,se.depth);for(let Q=0,ze=de.length;Q<ze;Q++)if(ee=de[Q],E.format!==li)if(we!==null)if(H){if(he)if(E.layerUpdates.size>0){let ge=id(ee.width,ee.height,E.format,E.type);for(let me of E.layerUpdates){let $e=ee.data.subarray(me*ge/ee.data.BYTES_PER_ELEMENT,(me+1)*ge/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,me,ee.width,ee.height,1,we,$e)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,ee.width,ee.height,se.depth,we,ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,N,ee.width,ee.height,se.depth,0,ee.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?he&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,ee.width,ee.height,se.depth,we,Oe,ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Q,N,ee.width,ee.height,se.depth,0,we,Oe,ee.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{H&&$&&t.texStorage2D(i.TEXTURE_2D,Ee,N,de[0].width,de[0].height);for(let Q=0,ze=de.length;Q<ze;Q++)ee=de[Q],E.format!==li?we!==null?H?he&&t.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,ee.width,ee.height,we,ee.data):t.compressedTexImage2D(i.TEXTURE_2D,Q,N,ee.width,ee.height,0,ee.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?he&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,ee.width,ee.height,we,Oe,ee.data):t.texImage2D(i.TEXTURE_2D,Q,N,ee.width,ee.height,0,we,Oe,ee.data)}else if(E.isDataArrayTexture)if(H){if($&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,N,se.width,se.height,se.depth),he)if(E.layerUpdates.size>0){let Q=id(se.width,se.height,E.format,E.type);for(let ze of E.layerUpdates){let ge=se.data.subarray(ze*Q/se.data.BYTES_PER_ELEMENT,(ze+1)*Q/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ze,se.width,se.height,1,we,Oe,ge)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,we,Oe,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,N,se.width,se.height,se.depth,0,we,Oe,se.data);else if(E.isData3DTexture)H?($&&t.texStorage3D(i.TEXTURE_3D,Ee,N,se.width,se.height,se.depth),he&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,we,Oe,se.data)):t.texImage3D(i.TEXTURE_3D,0,N,se.width,se.height,se.depth,0,we,Oe,se.data);else if(E.isFramebufferTexture){if($)if(H)t.texStorage2D(i.TEXTURE_2D,Ee,N,se.width,se.height);else{let Q=se.width,ze=se.height;for(let ge=0;ge<Ee;ge++)t.texImage2D(i.TEXTURE_2D,ge,N,Q,ze,0,we,Oe,null),Q>>=1,ze>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Q=i.canvas;if(Q.getAttribute("content")!=="drawable"&&Q.setAttribute("content","drawable"),se.hasAttribute("drawable")||se.setAttribute("drawable",""),se.parentNode!==Q){Q.appendChild(se),f.add(E),Q.onpaint=$e=>{let _t=$e.changedElements;for(let pi of f)_t.includes(pi.image)&&(pi.needsUpdate=!0)},Q.requestPaint();return}let ze;try{ze=Q.getElementImageDefaultSize(se)}catch($e){if($e.name!=="InvalidStateError")throw $e;Q.requestPaint();return}let ge=Math.ceil(ze.width),me=Math.ceil(ze.height);if(ge===0||me===0)return;($||P.__width!==ge||P.__height!==me)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ge,me,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=ge,P.__height=me),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,se,{width:ge,height:me}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(de.length>0){if(H&&$){let Q=nt(de[0]);t.texStorage2D(i.TEXTURE_2D,Ee,N,Q.width,Q.height)}for(let Q=0,ze=de.length;Q<ze;Q++)ee=de[Q],H?he&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,we,Oe,ee):t.texImage2D(i.TEXTURE_2D,Q,N,we,Oe,ee);E.generateMipmaps=!1}else if(H){if($){let Q=nt(se);t.texStorage2D(i.TEXTURE_2D,Ee,N,Q.width,Q.height)}he&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,Oe,se)}else t.texImage2D(i.TEXTURE_2D,0,N,we,Oe,se);v(E)&&E.mipmapsAutoUpdate===!0&&M(fe),Me.__version=Se.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function ce(P,E,G){if(E.image.length!==6)return;let fe=rt(P,E),oe=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+G);let Se=n.get(oe);if(oe.version!==Se.__version||fe===!0){t.activeTexture(i.TEXTURE0+G);let Me=ft.getPrimaries(ft.workingColorSpace),ie=E.colorSpace===Es?null:ft.getPrimaries(E.colorSpace),se=E.colorSpace===Es||Me===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let we=E.isCompressedTexture||E.image[0].isCompressedTexture,Oe=E.image[0]&&E.image[0].isDataTexture,N=[];for(let me=0;me<6;me++)!we&&!Oe?N[me]=y(E.image[me],!0,s.maxCubemapSize):N[me]=Oe?E.image[me].image:E.image[me],N[me]=Qe(E,N[me]);let ee=N[0],de=r.convert(E.format,E.colorSpace),H=r.convert(E.type),$=S(E.internalFormat,de,H,E.normalized,E.colorSpace),he=E.isVideoTexture!==!0,Ee=Se.__version===void 0||fe===!0,Q=oe.dataReady,ze=b(E,ee);Ke(i.TEXTURE_CUBE_MAP,E);let ge;if(E.isDepthTexture){if($=_(E.format===Zi,E.type),Ee)if(he)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,$,ee.width,ee.height);else for(let me=0;me<6;me++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,$,ee.width,ee.height,0,de,H,null)}else if(we){he&&Ee&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,$,ee.width,ee.height);for(let me=0;me<6;me++){ge=N[me].mipmaps;for(let $e=0;$e<ge.length;$e++){let _t=ge[$e];E.format!==li?de!==null?he?Q&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,$e,0,0,_t.width,_t.height,de,_t.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,$e,$,_t.width,_t.height,0,_t.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,$e,0,0,_t.width,_t.height,de,H,_t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,$e,$,_t.width,_t.height,0,de,H,_t.data)}}}else{if(ge=E.mipmaps,he&&Ee){ge.length>0&&ze++;let me=nt(N[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,$,me.width,me.height)}for(let me=0;me<6;me++)if(Oe){he?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,N[me].width,N[me].height,de,H,N[me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,$,N[me].width,N[me].height,0,de,H,N[me].data);for(let $e=0;$e<ge.length;$e++){let pi=ge[$e].image[me].image;he?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,$e+1,0,0,pi.width,pi.height,de,H,pi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,$e+1,$,pi.width,pi.height,0,de,H,pi.data)}}else{he?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,de,H,N[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,$,de,H,N[me]);for(let $e=0;$e<ge.length;$e++){let _t=ge[$e];he?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,$e+1,0,0,de,H,_t.image[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,$e+1,$,de,H,_t.image[me])}}}v(E)&&E.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Se.__version=oe.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function pe(P,E,G,fe,oe,Se){let Me=r.convert(G.format,G.colorSpace),ie=r.convert(G.type),se=S(G.internalFormat,Me,ie,G.normalized,G.colorSpace),we=n.get(E),Oe=n.get(G);if(Oe.__renderTarget=E,!we.__hasExternalTextures){let N=Math.max(1,E.width>>Se),ee=Math.max(1,E.height>>Se);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,Se,se,N,ee,E.depth,0,Me,ie,null):t.texImage2D(oe,Se,se,N,ee,0,Me,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),ve(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,oe,Oe.__webglTexture,0,ut(E)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,fe,oe,Oe.__webglTexture,Se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(P,E,G){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){let fe=E.depthTexture,oe=fe&&fe.isDepthTexture?fe.type:null,Se=_(E.stencilBuffer,oe),Me=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ve(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(E),Se,E.width,E.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(E),Se,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Se,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,P)}else{let fe=E.textures;for(let oe=0;oe<fe.length;oe++){let Se=fe[oe],Me=r.convert(Se.format,Se.colorSpace),ie=r.convert(Se.type),se=S(Se.internalFormat,Me,ie,Se.normalized,Se.colorSpace);ve(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(E),se,E.width,E.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(E),se,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,se,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ne(P,E,G){let fe=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let oe=n.get(E.depthTexture);oe.__renderTarget=E;let Se=fe?E.depthTexture.image[0]:E.depthTexture.image;(!oe.__webglTexture||Se.width!==E.width||Se.height!==E.height)&&(Se.width=E.width,Se.height=E.height,E.depthTexture.needsUpdate=!0),fe?Te(E.depthTexture,0):ye(E.depthTexture,0);let Me=oe.__webglTexture,ie=ut(E),se=fe?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,we=E.depthTexture.format===Zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Oi)ve(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,se,Me,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,we,se,Me,0);else if(E.depthTexture.format===Zi)ve(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,se,Me,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,we,se,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Le(P){let E=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let fe=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),fe){let oe=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,fe.removeEventListener("dispose",oe)};fe.addEventListener("dispose",oe),E.__depthDisposeCallback=oe}E.__boundDepthTexture=fe}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(G)for(let fe=0;fe<6;fe++)Ne(E.__webglFramebuffer[fe],P,fe);else P.texture.mipmaps.length>0?Ne(E.__webglFramebuffer[0],P,0):Ne(E.__webglFramebuffer,P,0);else if(G){E.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[fe]),E.__webglDepthbuffer[fe]===void 0)E.__webglDepthbuffer[fe]=i.createRenderbuffer(),Be(E.__webglDepthbuffer[fe],P,!1);else{let oe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=E.__webglDepthbuffer[fe];i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,Se)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Be(E.__webglDepthbuffer,P,!1);else{let oe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,Se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(P,E,G){let fe=n.get(P);E!==void 0&&pe(fe.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Le(P)}function lt(P){let E=P.texture,G=n.get(P),fe=n.get(E);P.addEventListener("dispose",O),C(P);let oe=P.textures,Se=P.isWebGLCubeRenderTarget===!0,Me=oe.length>1;if(Me||(fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture()),fe.__version=E.version,a.memory.textures++),Se){G.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(E.mipmaps.length>0){G.__webglFramebuffer[ie]=[];for(let se=0;se<E.mipmaps.length;se++)G.__webglFramebuffer[ie][se]=i.createFramebuffer()}else G.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(E.mipmaps.length>0){G.__webglFramebuffer=[];for(let ie=0;ie<E.mipmaps.length;ie++)G.__webglFramebuffer[ie]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Me)for(let ie=0,se=oe.length;ie<se;ie++){let we=n.get(oe[ie]);we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&ve(P)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ie=0;ie<oe.length;ie++){let se=oe[ie];G.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[ie]);let we=r.convert(se.format,se.colorSpace),Oe=r.convert(se.type),N=S(se.internalFormat,we,Oe,se.normalized,se.colorSpace,P.isXRRenderTarget===!0),ee=ut(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,N,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,G.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Be(G.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Se){t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture),Ke(i.TEXTURE_CUBE_MAP,E);for(let ie=0;ie<6;ie++)if(E.mipmaps.length>0)for(let se=0;se<E.mipmaps.length;se++)pe(G.__webglFramebuffer[ie][se],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,se);else pe(G.__webglFramebuffer[ie],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);v(E)?M(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let ie=0,se=oe.length;ie<se;ie++){let we=oe[ie],Oe=n.get(we),N=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(N=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(N,Oe.__webglTexture),Ke(N,we),pe(G.__webglFramebuffer,P,we,i.COLOR_ATTACHMENT0+ie,N,0),v(we)&&M(N)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ie=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,fe.__webglTexture),Ke(ie,E),E.mipmaps.length>0)for(let se=0;se<E.mipmaps.length;se++)pe(G.__webglFramebuffer[se],P,E,i.COLOR_ATTACHMENT0,ie,se);else pe(G.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,ie,0);v(E)?M(ie):E.mipmaps.length>0&&i.texParameteri(ie,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&Le(P)}function F(P){let E=P.textures;for(let G=0,fe=E.length;G<fe;G++){let oe=E[G];if(v(oe)&&oe.mipmapsAutoUpdate===!0){let Se=w(P),Me=n.get(oe).__webglTexture;t.bindTexture(Se,Me),M(Se),t.unbindTexture()}}}let Ft=[];function ct(P){if(P.samples>0){if(ve(P)===!1){let E=P.textures,G=P.width,fe=P.height,oe=i.COLOR_BUFFER_BIT,Se=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(P),ie=E.length>1;if(ie)for(let we=0;we<E.length;we++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let we=0;we<E.length;we++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[we]);let Oe=n.get(E[we]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Oe,0)}i.blitFramebuffer(0,0,G,fe,0,0,G,fe,oe,i.NEAREST),l===!0&&(Ft.length=0,Ft.push(i.COLOR_ATTACHMENT0+we),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Ft.push(Se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ft))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let we=0;we<E.length;we++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,Me.__webglColorRenderbuffer[we]);let Oe=n.get(E[we]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,Oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function ut(P){return Math.min(s.maxSamples,P.samples)}function ve(P){let E=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ot(P){let E=a.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function Qe(P,E){let G=P.colorSpace,fe=P.format,oe=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Bn&&G!==Es&&(ft.getTransfer(G)===At?(fe!==li||oe!==Yn)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",G)),E}function nt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=qe,this.resetTextureUnits=ae,this.getTextureUnits=ue,this.setTextureUnits=be,this.setTexture2D=ye,this.setTexture2DArray=Ae,this.setTexture3D=Fe,this.setTextureCube=Te,this.rebindTextures=Ze,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ve,this.dispose=k}function Gb(i,e){function t(n,s=Es){let r,a=ft.getTransfer(s);if(n===Yn)return i.UNSIGNED_BYTE;if(n===uh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ff)return i.BYTE;if(n===Bf)return i.SHORT;if(n===Ca)return i.UNSIGNED_SHORT;if(n===hh)return i.INT;if(n===Ei)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===gn)return i.HALF_FLOAT;if(n===Hf)return i.ALPHA;if(n===Gf)return i.RGB;if(n===li)return i.RGBA;if(n===Oi)return i.DEPTH_COMPONENT;if(n===Zi)return i.DEPTH_STENCIL;if(n===dh)return i.RED;if(n===ph)return i.RED_INTEGER;if(n===qs)return i.RG;if(n===mh)return i.RG_INTEGER;if(n===gh)return i.RGBA_INTEGER;if(n===ml||n===gl||n===_l||n===xl)if(a===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ml)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===gl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_l)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ml)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===gl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_l)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_h||n===xh||n===yh||n===vh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_h)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mh||n===bh||n===Sh||n===wh||n===Eh||n===yl||n===Th)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Mh||n===bh)return a===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sh)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===wh)return r.COMPRESSED_R11_EAC;if(n===Eh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===yl)return r.COMPRESSED_RG11_EAC;if(n===Th)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ah||n===Rh||n===Ch||n===Ph||n===Ih||n===Lh||n===Dh||n===Nh||n===Uh||n===Oh||n===Fh||n===Bh||n===kh||n===zh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ah)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rh)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ch)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ph)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ih)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lh)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dh)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nh)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uh)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oh)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fh)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bh)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===kh)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zh)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hh||n===Gh||n===Vh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Hh)return a===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Gh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wh||n===Xh||n===vl||n===qh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===wr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Vb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wb=`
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

}`,dd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Oo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new an({vertexShader:Vb,fragmentShader:Wb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new We(new qt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pd=class extends vi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new dd,m={},y=t.getContextAttributes(),v=null,M=null,w=[],S=[],_=new ne,b=null,C=null,T=new fn;T.viewport=new Tt;let I=new fn;I.viewport=new Tt;let O=[T,I],D=new oh,U=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let ye=w[te];return ye===void 0&&(ye=new fa,w[te]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(te){let ye=w[te];return ye===void 0&&(ye=new fa,w[te]=ye),ye.getGripSpace()},this.getHand=function(te){let ye=w[te];return ye===void 0&&(ye=new fa,w[te]=ye),ye.getHandSpace()};function W(te){let ye=S.indexOf(te.inputSource);if(ye===-1)return;let Ae=w[ye];Ae!==void 0&&(Ae.update(te.inputSource,te.frame,c||a),Ae.dispatchEvent({type:te.type,data:te.inputSource}))}function z(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",J);for(let te=0;te<w.length;te++){let ye=S[te];ye!==null&&(S[te]=null,w[te].disconnect(ye))}U=null,k=null,g.reset();for(let te in m)delete m[te];if(e.setRenderTarget(v),d=null,u=null,f=null,s=null,M=null,qe.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),C!==null){let te=C.camera;te.fov=C.fov,te.zoom=C.zoom,te.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){o=te,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",z),s.addEventListener("inputsourceschange",J),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Fe=null,Te=null;y.depth&&(Te=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=y.stencil?Zi:Oi,Fe=y.stencil?wr:Ei);let ke={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(ke),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new tn(u.textureWidth,u.textureHeight,{format:li,type:Yn,depthTexture:new fs(u.textureWidth,u.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ae={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Ae),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new tn(d.framebufferWidth,d.framebufferHeight,{format:li,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),qe.setContext(s),qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(te){for(let ye=0;ye<te.removed.length;ye++){let Ae=te.removed[ye],Fe=S.indexOf(Ae);Fe>=0&&(S[Fe]=null,w[Fe].disconnect(Ae))}for(let ye=0;ye<te.added.length;ye++){let Ae=te.added[ye],Fe=S.indexOf(Ae);if(Fe===-1){for(let ke=0;ke<w.length;ke++)if(ke>=S.length){S.push(Ae),Fe=ke;break}else if(S[ke]===null){S[ke]=Ae,Fe=ke;break}if(Fe===-1)break}let Te=w[Fe];Te&&Te.connect(Ae)}}function Z(te,ye){ye===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(ye.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let ye=te.near,Ae=te.far;g.texture!==null&&(g.depthNear>0&&(ye=g.depthNear),g.depthFar>0&&(Ae=g.depthFar)),D.near=I.near=T.near=ye,D.far=I.far=T.far=Ae,(U!==D.near||k!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),U=D.near,k=D.far),D.layers.mask=te.layers.mask|6,T.layers.mask=D.layers.mask&-5,I.layers.mask=D.layers.mask&-3;let Fe=te.parent,Te=D.cameras;Z(D,Fe);for(let ke=0;ke<Te.length;ke++)Z(Te[ke],Fe);D.projectionMatrix.copy(T.projectionMatrix),D.projectionMatrixInverse.copy(T.projectionMatrixInverse),C===null&&te.isPerspectiveCamera&&(C={camera:te,fov:te.fov,zoom:te.zoom}),ae(te,D,Fe)};function ae(te,ye,Ae){Ae===null?te.matrix.copy(ye.matrixWorld):(te.matrix.copy(Ae.matrixWorld),te.matrix.invert(),te.matrix.multiply(ye.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(ye.projectionMatrix),te.projectionMatrixInverse.copy(ye.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=ur*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(te){l=te,u!==null&&(u.fixedFoveation=te),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=te)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(te){return m[te]};let ue=null;function be(te,ye){if(h=ye.getViewerPose(c||a),p=ye,h!==null){let Ae=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let Fe=!1;Ae.length!==D.cameras.length&&(D.cameras.length=0,Fe=!0);for(let Ve=0;Ve<Ae.length;Ve++){let Ke=Ae[Ve],rt=null;if(d!==null)rt=d.getViewport(Ke);else{let xe=f.getViewSubImage(u,Ke);rt=xe.viewport,Ve===0&&(e.setRenderTargetTextures(M,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(M))}let re=O[Ve];re===void 0&&(re=new fn,re.layers.enable(Ve),re.viewport=new Tt,O[Ve]=re),re.matrix.fromArray(Ke.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(Ke.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(rt.x,rt.y,rt.width,rt.height),Ve===0&&(D.matrix.copy(re.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Fe===!0&&D.cameras.push(re)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let Ve=f.getDepthInformation(Ae[0]);Ve&&Ve.isValid&&Ve.texture&&g.init(Ve,s.renderState)}if(Te&&Te.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let Ve=0;Ve<Ae.length;Ve++){let Ke=Ae[Ve].camera;if(Ke){let rt=m[Ke];rt||(rt=new Oo,m[Ke]=rt);let re=f.getCameraImage(Ke);rt.sourceTexture=re}}}}for(let Ae=0;Ae<w.length;Ae++){let Fe=S[Ae],Te=w[Ae];Fe!==null&&Te!==void 0&&Te.update(Fe,ye,c||a)}ue&&ue(te,ye),ye.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ye}),p=null}let qe=new K0;qe.setAnimationLoop(be),this.setAnimationLoop=function(te){ue=te},this.dispose=function(){}}},Xb=new Je,rg=new ot;rg.set(-1,0,0,0,1,0,0,0,1);function qb(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,ed(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,v,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&d(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,y,v):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===mn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===mn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=e.get(m),v=y.envMap,M=y.envMapRotation;v&&(g.envMap.value=v,g.envMapRotation.value.setFromMatrix4(Xb.makeRotationFromEuler(M)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(rg),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=v*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===mn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Yb(i,e,t,n){let s={},r={};function a(y,v){let M=v.program;n.uniformBlockBinding(y,M,s[y.id])}function o(y,v){let M=s[y.id];M===void 0&&(p(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",g));let w=v.program;n.updateUBOMapping(y,w);let S=e.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function l(y){let v=i.createBuffer(),M=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function c(y){let v=s[y.id],M=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let S=0,_=M.length;S<_;S++){let b=M[S];if(Array.isArray(b))for(let C=0,T=b.length;C<T;C++)h(b[C],S,C,w);else h(b,S,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,v,M,w){if(u(y,v,M,w)===!0){let S=y.__offset,_=y.value;if(Array.isArray(_)){let b=0;for(let C=0;C<_.length;C++){let T=_[C],I=x(T,!0);f(T,y.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,y.__data)}}function f(y,v,M){typeof y=="number"||typeof y=="boolean"?v[M]=y:y.isMatrix3?(v[M]=y.elements[0],v[M+1]=y.elements[1],v[M+2]=y.elements[2],v[M+3]=0,v[M+4]=y.elements[3],v[M+5]=y.elements[4],v[M+6]=y.elements[5],v[M+7]=0,v[M+8]=y.elements[6],v[M+9]=y.elements[7],v[M+10]=y.elements[8],v[M+11]=0):ArrayBuffer.isView(y)?v.set(y.subarray(0,v.length-M),M):y.toArray(v,M)}function u(y,v,M,w){let S=y.value,_=v+"_"+M;if(Array.isArray(S)){w[_]===void 0&&(w[_]=[]);let b=w[_],C=!1;for(let T=0;T<S.length;T++)d(S[T],b,T)===!0&&(C=!0);return C}return d(S,w,_)}function d(y,v,M){if(v[M]===void 0)return typeof y=="number"||typeof y=="boolean"?v[M]=y:ArrayBuffer.isView(y)?v[M]=y.slice():v[M]=y.clone(),!0;{let w=v[M];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return v[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function p(y){let v=y.uniforms,M=0,w=16;for(let _=0,b=v.length;_<b;_++){let C=Array.isArray(v[_])?v[_]:[v[_]];for(let T=0,I=C.length;T<I;T++){let O=C[T],D=Array.isArray(O.value)?O.value:[O.value],U=Array.isArray(v[_])||Array.isArray(O.value),k=M;for(let z=0,J=D.length;z<J;z++){let Z=D[z],ae=x(Z,U),ue=M%w,be=ue%ae.boundary,qe=ue+be;M+=be,qe!==0&&w-qe<ae.storage&&(M+=w-qe),z===0&&(k=M),M+=ae.storage}let W=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new W((M-k)/Float32Array.BYTES_PER_ELEMENT),O.__offset=k}}let S=M%w;return S>0&&(M+=w-S),y.__size=M,y.__cache={},this}function x(y,v){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",y),v===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(y){let v=y.target;v.removeEventListener("dispose",g),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var Zb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ki=null;function Kb(){return Ki===null&&(Ki=new ks(Zb,16,16,qs,gn),Ki.name="DFG_LUT",Ki.minFilter=dn,Ki.magFilter=dn,Ki.wrapS=ri,Ki.wrapT=ri,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}var jh=class{constructor(e={}){let{canvas:t=g0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Yn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,g=new Set([gh,mh,ph]),m=new Set([Yn,Ei,Ca,wr,uh,fh]),y=new Uint32Array(4),v=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,_=[],b=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,I=!1,O=null,D=null,U=null,k=null;this._outputColorSpace=Lt;let W=0,z=0,J=null,Z=-1,ae=null,ue=new Tt,be=new Tt,qe=null,te=new Ie(0),ye=0,Ae=t.width,Fe=t.height,Te=1,ke=null,yt=null,Ve=new Tt(0,0,Ae,Fe),Ke=new Tt(0,0,Ae,Fe),rt=!1,re=new zs,xe=new Xc,X=!1,ce=!1,pe=new Je,Be=new L,Ne=new Tt,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ze=!1;function lt(){return J===null?Te:1}let F=n;function Ft(A,B){return t.getContext(A,B)}let ct,ut,ve,Ot,Qe,nt,P,E,G,fe,oe,Se,Me,ie,se,we,Oe,N,ee,de,H,$,he;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",me,!1),F===null){let B="webgl2";if(F=Ft(B,A),F===null)throw Ft(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ee()}catch(A){throw t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",me,!1),tt("WebGLRenderer: "+A.message),A}function Ee(){ct=new aM(F),ct.init(),H=new Gb(F,ct),ut=new K1(F,ct,e,H),ve=new zb(F,ct),ut.reversedDepthBuffer&&u&&ve.buffers.depth.setReversed(!0),D=F.createFramebuffer(),U=F.createFramebuffer(),k=F.createFramebuffer(),Ot=new cM(F),Qe=new Tb,nt=new Hb(F,ct,ve,Qe,ut,H,Ot),P=new rM(T),E=new ly(F),$=new Y1(F,E),G=new oM(F,E,Ot,$),fe=new uM(F,G,E,$,Ot),N=new hM(F,ut,nt),se=new $1(Qe),oe=new Eb(T,P,ct,ut,$,se),Se=new qb(T,Qe),Me=new Rb,ie=new Nb(ct),Oe=new q1(T,P,ve,fe,p,l),we=new kb(T,fe,ut),he=new Yb(F,Ot,ut,ve),ee=new Z1(F,ct,Ot),de=new lM(F,ct,Ot),Ot.programs=oe.programs,T.capabilities=ut,T.extensions=ct,T.properties=Qe,T.renderLists=Me,T.shadowMap=we,T.state=ve,T.info=Ot}x!==Yn&&(C=new dM(x,t.width,t.height,o,s,r));let Q=new pd(T,F);this.xr=Q,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let A=ct.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ct.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(A){A===void 0||A===Te||(Te=A,this.setSize(Ae,Fe,!1))},this.getSize=function(A){return A.set(Ae,Fe)},this.setSize=function(A,B,K=!0){if(Q.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=A,Fe=B,t.width=Math.floor(A*Te),t.height=Math.floor(B*Te),K===!0&&(t.style.width=A+"px",t.style.height=B+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(Ae*Te,Fe*Te).floor()},this.setDrawingBufferSize=function(A,B,K){Ae=A,Fe=B,Te=K,t.width=Math.floor(A*K),t.height=Math.floor(B*K),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,B)},this.setEffects=function(A){if(x===Yn){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let B=0;B<A.length;B++)if(A[B].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ue)},this.getViewport=function(A){return A.copy(Ve)},this.setViewport=function(A,B,K,V){A.isVector4?Ve.set(A.x,A.y,A.z,A.w):Ve.set(A,B,K,V),ve.viewport(ue.copy(Ve).multiplyScalar(lt()).round())},this.getScissor=function(A){return A.copy(Ke)},this.setScissor=function(A,B,K,V){A.isVector4?Ke.set(A.x,A.y,A.z,A.w):Ke.set(A,B,K,V),ve.scissor(be.copy(Ke).multiplyScalar(lt()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(A){ve.setScissorTest(rt=A)},this.setOpaqueSort=function(A){ke=A},this.setTransparentSort=function(A){yt=A},this.getClearColor=function(A){return A.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,K=!0){let V=0;if(A){let q=!1;if(J!==null){let Ce=J.texture.format;q=g.has(Ce)}if(q){let Ce=J.texture.type,He=m.has(Ce),Pe=Oe.getClearColor(),Ue=Oe.getClearAlpha(),et=Pe.r,st=Pe.g,vt=Pe.b;He?(y[0]=et,y[1]=st,y[2]=vt,y[3]=Ue,F.clearBufferuiv(F.COLOR,0,y)):(v[0]=et,v[1]=st,v[2]=vt,v[3]=Ue,F.clearBufferiv(F.COLOR,0,v))}else V|=F.COLOR_BUFFER_BIT}B&&(V|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",me,!1),C!==null&&C.dispose(),Oe.dispose(),Me.dispose(),ie.dispose(),nt.dispose(),Qe.dispose(),P.dispose(),fe.dispose(),G.dispose(),$.dispose(),he.dispose(),oe.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Rp),Q.removeEventListener("sessionend",Cp),tr.stop()};function ze(A){A.preventDefault(),Ro("WebGLRenderer: Context Lost."),I=!0}function ge(){Ro("WebGLRenderer: Context Restored."),I=!1;let A=Ot.autoReset,B=we.enabled,K=we.autoUpdate,V=we.needsUpdate,q=we.type;Ee(),Ot.autoReset=A,we.enabled=B,we.autoUpdate=K,we.needsUpdate=V,we.type=q}function me(A){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function $e(A){let B=A.target;B.removeEventListener("dispose",$e),_t(B)}function _t(A){pi(A),Qe.remove(A)}function pi(A){let B=Qe.get(A).programs;B!==void 0&&(B.forEach(function(K){oe.releaseProgram(K)}),(A.isShaderMaterial||A.isNodeMaterial)&&oe.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,K,V,q,Ce){B===null&&(B=Le);let He=q.isMesh&&q.matrixWorld.determinantAffine()<0,Pe=A_(A,B,K,V,q);ve.setMaterial(V,He);let Ue=K.index,et=1;if(V.wireframe===!0){if(Ue=G.getWireframeAttribute(K),Ue===void 0)return;et=2}let st=K.drawRange,vt=K.attributes.position,Xe=st.start*et,mt=(st.start+st.count)*et;Ce!==null&&(Xe=Math.max(Xe,Ce.start*et),mt=Math.min(mt,(Ce.start+Ce.count)*et)),Ue!==null?(Xe=Math.max(Xe,0),mt=Math.min(mt,Ue.count)):vt!=null&&(Xe=Math.max(Xe,0),mt=Math.min(mt,vt.count));let Jt=mt-Xe;if(Jt<0||Jt===1/0)return;$.setup(q,V,Pe,K,Ue);let Ht,Bt=ee;if(Ue!==null&&(Ht=E.get(Ue),Bt=de,Bt.setIndex(Ht)),q.isMesh)V.wireframe===!0?(ve.setLineWidth(V.wireframeLinewidth*lt()),Bt.setMode(F.LINES)):Bt.setMode(F.TRIANGLES);else if(q.isLine){let Rn=V.linewidth;Rn===void 0&&(Rn=1),ve.setLineWidth(Rn*lt()),q.isLineSegments?Bt.setMode(F.LINES):q.isLineLoop?Bt.setMode(F.LINE_LOOP):Bt.setMode(F.LINE_STRIP)}else q.isPoints?Bt.setMode(F.POINTS):q.isSprite&&Bt.setMode(F.TRIANGLES);if(q.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))Bt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Rn=q._multiDrawStarts,Ge=q._multiDrawCounts,Un=q._multiDrawCount,Ct=Ue?E.get(Ue).bytesPerElement:1,nr=Qe.get(V).currentProgram.getUniforms();for(let Cn=0;Cn<Un;Cn++)nr.setValue(F,"_gl_DrawID",Cn),Bt.render(Rn[Cn]/Ct,Ge[Cn])}else if(q.isInstancedMesh)Bt.renderInstances(Xe,Jt,q.count);else if(K.isInstancedBufferGeometry){let Rn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ge=Math.min(K.instanceCount,Rn);Bt.renderInstances(Xe,Jt,Ge)}else Bt.render(Xe,Jt)};function Ap(A,B,K,V){O!==null&&A.isNodeMaterial&&O.setObject(V,A),X===!0&&se.setState(A,K,!1),A.transparent===!0&&A.side===jt&&A.forceSinglePass===!1?(A.side=mn,A.needsUpdate=!0,oo(A,B,V),A.side=Xi,A.needsUpdate=!0,oo(A,B,V),A.side=jt):oo(A,B,V)}this.compile=function(A,B,K=null){K===null&&(K=A),O!==null&&O.renderStart(A,B,K),S=ie.get(K),S.init(B),b.push(S),K.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),A!==K&&A.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),ce=this.localClippingEnabled,X=se.init(this.clippingPlanes,ce),X===!0&&se.setGlobalState(this.clippingPlanes,B),O!==null&&we.render(S.state.shadowsArray,K,B);let V=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Ce=q.material;if(Ce)if(Array.isArray(Ce))for(let He=0;He<Ce.length;He++){let Pe=Ce[He];Ap(Pe,K,B,q),V.add(Pe)}else Ap(Ce,K,B,q),V.add(Ce)}),S=b.pop(),O!==null&&O.renderEnd(),V},this.compileAsync=function(A,B,K=null){let V=this.compile(A,B,K);return new Promise(q=>{function Ce(){if(V.forEach(function(He){let Ue=Qe.get(He).currentProgram;(Ue===void 0||Ue.isReady())&&V.delete(He)}),V.size===0){q(A);return}setTimeout(Ce,10)}ct.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Ou=null;function E_(A){Ou&&Ou(A)}function Rp(){tr.stop()}function Cp(){tr.start()}let tr=new K0;tr.setAnimationLoop(E_),typeof self<"u"&&tr.setContext(self),this.setAnimationLoop=function(A){Ou=A,Q.setAnimationLoop(A),A===null?tr.stop():tr.start()},Q.addEventListener("sessionstart",Rp),Q.addEventListener("sessionend",Cp),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;O!==null&&O.renderStart(A,B);let K=Q.enabled===!0&&Q.isPresenting===!0,V=C!==null&&(J===null||K)&&C.begin(T,J);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(B),B=Q.getCamera()),A.isScene===!0&&A.onBeforeRender(T,A,B,J),S=ie.get(A,b.length),S.init(B),S.state.textureUnits=nt.getTextureUnits(),b.push(S),pe.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?xe.setFromArrayCamera(B):re.setFromProjectionMatrix(pe,ai,B.reversedDepth),ce=this.localClippingEnabled,X=se.init(this.clippingPlanes,ce),w=Me.get(A,_.length),w.init(),_.push(w),this.info.render.frame++,Q.enabled===!0&&Q.isPresenting===!0){let He=T.xr.getDepthSensingMesh();He!==null&&Fu(He,B,-1/0,T.sortObjects)}Fu(A,B,0,T.sortObjects),w.finish(),O!==null&&O.updateLights(S.state.lightsArray),T.sortObjects===!0&&w.sort(ke,yt),Ze=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,Ze&&Oe.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),X===!0&&se.beginShadows();let q=S.state.shadowsArray;if(we.render(q,A,B),X===!0&&se.endShadows(),(V&&C.hasRenderPass())===!1){let He=w.opaque,Pe=w.transmissive;if(S.setupLights(),B.isArrayCamera){let Ue=B.cameras;if(Pe.length>0)for(let et=0,st=Ue.length;et<st;et++){let vt=Ue[et];Ip(He,Pe,A,vt)}Ze&&Oe.render(A);for(let et=0,st=Ue.length;et<st;et++){let vt=Ue[et];Pp(w,A,vt,vt.viewport)}}else Pe.length>0&&Ip(He,Pe,A,B),Ze&&Oe.render(A),Pp(w,A,B)}J!==null&&z===0&&(nt.updateMultisampleRenderTarget(J),nt.updateRenderTargetMipmap(J)),V&&C.end(T),A.isScene===!0&&A.onAfterRender(T,A,B),$.resetDefaultState(),Z=-1,ae=null,b.pop(),b.length>0?(S=b[b.length-1],nt.setTextureUnits(S.state.textureUnits),X===!0&&se.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,O!==null&&O.renderEnd()};function Fu(A,B,K,V){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let He=B.isArrayCamera?xe:re;if(!A.frustumCulled||A.intersectsFrustum(He)){V&&Ne.setFromMatrixPosition(A.matrixWorld).applyMatrix4(pe);let Pe=fe.update(A),Ue=A.material;Ue.visible&&w.push(A,Pe,Ue,K,Ne.z,null,B)}}else if(A.isMesh||A.isLine||A.isPoints){let He=B.isArrayCamera?xe:re;if(!A.frustumCulled||A.intersectsFrustum(He)){let Pe=fe.update(A),Ue=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ne.copy(A.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Ne.copy(Pe.boundingSphere.center)),Ne.applyMatrix4(A.matrixWorld).applyMatrix4(pe)),Array.isArray(Ue)){let et=Pe.groups;for(let st=0,vt=et.length;st<vt;st++){let Xe=et[st],mt=Ue[Xe.materialIndex];mt&&mt.visible&&w.push(A,Pe,mt,K,Ne.z,Xe,B)}}else Ue.visible&&w.push(A,Pe,Ue,K,Ne.z,null,B)}}}let Ce=A.children;for(let He=0,Pe=Ce.length;He<Pe;He++)Fu(Ce[He],B,K,V)}function Pp(A,B,K,V){let{opaque:q,transmissive:Ce,transparent:He}=A;S.setupLightsView(K),X===!0&&se.setGlobalState(T.clippingPlanes,K),V&&ve.viewport(ue.copy(V)),q.length>0&&$l(q,B,K),Ce.length>0&&$l(Ce,B,K),He.length>0&&$l(He,B,K),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Ip(A,B,K,V){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[V.id]===void 0){let Xe=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[V.id]=new tn(1,1,{generateMipmaps:!0,type:Xe?gn:Yn,minFilter:Yi,samples:Math.max(4,ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}let Ce=S.state.transmissionRenderTarget[V.id],He=V.viewport||ue;Ce.setSize(He.z*T.transmissionResolutionScale,He.w*T.transmissionResolutionScale);let Pe=T.getRenderTarget(),Ue=T.getActiveCubeFace(),et=T.getActiveMipmapLevel();T.setRenderTarget(Ce),T.getClearColor(te),ye=T.getClearAlpha(),ye<1&&T.setClearColor(16777215,.5),T.clear(),Ze&&Oe.render(K);let st=T.toneMapping;T.toneMapping=qi;let vt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),S.setupLightsView(V),X===!0&&se.setGlobalState(T.clippingPlanes,V),$l(A,K,V),nt.updateMultisampleRenderTarget(Ce),nt.updateRenderTargetMipmap(Ce),ct.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let mt=0,Jt=B.length;mt<Jt;mt++){let Ht=B[mt],{object:Bt,geometry:Rn,material:Ge,group:Un}=Ht;if(Ge.side===jt&&Bt.layers.test(V.layers)){let Ct=Ge.side;Ge.side=mn,Ge.needsUpdate=!0,Lp(Bt,K,V,Rn,Ge,Un),Ge.side=Ct,Ge.needsUpdate=!0,Xe=!0}}Xe===!0&&(nt.updateMultisampleRenderTarget(Ce),nt.updateRenderTargetMipmap(Ce))}T.setRenderTarget(Pe,Ue,et),T.setClearColor(te,ye),vt!==void 0&&(V.viewport=vt),T.toneMapping=st}function $l(A,B,K){let V=B.isScene===!0?B.overrideMaterial:null;for(let q=0,Ce=A.length;q<Ce;q++){let He=A[q],{object:Pe,geometry:Ue,group:et}=He,st=He.material;st.allowOverride===!0&&V!==null&&(st=V),Pe.layers.test(K.layers)&&Lp(Pe,B,K,Ue,st,et)}}function Lp(A,B,K,V,q,Ce){O!==null&&q.isNodeMaterial&&O.setObject(A,q),A.onBeforeRender(T,B,K,V,q,Ce),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(T,B,K,V,A,Ce),q.transparent===!0&&q.side===jt&&q.forceSinglePass===!1?(q.side=mn,q.needsUpdate=!0,T.renderBufferDirect(K,B,V,q,A,Ce),q.side=Xi,q.needsUpdate=!0,T.renderBufferDirect(K,B,V,q,A,Ce),q.side=jt):T.renderBufferDirect(K,B,V,q,A,Ce),A.onAfterRender(T,B,K,V,q,Ce)}function Dp(A){let B=0;for(let K of A)K.texture!==null&&B++;return B}function oo(A,B,K){B.isScene!==!0&&(B=Le);let V=Qe.get(A),q=S.state.lights,Ce=S.state.shadowsArray,He=q.state.version,Pe=oe.getParameters(A,q.state,Ce,B,K,S.state.lightProbeGridArray),Ue=oe.getProgramCacheKey(Pe),et=V.programs;V.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?B.environment:null,V.fog=B.fog;let st=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;V.envMap=P.get(A.envMap||V.environment,st),V.envMapRotation=V.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,et===void 0&&(A.addEventListener("dispose",$e),et=new Map,V.programs=et,V.programVariants=new Map);let vt=et.get(Ue);if(vt!==void 0){if(V.currentProgram===vt&&V.lightsStateVersion===He)return Up(A,Pe),vt}else Pe.uniforms=oe.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,K,Pe),A.onBeforeCompile(Pe,T),vt=oe.acquireProgram(Pe,Ue),et.set(Ue,vt),V.uniforms=Pe.uniforms;let Xe=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Xe.clippingPlanes=se.uniform),Up(A,Pe),V.needsLights=C_(A),V.lightsStateVersion=He,V.needsLights&&(Xe.ambientLightColor.value=q.state.ambient,Xe.sunLights.value=q.state.sun,Xe.sunLightShadows.value=q.state.sunShadow,Xe.directionalLights.value=q.state.directional,Xe.directionalLightShadows.value=q.state.directionalShadow,Xe.spotLights.value=q.state.spot,Xe.spotLightShadows.value=q.state.spotShadow,Xe.rectAreaLights.value=q.state.rectArea,Xe.ltc_1.value=q.state.rectAreaLTC1,Xe.ltc_2.value=q.state.rectAreaLTC2,Xe.pointLights.value=q.state.point,Xe.pointLightShadows.value=q.state.pointShadow,Xe.hemisphereLights.value=q.state.hemi,Xe.sunShadowMatrix.value=q.state.sunShadowMatrix,Xe.sunShadowCascade.value=q.state.sunShadowCascade,Xe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Xe.spotLightMatrix.value=q.state.spotLightMatrix,Xe.spotLightMap.value=q.state.spotLightMap,Xe.pointShadowMatrix.value=q.state.pointShadowMatrix),V.numLightProbeGrids=Dp(S.state.lightProbeGridArray),V.currentProgram=vt,V.uniformsList=null,vt}function T_(A,B,K,V,q){let Ce=Qe.get(A),He=Ce.currentProgram.id+","+V+","+q,Pe=Ce.programVariants.get(He);return Pe===void 0?(Pe=oo(A,B,K),Ce.programVariants.set(He,Pe)):(Ce.currentProgram=Pe,Ce.uniformsList=null,Ce.outputColorSpace=V,Ce.toneMapping=q),Pe}function Np(A){if(A.uniformsList===null){let B=A.currentProgram.getUniforms();A.uniformsList=Ia.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function Up(A,B){let K=Qe.get(A);K.outputColorSpace=B.outputColorSpace,K.batching=B.batching,K.batchingColor=B.batchingColor,K.instancing=B.instancing,K.instancingColor=B.instancingColor,K.instancingMorph=B.instancingMorph,K.skinning=B.skinning,K.morphTargets=B.morphTargets,K.morphNormals=B.morphNormals,K.morphColors=B.morphColors,K.morphTargetsCount=B.morphTargetsCount,K.numClippingPlanes=B.numClippingPlanes,K.numIntersection=B.numClipIntersection,K.vertexAlphas=B.vertexAlphas,K.vertexTangents=B.vertexTangents,K.toneMapping=B.toneMapping}function A_(A,B,K,V,q){B.isScene!==!0&&(B=Le),nt.resetTextureUnits();let Ce=B.fog,He=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?B.environment:null,Pe=J===null?T.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ft.workingColorSpace,Ue=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,et=P.get(V.envMap||He,Ue),st=V.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,vt=!!K.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Xe=!!K.morphAttributes.position,mt=!!K.morphAttributes.normal,Jt=!!K.morphAttributes.color,Ht=qi;V.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ht=T.toneMapping);let Bt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Rn=Bt!==void 0?Bt.length:0,Ge=Qe.get(V),Un=S.state.lights;if(X===!0&&(ce===!0||A!==ae)){let Wt=A===ae&&V.id===Z;se.setState(V,A,Wt)}let Ct=!1,nr=!1;V.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==Un.state.version||q.isBatchedMesh&&Ge.batching===!1||!q.isBatchedMesh&&Ge.batching===!0||q.isBatchedMesh&&Ge.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ge.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ge.instancing===!1||!q.isInstancedMesh&&Ge.instancing===!0||q.isSkinnedMesh&&Ge.skinning===!1||!q.isSkinnedMesh&&Ge.skinning===!0||q.isInstancedMesh&&Ge.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ge.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ge.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ge.instancingMorph===!1&&q.morphTexture!==null||Ge.envMap!==et||V.fog===!0&&Ge.fog!==Ce||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==se.numPlanes||Ge.numIntersection!==se.numIntersection)||Ge.vertexAlphas!==st||Ge.vertexTangents!==vt||Ge.morphTargets!==Xe||Ge.morphNormals!==mt||Ge.morphColors!==Jt||Ge.morphTargetsCount!==Rn||Ge.numLightProbeGrids!==Dp(S.state.lightProbeGridArray)?Ct=!0:(Ge.outputColorSpace!==Pe||Ge.toneMapping!==Ht)&&(nr=!0):(Ct=!0,Ge.__version=V.version);let Cn=Ge.currentProgram;(Ct===!0||nr===!0)&&(Cn=nr===!0?T_(V,B,q,Pe,Ht):oo(V,B,q),O&&V.isNodeMaterial&&O.onUpdateProgram(V,Cn,Ge));let Jl=!1,Ls=!1,ir=!1,Et=Cn.getUniforms(),Mn=Ge.uniforms;if(ve.useProgram(Cn.program)&&(Jl=!0,Ls=!0,ir=!0),V.id!==Z&&(Z=V.id,Ls=!0),Jl||ae!==A){ve.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Et.setValue(F,"projectionMatrix",A.projectionMatrix),Et.setValue(F,"viewMatrix",A.matrixWorldInverse);let un=Et.map.cameraPosition;un!==void 0&&un.setValue(F,Be.setFromMatrixPosition(A.matrixWorld)),ut.logarithmicDepthBuffer&&Et.setValue(F,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Et.setValue(F,"isOrthographic",A.isOrthographicCamera===!0),ae!==A&&(ae=A,Ls=!0,ir=!0)}if(Ge.needsLights&&(Un.state.sunShadowMap.length>0&&Et.setValue(F,"sunShadowMap",Un.state.sunShadowMap,nt),Un.state.directionalShadowMap.length>0&&Et.setValue(F,"directionalShadowMap",Un.state.directionalShadowMap,nt),Un.state.spotShadowMap.length>0&&Et.setValue(F,"spotShadowMap",Un.state.spotShadowMap,nt),Un.state.pointShadowMap.length>0&&Et.setValue(F,"pointShadowMap",Un.state.pointShadowMap,nt)),q.isSkinnedMesh){Et.setOptional(F,q,"bindMatrix"),Et.setOptional(F,q,"bindMatrixInverse");let Wt=q.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),Et.setValue(F,"boneTexture",Wt.boneTexture,nt))}q.isBatchedMesh&&(Et.setOptional(F,q,"batchingTexture"),Et.setValue(F,"batchingTexture",q._matricesTexture,nt),Et.setOptional(F,q,"batchingIdTexture"),Et.setValue(F,"batchingIdTexture",q._indirectTexture,nt),Et.setOptional(F,q,"batchingColorTexture"),q._colorsTexture!==null&&Et.setValue(F,"batchingColorTexture",q._colorsTexture,nt));let mi=K.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&N.update(q,K,Cn),(Ls||Ge.receiveShadow!==q.receiveShadow)&&(Ge.receiveShadow=q.receiveShadow,Et.setValue(F,"receiveShadow",q.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&B.environment!==null&&(Mn.envMapIntensity.value=B.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=Kb()),Ls){if(Et.setValue(F,"toneMappingExposure",T.toneMappingExposure),Ge.needsLights&&R_(Mn,ir),Ce&&V.fog===!0&&Se.refreshFogUniforms(Mn,Ce),Se.refreshMaterialUniforms(Mn,V,Te,Fe,S.state.transmissionRenderTarget[A.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){let Wt=M,un=0;for(let Pi of S.state.lightProbeGridArray)Pi.texture!==null&&(Wt.textures[un]=Pi.texture,Wt.min[un]=Pi.boundingBox.min,Wt.max[un]=Pi.boundingBox.max,Wt.resolution[un]=Pi.resolution,Wt.intensity[un]=Pi.intensity,un++);for(let Pi in Wt)Wt[Pi].length=un;Mn.probesSH.value=Wt.textures,Mn.probesMin.value=Wt.min,Mn.probesMax.value=Wt.max,Mn.probesResolution.value=Wt.resolution,Mn.probesIntensity.value=Wt.intensity}Ia.upload(F,Np(Ge),Mn,nt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ia.upload(F,Np(Ge),Mn,nt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Et.setValue(F,"center",q.center),Et.setValue(F,"modelViewMatrix",q.modelViewMatrix),Et.setValue(F,"normalMatrix",q.normalMatrix),Et.setValue(F,"modelMatrix",q.matrixWorld),V.uniformsGroups!==void 0){let Wt=V.uniformsGroups;for(let un=0,Pi=Wt.length;un<Pi;un++){let Fp=Wt[un];he.update(Fp,Cn),he.bind(Fp,Cn)}}return Cn}function R_(A,B){A.ambientLightColor.needsUpdate=B,A.sunLights.needsUpdate=B,A.sunLightShadows.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function C_(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(A,B,K){let V=Qe.get(A);V.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Qe.get(A.texture).__webglTexture=B,Qe.get(A.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:K,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){let K=Qe.get(A);K.__webglFramebuffer=B,K.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,K=0){J=A,W=B,z=K;let V=null,q=!1,Ce=!1;if(A){let Pe=Qe.get(A);if(Pe.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(F.FRAMEBUFFER,Pe.__webglFramebuffer),ue.copy(A.viewport),be.copy(A.scissor),qe=A.scissorTest,ve.viewport(ue),ve.scissor(be),ve.setScissorTest(qe),Z=-1;return}else if(Pe.__webglFramebuffer===void 0)nt.setupRenderTarget(A);else if(Pe.__hasExternalTextures)nt.rebindTextures(A,Qe.get(A.texture).__webglTexture,Qe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let st=A.depthTexture;if(Pe.__boundDepthTexture!==st){if(st!==null&&Qe.has(st)&&(A.width!==st.image.width||A.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(A)}}let Ue=A.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Ce=!0);let et=Qe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(et[B])?V=et[B][K]:V=et[B],q=!0):A.samples>0&&nt.useMultisampledRTT(A)===!1?V=Qe.get(A).__webglMultisampledFramebuffer:Array.isArray(et)?V=et[K]:V=et,ue.copy(A.viewport),be.copy(A.scissor),qe=A.scissorTest}else ue.copy(Ve).multiplyScalar(Te).round(),be.copy(Ke).multiplyScalar(Te).round(),qe=rt;if(K!==0&&(V=D),ve.bindFramebuffer(F.FRAMEBUFFER,V)&&ve.drawBuffers(A,V),ve.viewport(ue),ve.scissor(be),ve.setScissorTest(qe),q){let Pe=Qe.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+B,Pe.__webglTexture,K)}else if(Ce){let Pe=B;for(let Ue=0;Ue<A.textures.length;Ue++){let et=Qe.get(A.textures[Ue]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ue,et.__webglTexture,K,Pe)}}else if(A!==null&&K!==0){let Pe=Qe.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Pe.__webglTexture,K)}Z=-1};function Op(A){let B=Qe.get(A);return(B.__readFormat!==A.format||B.__readType!==A.type)&&(B.__readFormat=A.format,B.__readType=A.type,B.__formatReadable=ut.textureFormatReadable(A.format),B.__typeReadable=ut.textureTypeReadable(A.type)),B}this.readRenderTargetPixels=function(A,B,K,V,q,Ce,He,Pe=0){if(!(A&&A.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Qe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&He!==void 0&&(Ue=Ue[He]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue){let et=ve.getBoundFramebuffer(F.READ_FRAMEBUFFER);ve.bindFramebuffer(F.READ_FRAMEBUFFER,Ue);try{let st=A.textures[Pe],vt=st.format,Xe=st.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Pe);let mt=Op(st);if(mt.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(mt.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-V&&K>=0&&K<=A.height-q&&F.readPixels(B,K,V,q,H.convert(vt),H.convert(Xe),Ce)}finally{ve.bindFramebuffer(F.READ_FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(A,B,K,V,q,Ce,He,Pe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Qe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&He!==void 0&&(Ue=Ue[He]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue)if(B>=0&&B<=A.width-V&&K>=0&&K<=A.height-q){let et=ve.getBoundFramebuffer(F.READ_FRAMEBUFFER);ve.bindFramebuffer(F.READ_FRAMEBUFFER,Ue);let st=A.textures[Pe],vt=st.format,Xe=st.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Pe);let mt=Op(st);if(mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Jt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Jt),F.bufferData(F.PIXEL_PACK_BUFFER,Ce.byteLength,F.STREAM_READ),F.readPixels(B,K,V,q,H.convert(vt),H.convert(Xe),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),ve.bindFramebuffer(F.READ_FRAMEBUFFER,et);let Ht=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await x0(F,Ht,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Jt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Ce),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Jt),F.deleteSync(Ht),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,K=0){let V=Math.pow(2,-K),q=Math.floor(A.image.width*V),Ce=Math.floor(A.image.height*V),He=B!==null?B.x:0,Pe=B!==null?B.y:0;nt.setTexture2D(A,0),ve.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,K,0,0,He,Pe,q,Ce),ve.unbindTexture()},this.copyTextureToTexture=function(A,B,K=null,V=null,q=0,Ce=0){let He,Pe,Ue,et,st,vt,Xe,mt,Jt,Ht=A.isCompressedTexture?A.mipmaps[Ce]:A.image;if(K!==null)He=K.max.x-K.min.x,Pe=K.max.y-K.min.y,Ue=K.isBox3?K.max.z-K.min.z:1,et=K.min.x,st=K.min.y,vt=K.isBox3?K.min.z:0;else{let Et=Math.pow(2,-q);He=Math.floor(A.width*Et),Pe=Math.floor(A.height*Et),A.isDataArrayTexture?Ue=Ht.depth:A.isData3DTexture?Ue=Math.floor(Ht.depth*Et):Ue=1,et=0,st=0,vt=0}V!==null?(Xe=V.x,mt=V.y,Jt=V.z):(Xe=0,mt=0,Jt=0);let Bt=H.convert(B.format),Rn=H.convert(B.type),Ge;B.isData3DTexture?(nt.setTexture3D(B,0),Ge=F.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(nt.setTexture2DArray(B,0),Ge=F.TEXTURE_2D_ARRAY):(nt.setTexture2D(B,0),Ge=F.TEXTURE_2D),ve.activeTexture(F.TEXTURE0),ve.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,B.flipY),ve.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ve.pixelStorei(F.UNPACK_ALIGNMENT,B.unpackAlignment);let Un=ve.getParameter(F.UNPACK_ROW_LENGTH),Ct=ve.getParameter(F.UNPACK_IMAGE_HEIGHT),nr=ve.getParameter(F.UNPACK_SKIP_PIXELS),Cn=ve.getParameter(F.UNPACK_SKIP_ROWS),Jl=ve.getParameter(F.UNPACK_SKIP_IMAGES);ve.pixelStorei(F.UNPACK_ROW_LENGTH,Ht.width),ve.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ht.height),ve.pixelStorei(F.UNPACK_SKIP_PIXELS,et),ve.pixelStorei(F.UNPACK_SKIP_ROWS,st),ve.pixelStorei(F.UNPACK_SKIP_IMAGES,vt);let Ls=A.isDataArrayTexture||A.isData3DTexture,ir=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){let Et=Qe.get(A),Mn=Qe.get(B),mi=Qe.get(Et.__renderTarget),Wt=Qe.get(Mn.__renderTarget);ve.bindFramebuffer(F.READ_FRAMEBUFFER,mi.__webglFramebuffer),ve.bindFramebuffer(F.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let un=0;un<Ue;un++)Ls&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Qe.get(A).__webglTexture,q,vt+un),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Qe.get(B).__webglTexture,Ce,Jt+un)),F.blitFramebuffer(et,st,et+He,st+Pe,Xe,mt,Xe+He,mt+Pe,F.DEPTH_BUFFER_BIT,F.NEAREST);ve.bindFramebuffer(F.READ_FRAMEBUFFER,null),ve.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(q!==0||A.isRenderTargetTexture||Qe.has(A)){let Et=Qe.get(A),Mn=Qe.get(B);ve.bindFramebuffer(F.READ_FRAMEBUFFER,U),ve.bindFramebuffer(F.DRAW_FRAMEBUFFER,k);for(let mi=0;mi<Ue;mi++)Ls?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Et.__webglTexture,q,vt+mi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Et.__webglTexture,q),ir?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Mn.__webglTexture,Ce,Jt+mi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Mn.__webglTexture,Ce),q!==0?F.blitFramebuffer(et,st,et+He,st+Pe,Xe,mt,Xe+He,mt+Pe,F.COLOR_BUFFER_BIT,F.NEAREST):ir?F.copyTexSubImage3D(Ge,Ce,Xe,mt,Jt+mi,et,st,He,Pe):F.copyTexSubImage2D(Ge,Ce,Xe,mt,et,st,He,Pe);ve.bindFramebuffer(F.READ_FRAMEBUFFER,null),ve.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ir?A.isDataTexture||A.isData3DTexture?F.texSubImage3D(Ge,Ce,Xe,mt,Jt,He,Pe,Ue,Bt,Rn,Ht.data):B.isCompressedArrayTexture?F.compressedTexSubImage3D(Ge,Ce,Xe,mt,Jt,Ht.width,Ht.height,Ue,Bt,Ht.data):F.texSubImage3D(Ge,Ce,Xe,mt,Jt,He,Pe,Ue,Bt,Rn,Ht):A.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Ce,Xe,mt,He,Pe,Bt,Rn,Ht.data):A.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Ce,Xe,mt,Ht.width,Ht.height,Bt,Ht.data):F.texSubImage2D(F.TEXTURE_2D,Ce,Xe,mt,He,Pe,Bt,Rn,Ht);ve.pixelStorei(F.UNPACK_ROW_LENGTH,Un),ve.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ct),ve.pixelStorei(F.UNPACK_SKIP_PIXELS,nr),ve.pixelStorei(F.UNPACK_SKIP_ROWS,Cn),ve.pixelStorei(F.UNPACK_SKIP_IMAGES,Jl),Ce===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&F.generateMipmap(Ge),ve.unbindTexture()},this.initRenderTarget=function(A){Qe.get(A).__webglFramebuffer===void 0&&nt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?nt.setTextureCube(A,0):A.isData3DTexture?nt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?nt.setTexture2DArray(A,0):nt.setTexture2D(A,0),ve.unbindTexture()},this.resetState=function(){W=0,z=0,J=null,ve.reset(),$.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};var ag={type:"change"},gd={type:"start"},lg={type:"end"},tu=new Fi,og=new Fn,$b=Math.cos(70*ci.DEG2RAD),yn=new L,Zn=2*Math.PI,It={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},md=1e-6,nu=class extends rl{constructor(e,t=null){super(e,t),this.state=It.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Wi.ROTATE,MIDDLE:Wi.DOLLY,RIGHT:Wi.PAN},this.touches={ONE:Ws.ROTATE,TWO:Ws.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new St,this._lastTargetPosition=new L,this._quat=new St().setFromUnitVectors(e.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Vi,this._sphericalDelta=new Vi,this._scale=1,this._panOffset=new L,this._rotateStart=new ne,this._rotateEnd=new ne,this._rotateDelta=new ne,this._panStart=new ne,this._panEnd=new ne,this._panDelta=new ne,this._dollyStart=new ne,this._dollyEnd=new ne,this._dollyDelta=new ne,this._dollyDirection=new L,this._mouse=new ne,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=jb.bind(this),this._onPointerDown=Jb.bind(this),this._onPointerUp=Qb.bind(this),this._onContextMenu=aS.bind(this),this._onMouseWheel=nS.bind(this),this._onKeyDown=iS.bind(this),this._onTouchStart=sS.bind(this),this._onTouchMove=rS.bind(this),this._onMouseDown=eS.bind(this),this._onMouseMove=tS.bind(this),this._interceptControlDown=oS.bind(this),this._interceptControlUp=lS.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=It.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(ag),this.update(),this.state=It.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;yn.copy(t).sub(this.target),yn.applyQuaternion(this._quat),this._spherical.setFromVector3(yn),this.autoRotate&&this.state===It.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Zn:n>Math.PI&&(n-=Zn),s<-Math.PI?s+=Zn:s>Math.PI&&(s-=Zn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(yn.setFromSpherical(this._spherical),yn.applyQuaternion(this._quatInverse),t.copy(this.target).add(yn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=yn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new L(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new L(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=yn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(tu.origin.copy(this.object.position),tu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(tu.direction))<$b?this.object.lookAt(this.target):(og.setFromNormalAndCoplanarPoint(this.object.up,this.target),tu.intersectPlane(og,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>md||8*(1-this._lastQuaternion.dot(this.object.quaternion))>md||this._lastTargetPosition.distanceToSquared(this.target)>md?(this.dispatchEvent(ag),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Zn/60*this.autoRotateSpeed*e:Zn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){yn.setFromMatrixColumn(t,0),yn.multiplyScalar(-e),this._panOffset.add(yn)}_panUp(e,t){this.screenSpacePanning===!0?yn.setFromMatrixColumn(t,1):(yn.setFromMatrixColumn(t,0),yn.crossVectors(this.object.up,yn)),yn.multiplyScalar(e),this._panOffset.add(yn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;yn.copy(s).sub(this.target);let r=yn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Zn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Zn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Zn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Zn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Zn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ne,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Jb(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function jb(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Qb(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(lg),this.state=It.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function eS(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Wi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=It.DOLLY;break;case Wi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=It.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=It.ROTATE}break;case Wi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=It.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=It.PAN}break;default:this.state=It.NONE}this.state!==It.NONE&&this.dispatchEvent(gd)}function tS(i){switch(this.state){case It.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case It.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case It.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function nS(i){this.enabled===!1||this.enableZoom===!1||this.state!==It.NONE||(i.preventDefault(),this.dispatchEvent(gd),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(lg))}function iS(i){this.enabled!==!1&&this._handleKeyDown(i)}function sS(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ws.ROTATE:if(this.enableRotate===!1){this.state=It.NONE;break}this._handleTouchStartRotate(i),this.state=It.TOUCH_ROTATE;break;case Ws.PAN:if(this.enablePan===!1){this.state=It.NONE;break}this._handleTouchStartPan(i),this.state=It.TOUCH_PAN;break;default:this.state=It.NONE}break;case 2:switch(this.touches.TWO){case Ws.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=It.TOUCH_DOLLY_PAN;break;case Ws.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=It.TOUCH_DOLLY_ROTATE;break;default:this.state=It.NONE}break;default:this.state=It.NONE}this.state!==It.NONE&&this.dispatchEvent(gd)}function rS(i){switch(this._trackPointer(i),this.state){case It.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case It.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case It.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case It.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=It.NONE}}function aS(i){this.enabled!==!1&&i.preventDefault()}function oS(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function lS(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ar(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Mt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=cg(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][u]);let p=cg(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function cg(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?Dn:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new bt(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<t;p++){let x=h.getComponent(u,p);o.setComponent(u+f,p,x)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var cS=new Float64Array(1),VT=new Int32Array(cS.buffer);function _d(i,e){if(e===Vf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Pa||e===Ml){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Pa)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function hg(i){let e=new Map,t=new Map,n=i.clone();return ug(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function ug(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)ug(i.children[n],e.children[n],t)}var iu=class extends Gi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new wd(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new Od(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new su(t,pt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new su(t,pt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Bd(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=bs.extractUrlBase(e);a=bs.resolveURL(c,this.path)}else a=bs.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Sa(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===gg){try{a[pt.KHR_BINARY_GLTF]=new kd(e)}catch(f){s&&s(f);return}r=JSON.parse(a[pt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new qd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let f=this.pluginCallbacks[h](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let f=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(f){case pt.KHR_MATERIALS_UNLIT:a[f]=new bd;break;case pt.KHR_DRACO_MESH_COMPRESSION:a[f]=new zd(r,this.dracoLoader);break;case pt.KHR_TEXTURE_TRANSFORM:a[f]=new Hd;break;case pt.KHR_MESH_QUANTIZATION:a[f]=new Gd;break;default:u.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function hS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Kt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var pt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Md=class{constructor(e){this.parser=e,this.name=pt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ie(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Bn);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Vs(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new vs(h),c.distance=f;break;case"spot":c=new tl(h),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ji(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},bd=class{constructor(){this.name=pt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ut}extendParams(e,t,n){let s=[];e.color=new Ie(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Bn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Lt))}return Promise.all(s)}},Sd=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},wd=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ne(r,r)}return Promise.all(s)}},Ed=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Td=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Ad=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Rd=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ie(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Bn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Lt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Cd=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Pd=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ie().setRGB(r[0],r[1],r[2],Bn),Promise.all(s)}},Id=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IOR}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Ld=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ie().setRGB(r[0],r[1],r[2],Bn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Lt)),Promise.all(s)}},Dd=class{constructor(e){this.parser=e,this.name=pt.EXT_MATERIALS_BUMP}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Nd=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?zn:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Ud=class{constructor(e){this.parser=e,this.name=pt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Od=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Fd=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},su=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,f=s.byteStride,u=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,f,u,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*f);return a.decodeGltfBuffer(new Uint8Array(d),h,f,u,s.mode,s.filter),d})})}else return null}},Bd=class{constructor(e){this.name=pt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==hi.TRIANGLES&&c.mode!==hi.TRIANGLE_STRIP&&c.mode!==hi.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),f=h.isGroup?h.children:[h],u=c[0].count,d=[];for(let p of f){let x=new Je,g=new L,m=new St,y=new L(1,1,1),v=new Mi(p.geometry,p.material,u);for(let w=0;w<u;w++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,w),l.SCALE&&y.fromBufferAttribute(l.SCALE,w),v.setMatrixAt(w,x.compose(g,m,y));let M=null;for(let w in l)if(w==="_COLOR_0"){let S=l[w];v.instanceColor=new us(S.array,S.itemSize,S.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(M===null){let _=v.geometry;M=new Mt,M.name=_.name;for(let b in _.attributes)M.setAttribute(b,_.attributes[b]);for(let b in _.morphAttributes)M.morphAttributes[b]=_.morphAttributes[b];_.index!==null&&M.setIndex(_.index),M.morphTargetsRelative=_.morphTargetsRelative;for(let b of _.groups)M.addGroup(b.start,b.count,b.materialIndex);_.boundingBox!==null&&(M.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(M.boundingSphere=_.boundingSphere.clone()),M.drawRange.start=_.drawRange.start,M.drawRange.count=_.drawRange.count,M.userData=Object.assign({},_.userData),v.geometry=M}let S=l[w];M.setAttribute(w,new us(S.array,S.itemSize,S.normalized))}Xt.prototype.copy.call(v,p),this.parser.assignFinalMaterial(v),d.push(v)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},gg="glTF",Al=12,fg={JSON:1313821514,BIN:5130562},kd=class{constructor(e){this.name=pt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Al),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==gg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Al,r=new DataView(e,Al),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===fg.JSON){let c=new Uint8Array(e,Al+a,o);this.content=n.decode(c)}else if(l===fg.BIN){let c=Al+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},zd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=pt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let f=Wd[h]||h.toLowerCase();o[f]=a[h]}for(let h in e.attributes){let f=Wd[h]||h.toLowerCase();if(a[h]!==void 0){let u=n.accessors[e.attributes[h]],d=Ua[u.componentType];c[f]=d.name,l[f]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(f,u){s.decodeDracoFile(h,function(d){for(let p in d.attributes){let x=d.attributes[p],g=l[p];g!==void 0&&(x.normalized=g)}f(d)},o,c,Bn,u)})})}},Hd=class{constructor(){this.name=pt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Gd=class{constructor(){this.name=pt.KHR_MESH_QUANTIZATION}},ru=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,f=(n-t)/h,u=f*f,d=u*f,p=e*c,x=p-c,g=-2*d+3*u,m=d-u,y=1-g,v=m-u+f;for(let M=0;M!==o;M++){let w=a[x+M+o],S=a[x+M+l]*h,_=a[p+M+o],b=a[p+M]*h;r[M]=y*w+v*S+g*_+m*b}return r}},uS=new St,Vd=class extends ru{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return uS.fromArray(r).normalize().toArray(r),r}},hi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ua={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},dg={9728:Gt,9729:dn,9984:Ra,9985:ch,9986:pl,9987:Yi},pg={33071:ri,33648:aa,10497:Ui},xd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Wd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ys={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},fS={CUBICSPLINE:void 0,LINEAR:hr,STEP:cr},yd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function dS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Nt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Xi})),i.DefaultMaterial}function Rr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ji(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function pS(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let f=e[c];if(n){let u=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;a.push(u)}if(s){let u=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;o.push(u)}if(r){let u=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;l.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],f=c[1],u=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function mS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function gS(i){let e,t=i.extensions&&i.extensions[pt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+vd(t.attributes):e=i.indices+":"+vd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+vd(i.targets[n]);return e}function vd(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Xd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function _S(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var xS=new Je,qd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new hS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new jo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new nl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Sa(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Rr(r,o,s),Ji(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[pt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(bs.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=xd[s.type],o=Ua[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new bt(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=xd[s.type],c=Ua[s.componentType],h=c.BYTES_PER_ELEMENT,f=h*l,u=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,g;if(d&&d!==f){let m=Math.floor(u/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,v=t.cache.get(y);v||(x=new c(o,m*d,s.count*d/h),v=new dr(x,d/h),t.cache.add(y,v)),g=new Bs(v,l,u%d/h,p)}else o===null?x=new c(s.count*l):x=new c(o,u,s.count*l),g=new bt(x,l,p);if(s.sparse!==void 0){let m=xd.SCALAR,y=Ua[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,w=new y(a[1],v,s.sparse.count*m),S=new c(a[2],M,s.sparse.count*l);o!==null&&(g=new bt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let _=0,b=w.length;_<b;_++){let C=w[_];if(g.setX(C,S[_*l]),l>=2&&g.setY(C,S[_*l+1]),l>=3&&g.setZ(C,S[_*l+2]),l>=4&&g.setW(C,S[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let u=(r.samplers||{})[a.sampler]||{};return h.magFilter=dg[u.magFilter]||dn,h.minFilter=dg[u.minFilter]||Yi,h.wrapS=pg[u.wrapS]||Ui,h.wrapT=pg[u.wrapT]||Ui,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Gt&&h.minFilter!==dn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(u){return new Promise(function(d,p){t.parse(u,d,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(u){return new Promise(function(d,p){let x=d;t.isImageBitmapLoader===!0&&(x=function(g){let m=new pn(g);m.needsUpdate=!0,d(m)}),t.load(bs.resolveURL(u,r.path),x,void 0,p)})})}let f=h.then(function(u){return c===!0&&o.revokeObjectURL(l),Ji(u,a),u.userData.mimeType=a.mimeType||_S(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=f,f}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[pt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[pt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[pt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Bi,Ln.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new _a,Ln.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Nt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[pt.KHR_MATERIALS_UNLIT]){let f=s[pt.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),c.push(f.extendParams(o,r,t))}else{let f=r.pbrMetallicRoughness||{};if(o.color=new Ie(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){let u=f.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],Bn),o.opacity=u[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",f.baseColorTexture,Lt)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=jt);let h=r.alphaMode||yd.OPAQUE;if(h===yd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===yd.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ut&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ne(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;o.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&a!==Ut&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ut){let f=r.emissiveFactor;o.emissive=new Ie().setRGB(f[0],f[1],f[2],Bn)}return r.emissiveTexture!==void 0&&a!==Ut&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Lt)),Promise.all(c).then(function(){let f=new a(o);return r.name&&(f.name=r.name),Ji(f,r),t.associations.set(f,{materials:e}),r.extensions&&Rr(s,f,r),f})}createUniqueName(e){let t=kt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[pt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return mg(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=gS(c),f=s[h];if(f)a.push(f.promise);else{let u;c.extensions&&c.extensions[pt.KHR_DRACO_MESH_COMPRESSION]?u=r(c):u=mg(new Mt,c,t),c.mode===hi.TRIANGLE_STRIP?u=u.then(d=>_d(d,Ml)):c.mode===hi.TRIANGLE_FAN&&(u=u.then(d=>_d(d,Pa))),s[h]={primitive:c,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?dS(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],f=[];for(let d=0,p=h.length;d<p;d++){let x=h[d],g=a[d],m,y=c[d];if(g.mode===hi.TRIANGLES||g.mode===hi.TRIANGLE_STRIP||g.mode===hi.TRIANGLE_FAN||g.mode===void 0){let v=r.isSkinnedMesh===!0,M=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");v&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=v&&M?new Io(x,y):new We(x,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===hi.LINES)m=new mr(x,y);else if(g.mode===hi.LINE_STRIP)m=new pr(x,y);else if(g.mode===hi.LINE_LOOP)m=new Do(x,y);else if(g.mode===hi.POINTS)m=new bi(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&mS(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Ji(m,r),g.extensions&&Rr(s,m,g),t.assignFinalMaterial(m),f.push(m)}for(let d=0,p=f.length;d<p;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&Rr(s,f[0],r),f[0];let u=new Dt;r.extensions&&Rr(s,u,r),t.associations.set(u,{meshes:e});for(let d=0,p=f.length;d<p;d++)u.add(f[d]);return u})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new fn(ci.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ms(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ji(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let f=a[c];if(f){o.push(f);let u=new Je;r!==null&&u.fromArray(r.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Lo(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let f=0,u=s.channels.length;f<u;f++){let d=s.channels[f],p=s.samplers[d.sampler],x=d.target,g=x.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,y=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",y)),c.push(p),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(f){let u=f[0],d=f[1],p=f[2],x=f[3],g=f[4],m=[];for(let v=0,M=u.length;v<M;v++){let w=u[v],S=d[v],_=p[v],b=x[v],C=g[v];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let T=n._createAnimationTracks(w,S,_,b,C);if(T)for(let I=0;I<T.length;I++)m.push(T[I])}let y=new Jo(r,void 0,m);return Ji(y,s),y})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],f=c[1],u=c[2];u!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(u,xS)});for(let d=0,p=f.length;d<p;d++)h.add(f[d]);if(h.userData.pivot!==void 0&&f.length>0){let d=h.userData.pivot,p=f[0];h.pivot=new L().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new ga:c.length>1?h=new Dt:c.length===1?h=c[0]:h=new Xt,h!==c[0])for(let f=0,u=c.length;f<u;f++)h.add(c[f]);if(r.name&&(h.userData.name=r.name,h.name=a),Ji(h,r),r.extensions&&Rr(n,h,r),r.matrix!==void 0){let f=new Je;f.fromArray(r.matrix),h.applyMatrix4(f)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(h);s.associations.set(h,{...f})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Dt;n.name&&(r.name=s.createUniqueName(n.name)),Ji(r,n),n.extensions&&Rr(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,f=l.length;h<f;h++){let u=l[h];u.parent!==null?r.add(hg(u)):r.add(u)}let c=h=>{let f=new Map;for(let[u,d]of s.associations)(u instanceof Ln||u instanceof pn)&&f.set(u,d);return h.traverse(u=>{let d=s.associations.get(u);d!=null&&f.set(u,d)}),f};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Ys[r.path]===Ys.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(Ys[r.path]){case Ys.weights:h=_s;break;case Ys.rotation:h=xs;break;case Ys.translation:case Ys.scale:h=Gs;break;default:n.itemSize===1?h=_s:h=Gs;break}let f=s.interpolation!==void 0?fS[s.interpolation]:hr,u=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let x=new h(l[d]+"."+Ys[r.path],t.array,u,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Xd(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof xs?Vd:ru;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function yS(i,e,t){let n=e.attributes,s=new Qn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),o.normalized){let h=Xd(Ua[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new L,l=new L;for(let c=0,h=r.length;c<h;c++){let f=r[c];if(f.POSITION!==void 0){let u=t.json.accessors[f.POSITION],d=u.min,p=u.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),u.normalized){let x=Xd(Ua[u.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Vn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function mg(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=Wd[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ft.workingColorSpace!==Bn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ft.workingColorSpace}" not supported.`),Ji(i,e),yS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?pS(i,e.targets,t):i})}var Oa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var ti=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},vS=new Ms(-1,1,1,-1,0,1),Yd=class extends Mt{constructor(){super(),this.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new at([0,2,0,0,2,0],2))}},MS=new Yd,Zs=class{constructor(e){this._mesh=new We(MS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,vS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Fa=class extends ti{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof an?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ts.clone(e.uniforms),this.material=new an({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Zs(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Rl=class extends ti{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},au=class extends ti{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var ou=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ne);this._width=n.width,this._height=n.height,t=new tn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:gn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Fa(Oa),this.copyPass.material.blending=Ss,this.timer=new il}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Rl!==void 0&&(a instanceof Rl?n=!0:a instanceof au&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ne);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var lu=class extends ti{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ie}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var _g={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ie(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Ba=class i extends ti{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ne(e.x,e.y):new ne(256,256),this.clearColor=new Ie(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new tn(r,a,{type:gn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new tn(r,a,{type:gn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new tn(r,a,{type:gn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=_g;this.highPassUniforms=Ts.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new an({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ne(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ts.clone(Oa.uniforms),this.blendMaterial=new an({uniforms:this.copyUniforms,vertexShader:Oa.vertexShader,fragmentShader:Oa.fragmentShader,premultipliedAlpha:!0,blending:Yt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ie,this._oldClearAlpha=1,this._basic=new Ut,this._fsQuad=new Zs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ne(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new an({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ne(.5,.5)},direction:{value:new ne(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new an({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Ba.BlurDirectionX=new ne(1,0);Ba.BlurDirectionY=new ne(0,1);var Cl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var cu=class extends ti{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ts.clone(Cl.uniforms),this.material=new Ma({name:Cl.name,uniforms:this.uniforms,vertexShader:Cl.vertexShader,fragmentShader:Cl.fragmentShader}),this._fsQuad=new Zs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ft.getTransfer(this._outputColorSpace)===At&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===al?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ol?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ll?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Sr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===hl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ul?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===cl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var hu=class extends fr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Xn;e.deleteAttribute("uv");let t=new Nt({side:mn}),n=new Nt,s=new vs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new We(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Mi(e,n,6),o=new Xt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new We(e,ka(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new We(e,ka(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new We(e,ka(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new We(e,ka(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let u=new We(e,ka(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let d=new We(e,ka(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ka(i){return new Ko({color:0,emissive:16777215,emissiveIntensity:i})}var Zd={o:[["#b5ac98",.2,.42,0],["#f6efdc",.1,.4,0],["#c08a2e",.95,.3,0],["#ffd98a",.95,.22,0],["#33363d",.8,.42,0],["#8b919c",.85,.3,0],["#8e1420",0,.75,0],["#cf3b3f",0,.65,0],["#d8c49a",0,.6,0],["#fff0cc",0,.5,0],["#4fc3ff",0,.4,2.2],["#c8f0ff",0,.4,2.6],["#6b5b4a",0,.95,0],["#9c8a72",0,.9,0],["#5a3420",0,.7,0],["#9a6540",0,.6,0]],g:[["#3d444b",.85,.36,0],["#a3b3b5",.9,.24,0],["#9a5a2c",.95,.32,0],["#f0ab6c",.95,.24,0],["#15181b",.7,.45,0],["#525c61",.8,.32,0],["#16342f",0,.8,0],["#2f6b5c",0,.7,0],["#b9b48f",0,.6,0],["#ecebc6",0,.5,0],["#3dff7a",0,.4,2.4],["#c5ffd6",0,.4,2.8],["#3a3f45",0,.95,0],["#646c74",0,.9,0],["#2a2224",0,.7,0],["#5b4a4a",0,.6,0]],h:[["#4f7a2c",0,.62,0],["#93b84f",0,.55,0],["#a8641f",.8,.5,0],["#e8a94a",.85,.35,0],["#3a3430",.75,.55,0],["#8f8a84",.85,.35,0],["#7c2f1a",0,.8,0],["#b8542c",0,.7,0],["#d9cba0",0,.6,0],["#fff2cf",0,.5,0],["#ff6a1f",0,.4,2.2],["#ffc48a",0,.4,2.4],["#54452f",0,.95,0],["#80704f",0,.9,0],["#4a3322",0,.75,0],["#80603f",0,.65,0]],k:[["#4b2a6b",.25,.38,0],["#a274cf",.25,.3,0],["#b98a7c",0,.55,0],["#e6bfae",0,.45,0],["#2a1c2c",.2,.5,0],["#6d5070",.2,.4,0],["#8a2f5e",0,.55,0],["#c9608f",0,.5,0],["#dccfae",0,.45,0],["#fff6dc",0,.35,0],["#ff4fd0",0,.4,2.2],["#ffc0f0",0,.4,2.4],["#4a3b4c",0,.95,0],["#6e5a70",0,.9,0],["#3a2430",0,.7,0],["#6b4558",0,.6,0]],a:[["#6d1416",.45,.4,0],["#d1483a",.5,.32,0],["#8a6a3a",.95,.35,0],["#e3bd78",.95,.25,0],["#1a1718",.8,.42,0],["#6e6664",.85,.3,0],["#1c181b",0,.8,0],["#4a4046",0,.7,0],["#a39474",0,.6,0],["#ded0a8",0,.5,0],["#ff7a1a",0,.4,2.4],["#ffd08a",0,.4,2.8],["#2e2826",0,.95,0],["#544a45",0,.9,0],["#2b1a16",0,.7,0],["#5a3a30",0,.6,0]]};var Pl=[null,"M50 14a16 16 0 0 1 11 27.600l7 6.400-9 4c1 14 7 22 15 28v12H26V80c8-6 14-14 15-28l-9-4 7-6.400A16 16 0 0 1 50 14z","M30 92c0-22 6-30 20-42l-16 7-9 9-13-8 12-22 10-12 2-16 11 9c22 2 37 20 37 46 0 14-3 21-3 29zM42 31a4 4 0 1 0 .1 0z","M50 6l7 9-3 5c12 9 19 19 19 31 0 8-4 14-9 18l5 9h9v14H22V78h9l5-9c-5-4-9-10-9-18 0-12 7-22 19-31l-3-5zM46 34v8h-8v8h8v14h8V50h8v-8h-8v-8z","M20 12h14v10h9V12h14v10h9V12h14v24l-10 8v28l8 8v12H22V80l8-8V44l-10-8z","M50 8a7 7 0 0 1 4 12.700L64 46l14-22a7 7 0 1 1 7 4L78 72v20H22V72L15 28a7 7 0 1 1 7-4l14 22 10-25.300A7 7 0 0 1 50 8z","M45 4h10v9h9v10h-9v10c5-5 12-8 19-8 12 0 20 9 20 20 0 14-10 20-16 30v17H22V75C16 65 6 59 6 45c0-11 8-20 20-20 7 0 14 3 19 8V23h-9V13h9z"];var on={o:{name:"Sonnenorden",text:"Ritter in schwerer R\xFCstung",akzent:"#e9dfc6",glut:16747061,funken:[3,1.6,.5],wesen:["Ordenskrieger","Lanzenreiter","Prediger","Festungsl\xE4ufer","Kriegsheilige","Hochmeister"],rufe:["F\xFCr Orden und Licht!","Kniet nieder oder fallt!","Ein w\xFCrdiger Hieb.","Betet lieber schneller.","Die Glocke wartet nicht!","Ehre dem Gegner."]},g:{name:"Grabkonstrukte",text:"Untote aus lebendem Metall",akzent:"#5fe08d",glut:3538816,funken:[.6,3,1.1],wesen:["Grabw\xE4chter","Sensenreiter","Kryptenmystiker","Obelisk","Klingenk\xF6nigin","Grabpharao"],rufe:["Wir sind erwacht.","Eure Zeit ist abgelaufen.","Berechnung: beeindruckend.","Fleisch irrt. Immer.","\xC4onen vergehen. Zieh.","Protokoll beendet. Gut gek\xE4mpft."]},h:{name:"Schrotthorde",text:"Gr\xFCne Schl\xE4ger mit Altmetall",akzent:"#a9d158",glut:16758062,funken:[3,2,.4],wesen:["Raufbold","Eberreiter","Knochenschamane","Schrottkoloss","Kriegsf\xFCrstin","H\xE4uptling"],rufe:["Auf sie mit Gebr\xFCll!","Gleich knallt's!","H\xF6, das war gut!","Hat das wehgetan? Hehe!","Mach hinne, Schlafm\xFCtze!","Feine Klopperei!"]},k:{name:"Chitinschwarm",text:"Klauen, Sicheln, Hunger",akzent:"#e58fe0",glut:14700031,funken:[3,.7,2.6],wesen:["Klauenbrut","Sprungj\xE4ger","Gedankenweber","Brutfestung","Schwarmk\xF6nigin","Schwarmtyrann"],rufe:["Skrrrriii!","Der Schwarm hat Hunger.","Z\xE4h. Das gef\xE4llt uns.","Schmeckt nach Angst.","Tick. Tick. Tick.","Wir nehmen dich gern auf."]},a:{name:"Aschelegion",text:"Gefallene Ritter",akzent:"#ff8a6b",glut:16727327,funken:[3.4,.9,.3],wesen:["Eidbrecher","Schreckensreiter","Ketzerpriester","H\xF6llenmaschine","D\xE4monenf\xFCrstin","Erzverr\xE4ter"],rufe:["Asche zu Asche!","Dein K\xF6nig brennt zuerst.","Dunkel und sch\xF6n.","Wer hat dir das beigebracht?","Selbst Glut wird kalt!","Ein guter Tod."]}};var Y=(i,e,t)=>i+(e-i)*t,Re=i=>i*i*(3-2*i),Vt=i=>i*i*i,Hn=i=>1-(1-i)**3;var{sin:gt,min:Qt,max:Kd,abs:Il,PI:wt}=Math,As=(i,e,t)=>Qt(1,Kd(0,(i-e)/(t-e))),SS=i=>{let{held:e,opfer:t,arm:n,aus:s,hieb:r,ton:a,D:o,liege:l,lw:c,oben:h,lehn:f}=i,u=o+c;return{teile:[i.anlauf(.95,.3,d=>Il(gt(d*wt*3))*.05,.3),[.09,1,d=>{n(s*.4),e(.17*d,0,0,.42*d)},()=>a("schwung")],[.06,.04,()=>t(.05,0,.14),()=>i.schlag(.6,.05)],[.4,.85,d=>{t(.05+.2*Hn(d),.05*gt(d*wt),.14+.34*gt(d*2.3)),e(Y(.17,.26,d),0,0,Y(.42,-.16,Re(d))),n(Y(s*.4,s,Re(d)))}],[.09,1,d=>{n(Y(s,r,Vt(d))),e(Y(.26,.4,d),0,0,Y(-.16,.24,d)*f)},()=>a("schwung")],[.07,.04,()=>t(.27,.02,.4),()=>i.schlag(.95,.07,.4)],[.34,.8,d=>{t(Y(.27,c,Hn(d)),.12*gt(d*wt),Y(.4,l,d*d)),e(.4,0,0,Y(.24*f,.3,d)),n(r)}],[.8,.12,d=>{t(c,0,l),e(Y(.4,u-.08,Re(d)),(h+.55)*gt(Re(d)*wt*.56),0,Y(.3,-.26,Re(Qt(1,d*1.4)))),n(Y(r,s,Re(Qt(1,d*1.3))))},()=>{a("sturz"),i.staub(.6),i.wackeln(.05),a("sog")}],[.11,1,d=>{n(Y(s,r,Qt(1,d*1.4))),e(Y(u-.08,u,d),Y((h+.55)*.982,h,Vt(d)),0,Y(-.26,.3,d))},()=>a("schwung")],[.09,.03,()=>{},()=>{a("wucht"),i.schlag(0,.12,.8,.8),i.einschlag(c,.7)}],[1,.55,d=>{e(u,h-.03*gt(Qt(1,d*4)*wt),0,Y(.3,0,Re(Qt(1,d*2)))),n(Y(r,s*.75,Re(As(d,.15,.7))))}]],rest:{w:u,h,n:.3,a:r,weit:c,kipp:l,gier:0,platt:1},kam:d=>[[.8,.75,2.7,.3,.42,40,.03,0],[d[2],.55,2.35,.28,.42,40,.03,0],[d[4],.35,2.3,.28,.42,40,-.02,.1],[d[6],.1,2.3,.28,.42,41,-.04,.2],[d[7]+.15,-.15,2.5,.24,.62,43,-.05,.4],[d[8],-.5,2.55,.22,.84,45,-.09,.5],[d[9],-.52,2.5,.27,.62,43,0,.55],[d[11],-.75,2.5,.3,.7,42,.02,.58]]}},wS=i=>{let{held:e,opfer:t,arm:n,aus:s,hieb:r,ton:a,D:o,liege:l,lw:c,oben:h,rO:f}=i,u=2*wt+l,d=g=>gt(Il(g))*f,p=o+c,x=.92;return{teile:[i.anlauf(1.1,.25,g=>gt(g*wt)*.85,0,g=>-.34*gt(2*wt*g)),[.1,1,g=>{n(Y(s,r,Vt(g))),e(.16*g,0,0,.16*g)},()=>{a("stampfen"),i.staub(-o),i.wackeln(.05),a("schwung")}],[.08,.04,()=>t(.04,.02,.16),()=>i.schlag(1,.07,.5)],[.42,.8,g=>{let m=Hn(g),y=Y(.16,-.5,Re(g));t(Y(.04,.34,m),.02+x*m,.16+2.4*g),e(.16+.06*g,y<0?d(y):0,0,y),n(Y(r,s*.7,m))},()=>a("schwung")],[1.1,.1,g=>{let m=Y(-.5,-.74,gt(g*wt*.5));t(Y(.34,c,g),.02+x+.1*gt(g*wt)-.3*g*g,Y(2.56,u-1.1,g),.25*g),e(.22+.06*g,d(m),0,m),n(Y(s*.7,s,Re(g)))},()=>a("sog")],[.16,1,g=>{let m=Vt(g),y=Y(-.74,.14,g);t(c,Y(x-.28,-1,Qt(1,m*1.5)),Y(u-1.1,u,Qt(1,g*1.3)),.25),e(Y(.28,p,g),Y(d(.74)+.2*gt(g*wt),h,m),0,y),n(Y(s,r,Qt(1,g*1.4)))},()=>a("schwung")],[.1,.03,()=>{},()=>{a("wucht"),i.schlag(0,.16,.95,1),i.einschlag(c,1)}],[1.05,.55,g=>{t(c,0,u,.25),e(p,h+.05*gt(Qt(1,g*3.5)*wt),0,Y(.14,0,Re(Qt(1,g*2)))),n(Y(r,0,Re(As(g,.3,.9))))}]],rest:{w:p,h,n:.14,a:r,weit:c,kipp:u,gier:.25,platt:1},kam:g=>[[.9,.7,3.1,.4,.7,41,.03,-.1],[g[2],.45,2.75,.34,.62,41,.02,0],[g[3]+.05,.3,2.75,.32,.65,42,0,0],[g[4],.05,3.15,.28,1.12,49,-.06,.1],[g[5],-.4,3.05,.24,1.12,49,-.1,.15],[g[6],-.42,2.95,.34,.78,45,0,.4],[g[8],-.62,3.05,.42,.82,43,.02,.48]]}},ES=i=>{let{held:e,opfer:t,arm:n,aus:s,hieb:r,ton:a,D:o,liege:l,lw:c,lehn:h}=i,f=-.22,u=.3,d=o-.74-u;return{teile:[i.anlauf(1.05,.2,p=>Il(gt(p*wt*2))*.03,.06),[.38,1,p=>{n(Y(s,s*1.12,Re(p))),e(-.04*p,0,0,-.13*Re(p)*h)}],[.1,1,p=>{n(Y(s*1.12,r*.45,Vt(p))),e(0,0,0,Y(-.13,.12,p)*h)},()=>a("schwung")],[.07,.05,()=>{},()=>{a("bann"),i.welle(-o+.3),i.wackeln(.06),i.stoss(.5)}],[.55,.6,p=>{let x=Re(p);t(0,.5*x,.1*x+.05*gt(p*24)*(1-p),.1*gt(p*30)*(1-p)),e(0,0,0,.12*h*(1-p)),n(r*.45),i.bann(x,0)}],[1.3,.1,p=>{let x=Re(p);t(f*x,.5+.2*gt(p*wt*.6),Y(.1,.42,x),5.4*x),n(Y(r*.45,s,Re(Qt(1,p*1.15)))),e(.05*x,0,0,-.16*x*h),i.bann(1+.25*x,p)},()=>a("sog")],[.11,1,p=>{n(Y(s,r*.6,Vt(p))),e(Y(.05,d+u,p),.16*p,0,Y(-.16,.2,p)*h),t(f,.69,.42,5.4),i.bann(1.25,1)},()=>a("schwung")],[.1,.03,()=>{},()=>{i.bann(0),i.schlag(1.2,.1,.9,.9,.5)}],[.17,1,p=>{let x=Vt(p);t(Y(f,c,p),Y(.69,-1,x),Y(.42,l,p),Y(5.4,2*wt,p)),n(Y(r*.6,r,p)),e(d+u,.16*(1-p),0,Y(.2,.26,p)*h)}],[.08,.03,()=>{},()=>{a("wucht"),i.schlag(0,.14,.8,.8),i.einschlag(c,.9)}],[1,.55,p=>{let x=Re(Qt(1,p*1.6));t(c,0,l,0,1,.05*gt(Qt(1,p*4)*wt)),e(d+u,0,0,Y(.26*h,.04,x)),n(Y(r,0,Re(As(p,.3,1))))}]],rest:{w:d+u,h:0,n:.26*h,a:r,weit:c,kipp:l,gier:0,platt:1},kam:p=>[[.85,.7,3.05,.42,.62,40,.03,0],[p[2],.5,2.7,.38,.66,39,.03,-.1],[p[4],.4,2.7,.34,.62,40,.02,0],[p[5],.1,2.85,.3,.9,44,-.04,.1],[p[6],-.5,2.75,.28,1,44,-.09,.1],[p[7],-.5,2.65,.3,.9,41,-.03,.15],[p[9],-.5,2.75,.36,.5,42,0,.35],[p[11],-.66,2.85,.5,.52,41,.02,.42]]}},TS=i=>{let{held:e,opfer:t,arm:n,aus:s,hieb:r,ton:a,D:o,lehn:l,h:c}=i,h=.12,f=o+h,u=c+.38,d=0;return{teile:[i.anlauf(1.35,.22,p=>{let x=p*4|0;return p<1&&x>d&&(d=x,a("stampfen"),i.wackeln(.035)),i.wank(.05*gt(p*wt*4)),Il(gt(p*wt*4))*.07},.05),[.11,1,p=>{i.wank(0),n(Y(s,r,Vt(p))),e(.2*p,0,0,.13*l*p)},()=>{a("stampfen"),a("schwung")}],[.08,.04,()=>t(.05,0,.14),()=>i.schlag(1,.09,.6,.4)],[.5,.8,p=>{t(.05+(h-.05)*Hn(p),0,.14+.3*gt(p*2.8)*(1-p*.5)),e(Y(.2,.14,p),0,0,Y(.13*l,.2,Re(p))),n(Y(r,s,Re(p)))}],[.32,.9,p=>{let x=Hn(p);t(h,0,Y(.19,.1,p)),e(Y(.14,o*.6,p),u*x,0,Y(.2,-.16,p)),n(s)},()=>{a("stampfen"),a("schwung"),i.staub(-o),i.wackeln(.06)}],[1.15,.1,p=>{t(h,0,Y(.1,.24,Re(p))),e(Y(o*.6,f,Re(p)),u+.16*gt(p*wt*.7),0,Y(-.16,.02,Re(p)))},()=>a("sog")],[.14,1,p=>{let x=Y(u+.13,.1,Vt(p)),g=Qt(1,Kd(.1,x/c));t(h,0,.24*(1-As(p,.2,.8)),0,g),e(f,x,0,.02),n(Y(s,r,p))},()=>a("schwung")],[.13,.03,()=>t(h,0,0,0,.1),()=>{a("wucht"),a("stampfen"),i.schlag(0,.24,1,.62),i.einschlag(h,1.35)}],[1.15,.55,p=>{let x=Qt(1,p*3);t(h,0,0,0,.1),e(f,.1+.04*gt(x*wt),0,0),i.wank(.05*gt(x*wt*2)*(1-x)),n(Y(r,0,Re(As(p,.3,1))))}]],rest:{w:f,h:.1,n:.02,a:r,weit:h,kipp:0,gier:0,platt:.1},kam:p=>[[1,.72,3.1,.34,.6,41,.03,0],[p[2],.45,2.7,.3,.58,41,.02,0],[p[4],.2,2.75,.26,.6,42,-.02,.05],[p[5],-.05,3.2,.2,u*.5+.6,51,-.05,.15],[p[6],-.4,3.05,.17,u*.5+.62,51,-.08,.3],[p[7],-.4,3,.3,.6,46,0,.4],[p[9],-.6,3.05,.5,.55,41,.02,.45]]}},AS=i=>{let{held:e,opfer:t,arm:n,aus:s,hieb:r,ton:a,lehn:o,liege:l,lw:c}=i;return{teile:[i.anlauf(1.05,.38,h=>gt(h*wt)*.1,.2),[.1,1,h=>{n(Y(s,r,Vt(h))),e(.14*h,0,0,.2*o*h)},()=>a("schwung")],[.07,.04,()=>t(.03,0,.12),()=>i.schlag(.7,.035,.5)],[.38,.9,h=>{let f=Re(h);n(Y(r,.15,gt(h*wt))),e(.14,.05*gt(h*wt),i.seite*-2*wt*f,.2*o*(1-h)),t(.03+.07*Hn(h),0,.12+.2*gt(h*2.6))},()=>a("schwung")],[.1,1,h=>{n(Y(r,s*.8,h)),e(.14+.06*h,.02,0,-.12*o*h)}],[.08,.04,()=>t(.1,.05,.3),()=>{i.schlag(1,.05,.8,.5),i.staub(0)}],[.36,.8,h=>{let f=Hn(h),u=Hn(Kd(0,(h-.15)/.85));t(.1+.12*f,.05+1.02*f,.3+1.05*f),n(s*Y(.8,.45,h)),e(.2-.1*u,1.12*u,0,Y(-.12,.1,h)*o)},()=>a("schwung")],[1.15,.1,h=>{t(.22+.05*h,1.07+.07*gt(h*wt),1.35+.75*h),n(Y(s*.45,s*.8,Re(Qt(1,h*1.15)))),e(.1+.03*h,1.12+.2*Re(h),0,Y(.1,-.2,Re(h))*o)},()=>a("sog")],[.13,1,h=>{let f=Vt(h);n(Y(s*.8,r,Qt(1,h*1.7))),e(.13-.1*f,1.32*(1-f),0,Y(-.2,.3,h)*o),t(Y(.27,c,f),Y(1.07,-.19,f),Y(2.1,l,h))},()=>a("schwung")],[.1,.03,()=>{},()=>{a("wucht"),i.schlag(1.15,.16,.95,1),i.einschlag(c,1)}],[1.05,.55,h=>{let f=Re(Qt(1,h*1.6));n(r),e(.03-.03*f,0,0,Y(.3,.1,f)*o),t(c,0,l,0,1,.05*gt(Qt(1,h*4)*wt))}]],rest:{w:.03,h:0,n:.3*o,a:r,weit:c,kipp:l,gier:0,platt:1},kam:h=>[[.85,.72,3,.42,.55,40,.03,0],[h[2],.5,2.55,.36,.55,40,.02,0],[h[4],.2,2.4,.34,.6,40,-.02,0],[h[6],.1,2.5,.33,.7,42,-.04,.05],[h[7],-.02,2.85,.32,1.3,44,-.06,.1],[h[8],-.42,2.6,.3,1.5,41,-.1,.16],[h[9],-.44,2.6,.36,.45,42,-.02,.38],[h[10]+.3,-.46,2.65,.4,.4,42,0,.42],[h[11],-.62,2.95,.55,.42,41,0,.42]]}},RS=i=>{let{held:e,opfer:t,arm:n,aus:s,hieb:r,ton:a,liege:o,h:l,mitteH:c}=i,h=l-c-.12,f=-.62;return{teile:[i.anlauf(1.45,.12,u=>Il(gt(u*wt*3))*.025,0,null,0),[.26,1,u=>{t(.05*gt(u*wt)-.1*Vt(u),.06*gt(u*wt),Y(0,.16,gt(u*wt))-.3*Vt(u)),n(s*.45*Re(u)),e(0,0,0,-.06*u)},()=>a("schwung")],[.08,1,u=>{t(-.1-.04*u,0,-.3),n(Y(s*.45,r,Vt(u))),e(.05*u,0,0,Y(-.06,.1,u))},()=>a("schwung")],[.09,.04,()=>{},()=>i.schlag(.8,.06,.6,.4)],[.38,.9,u=>{t(Y(-.14,.16,Hn(u)),.04*gt(u*wt),Y(-.3,.36,Re(u))),n(Y(r,s*.5,Re(u))),e(Y(.05,.1,u),0,0,Y(.1,-.08,u))}],[.09,1,u=>{n(Y(s*.5,r,Vt(u))),e(Y(.1,.22,u),0,0,Y(-.08,.16,u))},()=>a("schwung")],[.08,.04,()=>{},()=>i.schlag(.95,.07,.6,.4)],[.5,.8,u=>{let d=Re(u);t(Y(.16,.2,d),0,Y(.36,f,d)+.1*gt(u*wt)),n(Y(r,s*.3,d)),e(Y(.22,-.08,d),0,0,.16*(1-d))}],[1.35,.1,u=>{t(.2,0,f-.05*u+.012*gt(u*40)),n(Y(s*.3,s,Re(Qt(1,u*1.2)))),e(-.08,0,0,-.15*Re(u))},()=>{a("stampfen"),i.staub(0),i.wackeln(.03),a("sog")}],[.12,1,u=>{n(Y(s,r,Vt(u))),e(Y(-.08,.12,u),0,0,Y(-.15,.24,u)),t(Y(.2,h,As(u,.6,1)),0,Y(f-.05,-o,Vt(As(u,.55,1))))},()=>a("schwung")],[.13,.03,()=>{},()=>{a("wucht"),i.schlag(1.1,.2,1.1,1,.25),i.einschlag(.1,1.15)}],[1.25,.5,u=>{let d=Re(As(u,.1,.7));t(h,0,-o,0,1,.05*gt(Qt(1,u*5)*wt)),e(Y(.12,0,d),0,0,.24*(1-d)),n(Y(r,0,Re(As(u,.4,1))))}]],rest:{w:.12,h:0,n:.24,a:r,weit:h,kipp:-o,gier:0,platt:1},kam:u=>[[1.05,.72,3.2,.34,.82,41,.03,0],[u[2],.5,2.85,.3,.74,41,.02,0],[u[4],.3,2.75,.3,.7,41,-.02,0],[u[6],.05,2.8,.28,.72,42,-.03,.05],[u[8],-.2,2.95,.2,.85,44,-.05,.05],[u[9],-.55,2.8,.16,.98,45,-.09,0],[u[10],-.55,2.8,.26,.66,44,0,.1],[u[12],-.72,3.05,.4,.72,42,.02,.15]]}},xg={1:SS,2:wS,3:ES,4:TS,5:AS,6:RS};var{sin:en,cos:za,min:Ai,max:$d,PI:bn}=Math,Ll=(i,e,t)=>Ai(1,$d(0,(i-e)/(t-e))),Dl=(i,e)=>({lieg:(t=0,n=0,s=0,r=0)=>i.opfer(e.weit+r,0,e.kipp+n,e.gier+s,e.platt,t),zurueck:(t,n,s)=>[t,.8,r=>{let a=Re(Ll(r,.2,1));i.held(Y(e.w,0,a),Y(e.h,0,a)+(e.h>.02?.26:.04)*en(a*bn),0,Y(e.n,0,a)),i.arm(Y(e.a,n,a)),s.lieg(.05*en(Ai(1,r*5)*bn))}]}),CS=(i,e)=>{let{held:t,arm:n,aus:s,hieb:r,ton:a}=i,o=Dl(i,e);return{teile:[o.zurueck(.6,s,o),[.75,.3,l=>{n(s),t(0,.05*Re(l),0,-.12*Re(l)),o.lieg(.02*en(l*60)*l),i.licht(e.weit,.55*Re(l))},()=>a("licht")],[.12,1,l=>{n(Y(s,r,Vt(l))),t(.1*l,.05*(1-l),0,Y(-.12,.2,l)),i.licht(e.weit,Y(.55,1.2,l))},()=>a("schwung")],[.1,.04,()=>i.licht(e.weit,1.3),()=>{a("wucht"),i.schlag(1,.12,.9,1),i.welle(e.weit),i.vergehen()}],[.95,.45,l=>{i.licht(e.weit,1.2*(1-l)),t(.1*(1-l),0,0,.2*(1-Re(l))),n(Y(r,0,Re(Ll(l,.3,1))))}]],kam:[[.6,-.55,2.95,.24,.85,46,-.03,.35],[1.4,-.7,3.05,.22,1,49,-.03,.4],[2.5,-.85,3.05,.45,.7,42,.02,.4]]}},PS=(i,e)=>{let{held:t,arm:n,hieb:s,ton:r}=i,a=Dl(i,e);return{teile:[a.zurueck(.5,s*.3,a),[1,.3,o=>{let l=Re(o);t(0,0,0,.08*l),n(s*(.3+.06*en(o*50))),a.lieg(.62*l,.5*l,2.6*o*o),i.strahl(Ai(1,o*5))},()=>{r("strom"),i.stoss(.4)}],[.1,.04,()=>i.strahl(1.8),()=>{r("bann"),i.schlag(1.2,.1,.9,1),i.welle(e.weit,.5),i.vergehen()}],[.85,.4,o=>{a.lieg(.62+.1*o,.5,2.6+1.2*o),i.strahl($d(0,1-o*2.2)),t(0,0,0,.08*(1-o)),n(Y(s*.3,0,Re(o)))}]],kam:[[.5,-.5,2.9,.3,.68,43,-.03,.3],[1.5,-.75,2.8,.26,.8,44,-.06,.35],[2.4,-.9,3,.42,.75,42,.02,.35]]}},IS=(i,e)=>{let{held:t,arm:n,aus:s,hieb:r,ton:a}=i,o=Dl(i,e),l=c=>[[.1,1,h=>{n(Y(s,r,Vt(h))),t(.16*h,.1*en(h*bn),0,.3*h)},()=>a("schwung")],[.06,.05,()=>{},()=>{a("stampfen"),i.schlag(.9,.08*c,.6,.6),i.einschlag(e.weit,.5*c)}]];return{teile:[o.zurueck(.45,s,o),...l(1),[.24,.9,c=>{n(Y(r,s,Re(c))),t(.16*(1-c),.2*en(c*bn),0,Y(.3,-.1,c)),o.lieg(.13*en(c*bn),.2*en(c*bn))}],...l(1.3),[.32,.6,c=>{n(Y(r,s*.5,c)),t(Y(.16,-.3,Re(c)),0,0,Y(.3,-.32,Re(c))),o.lieg(.1*en(Ai(1,c*2)*bn))}],[.1,1,c=>{t(Y(-.3,.3,Vt(c)),.08*en(c*bn),0,Y(-.32,-.1,c))},()=>a("schwung")],[.07,.04,()=>{},()=>{a("hieb"),i.schlag(1.1,.1,.8,.6),i.staub(e.weit)}],[1,.45,c=>{o.lieg(.1*c+2.1*en(c*bn*.93),15*c,3*c,9.5*c),t(.3*(1-Re(c)),.12*Math.abs(en(Ll(c,.35,1)*bn*3)),0,-.1*(1-c)),n(Y(s*.5,s,Re(Ai(1,c*3))))},()=>a("sog")],[.12,1,()=>{},()=>{a("sturz"),i.weg(),i.wackeln(.03)}]],kam:[[.5,-.55,2.9,.32,.6,42,0,.35],[1.25,-.62,3,.3,.66,45,-.04,.35],[1.75,-.15,3.2,.28,.9,50,-.05,.5],[2.6,.35,3.5,.36,1.25,54,-.04,.7]]}},LS=(i,e)=>{let{held:t,arm:n,aus:s,hieb:r,ton:a}=i,o=Dl(i,e);return{teile:[o.zurueck(.5,s*.4,o),[.55,.6,l=>{t(0,0,0,-.12*Re(l)),o.lieg(.03*en(l*50)),i.stacheln(e.weit,Hn(l),0,0)},()=>{a("schwarm"),i.staub(e.weit),i.wackeln(.05)}],[.12,1,l=>{n(Y(s*.4,r,l)),o.lieg(),i.stacheln(e.weit,1,Vt(l),0)}],[.08,.04,()=>{},()=>{a("hieb"),i.schlag(1.2,.1,.8,.6),i.einschlag(e.weit,.6)}],[1.05,.4,l=>{let c=Re(Ll(l,.12,.9));o.lieg(-1.15*c,.25*en(l*9)*c),i.stacheln(e.weit,1,1+.1*en(l*22),c),t(0,0,0,-.12*(1-l)),n(Y(r,0,Re(l)))},()=>{a("schwarm"),a("sog")}],[.15,1,()=>{},()=>{i.weg(),i.staub(e.weit)}]],kam:[[.5,-.5,2.9,.28,.55,42,-.02,.35],[1.25,-.7,2.7,.24,.5,42,-.05,.4],[2.4,-.9,2.95,.55,.35,41,.03,.4]]}},DS=(i,e)=>{let{held:t,arm:n,aus:s,hieb:r,ton:a}=i,o=Dl(i,e);return{teile:[o.zurueck(.6,s,o),[.85,.35,l=>{n(s),t(0,0,0,-.14*Re(l)),o.lieg(.12*Re(l),0,.5*l),i.kreis(e.weit,.75*Re(l))},()=>{a("feuer"),a("grollen")}],[.12,1,l=>{n(Y(s,r,Vt(l))),t(.08*l,0,0,Y(-.14,.2,l)),i.kreis(e.weit,Y(.75,1.15,l))},()=>a("schwung")],[.1,.04,()=>i.kreis(e.weit,1.25),()=>{a("wucht"),i.schlag(1.2,.13,.9,1),i.vergehen()}],[1,.45,l=>{i.kreis(e.weit,1.25*(1-Re(l))),t(.08*(1-l),0,0,.2*(1-Re(l))),n(Y(r,0,Re(Ll(l,.3,1))))},()=>a("feuer")]],kam:[[.6,-.55,2.9,.3,.6,43,-.03,.35],[1.5,-.75,2.85,.4,.62,44,-.05,.4],[2.6,-.9,3,.55,.55,42,.02,.4]]}},vg={o:CS,g:PS,h:IS,k:LS,a:DS},uu=(i,e={})=>new Ut({color:new Ie(...i),transparent:!0,blending:Yt,depthWrite:!1,side:jt,fog:!1,...e}),yg=(i,e,t)=>{let n=document.createElement("canvas");return n.width=i,n.height=e,t(n.getContext("2d")),new Tn(n)},fu=class{constructor(e){let t=this.g=new Dt;e.s.add(t);let n=yg(4,128,u=>{let d=u.createLinearGradient(0,0,0,128);d.addColorStop(0,"#000"),d.addColorStop(.35,"#888"),d.addColorStop(1,"#fff"),u.fillStyle=d,u.fillRect(0,0,4,128)});this.saeule=new Dt;for(let[u,d]of[[.62,.07],[.4,.1],[.16,.2]]){let p=new We(new Pt(u*1.25,u,9,28,1,!0).translate(0,4.5,0),uu([1.6,1.15,.55],{map:n}));p.userData.d=d,this.saeule.add(p)}let s=new We(new qt(2.4,2.4).rotateX(-bn/2).translate(0,.03,0),uu([1.8,1.2,.5],{map:e.punkt}));s.userData.d=.7,this.saeule.add(s),t.add(this.saeule),this.blitze=new Mi(new Xn(1,1,1),uu([.5,2.1,.95]),44),this.blitze.frustumCulled=!1,t.add(this.blitze);let r=[],a=[],o=7,l=14;for(let u=0;u<=l;u++){let d=u/l,p=d*1.9,x=.085*(1-d)**.8+.002,g=.55*(1-za(p)),m=.62*en(p)+d*.22;for(let y=0;y<o;y++){let v=y/o*2*bn;r.push(g+za(v)*x*za(p),m-za(v)*x*en(p),en(v)*x*.8)}}for(let u=0;u<l;u++)for(let d=0;d<o;d++){let p=u*o+d,x=u*o+(d+1)%o;a.push(p,p+o,x,x,p+o,x+o)}let c=new Mt;c.setAttribute("position",new at(r,3)),c.setIndex(a),c.computeVertexNormals();let h=new Nt({color:8011648,roughness:.35,metalness:.2,emissive:3803708,side:jt});this.dornen=new Dt;for(let u=0;u<9;u++){let d=new Dt,p=new We(c,h);p.castShadow=!0,d.add(p),d.rotation.y=-u/9*2*bn,d.userData.g=.8+.45*(u*5%9)/9,p.position.x=-.68,this.dornen.add(d)}t.add(this.dornen);let f=yg(512,512,u=>{u.strokeStyle=u.fillStyle="#fff",u.translate(256,256);for(let[d,p]of[[240,7],[196,4],[92,4]])u.lineWidth=p,u.beginPath(),u.arc(0,0,d,0,7),u.stroke();u.lineWidth=6,u.beginPath();for(let d=0;d<=7;d++){let p=d*3/7*2*bn;u.lineTo(en(p)*194,-za(p)*194)}u.stroke();for(let d=0;d<21;d++)u.save(),u.rotate(d/21*2*bn),u.translate(0,-218),u.lineWidth=5,u.beginPath(),u.moveTo(-9,13),u.lineTo(-9+d*5%3*6,-13),u.lineTo(9,d%4*5-6),d%2&&u.lineTo(-7,9),u.stroke(),u.restore()});this.runen=new Dt,this.rune=new We(new qt(2.5,2.5).rotateX(-bn/2).translate(0,.035,0),uu([2,.45,.12],{map:f})),this.runen.add(this.rune),this.feuer=[];for(let u=0;u<16;u++){let d=new Wn(new kn({map:e.flammeT,color:new Ie(1.1,.32,.09),blending:Yt,transparent:!0,depthWrite:!1}));d.userData.w=u/16*2*bn,this.runen.add(d),this.feuer.push(d)}t.add(this.runen),this.aus()}aus(){for(let e of this.g.children)e.visible=!1}licht(e,t){let n=this.saeule;(n.visible=t>.01)&&(n.position.copy(e).setY(0),n.children.forEach((s,r)=>{if(s.material.opacity=s.userData.d*Ai(1.4,t),r<3){let a=.35+.65*Ai(1.2,t);s.scale.set(a,1,a)}else s.scale.setScalar(.6+.5*t)}))}strahl(e,t,n){let s=this.blitze;if(!(s.visible=n>.02))return;let r=new Je,a=new St,o=new L(0,1,0),l=new L,c=0;for(let h=0;h<4;h++){let f=e.clone();for(let u=1;u<=11;u++){let d=u/11,p=e.clone().lerp(t,d),x=.2*en(d*bn)+(u===11?.2:0);p.x+=(Math.random()-.5)*x*2,p.y+=(Math.random()-.5)*x*2,p.z+=(Math.random()-.5)*x*2,l.subVectors(p,f);let g=l.length();a.setFromUnitVectors(o,l.divideScalar(g||1));let m=(h?.007:.016)*Ai(1.6,n);r.compose(f.clone().add(p).multiplyScalar(.5),a,l.set(m,g*1.05,m)),s.setMatrixAt(c++,r),f=p}}s.instanceMatrix.needsUpdate=!0}stacheln(e,t,n,s){let r=this.dornen;if(r.visible=t>.01&&s<1){r.position.copy(e).setY(-1.25*s);for(let a of r.children){let o=a.children[0],l=a.userData.g;o.scale.set(l*(.55+.75*n),l*$d(.02,t)*(1.15-.2*n),l)}}}kreis(e,t,n){let s=this.runen;(s.visible=t>.01)&&(s.position.copy(e).setY(0),this.rune.rotation.y=n*.8,this.rune.material.opacity=Ai(1,t),this.rune.scale.setScalar(.6+.4*Ai(1,t)),this.feuer.forEach((r,a)=>{let o=r.userData.w+n*.5,l=a%2?.98:.5,c=t*(.7+.35*en(n*13+a*2.1))*(a%2?.8:1.25);r.scale.set(.34*t,c,1),r.position.set(en(o)*l,c*.42,za(o)*l),r.material.opacity=.7*Ai(1,t)}))}};var ni=(i,e,t)=>new L(i,e,t),Mg=[0,.34,.42,.37,.42,.4,.43],NS={uniforms:{tDiffuse:{value:null},uStark:{value:0},uMitte:{value:new ne(.5,.5)},uStoss:{value:0},uSeiten:{value:1},uBalken:{value:.11}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 u; uniform sampler2D tDiffuse; uniform float uStark, uStoss, uSeiten, uBalken; uniform vec2 uMitte;
void main(){ vec2 d = u - uMitte; d.x *= min(uSeiten, 1.4) * .8; float a = length(d), r = smoothstep(.24, .75, a) * .011 * uStark; vec3 c = texture2D(tDiffuse, u).rgb;
 if (r > .0004) { vec3 s = c; for (int i = 1; i < 20; i++) { float f = float(i), w = f * 2.39996, q = sqrt(f / 19.) * r; s += min(texture2D(tDiffuse, u + vec2(cos(w) / uSeiten, sin(w)) * q).rgb, vec3(6.)); } c = s / 20.; }
 if (uStoss > .002) { vec2 v = (u - uMitte) * uStoss * .03; c.r = texture2D(tDiffuse, u + v).r; c.b = texture2D(tDiffuse, u - v).b; }
 c *= 1. - .62 * uStark * smoothstep(.35, 1., a); float b = uBalken * uStark; c *= step(b, u.y) * step(u.y, 1. - b); gl_FragColor = vec4(c, 1.); }`},du=class{constructor(e){this.S=e,this.tempo=1,this.linse=new Fa(NS),this.u=this.linse.uniforms,this.warm=3,this.geist={},this.schuttKarte();let t=new ps(1),n=new Nt({color:9076594,roughness:.9,flatShading:!0});this.brocken=new Mi(t,n,46),this.brocken.count=0,this.brocken.frustumCulled=!1,this.brocken.castShadow=!0,e.s.add(this.brocken);let s=document.createElement("canvas");s.width=s.height=512;let r=s.getContext("2d"),a=r.createRadialGradient(256,256,0,256,256,250);a.addColorStop(0,"rgba(10,8,7,.95)"),a.addColorStop(.22,"rgba(16,12,10,.6)"),a.addColorStop(1,"rgba(16,12,10,0)"),r.fillStyle=a,r.fillRect(0,0,512,512),r.strokeStyle="#0b0908",r.lineCap="round";for(let f=0;f<17;f++){let u=f/17*6.283+Math.random()*.3,d=256,p=256,x=6+Math.random()*5|0;for(let g=0;g<x;g++)r.lineWidth=7*(1-g/x)+1,r.beginPath(),r.moveTo(d,p),u+=(Math.random()-.5)*.7,d+=Math.cos(u)*23,p+=Math.sin(u)*23,r.lineTo(d,p),r.stroke()}let o=new Tn(s);o.colorSpace=Lt;let l=new qt(1.9,1.9);l.rotateX(-Math.PI/2),this.risse=new We(l,new Ut({map:o,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3})),this.risse.visible=!1,e.s.add(this.risse),this.aura=new Dt,this.aura.visible=!1,e.s.add(this.aura);let c=this.auraMat=new Ut({transparent:!0,blending:Yt,depthWrite:!1}),h=new yr(.62,.011,6,56);this.ringe=[0,1].map(()=>new We(h,c)),this.schein=new Wn(new kn({map:e.punkt,transparent:!0,blending:Yt,depthWrite:!1})),this.aura.add(...this.ringe,this.schein),this.zauber=new fu(e)}schuttKarte(){let t=this.karte=new Float32Array(12100);this.zelle=n=>Math.floor((n+5)*11);for(let{geometry:n}of this.S.welt.children.filter(s=>s.userData.schutt)){let s=n.attributes.position.array,r=n.index?.array,a=r?.length??s.length/3;for(let o=0;o<a;o+=3){let[l,c,h]=[0,1,2].map(u=>(r?r[o+u]:o+u)*3);if(Math.min(Math.abs(s[l]),Math.abs(s[c]))>5.4||Math.min(Math.abs(s[l+2]),Math.abs(s[c+2]))>5.4)continue;let f=Math.min(40,Math.ceil(Math.max(Math.hypot(s[l]-s[c],s[l+2]-s[c+2]),Math.hypot(s[l]-s[h],s[l+2]-s[h+2]))/.06)+1);for(let u=0;u<=f;u++)for(let d=0;d<=f-u;d++){let p=u/f,x=d/f,g=1-p-x,m=this.zelle(s[l]*g+s[c]*p+s[h]*x),y=this.zelle(s[l+2]*g+s[c+2]*p+s[h+2]*x),v=s[l+1]*g+s[c+1]*p+s[h+1]*x;m>=0&&y>=0&&m<110&&y<110&&v>t[y*110+m]&&(t[y*110+m]=v)}}}}freieHoehe(e,t){this.karte||this.schuttKarte();let n=110,s=this.zelle(e),r=this.zelle(t),a=0;for(let o=-8;o<=8;o++)for(let l=-8;l<=8;l++){let c=s+l,h=r+o;if(c<0||h<0||c>=n||h>=n)continue;let f=this.karte[h*n+c];if(f<.1)continue;let u=Math.hypot((c+.5)/11-5-e,(h+.5)/11-5-t);u<.7&&(a=Math.max(a,(Math.min(f,1.2)+.14)*(1-Re(Math.max(0,u-.25)/.45))))}return a}geistMat(e){return this.geist[e]??=Object.assign(this.S.belebt(this.S.mat[e].clone()),{alphaHash:!0})}spiele(e,t,{dir:n,yaw:s,arm:r,aus:a,hieb:o,klang:l,sch:c}){let h=0,f=this.S,u=f.k,d=e.position.clone(),p=t.position.clone(),x=e.userData.m,g=t.userData.m,m=x.rotation.y,y=m+Math.atan2(Math.sin(s-m),Math.cos(s-m)),v=g.rotation.y,M=v+Math.atan2(Math.sin(s+Math.PI-v),Math.cos(s+Math.PI-v));if(!this.an){if(f.fahrt){let H=u.position.clone();f.fahrt.fn(1),this.heim=u.position.clone(),u.position.copy(H),f.fahrt=null}else this.heim=u.position.clone();this.fov0=u.fov}this.zeigen(),this.zurueckgeben();let w=u.position.clone(),S=u.getWorldDirection(ni(0,0,0)).multiplyScalar(u.position.distanceTo(f.c.target)).add(u.position),_=ni(0,0,0),b=u.fov;f.c.enabled=!1,this.an=!0,document.body.classList.add("film");let C=e.userData.p&7,T=t.userData.p&7,I=Mg[C],O=Mg[T],D=I+O+.02+(C===3?.4:0),U=p.clone().addScaledVector(n,-D);g.geometry.boundingBox??g.geometry.computeBoundingBox();let k=Math.min(1.35,g.geometry.boundingBox.max.y),W=T===1?.42:k*.46,z=Math.PI-Math.atan(k/(O-.18)),J=W-.02,Z=-Math.min(-W*Math.cos(z)-O*Math.sin(z),(k-W)*Math.cos(z)-.18*Math.sin(z))+[0,.13,.2,.15,.24,.17][T],ae=p.clone().addScaledVector(n,-D*.48),ue=Math.max(1,Math.min(1.35,1.2/u.aspect)),be=ni(-n.z,0,n.x),qe=(H,$,he,Ee)=>ae.clone().addScaledVector(be,H*Math.cos($)*he).addScaledVector(n,-Math.sin($)*he).setY(Ee),te=ni(n.z,0,-n.x),ye=ni(0,1,0),Ae=new St,Fe=H=>l?.(H,e.userData.a),Te=(H,$,he,Ee=0,Q=1,ze=0)=>{let ge=t.quaternion.setFromAxisAngle(te,he).premultiply(Ae.setFromAxisAngle(ye,Ee)),me=Math.cos(he),$e=Math.abs(Math.sin(he)),_t=Math.min(-W*me-O*$e,(k-W)*me-.18*$e);t.position.copy(ni(0,-W,0).applyQuaternion(ge)).add(p).addScaledVector(n,H),t.position.y+=Math.max(W+$,Math.abs(he)>.8?-_t:0)+ze,t.scale.set(Q<1?1+(1-Q)*.25:1,Q,Q<1?1+(1-Q)*.25:1)},ke=(H,$,he,Ee)=>{e.position.copy(U).addScaledVector(n,H).setY($),x.rotation.y=y+he,x.rotation.x=Ee},yt=(H,$,he,Ee,Q,ze=1)=>[H,1,ge=>{let me=Math.max(0,(ge-$)/(1-$)),$e=C===5||C===1?Vt(me):Re(me),_t=Re(Math.min(1,ge/.4));g.rotation.y=Y(v,M,_t),e.position.lerpVectors(d,U,$e),e.position.y=he($e),x.rotation.y=Y(m,y,_t),x.rotation.x=Q?Q($e):$e<1&&ge>$?Ee*Math.sin(Math.min(1,ge*1.05)*Math.PI):0,r(a*ze*Re(Math.min(1,ge/.75)))},()=>Fe("grollen")],Ve=(H,$,he=0,Ee=0,Q=0)=>{H&&(Fe("hieb"),t.position.y+=Q,f.treffer(t,n,H),t.position.y-=Q),f.wackeln=$,this.stoss=he,Ee&&(this.blitz=Ee)},Ke=(H,$=0)=>this.bann(t,H,$,e.userData.a,W),rt=H=>p.clone().addScaledVector(n,H),re=this.zauber,xe={held:ke,opfer:Te,arm:r,aus:a,hieb:o,ton:Fe,lehn:c?1:1.7,D,rO:I,h:k,mitteH:W,liege:z,lw:J,oben:Z,anlauf:yt,schlag:Ve,bann:Ke,get seite(){return E},einschlag:(H,$)=>oe(H,$),staub:H=>f.staub(p.clone().addScaledVector(n,H).setY(0)),wackeln:H=>{f.wackeln=H},stoss:H=>{this.stoss=H},wank:H=>{x.rotation.z=H},welle:(H,$=.06)=>this.welle(p.clone().addScaledVector(n,H).setY($),e.userData.a),licht:(H,$)=>re.licht(rt(H),$),strahl:H=>re.strahl(e.position.clone().addScaledVector(n,.3).setY(.95),t.position.clone().add(ni(0,W,0).applyQuaternion(t.quaternion)),H),stacheln:(H,...$)=>re.stacheln(rt(H),...$),kreis:(H,$)=>re.kreis(rt(H),$,h),vergehen:()=>{t.userData.weg||(t.userData.weg=!0,f.zerfall(t,e.userData.a))},weg:()=>{t.userData.weg=!0,t.visible=!1}},{teile:X,kam:ce,rest:pe}=xg[C](xe),Be=[],Ne=0;for(let H of[...X,[0]])Be.push(Ne),Ne+=H[0];X.pop();let Le=vg[e.userData.a](xe,pe),Ze=Be[X.length],lt=[...ce(Be).slice(0,-1),...Le.kam.map(([H,...$])=>[H+Ze,...$])];X.push(...Le.teile),X.push([.85,1,null,()=>{this.gelandet()}]);let F=0;for(let H of X)H.ab=F,F+=H[0];let Ft=Math.max(0,k-.91),ct=(C===6?1.12:1)*(1+Ft*.3),ut=lt.map(([H,$,he,Ee,Q,...ze])=>[H,$,he*ct,Ee,Q+(C===6?0:Ft*.16),...ze]),ve=p.clone().addScaledVector(n,.85),Ot=f.gruppe.children.filter(H=>H!==e&&H!==t),Qe=(H,$,he)=>{let Ee=he.clone().sub($).setY(0),Q=Ee.length();Ee.divideScalar(Q);for(let ze of Ot){let ge=ze.position.clone().sub($).setY(0),me=ge.dot(Ee);me>-.5&&me<Q*.86&&ge.addScaledVector(Ee,-me).length()<Math.min(1,.5+.4*Math.max(0,me))&&H.add(ze)}},nt=H=>{let $=new Set,he=qe(H,ut[0][1],ut[0][2]*ue,ut[0][3]);for(let[,Ee,Q,,,,,ze]of ut)Qe($,qe(H,Ee,(Q+.15)*ue,0).addScaledVector(n,ze),ae.clone().addScaledVector(n,ze));for(let Ee=.5;Ee<1;Ee+=.07){let Q=w.clone().lerp(he,Ee).setY(Y(he.y,w.y,(1-Ee)**1.35));Q.y<2.1&&Qe($,Q,ae)}if(C<6&&C!==4)for(let Ee of Ot)Ee.position.distanceTo(ve)<.75&&$.add(Ee);return $},P=H=>nt(H).size+Math.max(...ut.map(([,$,he,,,,,Ee])=>{let Q=qe(H,$,he*ue,0).addScaledVector(n,Ee);return Math.max(0,Math.abs(Q.x)-4.3,Math.abs(Q.z)-4.3)}))*14,E=P(1)<=P(-1)+3?1:-1;this.weg=[...nt(E)];for(let H of this.weg)H.userData.m.material=this.geistMat(H.userData.a),H.userData.m.castShadow=!1;let G=f.flammen.reduce((H,$)=>Math.hypot(H.x-p.x,H.z-p.z)>Math.hypot($.x-p.x,$.z-p.z)?H:$);this.lampe=G,this.lampeOrt=G.l.position.clone(),this.lampeFarbe=G.l.color.clone(),this.blitz=0;let fe=ae.clone().addScaledVector(be,-E*1.7).setY(1.7),oe=(H,$)=>this.einschlag(p.clone().addScaledVector(n,H),t.userData.a,$),Se=H=>{let $=ut.findIndex(_t=>H<_t[0]);$<0&&($=ut.length);let he=ut[Math.min($,ut.length-1)],Ee=$?ut[$-1]:he,Q=$&&$<ut.length?Re((H-Ee[0])/(he[0]-Ee[0])):1,ze=_t=>Y(Ee[_t],he[_t],Q),ge=ze(7);_.copy(ae).addScaledVector(n,ge).setY(ze(4));let me=qe(E,ze(1),ze(2)*ue,ze(3)).addScaledVector(n,ge).sub(_),$e=1;for(let _t of["x","z"])Math.abs(_[_t]+me[_t])>4.7&&Math.abs(me[_t])>.01&&($e=Math.min($e,Math.max(.55,(4.7*Math.sign(me[_t])-_[_t])/me[_t])));me.x*=$e,me.z*=$e,u.position.copy(_).add(me),u.position.y=Math.max(u.position.y,this.freieHoehe(u.position.x,u.position.z)),u.lookAt(_),u.rotateZ(ze(6)*E),u.fov=Math.min(72,2*Math.atan(Math.tan(ze(5)*(u.aspect<1?1.22:1)*Math.PI/360)/$e)*180/Math.PI)};this.vorbeiOk?.(),this.vorbei=new Promise(H=>{this.vorbeiOk=H});let Me=-1,ie,se=new Promise(H=>{ie=H});this.stoss=0,this.gelandet=()=>{};let we=()=>{this.laeuft===de&&(this.bann(null,0),re.aus(),x.rotation.z=0,this.zeigen(),this.zurueckgeben(),this.laeuft=null,this.an=!1,this.tempo=1,this.u.uStark.value=this.u.uStoss.value=0,u.fov=this.fov0,u.updateProjectionMatrix(),u.position.copy(this.heim),f.c.enabled=!0,f.c.update(),document.body.classList.remove("film"),this.vorbeiOk())},Oe=null,N=!1,ee=H=>{N||(N=!0,H||!t.visible?f.gruppe.remove(t):t.userData.weg||f.zerfall(t),ie())};this.gelandet=()=>{Oe={p:u.position.clone(),b:_.clone(),f:u.fov},ee()};let de=this.laeuft={get rueck(){return!!Oe},ende:()=>{N||(r(o),ke(0,0,0,.1),ee(!0)),we()},bild:H=>{h+=H;let $=X.findIndex(ge=>h<ge.ab+ge[0]);for($<0&&($=X.length);Me<$;)Me>=0&&X[Me][2]?.(1),Me++,Me<X.length&&X[Me][3]?.();if($>=X.length)return we();let he=X[$],Ee=(h-he.ab)/he[0];he[2]?.(Ee),this.tempo=he[1];let Q=1;if(Oe){let ge=Re(Ee);u.position.lerpVectors(Oe.p,this.heim,ge),u.lookAt(_.lerpVectors(Oe.b,f.c.target,Math.min(1,ge*1.25))),u.fov=Y(Oe.f,this.fov0,ge),Q=1-ge}else if(Se(h),h<.85){let ge=Re(h/.85),me=u.position.clone(),$e=(1-ge)**1.35;u.position.lerpVectors(w,me,ge).setY(Y(me.y,w.y,$e)),u.lookAt(_.lerpVectors(S,_.clone(),Math.min(1,ge*1.3))),u.rotateZ(.03*E*ge),u.fov=Y(b,u.fov,ge),Q=ge}u.updateProjectionMatrix();for(let ge of new Set(this.weg.map(me=>me.userData.a)))this.geistMat(ge).opacity=1-Re(Math.min(1,Q*1.5));this.stoss*=Math.exp(-H*7),this.blitz*=Math.exp(-H*6);let ze=ae.clone().setY(u.position.y*.4+.6).project(u);if(this.u.uMitte.value.set(ci.clamp(ze.x/2+.5,.3,.7),ci.clamp(ze.y/2+.5,.35,.65)),this.u.uStark.value=Q,this.u.uStoss.value=this.stoss,this.u.uSeiten.value=u.aspect,this.u.uBalken.value=u.aspect<1?.07:.11,this.lampe){let ge=this.lampe.l;ge.position.copy(fe),this.blitz>.06&&ge.position.lerp(p.clone().addScaledVector(be,E*.9).setY(1.1),Math.min(1,this.blitz*1.4)),ge.intensity=Y(9,12+13*this.blitz,Q)}}};return se}zeigen(){for(let{userData:e}of this.weg??[])e.m.material===this.geistMat(e.a)&&(e.m.material=this.S.mat[e.a]),e.m.castShadow=!0;this.weg=[]}zurueckgeben(){this.lampe&&(this.lampe.l.position.copy(this.lampeOrt),this.lampe.l.color.copy(this.lampeFarbe),this.lampe=null)}welle(e,t){let n=this.S,s=new We(new zi(.9,1,56),new Ut({color:new Ie(...on[t].funken),transparent:!0,blending:Yt,depthWrite:!1,side:jt}));s.rotation.x=-Math.PI/2,s.position.copy(e),n.s.add(s),n.tween(.6,r=>{s.scale.setScalar(.1+1.7*Hn(r)),s.material.opacity=.6*(1-r)**2},r=>r,!0).then(()=>{n.s.remove(s),s.geometry.dispose(),s.material.dispose()})}bann(e,t,n,s,r){let a=this.aura;if(!t){a.visible&&(this.brocken.count=0),a.visible=!1;return}a.visible=!0,a.position.copy(ni(0,r,0).applyQuaternion(e.quaternion)).add(e.position);let o=on[s].funken;this.auraMat.color.setRGB(...o),this.auraMat.opacity=.75*Math.min(1,t),this.schein.material.color.setRGB(...o),this.schein.material.opacity=.09*t,this.schein.scale.setScalar(2.1*t),this.ringe.forEach((u,d)=>{u.scale.setScalar((1.5-.55*Math.min(1,t))*(d?.86:1)),u.rotation.set(1.2+(d?-1:1)*(.35+n*1.6),n*(d?5:-4),0)});let l=this.brocken.count=22,c=new Je,h=new St,f=new rn;for(let u=0;u<l;u++){let d=u*2.4+n*(2+u%3)+t*1.5,p=.55+u*37%11/22,x=.018+u*53%7/7*.045;h.setFromEuler(f.set(u+n*3,u*2+n*2,0)),c.compose(ni(a.position.x+Math.cos(d)*p,Math.max(x,Y(0,.15+u*29%13/13*1.35,Math.min(1,t))),a.position.z+Math.sin(d)*p),h,ni(x,x*.8,x)),this.brocken.setMatrixAt(u,c)}this.brocken.instanceMatrix.needsUpdate=!0}einschlag(e,t,n=1){let s=this.S,r=this.brocken.count=46,a=[],o=new Je,l=new St,c=new rn;for(let u=0;u<r;u++){let d=Math.random()*6.283,p=.8+Math.random()*2.2;a.push({x:Math.cos(d)*p*n,z:Math.sin(d)*p*n,y:(1.6+Math.random()*3.6)*Math.sqrt(n),g:.014+Math.random()**3*.07,a:Math.random()*9,b:Math.random()*9,d:4+Math.random()*12})}s.tween(1.5,u=>{let d=u*1.5;a.forEach((p,x)=>{let g=p.y*d-5.2*d*d,m=p.y/5.2,y=Math.min(d,m),v=p.g*(u>.75?(1-u)*4:1);l.setFromEuler(c.set(p.a+p.d*y,p.b+p.d*y*.7,0)),o.compose(ni(e.x+p.x*y,Math.max(p.g*.5,g),e.z+p.z*y),l,ni(v,v*.8,v)),this.brocken.setMatrixAt(x,o)}),this.brocken.instanceMatrix.needsUpdate=!0},u=>u,!0).then(()=>{this.brocken.count=0});let h=new We(new zi(.8,1,56),new Ut({color:16767392,transparent:!0,blending:Yt,depthWrite:!1,side:jt}));h.rotation.x=-Math.PI/2,h.position.copy(e).setY(.06),s.s.add(h),s.tween(.45,u=>{h.scale.setScalar(.25+2.3*n*Hn(u)),h.material.opacity=.38*(1-u)**2},u=>u,!0).then(()=>{s.s.remove(h),h.geometry.dispose(),h.material.dispose()}),this.risse.position.copy(e).setY(.013),this.risse.rotation.y=Math.random()*6,this.risse.visible=!0,this.risse.scale.setScalar(n),this.risse.material.opacity=.95;let f=this.rissNr=(this.rissNr??0)+1;s.tween(5,u=>{f===this.rissNr&&(this.risse.material.opacity=.95*Math.min(1,(1-u)*3))},u=>u,!0).then(()=>{f===this.rissNr&&(this.risse.visible=!1)}),s.staub(e),s.staub(e),s.spritzer(e.clone().setY(.2),ni(0,0,0),t,90*n|0)}};var vn={ruine:{name:"Ruinenfeld",text:"Verbrannte Erde unter rotem Himmel",wetter:"asche",himmel:[[0,"#1b1518"],[.22,"#3b2420"],[.4,"#6a3a22"],[.6,"#4a2a1e"],[1,"#1a1210"]],nebel:2761248,dicht:1,sonne:[16768174,2.35],kalt:[8365823,1.1],halb:[8885688,3811872,.75],erde:[4601898,6443328,1906970],hell:[35,22,60],dunkel:[214,13,19],bruch:["#2e241a","#54432f"],flecken:["88,70,48","66,76,44"],saum:"92,70,46",grund:3812640,linie:"#a67a35",rauch:5063742,glut:16734748,blitz:16751178,krieg:!0},eis:{name:"Eisw\xFCste",text:"Polarnacht mit Nordlicht",wetter:"schnee",himmel:[[0,"#050a18"],[.3,"#0b1c33"],[.5,"#1d4358"],[.62,"#3a6474"],[1,"#101c2a"]],nebel:1847360,dicht:1.05,sonne:[13624063,2.3],kalt:[5822664,1.1],halb:[10274026,2899024,.95],erde:[7440538,10465984,4413546],hell:[203,26,72],dunkel:[214,38,23],bruch:["#24394c","#8fb2c8"],flecken:["222,234,242","176,204,222"],saum:"226,238,246",grund:8165290,linie:"#8fb6cc",rauch:9414326,glut:4175103,blitz:8376575,krieg:!0,kappe:[10465986,.86],stein:[7770278,.45]},dom:{name:"Kathedrale",text:"Gefallenes Heiligtum bei Kerzenlicht",wetter:"staub",himmel:[[0,"#07060c"],[.4,"#15121f"],[.6,"#1d1722"],[1,"#0a080d"]],nebel:1512220,dicht:.8,sonne:[16767400,2.3],kalt:[8023295,1.3],halb:[9275060,3484204,.8],erde:[4867408,7038064,2367528],hell:[38,16,68],dunkel:[352,30,17],bruch:["#2a242a","#6d6462"],flecken:["70,60,70","96,80,60"],saum:"88,78,84",grund:3814460,linie:"#d0a24a",rauch:3814464,glut:16754248,blitz:0,krieg:!1,stein:[10129304,.3]},sumpf:{name:"Giftsumpf",text:"Tote B\xE4ume, leuchtende Pilze",wetter:"regen",himmel:[[0,"#0a120e"],[.3,"#1c2c1c"],[.5,"#4a5a2a"],[.62,"#3a4a28"],[1,"#0e1610"]],nebel:2371616,dicht:1.25,sonne:[15134904,1.9],kalt:[5234848,1],halb:[9416842,2502684,.8],erde:[3094560,5002800,1448978],hell:[66,17,52],dunkel:[156,20,16],bruch:["#1c2214","#46502c"],flecken:["62,86,34","40,66,40"],saum:"58,78,36",grund:2633756,linie:"#93903f",rauch:4872756,glut:9305914,blitz:13172592,krieg:!0,kappe:[5007912,.5],stein:[5003840,.4]}},Nl={passend:"Passend zum Ort",klar:"Klar",regen:"Regen",asche:"Asche",schnee:"Schnee"};var xt=vn.ruine,Gn=(i,e,t)=>new L(i,e,t),Cr=i=>new Ie(i),Ga=9,_e=()=>(Ga=Ga*16807%2147483647)/2147483647,j=(i,e)=>i+_e()*(e-i),Pr=(i,e=i)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,t.getContext("2d")},Ir=(i,e)=>{let t=new Tn(i.canvas);return e&&(t.colorSpace=Lt),t.anisotropy=8,t},Ha=(i,e)=>{let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},Ul=i=>i*i*(3-2*i),Va=(i,e)=>{let t=Math.floor(i),n=Math.floor(e),s=Ul(i-t),r=Ul(e-n);return(Ha(t,n)*(1-s)+Ha(t+1,n)*s)*(1-r)+(Ha(t,n+1)*(1-s)+Ha(t+1,n+1)*s)*r},pu=[[-7.6,3.2,1.5,.6],[7.4,-2.6,1.7,.65],[2.6,7.7,1.3,.5],[-3.4,-7.8,1.6,.6],[8.2,6.4,1.4,.5],[-9.4,-5.2,1.9,.7],[-1.5,10.4,1.8,.6],[10.8,1.8,1.4,.5],[4.6,-10.6,2,.7]];function Sn(i,e){let t=Math.max(Math.abs(i),Math.abs(e)),n=Math.hypot(i,e);if(t<4.72)return-.34;let s=Math.min(1,(t-4.72)/4.2),r=-.13-.85*Ul(s)+(Va(i*1.3,e*1.3)-.5)*.32*Math.min(1,.35+s)+(Va(i*4,e*4)-.5)*.1;n>11&&(r+=(Va(i*.22+9,e*.22)-.35)*Math.min(3,(n-11)*.16));for(let[a,o,l,c]of pu){let h=Math.hypot(i-a,e-o)/l;h<1.5&&(r+=h<1?-c*(1-h*h)+.16*h**4:.16*(1-Ul((h-1)*2)))}return Math.min(r,t<5.3?-.05:9)}function US(i){let t=new qt(2,2,190,190).toNonIndexed(),n=t.attributes.position,s=new Float32Array(n.count*3),r=u=>Math.sign(u)*(11*Math.abs(u)+49*Math.abs(u)**4),a=Cr(0),o=Cr(xt.erde[2]),l=Cr(xt.erde[0]),c=Cr(xt.erde[1]),h=xt===vn.dom;for(let u=0;u<n.count;u++){let d=r(n.getX(u)),p=r(-n.getY(u));n.setXYZ(u,d,Sn(d,p),p)}for(let u=0;u<n.count;u+=3){let d=(n.getX(u)+n.getX(u+1)+n.getX(u+2))/3,p=(n.getZ(u)+n.getZ(u+1)+n.getZ(u+2))/3;if(a.copy(l).lerp(c,Va(d*.9+4,p*.9)*.8).multiplyScalar(.75+Ha(d*3,p*3)*.4),h){let x=Math.abs((d+200)/1.5%1-.5),g=Math.abs((p+200)/1.5%1-.5);Math.max(x,g)>.455?a.multiplyScalar(.45):Math.floor(d/1.5)+Math.floor(p/1.5)&1&&a.multiplyScalar(.72)}for(let[x,g,m]of pu){let y=Math.hypot(d-x,p-g)/m;y<1.7&&a.lerp(o,.92*(1-Ul(Math.max(0,y-.6)/1.1)))}a.lerp(o,Math.min(.55,Math.max(0,Math.hypot(d,p)-12)*.04));for(let x=0;x<3;x++)a.toArray(s,(u+x)*3)}t.setAttribute("color",new bt(s,3)),t.deleteAttribute("uv"),t.computeVertexNormals();let f=new We(t,new Nt({roughness:1,vertexColors:!0}));f.receiveShadow=!0,i.add(f)}function OS(i){let n=Pr(2048),s=Pr(2048),r=[n,s];s.fillStyle="#909090",s.fillRect(0,0,2048,2048);for(let _=0;_<8;_++)for(let b=0;b<8;b++){let C=(_+b)%2===0,T=b*256,I=_*256,O=(_e()-.5)*10;n.fillStyle=C?`hsl(${xt.hell[0]} ${xt.hell[1]}% ${xt.hell[2]+O}%)`:`hsl(${xt.dunkel[0]} ${xt.dunkel[1]}% ${xt.dunkel[2]+O*.5}%)`,n.fillRect(T,I,256,256);let D=j(-1,1)*16;s.fillStyle=`rgb(${144+D},${144+D},${144+D})`,s.fillRect(T,I,256,256);for(let U of r)U.save(),U.beginPath(),U.rect(T,I,256,256),U.clip();for(let U=0;U<24;U++){let k=T+_e()*256,W=I+_e()*256,z=j(14,74),J=n.createRadialGradient(k,W,0,k,W,z);J.addColorStop(0,_e()<.6?"rgba(24,16,9,.17)":"rgba(255,240,210,.08)"),J.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=J,n.fillRect(T,I,256,256)}for(let U=0;U<380;U++){let k=j(1,3.5),W=T+_e()*256,z=I+_e()*256;n.fillStyle=_e()<.5?"rgba(0,0,0,.16)":"rgba(255,255,255,.08)",n.fillRect(W,z,k,k),s.fillStyle=_e()<.5?"rgba(0,0,0,.28)":"rgba(255,255,255,.2)",s.fillRect(W,z,k,k)}n.strokeStyle=C?"rgba(70,50,25,.5)":"rgba(150,165,190,.2)",n.lineWidth=3,n.strokeRect(T+11,I+11,234,234);for(let U of r)U.restore();n.strokeStyle="#0c0b0c",n.lineWidth=7,n.strokeRect(T,I,256,256),s.strokeStyle="#000",s.lineWidth=9,s.strokeRect(T,I,256,256)}let a=(_,b,C,T,I)=>{let O=C;for(let k of r)k.beginPath(),k.moveTo(_,b);let D=_,U=b;for(let k=0;k<T;k++)if(C+=j(-.65,.65),C+=(O-C)*.3,D+=Math.cos(C)*17,U+=Math.sin(C)*17,n.lineTo(D,U),s.lineTo(D,U),I>2&&_e()<.22){let W=[D,U];for(let z of r)z.lineWidth=I,z.strokeStyle=z===n?"rgba(8,6,5,.7)":"#0a0a0a",z.stroke();a(...W,C+(_e()<.5?1:-1),4+_e()*5,I*.55);for(let z of r)z.beginPath(),z.moveTo(...W)}for(let k of r)k.lineWidth=I*(k===s?1.6:1),k.strokeStyle=k===n?"rgba(8,6,5,.7)":"#0a0a0a",k.stroke()};for(let _=0;_<26;_++){let b=_e()*2048,C=_e()*2048,T=j(60,190),I=n.createRadialGradient(b,C,0,b,C,T);I.addColorStop(0,`rgba(${xt.flecken[_%3?0:1]},.42)`),I.addColorStop(1,"rgba(70,60,44,0)"),n.fillStyle=I,n.fillRect(b-T,C-T,T*2,T*2)}for(let _=0;_<74;_++)a(_e()*2048,_e()*2048,_e()*6.28,4+_e()*8,j(1.4,2.6));let o=(_,b,C,T)=>{_.beginPath();let I=7+_e()*5|0,O=_e()*6;for(let D=0;D<I;D++){let U=O+D/I*6.283,k=T*j(.6,1.1);_.lineTo(b+Math.cos(U)*k,C+Math.sin(U)*k)}_.closePath()};for(let _=0;_<46;_++){let b=Math.round(_e()*8)*256+(_%3?0:j(-90,90)),C=Math.round(_e()*8)*256+(_%3===0?0:_%3===1?j(-90,90):0),T=j(12,34);Ga+=7;let I=Ga;o(n,b,C,T),n.fillStyle=xt.bruch[0],n.fill(),n.strokeStyle="rgba(210,190,150,.22)",n.lineWidth=2.5,n.stroke(),Ga=I,o(s,b,C,T),s.fillStyle="#1c1c1c",s.fill();for(let O=0;O<14;O++){let D=_e()*6.28,U=_e()*T*.8;n.fillStyle=_e()<.5?xt.bruch[1]:"#15100c",n.fillRect(b+Math.cos(D)*U,C+Math.sin(D)*U,5,4)}}for(let[_,b,C]of[[2.05,3.3,150],[5.7,4.6,175],[6.9,2,110],[1,5.75,120],[4.1,2.35,95],[3.4,6.3,105]]){let T=_*256,I=b*256,O=n.createRadialGradient(T,I,C*.1,T,I,C*1.5);O.addColorStop(0,"rgba(6,5,5,.72)"),O.addColorStop(.45,"rgba(10,8,7,.4)"),O.addColorStop(1,"rgba(10,8,7,0)"),n.fillStyle=O,n.fillRect(T-C*1.5,I-C*1.5,C*3,C*3);for(let D=0;D<22;D++){let U=_e()*6.28,k=C*j(.7,1.7);n.beginPath(),n.moveTo(T+Math.cos(U-.05)*C*.3,I+Math.sin(U-.05)*C*.3),n.lineTo(T+Math.cos(U)*k,I+Math.sin(U)*k),n.lineTo(T+Math.cos(U+.05)*C*.3,I+Math.sin(U+.05)*C*.3),n.fillStyle="rgba(8,6,5,.28)",n.fill()}for(let D=0;D<6;D++)a(T,I,D*1.05+_e()*.6,6+_e()*5,3.4);o(s,T,I,C*.3),s.fillStyle="#0c0c0c",s.fill(),o(n,T,I,C*.27),n.fillStyle="#120d0a",n.fill()}for(let[_,b,C,T]of[[.6,1.4,.5,9],[4.7,7.3,-.4,10],[7.4,5.2,2.2,8],[2.6,.6,.2,7]])for(let I=0;I<T;I++){let O=(_+Math.cos(C)*I*.2)*256+j(-14,14),D=(b+Math.sin(C)*I*.2)*256+j(-14,14);for(let U of r)U.beginPath(),U.arc(O,D,6,0,7),U.fillStyle="#060505",U.fill();n.beginPath(),n.arc(O,D,9,0,7),n.strokeStyle="rgba(225,210,180,.35)",n.lineWidth=3,n.stroke()}for(let _=0;_<70;_++){let b=_e()*4|0,C=_e()*2048,T=_e()**2*130,I=b===0?T:b===1?2048-T:C,O=b===2?T:b===3?2048-T:C,D=j(30,110),U=n.createRadialGradient(I,O,0,I,O,D);U.addColorStop(0,`rgba(${xt.saum},.36)`),U.addColorStop(1,`rgba(${xt.saum},0)`),n.fillStyle=U,n.fillRect(I-D,O-D,D*2,D*2)}let l=[];for(let _=0;_<8;_++)for(let b=0;b<8;b++){let C=new Si,T=.492,I=[[-T,-T],[T,-T],[T,T],[-T,T]],O=[];I.forEach(([ue,be],qe)=>{let te=I[(qe+3)%4],ye=I[(qe+1)%4],Ae=_e(),Fe=Ae<.16?j(.17,.27):Ae<.6?j(.05,.13):.015,Te=Fe*j(.6,1.3),ke=(Ke,rt)=>[ue+Math.sign(Ke[0]-ue)*rt,be+Math.sign(Ke[1]-be)*rt],yt=ke(te,Fe),Ve=ke(ye,Te);if(O.push(yt),Fe>.04&&O.push([(yt[0]+Ve[0])/2+(ue-(yt[0]+Ve[0])/2)*j(-.25,.4),(yt[1]+Ve[1])/2+(be-(yt[1]+Ve[1])/2)*j(-.25,.4)]),O.push(Ve),_e()<.4){let Ke=j(.38,.62),rt=j(.02,.055),re=ye[0]-ue,xe=ye[1]-be,X=(ce,pe)=>[ue+re*ce-Math.sign(ue+re*.5)*(re?0:pe),be+xe*ce-Math.sign(be+xe*.5)*(xe?0:pe)];O.push(X(Ke-.06,0),X(Ke,rt),X(Ke+.07,0))}}),O.forEach(([ue,be],qe)=>qe?C.lineTo(ue,be):C.moveTo(ue,be));let D=new ms(C,{depth:.09,bevelEnabled:!0,bevelSize:.01,bevelThickness:.01,bevelOffset:-.01,bevelSegments:1});D.rotateX(-Math.PI/2);let U=j(-.022,.022),k=j(-.022,.022),W=_-3.5,z=b-3.5,J=.5*(Math.abs(U)+Math.abs(k))+.1+_e()**3*.014;D.applyMatrix4(new Je().compose(Gn(W,-J,z),new St().setFromEuler(new rn(U,j(-.012,.012),k)),Gn(1,1,1)));let Z=D.attributes.position,ae=D.attributes.uv;for(let ue=0;ue<Z.count;ue++)ae.setXY(ue,(Z.getX(ue)+4)/8,(4-Z.getZ(ue))/8);l.push(D)}let c=new We(Ar(l),new Nt({map:Ir(n,1),bumpMap:Ir(s),bumpScale:2.6,roughness:.74,metalness:.04}));c.receiveShadow=c.castShadow=!0,i.add(c);let h=1024,f=Pr(h),u=9.4,d=h/u;f.fillStyle="#232226",f.fillRect(0,0,h,h),f.strokeStyle=xt.linie,f.lineWidth=5,f.strokeRect(.62*d,.62*d,8.16*d,8.16*d),f.lineWidth=2,f.strokeRect(.1*d,.1*d,(u-.2)*d,(u-.2)*d);for(let _=0;_<260;_++){let b=_e()*h,C=_e()*h,T=_e()*6.28,I=j(4,26);f.beginPath(),f.moveTo(b,C),f.lineTo(b+Math.cos(T)*I,C+Math.sin(T)*I),f.strokeStyle=_e()<.6?"rgba(0,0,0,.5)":"rgba(190,150,95,.25)",f.lineWidth=j(.6,2),f.stroke()}for(let _=0;_<60;_++){let b=_e()*h,C=_e()*h,T=j(15,60),I=f.createRadialGradient(b,C,0,b,C,T);I.addColorStop(0,_e()<.5?"rgba(105,60,28,.4)":"rgba(0,0,0,.5)"),I.addColorStop(1,"rgba(0,0,0,0)"),f.fillStyle=I,f.fillRect(b-T,C-T,T*2,T*2)}f.fillStyle="#e0bb74",f.font=`600 ${.36*d}px "Grenze Gotisch", serif`,f.textAlign="center",f.textBaseline="middle";for(let _=0;_<8;_++)for(let b of[0,1]){let C=(1.2+_)*d;f.save(),f.translate(C,b?.36*d:(u-.36)*d),f.rotate(b*Math.PI),f.fillText("abcdefgh"[_],0,0),f.restore(),f.save(),f.translate(b?(u-.36)*d:.36*d,(u-1.2-_)*d),f.rotate(b*Math.PI),f.fillText(_+1,0,0),f.restore()}let p=_=>[[-_,-_],[_,-_],[_,_],[-_,_]].map(([b,C])=>new ne(b,C)),x=new Si(p(u/2));x.holes.push(new ki(p(4)));let g=new Yo(x),m=g.attributes.uv;for(let _=0;_<m.count;_++)m.setXY(_,m.getX(_)/u+.5,m.getY(_)/u+.5);let y=new We(g,new Nt({map:Ir(f,1),roughness:.6,metalness:.45}));y.rotation.x=-Math.PI/2,y.position.y=-.008,y.receiveShadow=!0;let v=new We(new ms(x,{depth:.5,bevelEnabled:!1}),new Nt({color:2369067,roughness:.6,metalness:.6}));v.rotation.x=-Math.PI/2,v.position.y=-.515,v.receiveShadow=!0;let M=new qt(8.1,8.1,60,60),w=M.attributes.position;for(let _=0;_<w.count;_++)w.setZ(_,(Va(w.getX(_)*5,w.getY(_)*5)-.5)*.05);let S=new We(M,new Nt({color:xt.grund,roughness:1,flatShading:!0}));S.rotation.x=-Math.PI/2,S.position.y=-.075,S.receiveShadow=!0,i.add(v,y,S)}function FS(i){let e=xt.kappe&&Cr(xt.kappe[0]),t=xt.stein&&Cr(xt.stein[0]);US(i);let n=[],s=[],r=new rn,a=new St,o=(m,y,v,M,w,S,[_,b,C]=[0,0,0],T=[1,1,1])=>{y=y.index?y.toNonIndexed():y;for(let W of Object.keys(y.attributes))W!=="position"&&y.deleteAttribute(W);y.applyMatrix4(new Je().compose(Gn(v,M,w),a.setFromEuler(r.set(_,b,C)),Gn(...T))),y.computeVertexNormals();let I=y.attributes.position.count,O=new Float32Array(I*3),D=Cr(S);xt.stein&&m!==s&&D.lerp(t,xt.stein[1]),D.multiplyScalar(j(.8,1.2));let U=y.attributes.normal,k=y.attributes.position;for(let W=0;W<I;W+=3){let z=D;if(e&&U.getY(W)>.42){let J=k.getX(W),Z=k.getZ(W);(xt.kappe[1]>.8||Va(J*2.3,Z*2.3)<xt.kappe[1])&&(z=D.clone().lerp(e,xt.kappe[1]>.8?.9:.7).multiplyScalar(.9+.15*Ha(J*9,Z*9)))}for(let J=0;J<3;J++)z.toArray(O,(W+J)*3)}y.setAttribute("color",new bt(O,3)),m.push(y)},l=(m,y,v)=>new Xn(m,y,v),c=[5722186,4670017,6576720,3880760],h=[5714984,4861478],f=[7827562,9142386,5985876,10589313],u=m=>m[_e()*m.length|0],d=(m,y,v,M=Sn(m,y))=>{let w=_e();o(n,w<.5?new ps(v*.62):l(v*1.5,v*.55,v),m,M+v*.18,y,w>.9?u(h):u(c),[j(-.5,.5),_e()*6,j(-.5,.5)],[1,j(.6,1),1])};for(let m=0;m<250;m++){let y=_e()*4|0,v=j(-5.6,5.6),M=4.85+_e()**1.6*1.5,[w,S]=[[v,M],[v,-M],[M,v],[-M,v]][y];Math.abs(Math.abs(w)-5.6)<.5&&Math.abs(Math.abs(S)-5.6)<.5||d(w,S,j(.05,.16)+_e()**6*.4)}for(let m=0;m<84;m++){let y=m%4,v=(_e()*9|0)-4+j(-.14,.14),M=j(4.12,4.62),[w,S]=[[v,M],[v,-M],[M,v],[-M,v]][y];d(w,S,j(.03,.085),0)}for(let[m,y]of[[4.45,4.45],[-4.45,4.5],[4.5,-4.42],[-4.42,-4.48]])for(let v=0;v<9;v++)d(m+j(-.2,.2),y+j(-.2,.2),j(.06,.2),0+v*.008);for(let m=0;m<420;m++){let y=_e()*6.283,v=6.4+_e()**1.4*11;d(Math.sin(y)*v,Math.cos(y)*v,.08+_e()**4*.9)}let p=(m,y)=>{let v=Math.abs(m-Math.floor(m)-.5),M=Math.abs(y-Math.floor(y)-.5);return Math.hypot(v,M)},x=(m,y,v)=>{if(Math.abs(m)>4.05||Math.abs(y)>4.05||p(m,y)-v*.8<.43)return;let M=_e(),w=M>.84?u(h):u(f);M<.55?o(n,new ps(v*.8),m,v*.28,y,w,[_e()*3,_e()*6,0],[1,j(.6,.95),1]):o(n,l(v*1.5,v*.7,v),m,v*.3,y,w,[j(-.45,.45),_e()*6,j(-.45,.45)])};for(let m=0;m<81;m++){let y=m%9-4,v=(m/9|0)-4,M=9+_e()*13|0;for(let w=_e()<.5?2:1;w--;)x(y+j(-.09,.09),v+j(-.09,.09),j(.12,.24));for(let w=0;w<M;w++)x(y+j(-.24,.24),v+j(-.24,.24),.03+_e()**2*.09)}for(let m=0;m<420;m++){let y=(_e()*9|0)-4+j(-.07,.07),v=j(-4,4),M=.025+_e()**2*.06,w=_e()<.5;o(n,_e()<.5?new ps(M*.8):l(M*1.6,M*.8,M),w?v:y,M*.25,w?y:v,_e()<.2?u(h):u(f),[j(-.4,.4),_e()*6,j(-.4,.4)])}for(let[m,y,v,M]of[[-1.5,-1,1,.46],[2.5,0,1,.5],[-3,.5,0,.44],[1,1.5,0,.48],[0,-.5,0,.4],[3,-1.5,0,.42]])o(n,new Pt(.085,.09,M,10),m,.07,y,u(f),v?[0,j(-.1,.1),Math.PI/2]:[Math.PI/2,0,j(-.1,.1)]);for(let[m,y,v,M]of[[-.5,1,1,.95],[2,-1.5,0,.9],[-2,1.5,0,.85],[1.5,-2,1,.8],[-3.5,-1,1,.8],[3.5,2,1,.8]])o(n,l(v?M:.07,.06,v?.07:M),m,.07,y,2760987,v?[0,j(-.07,.07),j(-.09,.09)]:[j(-.09,.09),j(-.07,.07),0]);for(let m=0;m<1300;m++){let y=j(.008,.024),v=j(-4,4),M=j(-4,4);o(n,new Zo(y),v,-.012+y*.4,M,u(f),[_e()*6,_e()*6,0])}for(let[m,y,v,M,w]of[[-3,-1.5,0,.7,.2],[-1,1.5,0,.62,.15],[2,-.5,0,.72,.21],[3,1.5,0,.6,.17],[-2,.5,0,.5,.12],[1,-1.5,0,.5,.14],[-2.5,1,1,.7,.2],[.5,0,1,.66,.17],[1.5,2,1,.6,.15],[-.5,-2,1,.7,.19],[3.5,-1,1,.62,.2],[-3.5,0,1,.5,.13],[2.5,1,1,.5,.13]]){let S=Math.round(M/.13);for(let _=0;_*.062<w;_++)for(let b=0;b<S;b++){let C=(b-(S-1)/2+(_%2?.5:0))*.13;_&&(_e()<.28||Math.abs(C)>M/2-_*.07)||o(n,l(.122,.058,.085),m+(v?C:j(-.006,.006)),.026+_*.06,y+(v?j(-.006,.006):C),_e()<.35?u(h):u(f),[j(-.06,.06),(v?0:Math.PI/2)+j(-.08,.08),j(-.05,.05)])}}for(let[m,y,v]of[[-2,-2,.4],[2,1,2.2],[0,2,3.6],[3,-2,5],[-3,2,1.4],[1,-1,4.2]])for(let M=0;M<3;M++){let w=v+M*.5,S=new _r([Gn(0,-.03,0),Gn(Math.sin(w)*.03,.12,Math.cos(w)*.03),Gn(Math.sin(w)*.1,j(.18,.28),Math.cos(w)*.1),Gn(Math.sin(w)*.17,j(.17,.27),Math.cos(w)*.17)]);o(s,new va(S,8,.009,5),m+j(-.05,.05),0,y+j(-.05,.05),7028776)}for(let[m,y,v]of[[-4.36,-4.36,1.05],[4.36,-4.36,.62],[4.36,4.36,.5],[-4.36,4.36,.8]]){o(n,l(.56,.12,.56),m,.06,y,6971478),o(n,new Pt(.25,.27,.08,12),m,.16,y,7694942);let M=Math.round(v/.22);for(let w=0;w<M;w++)o(n,new Pt(.19,.2,.215,10),m+j(-.012,.012),.3+w*.22,y+j(-.012,.012),7300442,[0,_e()*6,w===M-1?.06:0]);o(n,new ds(.19,.16,7),m,.26+M*.22,y,6116427,[.3,_e()*6,.25]);for(let w=0;w<8;w++)d(m+j(-.32,.32),y+j(-.32,.32),j(.04,.1),0)}for(let[m,y,v,M]of[[-1,-2.2,3.1,1.25],[1,1.9,2.8,1.1],[-1,2.9,1.5,.6],[1,-2.8,1.7,.7]]){let w=new Si;w.moveTo(-v/2,0);let S=-v/2;for(w.lineTo(S,M*j(.5,.8));S<v/2-.15;){S+=j(.12,.34);let b=1-Math.abs(S/v*2)**2*.55;w.lineTo(Math.min(S,v/2),M*b*j(.72,1.05))}if(w.lineTo(v/2,0),M>1)for(let b of[-.75,.05,.85]){if(Math.abs(b)>v/2-.4)continue;let C=new ki,T=.17;C.moveTo(b-T,.22),C.lineTo(b-T,.48),C.quadraticCurveTo(b-T,.6,b,.7),C.quadraticCurveTo(b+T,.6,b+T,.48),C.lineTo(b+T,.22),w.holes.push(C)}let _=m*5.02;o(n,new ms(w,{depth:.2,bevelEnabled:!0,bevelSize:.018,bevelThickness:.018,bevelSegments:1,curveSegments:5}),_-.1,-.2,y,6248014,[0,Math.PI/2,0]);for(let b=0;b<26;b++)d(_+m*j(-.15,.6),y+j(-v/2,v/2),j(.05,.22),-.12)}if(xt.krieg){for(let[y,v,M,w]of[[-5.9,1.6,1.45,6],[6.2,2.6,-1.35,6],[-1.4,6.6,.1,6],[1.9,-6.5,3.2,6],[-6.6,-3.4,1.9,5],[5.7,-4.2,-1.9,0],[6.9,-6.3,-2.3,5]])for(let S=0;S<3;S++)for(let _=0;_<w-S;_++){if(S===2&&_e()<.45)continue;let b=(_-(w-S-1)/2)*.43,C=b*b*.16,T=y+Math.cos(M)*b+Math.sin(M)*C,I=v-Math.sin(M)*b+Math.cos(M)*C;o(n,new Xo(.25,1),T,Sn(y,v)+.13+S*.2,I,S%2?9073737:8021827,[j(-.1,.1),M+j(-.15,.15),j(-.08,.08)],[1,.5,.68])}for(let[y,v,M]of[[-7.4,6.4,1],[-8.6,5.3,.9],[7.9,4.2,1],[8.9,3.1,.9],[6.6,-7.6,1],[-6.2,-6.9,.95],[3.4,9.2,.95]])for(let w of[[.75,0,.6],[-.75,.4,.7],[.2,1.2,1.5]])o(s,l(.13*M,1.7*M,.13*M),y,Sn(y,v)+.42*M,v,5978664,[w[0],w[1]+y,w[2]]);for(let[y,v,M,w]of[[-3.6,8.6,.4,8.9],[8.8,-.4,9.2,-5.4],[-8.9,.8,-8.4,-3.2],[-.6,-9,3.4,-8.6]]){let S=[];for(let _=0;_<=150;_++){let b=_/150,C=b*62,T=y+(M-y)*b,I=v+(w-v)*b,O=Math.abs(M-y)>Math.abs(w-v);S.push(Gn(T+(O?0:Math.cos(C)*.26),Sn(T,I)+.24+Math.sin(C)*.26,I+(O?Math.cos(C)*.26:0)))}o(s,new va(new _r(S),420,.013,3),0,0,0,9076856);for(let _ of[0,.5,1]){let b=y+(M-y)*_,C=v+(w-v)*_;o(s,l(.07,.9,.07),b,Sn(b,C)+.3,C,4863270,[j(-.15,.15),0,j(-.15,.15)])}}let m=(y,v,M,w)=>{let S=Math.cos(M),_=Math.sin(M),b=Sn(y,v)+.1,C=(T,I,O,D,U,k=[0,0,0])=>o(s,T,y+(I*S+D*_)*w,b+O*w,v+(-I*_+D*S)*w,U,[k[0],k[1]+M,k[2]],[w,w,w]);C(l(1.5,.5,2.7),0,.55,0,3947061),C(l(1.7,.14,2.2),0,.82,-.15,5063736),C(l(1.4,.5,.5),0,.62,1.4,4537652,[-.6,0,0]);for(let T of[-1,1]){C(l(.42,.55,3),T*.92,.32,0,2499103);for(let I=0;I<6;I++)C(new Pt(.21,.21,.5,9),T*.94,.26,-1.15+I*.46,5849132,[0,0,Math.PI/2])}C(new Pt(.5,.68,.46,8),.12,1.14,-.2,4669498,[.1,.5,-.16]),C(new Pt(.075,.09,1.7,8),.5,1.08,.85,3091240,[1.72,0,-.35]),C(new Pt(.24,.24,.07,8),.05,1.44,-.3,5978664,[.9,0,0])};m(-8.4,-.6,.75,1.05),m(8.8,-9.3,2.4,1.1),m(3.8,12.2,-1.2,1)}for(let[m,y,v,M]of[[6.9,7.6,.7,2.6],[-6.1,8.3,-.5,2.2],[-8.9,-8.4,1.1,3]])for(let w=0;w<3;w++)o(n,new Pt(.36,.36,M/3.3,9),m+Math.sin(v)*(w-1)*M/2.9,Sn(m,y)+.26,y+Math.cos(v)*(w-1)*M/2.9,8155496,[Math.PI/2+j(-.08,.08),0,-v+j(-.12,.12)]);for(let m=0;m<40;m++){let y=_e()*4|0,v=Math.round(j(-4,4))+j(-.12,.12),M=j(4.1,4.6),[w,S]=[[v,M],[v,-M],[M,v],[-M,v]][y];o(s,new Pt(.013,.015,.075,6),w,.012,S,13670972,[Math.PI/2,0,_e()*6])}let g=(m,y,v)=>{let M=new Si;M.moveTo(-m/2,0),M.lineTo(-m/2,y*j(.6,1));let w=-m/2;for(;w<m/2-.4;)w+=j(.35,.9),M.lineTo(Math.min(w,m/2),y*j(v?.5:.9,1));M.lineTo(m/2,0);let S=m*.27,_=new ki,b=y*.34;return _.moveTo(-S,.02),_.lineTo(-S,b),_.quadraticCurveTo(-S,b+S*1.2,0,b+S*1.75),_.quadraticCurveTo(S,b+S*1.2,S,b),_.lineTo(S,.02),M.holes.push(_),new ms(M,{depth:.8,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:1,curveSegments:6})};if(xt===vn.dom)zS(i,o,n,l,d);else for(let m=0;m<15;m++){let y=m/15*6.283+_e()*.16,v=13+_e()*6,M=5+_e()*6,w=Math.sin(y)*v,S=Math.cos(y)*v;o(n,g(j(5,7),M,_e()<.8),w,-1.8,S,5064272,[0,y+j(-.2,.2),j(-.04,.04)]);for(let _=0;_<7;_++)d(w+j(-2.4,2.4),S+j(-1.4,1.4),j(.3,1));if(m%2){let _=M+3+_e()*3;o(n,new Pt(1.3,1.6,_,6),w*1.5,_/2-1.5,S*1.5,4538185),_e()<.6&&o(n,new Pt(0,1.5,j(6,12),6),w*1.5,_+2,S*1.5,4538185)}}xt===vn.eis&&BS(i,o,n),xt===vn.sumpf&&kS(i,o,n,d);for(let[m,y,v]of[[n,.97,0],[s,.55,.75]]){let M=new We(Ar(m),new Nt({roughness:y,metalness:v,vertexColors:!0}));M.castShadow=M.receiveShadow=!0,M.userData.schutt=!0,i.add(M)}}var Jd=(i,e)=>{let t=e.map(([n,s,r,a,o,l=[1,1,1],c=[0,0,0]])=>{n=n.index?n.toNonIndexed():n;for(let u of Object.keys(n.attributes))u!=="position"&&n.deleteAttribute(u);n.applyMatrix4(new Je().compose(Gn(s,r,a),new St().setFromEuler(new rn(...c)),Gn(...l)));let h=n.attributes.position.count,f=new Float32Array(h*3);for(let u=0;u<h;u++)f.set(o,u*3);return n.setAttribute("color",new bt(f,3)),n});i.add(new We(Ar(t),new Ut({vertexColors:!0})))};function BS(i,e,t){let n=[],s=(r,a,o,l)=>{for(let c=0;c<l;c++){let h=_e()*6.28,f=_e()*.55*o,u=o*j(.5,1.7),d=j(.55,1);n.push([new Pt(0,.5,1,5),r+Math.cos(h)*f,Sn(r,a)+u*.38,a+Math.sin(h)*f,[.1*d,.34*d,.52*d],[o*.3,u,o*.3],[Math.sin(h)*.5*f/o,h,-Math.cos(h)*.8*f/o]])}};for(let[r,a,o]of pu)s(r,a,o*.62,8);for(let r=0;r<16;r++){let a=r/16*6.283+_e()*.3,o=j(7.4,12);s(Math.sin(a)*o,Math.cos(a)*o,j(.35,1.1),5)}Jd(i,n);for(let r=0;r<18;r++){let a=r/18*6.283+_e()*.2,o=j(26,32),l=j(7,14);e(t,new ds(j(5,8),l,6,3),Math.sin(a)*o,l/2-3,Math.cos(a)*o,5204608,[0,_e()*6,0])}}function kS(i,e,t,n){let s=new Hs(60,48);s.rotateX(-Math.PI/2);let r=new We(s,new Nt({color:3362844,roughness:.08,metalness:.35,transparent:!0,opacity:.86,emissive:1849350,emissiveIntensity:.55}));r.position.y=-.84,r.receiveShadow=!0,i.add(r);let a=(l,c,h,f,u)=>{let d=l.clone().add(c.clone().multiplyScalar(h)),p=l.clone().add(d).multiplyScalar(.5),x=new rn().setFromQuaternion(new St().setFromUnitVectors(Gn(0,1,0),c));if(e(t,new Pt(f*.62,f,h,6),p.x,p.y,p.z,2827289,[x.x,x.y,x.z]),!!u)for(let g=0;g<2+(_e()<.5?1:0);g++)a(d,c.clone().add(Gn(j(-.9,.9),j(-.15,.5),j(-.9,.9))).normalize(),h*j(.55,.8),f*.6,u-1)};for(let l=0;l<17;l++){let c=l/17*6.283+_e()*.25,h=l%3?j(9,15):j(7.2,8.6),f=Math.sin(c)*h,u=Math.cos(c)*h,d=l%3?j(1,2):j(.6,.9);a(Gn(f,Sn(f,u)-.2,u),Gn(j(-.2,.2),1,j(-.2,.2)).normalize(),1.5*d,.16*d,3)}let o=[];for(let l=0;l<80;l++){let c=_e()*6.283,h=j(5.5,11),f=Math.sin(c)*h,u=Math.cos(c)*h;if(Math.max(Math.abs(f),Math.abs(u))<5.3)continue;let d=j(.05,.17),p=Math.max(Sn(f,u),-.86),x=_e()<.7?[.12,.75,.5]:[.6,.2,.85];o.push([new Pt(.18,.24,1,5),f,p+d*1.1,u,[.25,.3,.2],[d,d*2.4,d]],[new wi(1,8,4,0,6.3,0,1.6),f,p+d*2,u,x,[d,d*.75,d]])}Jd(i,o);for(let l=0;l<260;l++){let c=_e()*6.283,h=j(6.6,13),f=Math.sin(c)*h,u=Math.cos(c)*h,d=Sn(f,u);d>-.6||e(t,new ds(.022,j(.5,1.1),3),f,d+.35,u,5134886,[j(-.2,.2),0,j(-.2,.2)])}}function zS(i,e,t,n,s){let r={},a=(h,f)=>r[[h,f]]??=Object.assign(new Dt,{userData:{seite:[h,f],l:[]}}),o=(h,f,u,d,p,x)=>{let g=new Si,m=new ki,y=p*.42,v=x*.62;g.moveTo(-p/2,v-.5),g.lineTo(-p/2,x+.6),g.lineTo(p/2,x+.6),g.lineTo(p/2,v-.5),g.lineTo(y,v-.5),g.lineTo(y,v),g.quadraticCurveTo(y,x*.84,0,x*.97),g.quadraticCurveTo(-y,x*.84,-y,v),g.lineTo(-y,v-.5),g.closePath(),e(h,new ms(g,{depth:.7,bevelEnabled:!1,curveSegments:8}),f-Math.sin(d)*.35,-1,u-Math.cos(d)*.35,7169136,[0,d,0])},l=(h,f,u)=>{let d=Pr(256,u?256:512),p=d.canvas.height;d.clearRect(0,0,256,p),d.save(),d.beginPath(),u?d.arc(128,128,124,0,7):(d.moveTo(8,p-6),d.lineTo(8,170),d.quadraticCurveTo(12,70,128,6),d.quadraticCurveTo(244,70,248,170),d.lineTo(248,p-6),d.closePath()),d.clip(),d.fillStyle="#0a0810",d.fillRect(0,0,256,p);let x=["#d8304a","#2c5fe0","#e8a52c","#7a34c8","#1fa88a","#f0d890"];if(u)for(let g=0;g<4;g++)for(let m=0;m<12;m++)d.beginPath(),d.arc(128,128,30*(g+1)-3,m/12*6.283+.03,(m+1)/12*6.283-.03),d.arc(128,128,30*g+3,(m+1)/12*6.283-.05,m/12*6.283+.05,!0),d.closePath(),d.fillStyle=x[(m+g*2)%6],d.fill();else for(let g=8;g<p;g+=34)for(let m=12;m<244;m+=39){let y=m/39|0,v=Math.abs(y-2.5),M=g>190&&g<420&&v<1.2;d.beginPath(),d.moveTo(m+18,g),d.lineTo(m+35,g+16),d.lineTo(m+18,g+32),d.lineTo(m+1,g+16),d.closePath(),d.fillStyle=_e()<.1?"#0a0810":M?g<250?"#f0d890":"#e8a52c":x[_e()*5|0],d.fill()}return d.restore(),new We(new qt(h,f),new Ut({map:Ir(d,1),transparent:!0,side:jt,color:new Ie(1.15,1.1,1.05),fog:!1}))};for(let h of[-9.6,9.6])for(let f=0;f<8;f++){let u=a(Math.sign(h),0),d=u.userData.l,p=-15.75+f*4.5,x=h<0?f===5:f===2,g=x?4.5:13;for(let[m,y]of[[0,0],[.42,0],[-.42,0],[0,.42],[0,-.42]])e(d,new Pt(m||y?.26:.5,m||y?.28:.52,g,8),h+m,g/2-1.2,p+y,8221824);if(e(d,n(1.7,.5,1.7),h,-.85,p,6971756),x||e(d,n(1.5,.35,1.5),h,8,p,9076876),x)for(let m=0;m<16;m++)s(h+j(-2,2),p+j(-2,2),j(.15,.6));f<7&&o(d,h,p+2.25,Math.PI/2,4.5,12.5)}for(let h of[-13.6,13.6])for(let f=0;f<7;f++){let u=a(Math.sign(h),0),d=u.userData.l,p=-13.5+f*4.5,x=l(2.7,7.4);x.position.set(h,4.4,p),x.rotation.y=h<0?Math.PI/2:-Math.PI/2,u.add(x),e(d,n(.5,14,1.7),h*1.03,5.4,p+2.25,5129812),e(d,n(.5,2,3),h*1.03,-.3,p,5129812),e(d,n(.5,4.6,4.5),h*1.03,10.6,p,4471882)}for(let h of[-19.5,19.5]){let f=a(0,Math.sign(h)),u=f.userData.l,d=l(8.4,8.4,!0);d.position.set(0,8.2,h),h>0&&(d.rotation.y=Math.PI),f.add(d),e(u,n(30,18,.6),0,6,h*1.03,3945794);for(let p of[-7.4,7.4]){let x=l(2.4,6.4);x.position.set(p,4,h*.995),h>0&&(x.rotation.y=Math.PI),f.add(x)}}for(let h of Object.values(r)){let f=new We(Ar(h.userData.l),new Nt({roughness:.97,vertexColors:!0}));f.receiveShadow=!0,delete h.userData.l,h.add(f),i.add(h)}let c=[];for(let h=0;h<70;h++){let f=_e()*6.283,u=j(6.3,9),d=Math.sin(f)*u,p=Math.cos(f)*u;if(Math.max(Math.abs(d),Math.abs(p))<5.4)continue;let x=Sn(d,p),g=j(.1,.34);e(t,new Pt(.045,.055,g,7),d,x+g/2,p,15260864),c.push([new wi(1,6,5),d,x+g+.045,p,[2.4,1.3,.4],[.018,.05,.018]])}Jd(i,c);for(let[h,f,u]of[[-6.6,3,.3],[6.8,-1,-.5],[-3,-7.2,1.4],[3.4,7.4,1.8],[-7,-3.6,.1],[7,4.4,.2]]){let d=Sn(h,f),p=Math.cos(u),x=Math.sin(u);for(let[g,m,y,v]of[[0,.32,0,[1.9,.07,.4]],[0,.6,-.2,[1.9,.5,.06]],[.85,.15,0,[.07,.4,.4]],[-.85,.15,0,[.07,.4,.4]]])e(t,n(...v),h+g*p+y*x,d+m,f-g*x+y*p,3876376,[0,u,j(-.03,.03)])}}function bg(i,e){Ga=9,xt=vn[e],OS(i),FS(i)}function Sg(i,e,t){let n=Pr(128);for(let d=0;d<26;d++){let p=j(38,90),x=j(38,90),g=j(14,36),m=n.createRadialGradient(p,x,0,p,x,g);m.addColorStop(0,"rgba(255,255,255,.13)"),m.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=m,n.fillRect(0,0,128,128)}let s=Ir(n),r=[],a=e?7:11,o=Pr(64),l=o.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,"#fff"),l.addColorStop(.3,"rgba(255,255,255,.45)"),l.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=l,o.fillRect(0,0,64,64);let c=Ir(o);for(let[d,p,x]of xt.krieg?[[-8.4,-.8,1],[8.8,-9.3,1.4],[7.4,-2.6,.6],[-9.4,-5.2,.9],[3.8,12.2,1.2],[-15,-14,2.6],[13,-17,2.8]]:[[7.4,-2.6,.5],[-9.4,-5.2,.6]])for(let g=0;g<a;g++){let m=new Wn(new kn({map:s,color:xt.rauch,transparent:!0,depthWrite:!1,opacity:0,rotation:_e()*6}));i.add(m),r.push({o:m,x:d,z:p,q:x,y:Sn(d,p),p:g/a,d:j(-.5,.5)})}let h=[];for(let d=0;d<(xt.blitz?5:0);d++){let p=_e()*6.28,x=new Wn(new kn({map:c,color:xt.blitz,blending:Yt,transparent:!0,depthWrite:!1,opacity:0,fog:!1}));x.position.set(Math.sin(p)*34,j(1,7),Math.cos(p)*34),x.scale.setScalar(j(9,16)),i.add(x),h.push({o:x,z:j(1,9)})}let f=pu.slice(0,6).map(([d,p,x,g])=>{let m=new We(new Hs(x*.75,20),new Ut({map:c,color:xt.glut,transparent:!0,blending:Yt,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}));return m.rotation.x=-Math.PI/2,m.position.set(d,Sn(d,p)+.16,p),i.add(m),m}),u=null;if(xt===vn.eis){let d=Pr(1024,256);for(let p=0;p<1024;p++){let x=.5+.28*Math.sin(p/1024*6.283*3)+.22*Math.sin(p/1024*6.283*7+1),g=d.createLinearGradient(0,0,0,256),m=x*(.7+.3*Math.sin(p/1024*6.283*60));g.addColorStop(0,"rgba(120,60,220,0)"),g.addColorStop(.35,`rgba(110,90,230,${.25*m})`),g.addColorStop(.75,`rgba(60,240,160,${.75*m})`),g.addColorStop(1,"rgba(60,240,160,0)"),d.fillStyle=g,d.fillRect(p,0,1,256)}u=[0,1].map(p=>{let x=Ir(d,1);x.wrapS=Ui;let g=new We(new Pt(46+p*6,40+p*6,15,48,1,!0),new Ut({map:x,transparent:!0,blending:Yt,depthWrite:!1,side:mn,fog:!1,opacity:.6-p*.2}));return g.position.y=15+p*4,g.rotation.y=p*2,i.add(g),x})}return(d,p)=>{u&&!t&&(u[0].offset.x=d*.006,u[1].offset.x=-d*.004);for(let x of r){let g=t?x.p:(x.p+d*.055)%1;x.o.position.set(x.x+(x.d+g*1.6)*x.q+Math.sin(d*.3+x.p*9)*.15,x.y+.3+g*4.6*x.q,x.z+x.d*x.q),x.o.scale.setScalar((.7+g*3.2)*x.q),x.o.material.opacity=.75*Math.min(1,g*6)*(1-g)**1.3}if(f.forEach((x,g)=>{x.material.opacity=.5+(t?0:.16*Math.sin(d*1.7+g*2))}),!t)for(let x of h)x.z-=p,x.z<0&&(x.z=3+Math.random()*11),x.o.material.opacity=x.z<.35?.42*Math.sin(x.z/.35*Math.PI)*(.6+.4*Math.sin(x.z*60)):0}}var HS={regen:[1500,11,0,.42,[.5,.6,.72],.3],asche:[520,.55,.5,.04,[.3,.25,.23],.8],schnee:[1300,.85,.6,.062,[1,1,1],.9],staub:[360,.07,.5,.034,[1.5,1.15,.7],.55]};function wg(i,e,t){let n=HS[i];if(!n)return null;let[s,r,a,o,l,c]=n,h=e?s*.5|0:s,f=i==="regen",u=f?2:1,d=new Float32Array(h*u*3),p=new Float32Array(h*u*2);for(let y=0;y<h;y++){let v=(Math.random()-.5)*24,M=Math.random()*11,w=(Math.random()-.5)*24,S=Math.random();for(let _=0;_<u;_++)d.set([v,M,w],(y*u+_)*3),p.set([S,_],(y*u+_)*2)}let x=new Mt;x.setAttribute("position",new bt(d,3)),x.setAttribute("zufall",new bt(p,2));let g=new an({transparent:!0,depthWrite:!1,uniforms:{uZeit:t,uFarbe:{value:new L(...l)}},vertexShader:`attribute vec2 zufall; uniform float uZeit; varying float vD; void main(){ vec3 q = position; float w = zufall.x * 6.283, t = ${r.toFixed(2)} * (.75 + .5 * zufall.x);
 q.y = mod(q.y - uZeit * t, 11.) - .4; ${f?`q.y += zufall.y * ${o}; q.x += zufall.y * .05 - q.y * .1;`:`q.x += sin(uZeit * .7 + w) * ${a} + sin(uZeit * .23 + w * 3.) * ${a}; q.z += cos(uZeit * .5 + w * 2.) * ${a};`}
 vec4 e = modelViewMatrix * vec4(q, 1.); gl_Position = projectionMatrix * e; vD = smoothstep(.25, 1.4, -e.z) * smoothstep(-.4, .1, q.y) * smoothstep(10.6, 8., q.y)${f?" * (1. - zufall.y * .8)":""}; ${f?"":`gl_PointSize = min(${o.toFixed(3)} * (.6 + .8 * zufall.x) * projectionMatrix[1][1] * uHoehe / -e.z, 26.);`} }`.replace("uniform float uZeit;",f?"uniform float uZeit;":"uniform float uZeit; uniform float uHoehe;"),fragmentShader:`uniform vec3 uFarbe; varying float vD; void main(){ float a = ${c} * vD; ${f?"":"a *= smoothstep(.5, .12, length(gl_PointCoord - .5)); if (a < .01) discard;"} gl_FragColor = vec4(uFarbe * ${f?"1.":".9"}, a);
#include <colorspace_fragment>
 }`});g.uniforms.uHoehe={value:400};let m=f?new mr(x,g):new bi(x,g);return m.frustumCulled=!1,m.renderOrder=3,m}var GS={o:"14,10,8",g:"24,92,52",h:"66,78,18",k:"96,26,92",a:"96,22,8"},Eg=(i,e,t)=>new L(i,e,t),Wa=(...i)=>new Xn(...i),Fl=(...i)=>new Pt(...i),Ol=(i,e,t=5)=>new ds(i,e,t),Tg=(i,e,t,n=.05)=>[[Wa(n,i,.014),0,i/2-.06,0,e],[Wa(.17,.024,.034),0,i-.05,0,t],[Fl(.013,.013,.13,6),0,i+.02,0,2825236],[new wi(.022,6,5),0,i+.095,0,t]],Ag=(i,e,t,n=[])=>[[new wi(.085,9,6,0,6.3,0,1.7),e,.05,t,i,[.5,1,.7]],[Wa(.05,.012,.1),e+.06,.06,t+.05,789261,[.5,1,.7]],...n],VS={o:i=>[...Tg(i?.42:.34,12172484,13146684),...Ag(9080214,.15,.06)],g:i=>[[Fl(.014,.014,i?.5:.4,6),0,.16,0,5002320],[new yr(.085,.013,5,12,4.2),0,i?.46:.4,0,8227460,[0,.4,0]],[new qo(.035),0,i?.46:.4,0,3800972],[new wi(.07,7,5),.15,.045,.07,7963518],[Wa(.03,.02,.02),.19,.06,.12,3800972]],h:i=>[[Fl(.018,.02,.36,6),0,.14,0,4862240],[Wa(.17,i?.24:.19,.022),.07,.34,0,8153688,[0,0,.1]],[Wa(.03,.06,.026),.155,.42,0,11556138],[Fl(.07,.07,.022,7),.16,.02,.1,9062950,[.2,0,.15]],[Fl(.02,.02,.05,6),.16,.04,.1,4934475]],k:i=>[0,1,2,3,...i?[4]:[]].map(e=>[Ol(.03,.11,5),Math.sin(e*.42)*.16,.02+e*.075,0,[4858704,7025522,9063054,13081280,15653092][e],[0,0,-.42*e]]).concat([[new wi(.085,7,4,0,6.3,0,1.4),.15,.01,.1,5515354,[.4,0,.3]],[Ol(.025,.13,4),.02,.03,.15,13081280,[1.3,.6,0]]]),a:i=>[...Tg(i?.42:.34,3814198,9317402,.06),...[0,1,2,3].map(e=>[Ol(.014,.035,4),.036,.05+e*.065,0,7167832,[0,0,-1.57]]),...Ag(4858656,.15,.07,[[Ol(.02,.12,5),.09,.12,.05,13219738,[0,0,.7]],[Ol(.02,.12,5),.2,.12,.1,13219738,[0,0,-.7]]])]},Rg=i=>{let e=Math.sin(i*127.1+31.7)*43758.5453;return e-Math.floor(e)},mu=class{constructor(e){this.S=e,this.g=new Dt,e.s.add(this.g),this.stoff={},this.form={},this.boden=new qt(1.3,1.3).rotateX(-Math.PI/2),this.metall=new Nt({vertexColors:!0,roughness:.5,metalness:.45,flatShading:!0})}setzen(e){this.g.clear(),this.ecken=new Set,this.n=0;for(let t of e)this.dazu(t)}fleck(e,t){return this.stoff[e+t]??=(()=>{let n=t*97+5,s=()=>Rg(n++),r=document.createElement("canvas");r.width=r.height=512;let a=r.getContext("2d");a.lineCap="round";for(let l=0;l<9;l++){let c=256+(s()-.5)*130,h=256+(s()-.5)*130,f=80+s()*90,u=a.createRadialGradient(c,h,0,c,h,f);u.addColorStop(0,"rgba(9,7,6,.36)"),u.addColorStop(1,"rgba(9,7,6,0)"),a.fillStyle=u,a.fillRect(0,0,512,512)}for(let l=0;l<11;l++){let c=l/11*6.283+s()*.4,h=256+(s()-.5)*40,f=256+(s()-.5)*40,u=4+s()*6|0;for(let d=0;d<u;d++)a.beginPath(),a.moveTo(h,f),c+=(s()-.5)*.9,h+=Math.cos(c)*23,f+=Math.sin(c)*23,a.lineTo(h,f),a.lineWidth=6*(1-d/u)+1,a.strokeStyle="rgba(5,4,4,.85)",a.stroke()}for(let l=0;l<46;l++){let c=s()*6.283,h=30+s()**.7*175,f=2+s()**3*25;a.beginPath(),a.ellipse(256+Math.cos(c)*h,256+Math.sin(c)*h,f*(1+s()),f*.7,c,0,7),a.fillStyle=`rgba(${GS[e]},${.5+s()*.3})`,a.fill()}let o=new Tn(r);return o.colorSpace=Lt,o.anisotropy=4,new Nt({map:o,transparent:!0,depthWrite:!1,roughness:.55,polygonOffset:!0,polygonOffsetFactor:-1})})()}rest(e,t){return this.form[e+t]??=Ar(VS[e](t).map(([n,s,r,a,o,l=[0,0,0]])=>{n=n.index?n.toNonIndexed():n,n.deleteAttribute("uv"),n.applyMatrix4(new Je().compose(Eg(s,r,a),new St().setFromEuler(new rn(...l)),Eg(1,1,1))),n.computeVertexNormals();let c=new Ie(o),h=n.attributes.position.count,f=new Float32Array(h*3);for(let u=0;u<h;u++)c.toArray(f,u*3);return n.setAttribute("color",new bt(f,3)),n}))}dazu({feld:e,armee:t,art:n},s){let r=this.n=(this.n??0)+1,a=u=>Rg(e*3.1+r*17.3+u),o=(e&7)-3.5,l=3.5-(e>>4),c=new We(this.boden,this.fleck(t,r%2));c.position.set(o+(a(1)-.5)*.2,.004+r*1e-4,l+(a(2)-.5)*.2),c.rotation.y=a(3)*6.283,c.scale.setScalar(.8+a(4)*.3),c.receiveShadow=!0,c.renderOrder=-1,this.g.add(c),this.ecken??=new Set;let h=null;for(let u=0;u<4&&!h;u++){let d=u+(a(5)*4|0),p=o+(d&1?.5:-.5),x=l+(d&2?.5:-.5),g=p+","+x;Math.abs(p)<4&&Math.abs(x)<4&&!this.ecken.has(g)&&(this.ecken.add(g),h=[p,x])}if(!h)return;let f=new We(this.rest(t,n>1),this.metall);if(f.castShadow=f.receiveShadow=!0,f.position.set(h[0]-(h[0]-o)*.1,.03,h[1]-(h[1]-l)*.1),f.rotation.set((a(6)-.5)*.5,a(7)*6.283,.18+a(8)*.25),f.scale.setScalar(1.12),this.g.add(f),s){let u=c.scale.x,d=f.position.y;this.S.tween(.5,p=>{c.scale.setScalar(u*(.3+.7*p))},void 0,!0),this.S.tween(.45,p=>{f.position.y=d+1.1*(1-p*p)},p=>p,!0)}}};var Rs=(i,e,t)=>new L(i,e,t),ui=(i,e,t)=>Math.min(1,Math.max(0,(i-e)/(t-e))),gu=1,Xa=2.35,Cs=3,Ks=4.05,jd=5.15,Bl=7.2,Qd=8.8;function Cg(i,{feld:e,klang:t,jubel:n}){let s=i.S,r=s.k,a=s.figuren.get(e);if(!a||i.laeuft)return null;if(s.fahrt){let X=r.position.clone();s.fahrt.fn(1),i.heim=r.position.clone(),r.position.copy(X),s.fahrt=null}else i.heim=r.position.clone();i.zeigen(),i.zurueckgeben(),i.fov0=r.fov,i.an=!0,i.stoss=0,s.c.enabled=!1,document.body.classList.add("film");let o=a.userData,l=o.m,c=a.position.clone().setY(0),h=l.rotation.y,f=Rs(Math.sin(h),0,Math.cos(h)),u=[...s.figuren.values()],d=u.filter(X=>X.userData.s!==o.s),p=u.filter(X=>X!==a),x=s.mat[d[0]?.userData.a],g=Math.max(1,Math.min(1.45,1.25/r.aspect)),m=f,y=1e9;for(let X=0;X<16;X++){let ce=h+X/16*6.283,pe=Rs(Math.sin(ce),0,Math.cos(ce)),Be=c.clone().addScaledVector(pe,.95),Ne=p.reduce((Le,Ze)=>Le+Math.max(0,1-Ze.position.distanceTo(Be)),0)*3+Math.max(0,Math.abs(Be.x)-3.9,Math.abs(Be.z)-3.9)*2+(X>8?16-X:X)*.02;Ne<y&&(y=Ne,m=pe)}let v=l.geometry.boundingBox,M=Math.min(1.35,v?.max.y??1.2),w=Math.PI-Math.atan(M/.25),S=Rs(m.z,0,-m.x),_=m.clone().multiplyScalar(.43),b=new St,C=new St().setFromAxisAngle(Rs(0,1,0),h),T=X=>{b.setFromAxisAngle(S,X),l.quaternion.copy(b).multiply(C),l.position.copy(_).negate().applyQuaternion(b).add(_)},I=(X,ce,pe)=>Rs(c.x+Math.sin(X)*ce,pe,c.z+Math.cos(X)*ce),O=(X,ce,pe)=>{let Be=ce.clone().sub(X).setY(0),Ne=Be.length();return Be.divideScalar(Ne),pe.filter(Le=>{let Ze=Le.position.clone().sub(X).setY(0),lt=Ze.dot(Be);return lt>-.6&&lt<Ne-.35&&Ze.addScaledVector(Be,-lt).length()<.62})},D=h,U=1e9;for(let X=0;X<24;X++){let ce=h+X/24*6.283,pe=I(ce,2.7*g,0),Be=O(pe,c,p).length*.35+Math.max(0,Math.abs(pe.x)-4.4,Math.abs(pe.z)-4.4)*3+(1-Math.cos(ce-h))*.7+(Math.sin(ce)*m.x+Math.cos(ce)*m.z)**2*5;Be<U&&(U=Be,D=ce)}let k=X=>I(D+Y(-.18,.3,ui(X,0,Ks)),Y(3,2.45,Re(ui(X,0,Cs)))*g,.42),W=X=>c.clone().addScaledVector(m,.45*Re(ui(X,Xa,Cs+.3))).setY(Y(.85,.4,Re(ui(X,Xa,Cs+.3)))),z=d.reduce((X,ce)=>X.add(ce.position),Rs(0,0,0)).divideScalar(d.length||1).setY(0),J=c.clone().sub(z).setY(0);J.length()<.6&&J.copy(z).negate(),J.length()<.1&&J.set(0,0,1),J.normalize();let Z=Rs(-J.z,0,J.x),ae=X=>{let ce=ui(X,Ks,Bl+.6);return z.clone().addScaledVector(J,Y(4.1,3.5,ce)*g).addScaledVector(Z,Y(-1.1,1.1,ce)).setY(Y(1.5,1.05,ce))},ue=()=>z.clone().setY(.62),be=new Set([...O(k(0),c,p),...O(k(Ks),c,p)]);for(let X=Ks+.6;X<Bl;X+=.5)for(let ce of u)ce.position.distanceTo(ae(X).setY(0))<1.15&&be.add(ce);be.delete(a),i.weg=[...be];for(let X of i.weg)X.userData.m.material=i.geistMat(X.userData.a),X.userData.m.castShadow=!1;i.vorbeiOk?.(),i.vorbei=new Promise(X=>{i.vorbeiOk=X});let qe=r.position.clone(),te=s.c.target.clone(),ye=(X,ce=o.a)=>t?.(X,ce),Ae=Rs(0,0,0),Fe=Rs(0,0,0),Te=0,ke=null,yt=!1,Ve=new Set,Ke=(X,ce)=>{Te>=X&&!Ve.has(X)&&(Ve.add(X),ce())},rt=()=>{yt||(yt=!0,n?.())},re=()=>{o.tod=1,T(w),l.material=s.mat[o.a]},xe=i.laeuft={get rueck(){return!!ke},ende:()=>{i.laeuft===xe&&(re(),rt(),x&&(x.userData.jubel.value=0),i.zeigen(),i.laeuft=null,i.an=!1,i.tempo=1,i.u.uStark.value=i.u.uStoss.value=0,r.fov=i.fov0,r.updateProjectionMatrix(),r.position.copy(i.heim),s.c.enabled=!0,s.c.update(),document.body.classList.remove("film"),i.vorbeiOk())},bild:X=>{Te+=X;let ce=Te;if(ce>=Qd)return xe.ende();Ke(.05,()=>ye("grollen")),Ke(gu,()=>ye("sog")),Ke(1.7,()=>ye("stampfen")),Ke(Xa,()=>ye("schwung")),Ke(Cs,()=>{ye("wucht"),ye("stampfen"),s.wackeln=.16,i.stoss=1;let Le=c.clone().addScaledVector(m,.7);i.einschlag(Le,o.a,1.1),s.staub(Le)}),Ke(Ks+.5,()=>{rt(),ye("jubel")});for(let Le=0;Le<6;Le++)Ke(jd-.2+Le*.42,()=>{let Ze=d[Le*7%d.length];Ze&&s.funken(Ze.position,Ze.userData.a,60)});if(ce<Xa){let Le=ui(ce,gu,Xa),Ze=Math.sin(Le*15)*.05*Le+.16*Re(Le);T(Ze),l.position.y+=.012*Math.abs(Math.sin(Le*38))*Le}else if(ce<Cs)T(Y(.16+Math.sin(15)*.05,w,ui(ce,Xa,Cs)**2.2));else{T(w),o.tod=1;let Le=ui(ce,Cs,Cs+.3);l.position.y+=.07*Math.sin(Le*Math.PI)}i.tempo=ce>Cs&&ce<Ks-.3?.35:1,x&&(x.userData.jubel.value=Re(ui(ce,Ks+.3,jd))*(1-Re(ui(ce,Bl+.3,Qd))));let pe=1,Be=Re(ui(ce,Ks,jd));Ae.copy(k(ce)),Fe.copy(W(ce));let Ne=42;if(Be&&(Ae.lerp(ae(ce),Be),Ae.y+=Math.sin(Be*Math.PI)*1.3,Fe.lerp(ue(),Be),Ne=Y(42,48,Be)),Ae.y=Math.max(Ae.y,i.freieHoehe(Ae.x,Ae.z)),Ne=Math.min(70,Ne*(r.aspect<1?1.2:1)),ce<gu){let Le=Re(ce/gu);Ae.set(Y(qe.x,Ae.x,Le),Y(Ae.y,qe.y,(1-Le)**1.35),Y(qe.z,Ae.z,Le)),Fe.lerpVectors(te,Fe.clone(),Math.min(1,Le*1.3)),Ne=Y(i.fov0,Ne,Le),pe=Le}if(ce>Bl){ke??={p:r.position.clone(),b:Fe.clone(),f:r.fov};let Le=Re(ui(ce,Bl,Qd)),Ze=s.c.target,lt=ke.p.clone().sub(Ze),F=i.heim.clone().sub(Ze),Ft=Math.atan2(lt.x,lt.z),ct=Math.atan2(F.x,F.z),ut=Math.atan2(Math.sin(ct-Ft),Math.cos(ct-Ft)),ve=Ft+ut*Le,Ot=Y(Math.hypot(lt.x,lt.z),Math.hypot(F.x,F.z),Math.sqrt(Le));Ae.set(Ze.x+Math.sin(ve)*Ot,Ze.y+Y(lt.y,F.y,Math.sqrt(Le)),Ze.z+Math.cos(ve)*Ot),Fe.lerpVectors(ke.b,s.c.target,Math.min(1,Le*1.25)),Ne=Y(ke.f,i.fov0,Le),pe=1-Le}r.position.copy(Ae),r.lookAt(Fe),r.fov=Ne,r.updateProjectionMatrix();for(let Le of new Set(i.weg.map(Ze=>Ze.userData.a)))i.geistMat(Le).opacity=1-Re(Math.min(1,pe*1.5));i.stoss*=Math.exp(-X*6),i.u.uMitte.value.set(.5,.5),i.u.uStark.value=pe*(1-.55*Be),i.u.uStoss.value=i.stoss,i.u.uSeiten.value=r.aspect,i.u.uBalken.value=(r.aspect<1?.07:.11)*(Be?1/(1-.55*Be):1)}};return i.vorbei}var Ya=(i,e,t)=>new L(i,e,t),Ps=ci.lerp,kl=i=>Ya((i&7)-3.5,0,3.5-(i>>4)),An=matchMedia("(prefers-reduced-motion: reduce)").matches,Pg=9,zl=()=>(Pg=Pg*16807%2147483647)/2147483647,Hl=i=>i*i*(3-2*i),WS=new Mt;function XS(i){return i.customProgramCacheKey=()=>"tuch",i.onBeforeCompile=e=>{e.uniforms.uZeit=Za.zeit,e.uniforms.uLeben=Za.stark,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
uniform float uZeit, uLeben;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float ph = modelMatrix[3].x * 2.1 + modelMatrix[3].z * 1.3, tief = -position.y, w = sin(uZeit * 2.6 + ph - tief * 11.) + .5 * sin(uZeit * 4.3 + ph * 2. - tief * 17. + position.x * 6.); transformed.x += w * tief * .055 * uLeben; transformed.y += abs(w) * tief * .03 * uLeben; transformed.z += w * tief * .12 * uLeben;`)},i}var Za={zeit:{value:0},stark:{value:An?0:1}};function Gl(i){let e=i.userData={arm:{value:0},jubel:{value:0}};return i.customProgramCacheKey=()=>"leben",i.onBeforeCompile=t=>{t.uniforms.uArm=e.arm,t.uniforms.uJubel=e.jubel,t.uniforms.uZeit=Za.zeit,t.uniforms.uLeben=Za.stark;let n=`float ph = modelMatrix[3].x * 1.7 + modelMatrix[3].z * 2.3, takt = sin(uZeit * 1.5 + ph), hat = step(.001, abs(arm.x)), hopp = max(0., sin(uZeit * 6.5 + ph * 2.7));
 float aw = hat * (uArm + uJubel * arm.x * (.8 + .2 * sin(uZeit * 6.5 + ph * 2.7)) + step(.01, arm.z) * uLeben * .055 * sin(uZeit * 1.1 + ph * 1.9)), ac = cos(aw), as = sin(aw); mat3 am = mat3(1., 0., 0., 0., ac, as, 0., -as, ac);`,s=`transformed = am * (transformed - arm.yzw) + arm.yzw; float hh = max(0., transformed.y - .14); transformed.y += hh * .017 * takt * uLeben + uJubel * hopp * .13;
 transformed.x += hh * hh * .02 * sin(uZeit * .9 + ph * 1.3) * uLeben; transformed.z += hh * hh * .014 * takt * uLeben; transformed.xz *= 1. + smoothstep(.2, .5, position.y) * smoothstep(1., .6, position.y) * .014 * takt * uLeben;`;t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 arm; uniform float uArm, uJubel, uZeit, uLeben;`).replace("void main() {",`void main() {
`+n).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
objectNormal = am * objectNormal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
`+s)},i}var qa={1:[-1.5,.95],2:[-1.2,.9],3:[-.8,1.05],4:[-.7,.5],5:[-1.4,.8],6:[-1.2,.8],o6:[-2.7,-1.15],a6:[-2.7,-1.15],g1:[-.7,.45],k1:[-.8,.7],k2:[-.7,.7],k5:[-.8,.7],k6:[-.8,.65],k4:[-.5,.35]},_u=class{constructor(e,{ort:t="ruine",wetter:n="passend"}={}){let s=matchMedia("(pointer: coarse)").matches||innerWidth<800;this.leinwand=e,this.fein=!0,this.filme=this.fahnen=!0,this.fahneAn=1,this.handy=s,this.beiFeld=()=>{},this.beiMaus=()=>{};let r=this.r=new jh({canvas:e,antialias:!0,powerPreference:"high-performance"});r.shadowMap.enabled=!0,r.shadowMap.type=Mr,r.toneMapping=Sr,r.toneMappingExposure=1,this.dichte=Math.min(devicePixelRatio,s?1.75:2),r.setPixelRatio(this.dichte);let a=this.s=new fr;a.fog=new Po(2761248,.034);let o=new La(r);a.environment=o.fromScene(new hu,.04).texture,a.environmentIntensity=.42,this.k=new fn(36,1,.1,120);let l=this.c=new nu(this.k,e);l.enableDamping=!0,l.dampingFactor=.08,l.enablePan=!1,l.rotateSpeed=.8,l.mouseButtons.RIGHT=Wi.ROTATE,l.addEventListener("start",()=>{this.fahrt=null}),this.beiDrehung=()=>{};let c=new Vs(16768174,2.35);c.position.set(-6,11,4.5),c.castShadow=!0,this.sonne=c,c.shadow.mapSize.setScalar(s?1024:2048),Object.assign(c.shadow.camera,{left:-6.5,right:6.5,top:6.5,bottom:-6.5,near:2,far:26}),c.shadow.bias=-4e-4,c.shadow.normalBias=.02;let h=new Vs(8365823,1.1);h.position.set(7,6,-8);let f=new Qo(8885688,3811872,.75);a.add(c,h,f),this.lichter={sonne:c,kalt:h,halb:f},this.figuren=new Map,this.vor=0,this.tweens=new Set,this.flammen=[],this.gruppe=new Dt,a.add(this.gruppe),this.marken=new Dt,a.add(this.marken),this.volk={w:"o",s:"g"},this.netze={},this.stelleOrt(t,n),this.feuer(),this.glut(),this.material(),this.symbolNetze(),this.volkFarben(),this.blick="raum",this.seite="w";let u=new tn(1,1,{type:gn,samples:this.handy?2:4});this.komp=new ou(r,u),this.komp.addPass(new lu(a,this.k)),this.bloom=new Ba(new ne(1,1),.42,.55,.92),this.komp.addPass(this.bloom),this.belebt=Gl,this.film=new du(this),this.spuren=new mu(this),this.komp.addPass(this.film.linse),this.komp.addPass(new cu),this.eingabe(),new ResizeObserver(()=>this.groesse()).observe(e.parentElement),this.groesse(),this.kamera(!1),this.zeiten=[],r.setAnimationLoop(()=>this.bild())}stelleOrt(e,t=this.wetterArt){let n=vn[e]??vn.ruine,s=this.s;if(this.O!==n){this.film?.laeuft?.ende(),this.welt&&(s.remove(this.welt),this.welt.traverse(c=>{if(c.material){c.isSprite||c.geometry.dispose();for(let h of["map","bumpMap"])c.material[h]?.dispose();c.material.dispose()}})),this.O=n,this.ort=Object.keys(vn).find(c=>vn[c]===n);let r=this.welt=new Dt;bg(r,this.ort),this.rauchen=Sg(r,this.handy,An),this.seiten=r.children.filter(c=>c.userData.seite),s.add(r),s.background?.dispose(),s.background=this.himmel(),s.fog.color.set(n.nebel);let{sonne:a,kalt:o,halb:l}=this.lichter;a.color.set(n.sonne[0]),a.intensity=n.sonne[1],o.color.set(n.kalt[0]),o.intensity=n.kalt[1],l.color.set(n.halb[0]),l.groundColor.set(n.halb[1]),l.intensity=n.halb[2],this.film?.schuttKarte()}this.wetterArt=t,this.wolke&&(s.remove(this.wolke),this.wolke.geometry.dispose(),this.wolke.material.dispose()),this.wolke=An?null:wg(t==="passend"?n.wetter:t,this.handy,Za.zeit),this.wolke&&s.add(this.wolke)}himmel(){let e=document.createElement("canvas");e.width=16,e.height=512;let t=e.getContext("2d"),n=t.createLinearGradient(0,0,0,512);this.O.himmel.forEach(([r,a])=>n.addColorStop(r,a)),t.fillStyle=n,t.fillRect(0,0,16,512);let s=new Tn(e);return s.colorSpace=Lt,s}feuer(){let e=document.createElement("canvas");e.width=64,e.height=128;let t=e.getContext("2d"),n=t.createRadialGradient(32,88,2,32,82,42);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.35,"rgba(255,255,255,.5)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.beginPath(),t.moveTo(32,0),t.bezierCurveTo(44,40,64,62,60,92),t.bezierCurveTo(56,128,8,128,4,92),t.bezierCurveTo(0,62,20,40,32,0),t.fill();let s=this.flammeT=new Tn(e),r=new Nt({color:2763568,roughness:.4,metalness:.9});for(let[a,o]of[[-5.6,5.6],[5.6,5.6],[-5.6,-5.6],[5.6,-5.6]]){let l=Sn(a,o)+.1,c=new We(new Pt(.2,.32,1.3,8),r),h=new We(new Pt(.46,.2,.32,8),r);c.position.set(a,l-.1,o),h.position.set(a,.55,o),c.castShadow=h.castShadow=!0;let f=new vs(16777215,9,9,1.8);f.position.set(a*.97,1.3,o*.97),this.s.add(c,h,f);let u=[];for(let d=0;d<3;d++){let p=new Wn(new kn({map:s,blending:Yt,depthWrite:!1,transparent:!0,opacity:.75}));p.position.set(a,1.05,o),this.s.add(p),u.push(p)}this.flammen.push({l:f,sp:u,x:a,z:o,y0:l+.2,p:zl()*9})}}volkFarben(){let e={w:new Ie(on[this.volk.w].glut),s:new Ie(on[this.volk.s].glut)},t=new Ie(16777215);for(let r of this.flammen){let a=e[r.z>0?"w":"s"];r.l.color.copy(a),r.sp.forEach((o,l)=>o.material.color.copy(a).lerp(t,l===2?.65:0))}let n=this.glutP.geometry.attributes,s=n.color;for(let r=0;r<s.count;r++){let a=n.position.getZ(r)>0?e.w:e.s;s.setXYZ(r,a.r,a.g,a.b)}s.needsUpdate=!0}stelleVolk(e,t){if(e===this.volk.w&&t===this.volk.s)return this.laden([e,t]);this.volk={w:e,s:t};for(let n of[...Object.values(this.symMat),...Object.values(this.tuchMat)])n.map.dispose(),n.dispose();this.symbolNetze(),this.volkFarben();for(let n of[...this.gruppe.children])if(this.figuren.get(n.userData.f)===n){let{p:s,f:r}=n.userData;this.gruppe.remove(n),this.neueFigur(s,r)}return this.laden([e,t])}glut(){let e=this.handy?70:170,t=new Float32Array(e*3),n=new Float32Array(e*3);this.glutTempo=[];for(let l=0;l<e;l++)t.set([(zl()-.5)*22,zl()*9,(zl()-.5)*22],l*3),this.glutTempo.push(.15+zl()*.4);let s=new Mt;s.setAttribute("position",new bt(t,3)),s.setAttribute("color",new bt(n,3));let r=document.createElement("canvas");r.width=r.height=32;let a=r.getContext("2d"),o=a.createRadialGradient(16,16,0,16,16,16);o.addColorStop(0,"#fff"),o.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=o,a.fillRect(0,0,32,32),this.punkt=new Tn(r),this.glutP=new bi(s,new Bi({size:.07,map:this.punkt,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Yt})),this.s.add(this.glutP)}material(){this.mat={};for(let e of Object.keys(on)){let t=Zd[e].length,n=new Uint8Array(t*4),s=new Uint8Array(t*4),r=new Uint8Array(t*4),a=new Ie;Zd[e].forEach(([c,h,f,u],d)=>{a.set(c);let p=a.clone().convertLinearToSRGB();n.set([p.r*255,p.g*255,p.b*255,255],d*4),s.set([0,f*255,h*255,255],d*4),u&&r.set([p.r*255,p.g*255,p.b*255,255],d*4)});let o=(c,h)=>{let f=new ks(c,t,1);return h&&(f.colorSpace=Lt),f.needsUpdate=!0,f},l=o(s);this.mat[e]=Gl(new Nt({map:o(n,1),metalnessMap:l,roughnessMap:l,metalness:1,roughness:1,emissive:16777215,emissiveMap:o(r,1),emissiveIntensity:2.1,vertexColors:!0,envMapIntensity:{g:2.3,k:1.7,a:1.6}[e]??1.2}))}}laden(e,t){let n=this.lader??=new iu,s=0;return this.ladend??={},Promise.all(e.flatMap(r=>[1,2,3,4,5,6].map(a=>(this.ladend[r+a]??=n.loadAsync(`figuren/${r}${a}.glb`).then(o=>{o.scene.traverse(l=>{if(!l.isMesh)return;let c=l.geometry,h=c.attributes.color,f=new Float32Array(h.count*4),u=new Float32Array(h.count*3),d=l.userData.drehpunkt??o.scene.children[0]?.userData.drehpunkt??null,[p]=qa[r+a]??qa[a];for(let x=0;x<h.count;x++)u.fill(h.getX(x),x*3,x*3+3),h.getY(x)>.5&&f.set([p,...d??[0,0,0]],x*4);c.setAttribute("color",new bt(u,3)),c.setAttribute("arm",new bt(f,4)),c.userData.schulter=d,this.netze[r+a]=c});for(let l of this.gruppe.children)l.userData.netz===r+a&&(l.userData.m.geometry=this.netze[r+a],this.hisse(l))},o=>{throw delete this.ladend[r+a],o})).then(()=>t?.(++s/e.length/6)))))}symbolNetze(){this.tuecher(),this.symMat={};let e=new qt(.98,.98);e.rotateX(-Math.PI/2),this.symGeo=e;for(let t of["w","s"])for(let n=1;n<=6;n++){let s=document.createElement("canvas");s.width=s.height=256;let r=s.getContext("2d");r.scale(2.56,2.56),r.beginPath(),r.arc(50,50,42,0,7),r.fillStyle=t==="w"?"#e9dfc6":"#15191c",r.fill(),r.lineWidth=4,r.strokeStyle=on[this.volk[t]].akzent,r.lineWidth=6,r.stroke(),r.translate(20,19),r.scale(.6,.6),r.fillStyle=t==="w"?"#4a1016":on[this.volk.s].akzent,r.fill(new Path2D(Pl[n]));let a=new Tn(s);a.colorSpace=Lt,a.anisotropy=4,this.symMat[t+n]=new Ut({map:a,transparent:!0,toneMapped:!1})}}tuecher(){this.tuchMat={};for(let a of["w","s"])for(let o=1;o<=6;o++){let l=document.createElement("canvas");l.width=224,l.height=256;let c=l.getContext("2d"),h=a==="w",f=on[this.volk[a]].akzent;c.fillStyle=h?"#e6dcc2":"#14171b",c.fillRect(0,0,224,256),c.strokeStyle=h?"#7d2029":f,c.lineWidth=20,c.beginPath(),c.moveTo(0,0),c.lineTo(224,0),c.lineTo(224,256),c.lineTo(112,215),c.lineTo(0,256),c.closePath(),c.stroke(),c.translate(13,8),c.scale(1.98,1.98),c.fillStyle=h?"#3a0c11":"#f3ead2",c.fill(new Path2D(Pl[o]));let u=new Tn(l);u.colorSpace=Lt,u.anisotropy=8,this.tuchMat[a+o]=XS(new Ut({map:u,toneMapped:!1,side:jt}))}if(this.tuchGeo)return;let e=new qt(1,1,8,8),t=e.attributes.position,n=e.attributes.uv;for(let a=0;a<t.count;a++){let o=t.getX(a)+.5,l=1-(.5-t.getY(a))*(1-.16*(1-Math.abs(2*o-1)));t.setXY(a,o,l),n.setXY(a,o,l)}let s=this.handy?.4:.34,r=s*1.14;this.tuchGeo=e.translate(-.5,-1,0).scale(s,r,1).translate(0,0,.02),this.stangeGeo=new Pt(.011,.014,1,6).translate(0,-.5,0),this.querGeo=new Pt(.013,.013,s*1.12,6).rotateZ(Math.PI/2),this.stangeMat=new Nt({color:9071157,roughness:.45,metalness:.8})}aufhorchen(e,t){for(let n of this.gruppe.children){let s=n.userData,r=n===this.wach?1:0;if(!r&&!s.wach)continue;let a=s.wach=An?r:ci.clamp((s.wach??0)+(r?e*4.5:-e*6),0,1),o=Hl(a),l=s.m;l.position.y=o*(.12+(An?0:.02*Math.sin(t*4))),r&&l.material===this.mat[s.a]&&(l.material=s.wm??=Gl(this.mat[s.a].clone())),s.wm&&(s.wm.userData.arm.value=(qa[s.a+(s.p&7)]??qa[s.p&7])[0]*(l.geometry.userData.schulter?.5:.12)*o),!a&&s.wm&&(l.material===s.wm&&(l.material=this.mat[s.a]),s.wm.dispose(),s.wm=null)}}hisse(e){let t=e.userData,n=t.m.geometry,s=t.p&7;if(!n.attributes.position)return;n.boundingBox??n.computeBoundingBox();let r=Math.min(n.boundingBox.max.y,[0,.85,1.15,1.1,1.1,1.25,1.3][s])+(this.handy?.46:.4);if(!t.fahne){let a=t.fahne=new Dt,o=new We(this.stangeGeo,this.stangeMat),l=a.userData.kopf=new Dt;o.scale.y=r,l.add(new We(this.querGeo,this.stangeMat),new We(this.tuchGeo,this.tuchMat[t.s+s])),l.children[1].userData.o=e,a.add(o,l),e.add(a)}t.fahne.position.y=r}wehen(e){let t=this.fahnen&&this.blick!=="symbole"&&!(this.film.laeuft&&!(this.film.laeuft.rueck&&this.k.position.y>this.film.heim.y*.6))?1:0;this.fahneAn+=Math.max(-e*5,Math.min(e*5,t-this.fahneAn)),this.k.updateMatrixWorld();let n=this.k.matrixWorld.elements,s=Math.atan2(n[9],Math.hypot(n[8],n[10])),r=Math.hypot(n[8],n[10])>.001?Math.atan2(n[8],n[10]):0,a=-(s-.2*Math.sin(2*s)),o=this.handy?.1:.22,l=.28,c=Math.cos(r)*o-Math.sin(r)*l,h=-Math.sin(r)*o-Math.cos(r)*l;for(let f of this.gruppe.children){let u=f.userData.fahne;if(!u)continue;let d=Hl(this.fahneAn)*(1-(f.userData.tod??0));if(!(u.visible=d>.01))continue;let p=u.userData.kopf;u.position.x=c,u.position.z=h,p.rotation.set(a,r,0,"YXZ"),p.scale.setScalar(d),u.children[0].visible=d>.5}}neueFigur(e,t){let n=e&8?"s":"w",s=e&7,r=new Dt,a=this.volk[n],o=new We(this.netze[a+s]??WS,this.mat[a]),l=new We(this.symGeo,this.symMat[n+s]);return o.castShadow=o.receiveShadow=!0,o.rotation.order="YXZ",o.rotation.y=this.blickrichtung(n,t),l.position.y=.06,r.add(o,l),r.position.copy(kl(t)),r.userData={p:e,f:t,m:o,y:l,s:n,a,netz:a+s},this.gruppe.add(r),this.figuren.set(t,r),this.zeige(r),this.hisse(r),r}blickrichtung(e,t){return(e==="w"?Math.PI:0)+(t*7919%11/10-.5)*.16}zeige(e){let t=this.blick==="symbole";e.userData.m.visible=!t,e.userData.y.visible=t,e.userData.y.rotation.y=this.seite==="w"?0:Math.PI}setzen(e){this.lauf=(this.lauf??0)+1,this.anhalten(!0),this.offen=null,this.gruppe.clear(),this.figuren.clear();for(let t=0;t<120;t++)!(t&136)&&e[t]&&this.neueFigur(e[t],t)}finale(e){return An||!this.filme||this.blick==="symbole"?null:Cg(this.film,e)}filmEnde(){return this.film.laeuft?this.film.vorbei:null}anhalten(e){(e||!this.film.laeuft?.rueck)&&this.film.laeuft?.ende();for(let t of[...this.tweens])(e||!t.frei)&&t.fertig()}tween(e,t,n=Hl,s=!1){return new Promise(r=>{let a={z:0,frei:s,dauer:An?Math.min(e,.12):e,fn:o=>t(n(o)),fertig:()=>{this.tweens.delete(a)&&(t(1),r())}};this.tweens.add(a)})}async zug({von:e,nach:t,opfer:n,umwandlung:s,turm:r,klang:a}){this.anhalten(),this.offen?.();let o=this.lauf=(this.lauf??0)+1,l=()=>o===this.lauf,c=this.figuren.get(e),h=c.userData,f=kl(t),u=h.p&7,d=n>=0?this.figuren.get(n):null,p=this.blickrichtung(h.s,t);this.figuren.delete(e),d&&this.figuren.delete(n),this.figuren.set(t,c),h.f=t;let x=r&&this.figuren.get(r[0]);x&&(this.figuren.delete(r[0]),this.figuren.set(r[1],x),x.userData.f=r[1]);let g=()=>{d&&!d.spur&&(d.spur=!0,this.spuren.dazu({feld:n,armee:d.userData.a,art:d.userData.p&7},!0))},m=()=>{if(this.offen=null,g(),c.position.copy(f),h.m.rotation.set(0,p,0),h.m.material=this.mat[h.a],h.m.customDepthMaterial=void 0,d&&!d.userData.fall&&this.gruppe.remove(d),x&&x.position.copy(kl(r[1])),s)return this.gruppe.remove(c),this.neueFigur(s|h.p&8,t)};this.offen=m;let y=this.blick==="symbole",v=c.position.clone(),M=(_,b,C,T=null)=>{let I=h.m.rotation.y,O=T===null?0:Math.atan2(Math.sin(T-I),Math.cos(T-I)),D=Math.hypot(b.x-_.x,b.z-_.z);return this.tween(.26+D*.06,U=>{c.position.lerpVectors(_,b,U),c.position.y+=Math.sin(U*Math.PI)*C,h.m.rotation.y=I+O*Math.min(1,U*1.6),C&&(h.m.rotation.x=Math.sin(U*Math.PI)*.1)})};if(d&&!y){if(await this.nahkampf(c,d,M,l,a),!l())return;g(),v=c.position.clone()}else if(d){a?.("hieb",h.a);let _=d.userData.y;this.tween(.3,b=>_.scale.setScalar(1-b*.999))}let w=[M(v,f,y?0:d?.06:u===2?1.25:.2,p).then(()=>l()&&a?.("setzen"))];if(x){let _=x.position.clone(),b=kl(r[1]);w.push(this.tween(.6,C=>{x.position.lerpVectors(_,b,C),x.position.y=Math.sin(C*Math.PI)*.2}))}if(await Promise.all(w),!l())return;let S=m();s&&(this.funken(S.position,S.userData.a,90),a?.("umwandlung"),await this.tween(.5,_=>S.scale.setScalar(Ps(.3,1,_))))}kampfMat(e){return this.kampf??={},this.kampf[e]??={mat:Gl(this.mat[e].clone()),tiefe:Gl(new ba({depthPacking:Wf}))}}async nahkampf(e,t,n,s,r){let a=e.userData,o=a.p&7,l=t.position.clone().sub(e.position).setY(0).normalize(),c=o===2,h=t.position.clone().addScaledVector(l,c?-.62:o===4?-.86:-.76).setY(c?.3:0),f=Math.atan2(l.x,l.z),{mat:u,tiefe:d}=this.kampfMat(a.a),p=a.m.geometry.userData.schulter;a.m.material=u,a.m.customDepthMaterial=d;let x=_=>{u.userData.arm.value=d.userData.arm.value=_},[g,m]=qa[a.a+o]??qa[o],y=this.filme&&!An,v=t.userData.m,M=v.rotation.y,w=Math.atan2(Math.sin(f+Math.PI-M),Math.cos(f+Math.PI-M));if(y||this.tween(.35,_=>{v.rotation.y=M+w*_}),y){if(t.userData.fall=!0,await this.film.spiele(e,t,{dir:l,yaw:f,arm:x,aus:g,hieb:m,klang:r,sch:p}),!s())return;let _=u.userData.arm.value,b=a.m.rotation.x;this.tween(.35,C=>{x(_*(1-C)),a.m.rotation.x=b*(1-C)});return}if(await n(e.position.clone(),h,c?1.15:.1,f),!s())return;let S=o>=5?2:1;for(let _=0;_<S;_++){let b=_===S-1,C=_?m:0;if(r?.("schwung",a.a),await this.tween(b?.24:.17,T=>{x(Ps(C,g,T)),a.m.rotation.x=Ps(_?.2:0,p?-.17:-.3,T),e.position.copy(h).addScaledVector(l,-.07*T)}),!s()||(await this.tween(.11,T=>{x(Ps(g,m,T)),a.m.rotation.x=Ps(p?-.17:-.3,p?.22:.5,T),e.position.copy(h).addScaledVector(l,Ps(-.07,.2,T))},T=>T*T),!s()))return;r?.("hieb",a.a),this.treffer(t,l,b?1:.5),this.wackeln=b?.09:.04,b||this.tween(.16,T=>{v.rotation.x=-.2*Math.sin(T*Math.PI)})}t.userData.fall=this.niederschlagen(t,l,r),await this.tween(.3,_=>{a.m.rotation.x=Ps(p?.22:.5,.1,_)}),s()&&(this.tween(.35,_=>{x(m*(1-_))}),await this.tween(.12,()=>{}))}treffer(e,t,n){let s=e.position.clone().addScaledVector(t,-.12).setY((e.userData.p&7)===1?.55:.75),r=new Wn(new kn({map:this.punkt,color:new Ie(2.2,1.7,1),blending:Yt,transparent:!0,depthWrite:!1}));r.position.copy(s),this.s.add(r),this.tween(.16,a=>{r.scale.setScalar((.2+a*.42)*n),r.material.opacity=1-a},a=>a).then(()=>{this.s.remove(r),r.material.dispose()}),this.spritzer(s,t,e.userData.a,26+40*n|0)}spritzer(e,t,n,s){let r=new Float32Array(s*3),a=[];for(let h=0;h<s;h++)r.set([e.x,e.y,e.z],h*3),a.push(t.x*2.2+(Math.random()-.5)*3.4,Math.random()*3,t.z*2.2+(Math.random()-.5)*3.4);let o=new Mt;o.setAttribute("position",new bt(r,3));let l=new Bi({size:.075,map:this.punkt,color:new Ie(...on[n].funken),transparent:!0,depthWrite:!1,blending:Yt}),c=new bi(o,l);c.frustumCulled=!1,this.s.add(c),this.tween(.7,h=>{let f=h*.7;for(let u=0;u<s;u++)r[u*3]=e.x+a[u*3]*f,r[u*3+1]=Math.max(.02,e.y+a[u*3+1]*f-5*f*f),r[u*3+2]=e.z+a[u*3+2]*f;o.attributes.position.needsUpdate=!0,l.opacity=1-h*h},h=>h).then(()=>{this.s.remove(c),o.dispose(),l.dispose()})}staub(e){for(let t=0;t<7;t++){let n=new Wn(new kn({map:this.punkt,color:9138774,transparent:!0,depthWrite:!1,opacity:0})),s=t/7*6.28+Math.random(),r=.25+Math.random()*.4;this.s.add(n),this.tween(.8+Math.random()*.3,a=>{n.position.set(e.x+Math.cos(s)*r*(1+a),.1+a*.3,e.z+Math.sin(s)*r*(1+a)),n.scale.setScalar(.35+a*.8),n.material.opacity=.4*(1-a)},a=>1-(1-a)**2).then(()=>{this.s.remove(n),n.material.dispose()})}}async niederschlagen(e,t,n){let s=e.position.clone(),r=s.clone().addScaledVector(t,.3),a=Ya(t.z,0,-t.x),o=new St;await this.tween(.4,c=>{o.setFromAxisAngle(a,c*1.5),e.quaternion.copy(o),e.position.copy(s).sub(r).applyQuaternion(o).add(r).addScaledVector(t,c*.1)},c=>c*c,!0),n?.("sturz"),this.staub(s.clone().addScaledVector(t,.6)),this.wackeln=.05;let l=e.position.y;await this.tween(.14,c=>{e.position.y=l+Math.sin(c*Math.PI)*.05},Hl,!0),await this.zerfall(e)}funken(e,t,n=110){let s=new Float32Array(n*3),r=[];for(let u=0;u<n;u++)s.set([e.x+(Math.random()-.5)*.4,Math.random()*.8,e.z+(Math.random()-.5)*.4],u*3),r.push((Math.random()-.5)*3,1+Math.random()*3.2,(Math.random()-.5)*3);let a=new Mt;a.setAttribute("position",new bt(s,3));let o=new Bi({size:.1,map:this.punkt,color:new Ie(...on[t].funken),transparent:!0,depthWrite:!1,blending:Yt}),l=new bi(a,o);this.s.add(l);let c=new We(new zi(.42,.5,40),new Ut({color:o.color,transparent:!0,blending:Yt,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.copy(e).setY(.04),this.s.add(c);let h=s.slice(),f=1.1;this.tween(f,u=>{let d=u*f;for(let p=0;p<n;p++)s[p*3]=h[p*3]+r[p*3]*d*.7,s[p*3+1]=Math.max(.02,h[p*3+1]+r[p*3+1]*d-4*d*d),s[p*3+2]=h[p*3+2]+r[p*3+2]*d*.7;a.attributes.position.needsUpdate=!0,o.opacity=1-u*u,c.scale.setScalar(1+u*3),c.material.opacity=(1-u)**2},u=>u).then(()=>{this.s.remove(l,c),a.dispose(),o.dispose(),c.geometry.dispose(),c.material.dispose()})}zerfall(e,t=e.userData.a){let n=this.mat[e.userData.a].clone(),s={value:0},r={value:new Ie(...on[t].funken).multiplyScalar(1.3)};n.onBeforeCompile=l=>{l.uniforms.uGlut=r,l.uniforms.uTod=s,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO = position;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO; uniform float uTod; uniform vec3 uGlut; float h3(vec3 p){return fract(sin(dot(p,vec3(12.98,78.23,37.71)))*43758.5);} float r3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
float tod = r3(vO*13.)*.7+r3(vO*31.)*.3 - uTod*1.15; if(tod<0.) discard; totalEmissiveRadiance += uGlut*(1.-smoothstep(0.,.1,tod))*step(.001,uTod);`)},n.customProgramCacheKey=()=>"tod",e.userData.m.material=n,e.userData.m.castShadow=!1;let a=e.userData.y,o=e.position.y;return this.tween(.85,l=>{s.value=e.userData.tod=l,e.position.y=o+l*.06,a.scale.setScalar(1-l*.999)},l=>l,!0).then(()=>{this.gruppe.remove(e),this.warm??=n,n!==this.warm&&n.dispose()})}markieren({auswahl:e=-1,ziele:t=[],letzter:n=null,schach:s=-1,gefahr:r=[],tipp:a=null}={}){for(let l of[...this.marken.children])this.marken.remove(l),l.geometry.dispose(),l.material.dispose();this.puls=null;let o=(l,c,h,f,u=.012)=>{l.rotateX(-Math.PI/2);let d=new We(l,new Ut({color:h,transparent:!0,opacity:f,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return d.position.copy(kl(c)).setY(u),this.marken.add(d),d};if(n)for(let l of n)o(new qt(.94,.94),l,14723390,.3,.008);for(let l of r)l!==e&&(o(new qt(.94,.94),l,16747038,.6,.009),o(new zi(.4,.47,40),l,16753978,.95,.05));if(a)for(let l of a)o(new qt(.94,.94),l,5234826,.5,.0095);e>=0&&o(new qt(.94,.94),e,5753087,.45,.01);for(let l of t)l.schlag?o(new zi(.4,.485,40),l.feld,l.gefahr?16751150:16726832,.95,.0142):o(new Hs(.15,28),l.feld,l.gefahr?16751150:5753087,.9,.0142);s>=0&&(this.puls=o(new qt(.98,.98),s,16720920,.6,.011)),this.wach=this.figuren.get(e)??null}weite(e){let t=this.blick!=="raum";return e<1?t?15/Math.max(e,.45):Math.max(17.2,13.7/Math.max(e,.42)):t?16.6:13.9/Math.max(Math.min(1,e/1.25),.6)}kamera(e=!0){this.film.laeuft?.ende();let t=this.blick!=="raum",n=this.seite==="w"?1:-1,s=this.k.aspect,r=s<1,a=this.weite(s),o=t?.021:r?.5:.94;this.c.minDistance=4,this.c.maxDistance=Math.max(24,a*1.25);let l=Ya(0,0,t?0:n*(r?.1:-.25)),c=Ya(0,Math.cos(o)*a,Math.sin(o)*a*n).add(l);if(this.c.target.copy(l),this.abstand=a,this.grund={w:o,theta:n>0?0:Math.PI},this.c.minPolarAngle=t?o:.02,this.c.maxPolarAngle=t?o:1.52,!e){this.fahrt=null,this.k.position.copy(c),this.c.update();return}let h=new Vi().setFromVector3(this.k.position.clone().sub(l)),f=new Vi().setFromVector3(c.clone().sub(l)),u=f.theta-h.theta;u=Math.atan2(Math.sin(u),Math.cos(u)),this.fahrt={z:0,fn:d=>{this.k.position.setFromSpherical(new Vi(Ps(h.radius,f.radius,d),Ps(h.phi,f.phi,d),h.theta+u*d)).add(l),this.k.lookAt(l)}}}stelleSeite(e,t=!0){if(this.seite!==e){this.seite=e,this.sonne.position.z=e==="w"?4.5:-4.5;for(let n of this.figuren.values())this.zeige(n);this.kamera(t)}}stelleBlick(e){this.blick=e;for(let t of this.figuren.values())this.zeige(t);this.kamera()}groesse(){let e=this.leinwand.parentElement,t=e.clientWidth,n=e.clientHeight;if(!t||!n)return;let s=this.k.aspect;if(this.film?.laeuft&&Math.abs(s-t/n)>.02){if(s<1==t/n<1&&Math.abs(t/n/s-1)<.3){let r=this.weite(t/n),a=this.c.target;this.film.heim.sub(a).multiplyScalar(r/this.abstand).add(a),this.abstand=r,this.c.maxDistance=Math.max(24,r*1.25),this.r.setSize(t,n,!1),this.komp.setPixelRatio(this.dichte),this.komp.setSize(t,n),this.k.aspect=t/n,this.k.updateProjectionMatrix();return}this.film.laeuft.ende()}if(this.r.setSize(t,n,!1),this.komp.setPixelRatio(this.dichte),this.komp.setSize(t,n),this.k.aspect=t/n,this.k.updateProjectionMatrix(),Math.abs(s-this.k.aspect)>.02)if(this.fahrt||!this.gedreht())this.kamera(!1);else{let r=this.k.position.clone().sub(this.c.target),a=this.abstand;this.kamera(!1),this.k.position.copy(this.c.target).add(r.multiplyScalar(this.abstand/a)),this.c.update()}}gedreht(){let e=this.grund;if(!e)return!1;let t=this.c.getAzimuthalAngle()-e.theta;return Math.abs(Math.atan2(Math.sin(t),Math.cos(t)))>.03||Math.abs(this.c.getPolarAngle()-e.w)>.03}feldUnter(e,t){let n=this.leinwand.getBoundingClientRect(),s=this.strahler??=new sl;if(s.setFromCamera(new ne((e-n.left)/n.width*2-1,1-(t-n.top)/n.height*2),this.k),this.blick==="raum"){let l=s.intersectObjects([...this.figuren.values()].flatMap(({userData:c})=>c.fahne?.visible?[c.m,c.fahne.userData.kopf.children[1]]:[c.m]),!1)[0];if(l)return(l.object.userData.o??l.object.parent).userData.f}let r=s.ray.intersectPlane(this.ebene??=new Fn(Ya(0,1,0),0),Ya(0,0,0));if(!r)return-1;let a=Math.floor(r.x+4),o=Math.floor(4-r.z);return a<0||a>7||o<0||o>7?-1:o*16+a}eingabe(){let e=this.leinwand,t=null;e.addEventListener("pointerdown",n=>{if(this.film.laeuft&&!this.film.laeuft.rueck){this.film.laeuft.ende(),t=null;return}t=n.isPrimary&&n.button===0?[n.clientX,n.clientY]:null}),e.addEventListener("pointerup",n=>{t&&Math.hypot(n.clientX-t[0],n.clientY-t[1])<8&&this.beiFeld(this.feldUnter(n.clientX,n.clientY)),t=null}),e.addEventListener("pointermove",n=>{n.pointerType==="mouse"&&!n.buttons&&(this.maus=[n.clientX,n.clientY])}),e.addEventListener("pointerleave",()=>{this.maus=null,this.beiMaus(-1)})}bild(){let e=performance.now()/1e3,t=Math.min(e-this.vor,.1);this.vor=e,Za.zeit.value=e%3600;for(let o of[...this.tweens])o.z+=t*this.film.tempo,o.z>=o.dauer?o.fertig():o.fn(o.z/o.dauer);for(let o of this.flammen){let l=An?0:Math.sin(e*11+o.p)*.5+Math.sin(e*17.3+o.p*2)*.5;o.l.intensity=9+l*1.8,o.sp.forEach((c,h)=>{let f=[1,.8,.5][h];c.scale.set(.62*f*(1+l*.06),1.15*f*(1+Math.sin(e*(9+h*3)+o.p+h)*(An?0:.13)),1),c.position.x=o.x+Math.sin(e*(6+h)+h+o.p)*.03,c.position.y=.48+o.y0+.42*c.scale.y})}if(!An){let o=this.glutP.geometry.attributes.position;for(let l=0;l<o.count;l++){let c=o.getY(l)+this.glutTempo[l]*t;c>9&&(c=-.5),o.setY(l,c),o.setX(l,o.getX(l)+Math.sin(e*.7+l)*.0025)}o.needsUpdate=!0}this.rauchen(e,t);let n=this.film;if(n.laeuft?.bild(t),n.linse.enabled=!!n.laeuft||n.warm-- >0,this.puls&&(this.puls.material.opacity=.5+.3*Math.sin(e*5)),this.maus&&(this.beiMaus(this.feldUnter(...this.maus)),this.maus=null),!n.laeuft)if(this.fahrt){let o=this.fahrt;o.z+=t/(An?.12:1.1),o.fn(Hl(Math.min(1,o.z))),o.z>=1&&(this.fahrt=null)}else this.c.update();for(let o of this.seiten){let[l,c]=o.userData.seite;o.visible=this.k.position.x*l+this.k.position.z*c<7}if(this.wolke&&(this.wolke.material.uniforms.uHoehe.value=this.r.domElement.height),this.marken.visible=!n.laeuft||n.laeuft.rueck,this.aufhorchen(t,e),this.wehen(t),this.blick==="symbole"){let o=this.fahrt?Math.atan2(this.k.position.x-this.c.target.x,this.k.position.z-this.c.target.z):this.c.getAzimuthalAngle();for(let l of this.gruppe.children)l.userData.y.rotation.y=o}this.beiDrehung(!this.fahrt&&!n.laeuft&&this.gedreht()),this.s.fog.density=.47*this.O.dicht/Math.max(12,this.k.position.length());let s=An?0:this.wackeln??0,r=Math.sin(e*91)*s,a=Math.sin(e*77+1)*s;if(this.wackeln=s>.002?s*Math.exp(-t*11):0,this.k.position.x+=r,this.k.position.y+=a,this.k.updateMatrixWorld(),this.fein?this.komp.render():this.r.render(this.s,this.k),this.k.position.x-=r,this.k.position.y-=a,t>0&&t<.1&&document.visibilityState==="visible"&&(this.zeiten.push(t),this.zeiten.length>=90)){let o=this.zeiten.sort((l,c)=>l-c)[45];if(this.zeiten=[],o>.034)if(this.dichte<=1){if(this.fein){this.fein=!1;for(let l of Object.values(this.mat))l.emissiveIntensity=1}}else this.dichte=Math.max(1,this.dichte*.75),this.r.setPixelRatio(this.dichte),this.groesse()}}};var qS="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",vu=" pnbrqk",Ig=[31,33,14,18,-31,-33,-14,-18],Lg=[15,17,-15,-17],Dg=[1,-1,16,-16],sp=[...Lg,...Dg],YS=[null,null,Ig,Lg,Dg,sp,sp],ln=i=>i&127,nn=i=>i>>7&127,Qi=i=>i>>14&7,Kn=i=>i>>17&3,ji=(i,e,t=0,n=0)=>i|e<<7|t<<14|n<<17,fi=i=>"abcdefgh"[i&7]+((i>>4)+1),ZS=i=>i.charCodeAt(0)-97+(i.charCodeAt(1)-49)*16,Wl=i=>fi(ln(i))+fi(nn(i))+(Qi(i)?vu[Qi(i)]:""),Vl=20261227,Js=()=>{Vl=Vl+1831565813|0;let i=Math.imul(Vl^Vl>>>15,1|Vl);return i=i+Math.imul(i^i>>>7,61|i)^i,i^i>>>14|0},KS=new Int32Array(2048).map(Js),$S=new Int32Array(2048).map(Js),ep=new Int32Array(16).map(Js),tp=new Int32Array(16).map(Js),xu=new Int32Array(128).map(Js),yu=new Int32Array(128).map(Js),np=Js(),ip=Js(),$s=new Uint8Array(128).fill(15);$s[0]=13;$s[7]=14;$s[4]=12;$s[112]=7;$s[119]=11;$s[116]=3;var es=class{constructor(e=qS){this.laden(e)}laden(e){let[t,n,s,r,a,o]=e.trim().split(/\s+/);this.brett=new Uint8Array(128),this.koenig=[0,0],this.stapel=[];let l=7,c=0;for(let h of t)if(h==="/")l--,c=0;else if(h>="1"&&h<="8")c+=+h;else{let f=vu.indexOf(h.toLowerCase())+(h===h.toLowerCase()?8:0);this.brett[l*16+c]=f,(f&7)===6&&(this.koenig[f>>3]=l*16+c),c++}this.amZug=n==="b"?8:0,this.rochade=(s.includes("K")?1:0)|(s.includes("Q")?2:0)|(s.includes("k")?4:0)|(s.includes("q")?8:0),this.ep=r&&r!=="-"?ZS(r):-1,this.halb=+a||0,this.nummer=+o||1,this.h1=this.h2=0;for(let h=0;h<128;h++)!(h&136)&&this.brett[h]&&this.kipp(this.brett[h],h);this.h1^=ep[this.rochade],this.h2^=tp[this.rochade],this.ep>=0&&(this.h1^=xu[this.ep],this.h2^=yu[this.ep]),this.amZug&&(this.h1^=np,this.h2^=ip)}kipp(e,t){let n=e*128+t;this.h1^=KS[n],this.h2^=$S[n]}fen(){let e="";for(let n=7;n>=0;n--){let s=0;for(let r=0;r<8;r++){let a=this.brett[n*16+r];if(!a){s++;continue}s&&(e+=s,s=0),e+=a&8?vu[a&7]:vu[a&7].toUpperCase()}s&&(e+=s),n&&(e+="/")}let t=["K","Q","k","q"].filter((n,s)=>this.rochade&1<<s).join("")||"-";return`${e} ${this.amZug?"b":"w"} ${t} ${this.ep>=0?fi(this.ep):"-"} ${this.halb} ${this.nummer}`}angegriffen(e,t){let n=this.brett,s=t?16:-16;for(let r of[s-1,s+1]){let a=e+r;if(!(a&136)&&n[a]===(1|t))return!0}for(let r=0;r<8;r++){let a=e+Ig[r];if(!(a&136)&&n[a]===(2|t))return!0;let o=sp[r];a=e+o;let l=!0;for(;!(a&136);){let c=n[a];if(c){if((c&8)===t){let h=c&7;if(h===5||h===6&&l||(r<4?h===3:h===4))return!0}break}a+=o,l=!1}}return!1}imSchach(e=this.amZug){return this.angegriffen(this.koenig[e>>3],e^8)}erzeugen(e=!1){let t=[],n=this.brett,s=this.amZug,r=s?-16:16,a=s?0:7,o=s?6:1;for(let l=0;l<120;l++){if(l&136){l+=7;continue}let c=n[l];if(!c||(c&8)!==s)continue;let h=c&7;if(h===1){let u=l+r,d=u>>4===a;if(!n[u])if(d)for(let p of[5,2,4,3])t.push(ji(l,u,p));else e||(t.push(ji(l,u)),l>>4===o&&!n[u+r]&&t.push(ji(l,u+r,0,1)));for(let p of[-1,1]){let x=u+p;if(!(x&136))if(n[x]&&(n[x]&8)!==s)if(d)for(let g of[5,2,4,3])t.push(ji(l,x,g));else t.push(ji(l,x));else x===this.ep&&t.push(ji(l,x,0,2))}continue}let f=h>=3&&h<=5;for(let u of YS[h]){let d=l+u;for(;!(d&136);){let p=n[d];if(p){(p&8)!==s&&t.push(ji(l,d));break}if(e||t.push(ji(l,d)),!f)break;d+=u}}if(h===6&&!e){let u=s?this.rochade>>2:this.rochade&3,d=s^8;u&&!this.angegriffen(l,d)&&(u&1&&!n[l+1]&&!n[l+2]&&!this.angegriffen(l+1,d)&&t.push(ji(l,l+2,0,3)),u&2&&!n[l-1]&&!n[l-2]&&!n[l-3]&&!this.angegriffen(l-1,d)&&t.push(ji(l,l-2,0,3)))}}return t}ziehen(e){let t=this.brett,n=ln(e),s=nn(e),r=Qi(e),a=Kn(e),o=t[n],l=this.amZug,c=a===2?s+(l?16:-16):s,h=t[c];this.stapel.push(e,h,this.rochade,this.ep,this.halb,this.h1,this.h2),h&&(this.kipp(h,c),t[c]=0),this.kipp(o,n),t[n]=0;let f=r?r|l:o;if(t[s]=f,this.kipp(f,s),(o&7)===6&&(this.koenig[l>>3]=s),a===3){let d=s>n?s+1:s-2,p=s>n?s-1:s+1,x=t[d];t[d]=0,t[p]=x,this.kipp(x,d),this.kipp(x,p)}this.ep>=0&&(this.h1^=xu[this.ep],this.h2^=yu[this.ep]),this.ep=-1,a===1&&(!(s-1&136)&&t[s-1]===(1|l^8)||!(s+1&136)&&t[s+1]===(1|l^8))&&(this.ep=n+s>>1,this.h1^=xu[this.ep],this.h2^=yu[this.ep]);let u=this.rochade&$s[n]&$s[s];return u!==this.rochade&&(this.h1^=ep[this.rochade]^ep[u],this.h2^=tp[this.rochade]^tp[u],this.rochade=u),this.halb=(o&7)===1||h?0:this.halb+1,l&&this.nummer++,this.amZug^=8,this.h1^=np,this.h2^=ip,this.angegriffen(this.koenig[l>>3],l^8)?(this.zurueck(),!1):!0}zurueck(){let e=this.stapel,t=e.pop(),n=e.pop(),s=e.pop(),r=e.pop(),a=e.pop(),o=e.pop(),l=e.pop(),c=this.brett,h=ln(l),f=nn(l),u=Kn(l);this.amZug^=8;let d=this.amZug;d&&this.nummer--;let p=Qi(l)?1|d:c[f];if(c[f]=0,c[h]=p,o&&(c[u===2?f+(d?16:-16):f]=o),(p&7)===6&&(this.koenig[d>>3]=h),u===3){let x=f>h?f+1:f-2,g=f>h?f-1:f+1;c[x]=c[g],c[g]=0}return this.rochade=a,this.ep=r,this.halb=s,this.h1=n,this.h2=t,l}aussetzen(){this.stapel.push(0,0,this.rochade,this.ep,this.halb,this.h1,this.h2),this.ep>=0&&(this.h1^=xu[this.ep],this.h2^=yu[this.ep],this.ep=-1),this.halb++,this.amZug^=8,this.h1^=np,this.h2^=ip}aussetzenZurueck(){let e=this.stapel;this.h2=e.pop(),this.h1=e.pop(),this.halb=e.pop(),this.ep=e.pop(),this.rochade=e.pop(),e.length-=2,this.amZug^=8}legale(){return this.erzeugen().filter(e=>this.ziehen(e)?(this.zurueck(),!0):!1)}wiederholungen(){let e=1,t=this.stapel;for(let n=t.length-7,s=0;n>=0&&s<this.halb;n-=7,s++)t[n+5]===this.h1&&t[n+6]===this.h2&&e++;return e}materialReicht(){let e=0,t=0,n=!1;for(let s=0;s<120;s++){if(s&136)continue;let r=this.brett[s]&7;if(!(!r||r===6)){if(r!==2&&r!==3)return!0;e++,r===2?n=!0:t|=1<<((s>>4)+s&1)}}return!(e<=1||!n&&t!==3)}ende(){return this.legale().length?this.materialReicht()?this.halb>=100?{grund:"fuenfzig",sieger:null}:this.wiederholungen()>=3?{grund:"wiederholung",sieger:null}:null:{grund:"material",sieger:null}:this.imSchach()?{grund:"matt",sieger:this.amZug?"w":"s"}:{grund:"patt",sieger:null}}finde(e){return this.legale().find(t=>Wl(t)===e)??null}notation(e){let t=ln(e),n=nn(e),s=this.brett[t]&7,r=this.brett[n]||Kn(e)===2,a;if(Kn(e)===3)a=n>t?"0-0":"0-0-0";else if(s===1)a=(r?fi(t)[0]+"x":"")+fi(n)+(Qi(e)?"="+" BSLTDK"[Qi(e)]:"");else{let o=this.legale().filter(c=>c!==e&&nn(c)===n&&ln(c)!==t&&(this.brett[ln(c)]&7)===s),l="";o.length&&(l=o.some(c=>(ln(c)&7)===(t&7))?o.some(c=>ln(c)>>4===t>>4)?fi(t):fi(t)[1]:fi(t)[0]),a=" BSLTDK"[s]+l+(r?"x":"")+fi(n)}return this.ziehen(e),this.imSchach()&&(a+=this.legale().length?"+":"#"),this.zurueck(),a}};var Ka=[{name:"Rekrut",text:"\xDCbersieht viel. Zum Lernen.",tiefe:1,zeit:300,streu:170,patzer:.3,ruhe:!1},{name:"Soldat",text:"Kennt die Grundlagen, macht Fehler.",tiefe:2,zeit:500,streu:80,patzer:.1,ruhe:!0},{name:"Veteran",text:"L\xE4sst selten etwas stehen.",tiefe:3,zeit:900,streu:35,patzer:0,ruhe:!0},{name:"Hauptmann",text:"Plant mehrere Z\xFCge voraus.",tiefe:5,zeit:1500,streu:12,patzer:0,ruhe:!0},{name:"Ordensmeister",text:"Bestraft jeden Fehler.",tiefe:6,zeit:2500,streu:8,patzer:0,ruhe:!0},{name:"Kriegsherr",text:"Volle Rechenkraft, bis zu 6 Sekunden je Zug.",tiefe:40,zeit:6e3,streu:0,patzer:0,ruhe:!0}],Ng=[0,100,320,332,500,950,0],Ug=[null,[0,0,0,0,0,0,0,0,60,65,60,60,60,60,65,60,18,22,28,36,36,28,22,18,6,8,14,28,28,14,8,6,0,2,10,24,24,6,2,0,4,0,2,8,8,-6,0,4,4,8,8,-18,-18,10,10,4,0,0,0,0,0,0,0,0],[-50,-35,-25,-20,-20,-25,-35,-50,-30,-10,5,8,8,5,-10,-30,-20,8,18,24,24,18,8,-20,-14,6,20,26,26,20,6,-14,-16,4,16,22,22,16,4,-16,-20,2,13,12,12,14,2,-20,-30,-14,0,4,4,0,-14,-30,-48,-24,-20,-18,-18,-20,-24,-48],[-18,-10,-10,-10,-10,-10,-10,-18,-10,2,2,2,2,2,2,-10,-6,6,10,12,12,10,6,-6,-4,8,12,18,18,12,8,-4,-4,8,14,18,18,14,8,-4,0,10,10,10,10,10,10,0,-4,16,6,8,8,6,16,-4,-18,-8,-14,-10,-10,-14,-8,-18],[6,6,8,10,10,8,6,6,14,18,20,20,20,20,18,14,0,4,6,8,8,6,4,0,-4,0,2,4,4,2,0,-4,-6,-2,0,2,2,0,-2,-6,-8,-2,0,2,2,0,-2,-8,-8,-2,0,4,4,0,-2,-8,-4,-2,6,12,12,8,-2,-4],[-10,0,6,8,8,6,0,-10,-8,-6,2,4,4,8,2,-2,-6,0,6,10,12,12,8,2,-6,0,6,10,10,8,4,0,-4,0,4,8,8,4,2,-2,-6,2,2,2,2,4,2,-6,-10,-4,4,4,4,2,-4,-10,-14,-10,-6,2,-4,-10,-12,-16],[-50,-50,-50,-60,-60,-50,-50,-50,-40,-40,-45,-50,-50,-45,-40,-40,-35,-40,-40,-50,-50,-40,-40,-35,-30,-35,-40,-45,-45,-40,-35,-30,-20,-25,-30,-35,-35,-30,-25,-20,-10,-15,-18,-22,-22,-18,-15,-10,12,12,-4,-12,-12,-6,14,14,16,30,12,-6,0,-4,34,20]],QS=[0,0,0,0,0,0,0,0,120,115,110,105,105,110,115,120,70,68,62,56,56,62,68,70,34,30,24,20,20,24,30,34,16,14,8,6,6,8,14,16,6,8,2,4,4,2,8,6,8,8,8,8,8,8,8,8,0,0,0,0,0,0,0,0],ew=[-50,-34,-22,-16,-16,-22,-34,-50,-24,0,10,14,14,10,0,-24,-14,14,26,30,30,26,14,-14,-14,14,30,38,38,30,14,-14,-16,8,26,36,36,26,8,-16,-18,2,14,22,22,14,2,-18,-26,-8,4,8,8,4,-8,-26,-50,-32,-22,-26,-26,-22,-32,-50];var rp=new Int16Array(2048),ap=new Int16Array(2048);for(let i=1;i<=6;i++)for(let e=0;e<8;e++)for(let t=0;t<8;t++){let n=e*16+t,s=(7-e)*8+t,r=i===1?QS[s]:i===6?ew[s]:Math.round(Ug[i][s]*.7);rp[i*128+n]=Ng[i]+Ug[i][s],ap[i*128+n]=Ng[i]+r+(i===4?25:0),rp[(i+8)*128+(n^112)]=rp[i*128+n],ap[(i+8)*128+(n^112)]=ap[i*128+n]}var _2=new Int8Array(10),x2=new Int8Array(10),y2=new Int8Array(10),v2=new Int8Array(10);var $a=1<<18,M2=new Int32Array($a),b2=new Int32Array($a),S2=new Int16Array($a),w2=new Int8Array($a),E2=new Uint8Array($a),T2=new Int32Array($a);var Og="api/";async function js(i,e){let t;try{t=await fetch(Og+i,{method:"POST",body:JSON.stringify(e)})}catch{throw new Error("Keine Verbindung zum Server.")}let n=await t.json().catch(()=>({fehler:"Der Spielserver antwortet nicht."}));if(!t.ok)throw Object.assign(new Error(n.fehler),{code:t.status});return n}function Fg(i,e,t){let n=!1,s;return(async()=>{let r=500;for(;!n;){s=new AbortController;let a,o=()=>{clearTimeout(a),a=setTimeout(()=>s.abort(),5e4)};try{let l=await fetch(Og+"strom",{method:"POST",body:JSON.stringify(i),signal:s.signal});if(l.status===404){t("weg");return}if(!l.ok)throw 0;let c=l.body.getReader(),h=new TextDecoder,f="";for(t("da"),r=500,o();;){let{value:u,done:d}=await c.read();if(d)break;o(),f+=h.decode(u,{stream:!0});let p;for(;(p=f.indexOf(`

`))>=0;){let x=f.slice(0,p);f=f.slice(p+2),x.startsWith("data: ")&&!n&&e(JSON.parse(x.slice(6)))}}}catch{}clearTimeout(a),n||(t("fehlt"),await new Promise(l=>setTimeout(l,r)),r=Math.min(r*2,8e3))}})(),()=>{n=!0,s?.abort()}}var zt,bu,ja=localStorage.getItem("schach.ton")!=="0",Hg=()=>{if(!zt){zt=new AudioContext,bu=zt.createDynamicsCompressor();let i=zt.createGain();i.gain.value=.5,bu.connect(i).connect(zt.destination)}return zt.state==="suspended"&&zt.resume(),zt.currentTime},Gg=(i,e,t,n=.004)=>{let s=zt.createGain();return s.gain.setValueAtTime(0,i),s.gain.linearRampToValueAtTime(e,i+n),s.gain.exponentialRampToValueAtTime(1e-4,i+t),s.connect(bu),s},hn=(i,e,t,n,s,r="sine",a)=>{let o=zt.createOscillator();o.type=r,o.frequency.setValueAtTime(e,i),o.frequency.exponentialRampToValueAtTime(t,i+n),o.connect(Gg(i,s,n,a)),o.start(i),o.stop(i+n)},Mu,cn=(i,e,t,n,s,r="lowpass")=>{if(!Mu){Mu=zt.createBuffer(1,zt.sampleRate*2,zt.sampleRate);let l=Mu.getChannelData(0);for(let c=0;c<l.length;c++)l[c]=Math.random()*2-1}let a=zt.createBufferSource(),o=zt.createBiquadFilter();a.buffer=Mu,o.type=r,o.frequency.setValueAtTime(e,i),o.frequency.exponentialRampToValueAtTime(t,i+n),a.connect(o).connect(Gg(i,s,n)),a.start(i,Math.random()),a.stop(i+n)},Is=(i,e,t,n)=>{for(let[s,r]of[[1,1],[1.005,.8],[2,.35],[3,.15]])hn(i,e*s,e*s*.995,t,n*r*.3,"sawtooth",.08)},Vg={setzen:i=>{cn(i,900,120,.12,.5),hn(i,150,60,.13,.6)},wahl:i=>cn(i,3e3,1500,.04,.1,"bandpass"),schwung:i=>{cn(i,500,2600,.24,.22,"bandpass")},hieb:(i,e)=>{if(cn(i,5200,300,.16,.8),hn(i,95,40,.2,.8),e==="k"){cn(i+.01,1500,300,.2,.6,"bandpass");return}for(let[t,n]of[[1870,.16],[2790,.1],[4130,.06]])hn(i,t*(e==="h"?.62:1),t*.985*(e==="h"?.62:1),.38,n,"triangle",.001)},grollen:i=>{hn(i,38,62,1,.55,"sine",.5),cn(i,90,420,1,.3)},stampfen:i=>{hn(i,66,26,.3,.9,"sine",.002),cn(i,420,60,.22,.55)},bann:i=>{for(let[e,t]of[[110,.3],[165,.2],[233,.12]])hn(i,e,e*1.5,1.7,t,"triangle",.25);cn(i,1200,90,.5,.5),hn(i,70,30,.5,.7)},sog:i=>{hn(i,52,34,1.1,.5,"sine",.1),cn(i+.1,240,1500,1.02,.16,"bandpass")},wucht:(i,e)=>{Vg.hieb(i,e),cn(i,1800,40,.9,1),hn(i,74,21,1.3,1,"sine",.002),hn(i,140,34,.4,.8,"triangle",.001);for(let t=0;t<7;t++)cn(i+.16+t*.09+Math.random()*.06,2600,500,.07,.16,"bandpass")},licht:i=>{for(let[e,t]of[[294,.2],[440,.16],[588,.12],[882,.06]])hn(i,e,e*1.003,1.7,t,"triangle",.5),hn(i,e*1.006,e*.998,1.7,t*.7,"sine",.5);cn(i+.3,2500,6500,1.1,.05,"bandpass")},strom:i=>{for(let e=0;e<13;e++){let t=e*.078+Math.random()*.03;hn(i+t,90+Math.random()*60,70,.07,.2,"sawtooth",.002),cn(i+t,4200,1800,.05,.22,"bandpass")}hn(i,58,116,1.05,.35,"square",.1)},feuer:i=>{cn(i,260,900,1.2,.5),cn(i+.1,1400,500,1,.12,"bandpass");for(let e=0;e<9;e++)cn(i+.1+Math.random(),3e3,1200,.03,.14,"bandpass")},schwarm:i=>{for(let e=0;e<18;e++)cn(i+e*.035+Math.random()*.02,1700+Math.random()*1600,700,.035,.25,"bandpass");hn(i,84,38,.6,.5,"sawtooth",.05)},jubel:(i,e)=>{for(let t=0;t<3;t++){for(let n=0;n<7;n++){let s=95+Math.random()*90,r=i+t*.85+Math.random()*.1;hn(r,s,s*1.12,.6,.07,"sawtooth",.08),cn(r,620+Math.random()*300,480,.55,.1,"bandpass")}hn(i+t*.85,70,38,.3,.6)}},sturz:i=>{cn(i,700,50,.45,.95),hn(i,80,28,.35,.9),cn(i+.07,2600,500,.3,.22)},tick:i=>hn(i,1300,1100,.04,.16,"square",.001),umwandlung:i=>[220,277,330,440].forEach((e,t)=>Is(i+t*.09,e,.9,.4)),ruf:(i,e)=>{let t={o:196,g:82,h:131,k:330,a:98}[e]??147;Is(i,t,.35,.6),Is(i+.3,t*1.5,.7,.7)},schach:i=>{Is(i,98,.8,.8),Is(i+.02,146.8,.8,.5)},sieg:i=>[[0,147],[.25,196],[.5,247],[.75,294]].forEach(([e,t])=>Is(i+e,t,1.6,.7)),niederlage:i=>[[0,196],[.35,185],[.7,147],[1.05,98]].forEach(([e,t])=>Is(i+e,t,1.7,.7)),remis:i=>{Is(i,147,1.2,.6),Is(i+.3,147,1.2,.5)}},di=(i,e)=>{ja&&navigator.userActivation?.hasBeenActive!==!1&&Vg[i]?.(Hg()+.01,e)},cp=localStorage.getItem("schach.musik")==="1",ql=()=>ja?cp?2:1:0,Wg=()=>{let i=(ql()+1)%3;return ja=i>0,i&&(cp=i===2),localStorage.setItem("schach.ton",ja?"1":"0"),localStorage.setItem("schach.musik",cp?"1":"0"),Lr&&Lr.gain.setTargetAtTime(i===2?1:0,zt.currentTime,.3),ja},Lr,Xl=0,op=0,Xg=0,Bg=0,lp=.43,tw=[[73.42,1,1.2,1.5],[58.27,1,1.26,1.5],[49,1,1.19,1.5],[55,1,1.26,1.5]],kg=[293.7,329.6,349.2,440,466.2,587.3,698.5],qg=i=>{Xg=i},Ja=(i,e,t,n,s,r,a)=>{let o=zt.createOscillator(),l=zt.createGain(),c=zt.createBiquadFilter();o.type=s,o.frequency.value=e,c.type="lowpass",c.frequency.value=a,l.gain.setValueAtTime(0,i),l.gain.linearRampToValueAtTime(n,i+r),l.gain.setValueAtTime(n,i+Math.max(r,t*.55)),l.gain.linearRampToValueAtTime(0,i+t),o.connect(c).connect(l).connect(Lr),o.start(i),o.stop(i+t+.02)},zg=(i,e)=>{let t=zt.createOscillator(),n=zt.createGain();t.frequency.setValueAtTime(92,i),t.frequency.exponentialRampToValueAtTime(38,i+.16),n.gain.setValueAtTime(e,i),n.gain.exponentialRampToValueAtTime(1e-4,i+.5),t.connect(n).connect(Lr),t.start(i),t.stop(i+.52)};function nw(){if(!(!zt||zt.state!=="running"||ql()!==2||document.hidden))for(Lr||(Lr=zt.createGain(),Lr.connect(bu)),Xl<zt.currentTime&&(Xl=zt.currentTime+.1);Xl<zt.currentTime+.7;){let i=Xl,e=op%8,[t,...n]=tw[(op>>3)%4],s=Bg+=Math.max(-.04,Math.min(.3,Xg-Bg)),r=lp*8;if(!e){for(let a of n)for(let o of[.997,1.004])Ja(i,t*a*2*o,r*1.12,.02+.008*s,"sawtooth",1.1,420+700*s);if(Ja(i,t,r*1.05,.1,"triangle",.5,300),s>.6)for(let a of[2,3])Ja(i,t*a,r*.8,.035*s,"sawtooth",.18,900)}if(s<.75&&Math.random()<.2-.1*s){let a=kg[Math.random()*kg.length|0];Ja(i,a,1.9,.028,"sine",.01,4e3),Ja(i,a*2.01,1.1,.01,"sine",.005,6e3)}s>.28&&[0,3,6].includes(e)&&zg(i,(e?.13:.2)*s),s>.6&&(e===7&&zg(i,.12),Ja(i,t*(e%4===2?3:e%4===3?2.38:2),lp*.8,.05*s,"sawtooth",.01,700)),Xl+=lp,op++}}for(let i of["pointerdown","keydown"])addEventListener(i,()=>{ja&&Hg()},{capture:!0});setInterval(nw,220);var Su=[0,1,3,3,5,9,99],Yg=(i,e=null)=>{let t=new Map;for(let n of i.legale()){let s=nn(n);e!==null&&s!==e||i.brett[s]&&Kn(n)!==3&&t.set(s,Math.min(t.get(s)??99,Su[i.brett[ln(n)]&7]))}return t};function Zg(i){if(i.imSchach())return[];let e=i.amZug;i.aussetzen();let t=Yg(i);return i.aussetzenZurueck(),[...t].filter(([n,s])=>{let r=Su[i.brett[n]&7];return r<99&&(r>s||!i.angegriffen(n,e))}).map(([n])=>n)}function Kg(i,e){let t=i.amZug,n=nn(e),s=Kn(e)===2?1:Su[i.brett[n]&7];i.ziehen(e);let r=Su[i.brett[n]&7],a=r<99?Yg(i,n).get(n):void 0,o=a!==void 0&&i.angegriffen(n,t);return i.zurueck(),a!==void 0&&(o?r-a:r)>s}var iw=i=>1/(1+10**(-Math.max(-2e3,Math.min(2e3,i))/400)),Qa={"??":"Grober Fehler","?":"Fehler","?!":"Ungenau"};function $g(i,e){let t=e.map(({wert:c},h)=>iw(h%2?-c:c)),n=new es,s=[],r=[],a={w:{"??":0,"?":0,"?!":0},s:{"??":0,"?":0,"?!":0}},o=-1,l=.12;return i.forEach((c,h)=>{let f=h%2?"s":"w",u=(t[h]-t[h+1])*(h%2?-1:1),d=e[h].zug===c,p=d?"":u>.24?"??":u>.13?"?":u>.07?"?!":"";s.push(p),p&&a[f][p]++;let x=p&&n.finde(e[h].zug);r.push(x?{text:n.notation(x),von:ln(x),nach:nn(x)}:null),p&&u>l&&(l=u,o=h),n.ziehen(n.finde(c))}),{weiss:t,marken:s,besser:r,zahl:a,wende:o}}var eo=["o","g","h","k","a"],Dr=(i,e)=>eo.includes(e)&&e!==i?e:eo.find(t=>t!==i),wu=[null,[3,2],[5,3],[10,5],[15,10],[30,0]];var Jg=i=>i&&{w:i[0]*6e4,s:i[0]*6e4},hp=(i,e,t)=>!!i&&!t&&e.length>=2;function jg(i,e){let t=e==="w"?8:0,n=!1;for(let s=0;s<120;s++)if(!(s&136)){let r=i.brett[s];r&&(r&8)===t&&(r&7)!==6&&(n=!0)}return{grund:"zeit",sieger:n?e==="w"?"s":"w":null}}var je=i=>document.getElementById(i),Zl={w:"Wei\xDF",s:"Schwarz"},gp=[null,"Bauer","Springer","L\xE4ufer","Turm","Dame","K\xF6nig"],Ri=i=>on[R.volk[i]],sw={matt:"Schachmatt",patt:"Patt",material:"Zu wenig Figuren zum Mattsetzen",fuenfzig:"50 Z\xFCge ohne Schlagen und Bauernzug",wiederholung:"Dreimal dieselbe Stellung",aufgabe:"Aufgabe",zeit:"Zeit abgelaufen",remis:"Remis vereinbart"},le=(i,e={},...t)=>{let n=document.createElement(i);for(let[s,r]of Object.entries(e))s.startsWith("on")?n.addEventListener(s.slice(2),r):r===!0?n.setAttribute(s,""):r!==!1&&r!=null&&n.setAttribute(s,r);return n.append(...t.filter(s=>s!=null)),n},o_=(i,e)=>{let t="http://www.w3.org/2000/svg",n=document.createElementNS(t,"svg"),s=document.createElementNS(t,"path");return n.setAttribute("viewBox","0 0 100 100"),n.setAttribute("aria-hidden","true"),s.setAttribute("d",Pl[i]),s.setAttribute("fill",Ri(e).akzent),n.append(s),n},Rt={hol:i=>{try{return JSON.parse(localStorage.getItem("schach."+i))}catch{return null}},setz:(i,e)=>{try{e===null?localStorage.removeItem("schach."+i):localStorage.setItem("schach."+i,JSON.stringify(e))}catch{}}},it,R=null,wn=-1,Fr=null,ts=null,fp=0,Tu=null,dp,ii=()=>R.st.amZug?"s":"w";function En(i,e=2600){clearTimeout(dp),je("hinweis").textContent=i,je("hinweis").classList.add("da"),e&&(dp=setTimeout(()=>je("hinweis").classList.remove("da"),e))}var ro=()=>{clearTimeout(dp),je("hinweis").classList.remove("da")};function Ci(...i){je("tafel").replaceChildren(...i.filter(e=>e!=null)),je("schleier").hidden=!1,je("schleier").scrollTop=0,je("tafel").querySelector("input,.haupt,button")?.focus({preventScroll:!0})}var $n=()=>{je("schleier").hidden=!0,R&&R.art!=="netz"&&pp()};function Br(i,e=[]){Tu?.(),Tu=null,Du(),Qs(),je("rufwahl").hidden=je("ruf").hidden=!0,wn=-1,Fr=null,je("frage").hidden=!0,ro(),document.title="Ordensschach",R={texte:[],zuege:[],ende:null,uhren:[],seit:null,zeit:null,volk:{w:"o",s:"g"},...i,st:new es},R.uhr??=Jg(R.zeit),_p();for(let t of e)xp(R.st.finde(t));R.ende??=R.st.ende(),kr(),it.stelleSeite(R.ich??"w"),$n(),$t(),ao(),Nu()}function kr(i=R.zuege.length){let e=new es,t=[];for(let n of R.zuege.slice(0,i)){let s=e.finde(n),r=Kn(s)===2?nn(s)+(e.amZug?16:-16):nn(s),a=e.brett[r];a&&Kn(s)!==3&&t.push({feld:r,armee:R.volk[a&8?"s":"w"],art:a&7}),e.ziehen(s)}return it.setzen(e.brett),it.spuren.setzen(t),e}function _p(){let i=R,e=!1;for(let t of["w","s"])je("p"+t).style.setProperty("--farbe",Ri(t).akzent);it.stelleVolk(R.volk.w,R.volk.s).then(()=>{e&&R===i&&ro(),e=!0},()=>{e=!0,R===i&&En("Die Figuren konnten nicht geladen werden. Lade die Seite neu.",0)}),setTimeout(()=>{!e&&R===i&&(e=!0,En("Armeen r\xFCcken an \u2026",0))},350)}var ns=i=>Math.max(0,R.uhr[i]-(R.seit!==null&&ii()===i?Math.max(0,performance.now()-R.seit):0)),pp=()=>{R.zeit&&!R.szene&&R.seit===null&&hp(R.zeit,R.zuege,R.ende)&&(R.seit=performance.now())},Iu=()=>{R?.zeit&&R.seit!==null&&(R.uhr={w:ns("w"),s:ns("s")},R.seit=null)},rw=i=>{let e=Math.ceil(i/1e3);return i<1e4&&i>0?(Math.ceil(i/100)/10).toFixed(1).replace(".",","):`${e/60|0}:${String(e%60).padStart(2,"0")}`},Qg=0;function l_(){if(!R?.zeit)return;let i=ii();for(let n of["w","s"]){let s=je("p"+n).querySelector(".uhr");if(!s)continue;let r=ns(n),a=rw(r);s.textContent!==a&&(s.textContent=a),s.classList.toggle("knapp",r<2e4)}if(R.seit===null||R.ende)return;let e=ns(i),t=Math.ceil(e/1e3);t!==Qg&&(Qg=t,t<=10&&t>0&&(R.art==="lokal"||i===R.ich)&&di("tick")),e<=0&&R.art!=="netz"&&(Du(),Iu(),R.ende=jg(R.st,i),wn=-1,ao(),$t(),er())}setInterval(l_,100);addEventListener("pagehide",()=>{R&&it&&R.art!=="netz"&&R.zuege.length&&ao()});function xp(i){R.texte.push(R.st.notation(i)),R.zuege.push(Wl(i)),R.st.ziehen(i)}function ao(){R.art!=="netz"&&Rt.setz("partie",R.ende||!R.zuege.length?null:{art:R.art,stufe:R.stufe,ich:R.ich,zuege:R.zuege,volk:R.volk,zeit:R.zeit,uhr:R.zeit&&{w:ns("w"),s:ns("s")},uhren:R.uhren})}function c_(i,e){let t=ln(e),n=nn(e),s=Kn(e);return{von:t,nach:n,opfer:s===2?n+(i.amZug?16:-16):i.brett[n]?n:-1,umwandlung:Qi(e),turm:s===3?n>t?[n+1,n-1]:[n-2,n+1]:null,klang:di}}async function no(i){let e=R,t=c_(R.st,i),{von:n,nach:s,opfer:r}=t;if(R.zeit){let l=ii();R.uhren.push({...R.uhr}),hp(R.zeit,R.zuege,null)&&(R.uhr={...R.uhr,[l]:ns(l)+R.zeit[1]*1e3}),R.seit=null}xp(i);let a=R.zuege.length;R.art==="netz"&&r<0&&pp();let o=R.szene={};if(wn=-1,R.ende=R.st.ende(),ao(),$t(),it.markieren({letzter:[n,s]}),await it.zug(t),R===e){if($t(),R.ende)return R.szene===o&&(R.szene=null),er();R.szene===o&&R.st.imSchach()&&(di("schach"),En("Schach!")),await it.filmEnde(),!(R!==e||R.szene!==o)&&(R.szene=null,R.art!=="netz"&&$t(),R.art!=="netz"?je("schleier").hidden&&pp():r>=0&&h_(a))}}var h_=i=>{R.zeit&&!R.ende&&R.ich===ii()&&js("bereit",{...R.zugang,nr:i}).catch(()=>{})};function $t(){let i=R.schau,e=i?.st??R.st,t=i?.nr??R.zuege.length,n=ii(),s=wn>=0?R.st.legale().filter(v=>ln(v)===wn):[],r=e.stapel.length?e.stapel[e.stapel.length-7]:0,a=it.hilfe&&R.art!=="netz"&&Ru(),o=i&&R.analyse?.besser[t-1];it.markieren({auswahl:wn,letzter:r?[ln(r),nn(r)]:null,schach:e.imSchach()?e.koenig[e.amZug>>3]:-1,gefahr:a?Zg(e):[],tipp:o?[o.von,o.nach]:R.tipp?.nr===t&&!i?R.tipp.felder:null,ziele:[...new Map(s.map(v=>[nn(v),{feld:nn(v),schlag:!!R.st.brett[nn(v)]||Kn(v)===2,gefahr:a&&Kg(R.st,v)}])).values()]});let l=R.zeit&&R.seit!==null&&ns(n)<2e4,c=32-e.brett.reduce((v,M,w)=>v+(M&&!(w&136)?1:0),0);qg(R.ende&&!i?0:e.imSchach()?1:l?.8:Math.min(.55,.08+c*.022));let h={w:[0,0,0,0,0,0,0],s:[0,0,0,0,0,0,0]},f=[0,1,3,3,5,9,0];for(let v=0;v<120;v++)!(v&136)&&e.brett[v]&&h[e.brett[v]&8?"s":"w"][e.brett[v]&7]++;let u=v=>h[v].reduce((M,w,S)=>M+w*f[S],0),d=[0,8,2,2,2,1,1];for(let v of["w","s"]){let M=v==="w"?"s":"w",w=u(v)-u(M),S=!R.ende&&n===v,_=[],b=d.reduce((I,O,D)=>I+(D>1?Math.max(0,h[M][D]-O):0),0);for(let I=5;I>=1;I--)for(let O=0;O<d[I]-h[M][I]-(I===1?b:0);O++)_.push(o_(I,M));let C=R.art==="netz"&&R.netz&&!R.netz[v]?"noch nicht da":R.art==="netz"&&R.netz&&!R.netz[v].da?"getrennt":S?R.art==="ki"&&v!==R.ich?"\xFCberlegt \u2026":"am Zug":"",T=je("p"+v);T.classList.toggle("dran",S),T.replaceChildren(le("b",{},Au(v)),...R.zeit?[le("span",{class:"uhr",role:"timer"})]:[],le("span",{class:"zustand"},C),le("span",{class:"volk"},R.art==="lokal"?Zl[v]:`${Zl[v]}, ${Ri(v).name}`),le("div",{class:"beute"},..._,w>0?le("span",{},"+"+w):null))}let p=it.seite==="w"?["ps","zuege","pw"]:["pw","zuege","ps"];je("seite").firstElementChild.id!==p[0]&&je("seite").prepend(...p.map(je));let x=R.texte.flatMap((v,M)=>[M%2?null:le("span",{class:"n"},M/2+1+"."),le("span",{class:(M===t-1?"neu ":"")+(R.ende?"klick":""),onclick:R.ende&&(()=>Ur(M+1))},v,R.analyse?.marken[M]?le("b",{title:Qa[R.analyse.marken[M]]},R.analyse.marken[M]):null)]).filter(Boolean);je("zuege").replaceChildren(...x.length?x:[le("span",{style:"grid-column:1/-1;color:var(--leise)"},"Noch kein Zug.")]);{let v=je("zuege"),M=v.querySelector(".neu");!i||!M?v.scrollTo(i?0:1e6,i?0:1e6):v.scrollTo(M.offsetLeft-v.offsetLeft-60,M.offsetTop-v.offsetTop-60)}let g=[],m=(v,M,w,S)=>g.push(le("button",{onclick:M,disabled:!!w,"aria-label":S,title:S},v)),y=R.zuege.length;je("knoepfe").classList.toggle("schau",!!i),i?(m("\xAB",()=>Or(0),!t,"Zum Anfang"),m("\u2039",()=>Or(t-1),!t,"Einen Zug zur\xFCck"),m(i.lauf?"Pause":"Abspielen",yp),m("\u203A",()=>{i.lauf=null,Lu()},t>=y,"Einen Zug vor"),m("\xBB",()=>Or(y),t>=y,"Zum Ende"),m("Analyse",bp),m("Fertig",vp)):R.art==="netz"?(R.ende&&R.zuege.length&&m("Nachspielen",()=>Ur(0)),R.ende?m("Ergebnis",er):R.ich&&(m("Remis anbieten",()=>io("remis"),!R.netz?.w||!R.netz?.s||R.netz?.remis===R.ich||!R.zuege.length),m("Aufgeben",e_,!R.netz?.w||!R.netz?.s)),R.ich&&R.netz?.w&&R.netz?.s&&m("Schlachtruf",cw),R.netz&&!(R.netz.w&&R.netz.s)&&m("Einladung",x_)):(m("Zug zur\xFCck",u_,!R.zuege.length||R.art==="ki"&&R.ich==="s"&&R.zuege.length<2),R.ende?(m("Ergebnis",er),R.zuege.length&&m("Nachspielen",()=>Ur(0))):m("Tipp",g_,!Ru()||R.szene,"Einen guten Zug zeigen"),R.ende||(R.art==="ki"?m("Aufgeben",e_,!R.zuege.length):m("Brett drehen",()=>{it.stelleSeite(it.seite==="w"?"s":"w"),$t()}))),je("knoepfe").replaceChildren(...g),l_()}var Au=i=>R.art==="ki"?i===R.ich?"Du":Ka[R.stufe].name:R.art==="netz"?R.netz?.[i]?R.netz[i].name+(i===R.ich?" (du)":""):"Freier Platz":Ri(i).name;function u_(){Iu(),Du();let i=R.art==="ki"&&ii()===R.ich&&R.ende?.grund!=="aufgabe"?2:1;for(let e=0;e<i&&R.zuege.length;e++)R.st.zurueck(),R.zuege.pop(),R.texte.pop(),R.zeit&&(R.uhr=R.uhren.pop()??R.uhr);R.seit=R.szene=null,R.ende=R.analyse=R.tipp=null,wn=-1,$n(),kr(),$t(),ao(),Nu()}function e_(){f_("Wirklich aufgeben?",["Aufgeben",()=>{if(R.art==="netz")return io("aufgeben");Du(),Iu(),R.ende={grund:"aufgabe",sieger:R.ich==="w"?"s":"w"},ao(),$t(),er()}],["Weiterspielen",()=>{}])}function f_(i,...e){je("frage").replaceChildren(le("span",{},i),...e.map(([t,n],s)=>le("button",{class:s?"":"haupt",onclick:()=>{je("frage").hidden=!0,n()}},t))),je("frage").hidden=!1}var Ru=()=>R&&!R.ende&&!Fr&&(R.art==="lokal"||R.ich===ii()&&(R.art!=="netz"||R.netz?.w&&R.netz?.s));function d_(i){if(!R||!je("schleier").hidden)return;if(!Ru())return wn=-1,$t();if(i>=0&&wn>=0){let t=R.st.legale().filter(n=>ln(n)===wn&&nn(n)===i);if(t.length>1)return aw(t);if(t.length)return p_(t[0])}let e=i>=0?R.st.brett[i]:0;wn=e&&(e&8)===R.st.amZug&&i!==wn?i:-1,wn>=0&&di("wahl"),$t()}function aw(i){let e=ii();Ci(le("h2",{},"Bauer wird zu \u2026"),le("div",{class:"umw"},...[5,4,3,2].map(t=>le("button",{onclick:()=>{$n(),p_(i.find(n=>Qi(n)===t))}},o_(t,e),gp[t]))),le("button",{onclick:$n},"Abbrechen"))}async function p_(i){if(R.art!=="netz")return await no(i),R.art==="lokal"?void 0:Nu();let e=R,t=R.zuege.length;Fr=Wl(i);let n=no(i);try{await js("zug",{...R.zugang,zug:Wl(i),nr:t})}catch(s){R===e&&s.code?(En(s.message,4e3),R.netz&&mp(R.netz)):En(s.message+" Dein Zug wird gleich noch einmal gesendet.",4e3)}await n,R===e&&(Fr=null)}var ow=i=>new Promise(e=>setTimeout(e,i));function Ur(i){$n(),wn=-1,R.schau??={lauf:null},Or(i)}function Or(i){let e=R.schau;e.lauf=null,e.nr=i,e.st=kr(i),$t(),m_()}async function Lu(){let i=R.schau;if(i.nr>=R.zuege.length)return;let e=i.st.finde(R.zuege[i.nr]),t=c_(i.st,e);i.st.ziehen(e),i.nr++,$t(),m_(),await it.zug(t),await it.filmEnde()}async function yp(){let i=R,e=R.schau;if(e.lauf)return e.lauf=null,$t();e.nr>=R.zuege.length&&Or(0);let t=e.lauf={},n=()=>R===i&&R.schau===e&&e.lauf===t;for($t();n()&&e.nr<R.zuege.length;)await Lu(),n()&&await ow(R.analyse?.marken[e.nr-1]?2600:550);if(!n())return;e.lauf=null,$t();let s=R.ende;s?.sieger&&["matt","aufgabe"].includes(s.grund)&&it.finale({feld:R.st.koenig[s.sieger==="w"?1:0],klang:di,jubel:()=>di("sieg")})}function vp(){R.schau=null,ro(),kr(),$t()}function m_(){let i=R.schau.nr-1,e=R.analyse,t=e?.marken[i];if(!t)return ro();En(`${R.texte[i]}: ${Qa[t]}. ${e.besser[i]?`Besser war ${e.besser[i].text}.`:""}`,0)}var Mp=()=>new Worker("worker.js?my6kv6l6",{type:"module"}),to=null,Qs=()=>{to?.terminate(),to=null};function bp(){if(R.schau&&(R.schau.lauf=null),R.analyse)return n_();let i=R,e=R.zuege,t=e.length,n=[],s=le("i"),r=0;Qs(),to=Mp();let a=le("button",{onclick:()=>{Qs(),$n()}},"Abbrechen"),o=le("p",{},"Der Computer geht jede Stellung durch \u2026");Ci(le("h2",{},"Analyse"),o,le("div",{class:"balken"},s),a),to.onerror=()=>{Qs(),o.textContent="Die Analyse ist abgebrochen. Versuch es noch einmal."},to.onmessage=({data:l})=>{if(R!==i||R.zuege!==e)return Qs();n[l.n]=l,s.style.transform=`scaleX(${++r/(t+1)})`,!(r<=t)&&(Qs(),R.analyse=$g(e,n),$t(),a.isConnected&&n_())},to.postMessage({analyse:!0,zuege:e})}var t_=i=>`${(i>>1)+1}. ${i%2?"\u2026 ":""}${R.texte[i]}${R.analyse.marken[i]}`;function n_(){let i=R.analyse,e=R.zuege.length,t=Math.max(260,Math.min(500,innerWidth-66)),n=170,s=g=>34+g/e*(t-44),r=g=>10+(1-g)*(n-20),a="http://www.w3.org/2000/svg",o=(g,m,y)=>{let v=document.createElementNS(a,g);for(let[M,w]of Object.entries(m))v.setAttribute(M,w);return y&&(v.textContent=y),v},l=o("svg",{viewBox:`0 0 ${t} ${n}`,class:"kurve",role:"img","aria-label":"Gewinnchance von Wei\xDF im Verlauf der Partie"}),c=i.weiss.map((g,m)=>`${s(m).toFixed(1)} ${r(g).toFixed(1)}`),h=le("p",{class:"ablesen"});for(let[g,m]of[[1,"100 %"],[.5,"50 %"],[0,"0 %"]])l.append(o("line",{x1:34,x2:t-10,y1:r(g),y2:r(g),class:g===.5?"mitte2":"netz"}),o("text",{x:28,y:r(g)+4,"text-anchor":"end"},m));l.append(o("path",{d:`M${s(0)} ${r(.5)}L${c.join("L")}L${s(e)} ${r(.5)}Z`,class:"flaeche"}),o("path",{d:"M"+c.join("L"),class:"linie"})),i.marken.forEach((g,m)=>{(g==="??"||g==="?")&&l.append(o("circle",{cx:s(m+1),cy:r(i.weiss[m+1]),r:4.5,class:"fehlpunkt"})),m===i.wende&&l.append(o("text",{x:Math.min(t-20,Math.max(46,s(m+1))),y:r(i.weiss[m+1])+(i.weiss[m+1]>.5?20:-11),"text-anchor":"middle",class:"wende"},R.texte[m]+g))});let f=o("line",{y1:10,y2:n-10,class:"kreuz"});l.append(f);let u=Math.max(0,i.wende+1),d=g=>{u=g,f.setAttribute("x1",s(g)),f.setAttribute("x2",s(g));let m=g&&i.marken[g-1];h.textContent=`${g?t_(g-1):"Anfang"}: ${Math.round(i.weiss[g]*100)} % f\xFCr Wei\xDF${m?`. ${Qa[m]}${i.besser[g-1]?`, besser war ${i.besser[g-1].text}`:""}`:""}`};l.addEventListener("pointermove",g=>{let m=l.getBoundingClientRect();d(Math.max(0,Math.min(e,Math.round(((g.clientX-m.left)/m.width*t-34)/(t-44)*e))))}),l.addEventListener("click",()=>Ur(u)),d(u);let p=(g,m)=>le(m??"td",{},g),x=i.wende%2?"s":"w";Ci(le("h2",{},"Analyse"),le("p",{},i.wende<0?"Keine Seite hat einen groben Fehler gemacht.":`Wendepunkt: ${t_(i.wende)} von ${Au(x)}. ${i.besser[i.wende]?`Besser war ${i.besser[i.wende].text}.`:""}`),le("div",{class:"kopf"},"Gewinnchance von Wei\xDF",le("small",{},"Antippen spielt ab dort nach")),l,h,le("table",{},le("thead",{},le("tr",{},p("","th"),...Object.entries(Qa).map(([g,m])=>p(`${m} ${g}`,"th")))),le("tbody",{},...["w","s"].map(g=>le("tr",{},p(Au(g),"th"),...Object.keys(Qa).map(m=>p(String(i.zahl[g][m]))))))),le("div",{class:"reihe"},le("button",{class:"haupt",onclick:()=>Ur(Math.max(0,i.wende))},i.wende<0?"Nachspielen":"Wendepunkt ansehen"),le("button",{onclick:$n},"Schlie\xDFen")))}var Yl=null;function g_(){let i=R,e=R.zuege.length;Yl??=Mp(),En("Der Berater denkt nach \u2026",0),Yl.onerror=()=>{Yl=null,En("Der Berater schweigt. Versuch es noch einmal.")},Yl.onmessage=({data:t})=>{if(t.id!==e||R!==i||R.zuege.length!==e||R.ende)return;let n=R.st.finde(t.zug);R.tipp={nr:e,felder:[ln(n),nn(n)]},$t(),En(`Tipp: ${Kn(n)===3?"Rochade, K\xF6nig":gp[R.st.brett[ln(n)]&7]} von ${fi(ln(n))} nach ${fi(nn(n))}`,5e3)},Yl.postMessage({tipp:!0,id:e,zuege:R.zuege,grenze:R.zeit?500:void 0})}function Du(){fp++,ts?.rechnet&&(ts.terminate(),ts=null)}function Nu(){if(R.art!=="ki"||R.ende||ii()===R.ich)return;ts??=Mp();let i=++fp,e=R,t=performance.now();ts.rechnet=!0,ts.onmessage=async({data:n})=>{ts.rechnet=!1,await new Promise(s=>setTimeout(s,Math.max(0,(R?.zeit&&ns(ii())<8e3?60:550)-(performance.now()-t)))),n.id===fp&&R===e&&!R.ende&&no(R.st.finde(n.zug))},ts.onerror=()=>{En("Der Computergegner ist abgest\xFCrzt. Nimm einen Zug zur\xFCck, dann rechnet er neu.",0),ts=null},ts.postMessage({id:i,zuege:R.zuege,stufe:R.stufe,grenze:R.zeit?Math.max(40,ns(ii())/28+R.zeit[1]*600):void 0})}function Eu(i){let e=Rt.hol("netz")??{};i.token&&(e[i.raum]={token:i.token,zeit:Date.now()},Rt.setz("netz",Object.fromEntries(Object.entries(e).sort((n,s)=>s[1].zeit-n[1].zeit).slice(0,12)))),history.replaceState(null,"","#"+i.raum),Br({art:"netz",ich:null,zugang:i,netz:null});let t=R;Tu=Fg(i,n=>{R===t&&lw(n)},n=>{R===t&&(n==="fehlt"?En("Verbindung unterbrochen, versuche es erneut \u2026",0):n==="da"?ro():(Tu=null,is("Diese Partie gibt es nicht mehr.")))})}function mp(i){Object.assign(R,{st:new es,zuege:[],texte:[],uhren:[],schau:null,analyse:null});for(let e of i.zuege)xp(R.st.finde(e));wn=-1,Fr=R.szene=null,kr(),i.pause&&h_(i.zuege.length)}async function lw(i){let e=!R.netz,t=R.netz;R.netz=i,R.ich=i.ich;let n=i.ich==="w"?"s":"w",s=i.w?.armee??Dr(i.s?.armee),r=i.s?.armee??Dr(s);(s!==R.volk.w||r!==R.volk.s)&&(R.volk={w:s,s:r},_p()),R.zeit=i.zeit??null,R.uhr??=i.uhr;let a=R.zuege.every((l,c)=>l===i.zuege[c]||c===i.zuege.length&&l===Fr);if(e||i.partie!==t.partie||!a||i.zuege.length>R.zuege.length+1)R.ende=null,mp(i),R.netz=i,it.stelleSeite(i.ich??"w"),!e&&i.partie!==t.partie&&($n(),En(`Neue Partie. Du spielst ${Zl[i.ich]??"nicht mit"}.`));else if(i.zuege.length>R.zuege.length){let l=R;no(R.st.finde(i.zuege.at(-1))).then(()=>{R===l&&i.ende&&!R.ende&&(R.ende=i.ende,$t())})}else R.zuege.length>i.zuege.length&&!Fr&&js("zug",{...R.zugang,zug:R.zuege.at(-1),nr:i.zuege.length}).catch(()=>mp(i));R.zeit&&i.zuege.length>=R.zuege.length&&(R.uhr=i.uhr,R.seit=i.laeuft?performance.now()+(i.pause??0):null),R.erst=e,i.ende&&i.ich&&uw(i);let o=i.ende&&!R.ende;i.ende?R.ende=i.ende:R.st.ende()||(R.ende=null),$t(),(o||i.ende&&t&&t.revanche!==i.revanche)&&er(),i.w&&i.s?t&&!(t.w&&t.s)&&($n(),En(`${i[n]?.name??"Dein Gegner"} ist da. ${ii()===i.ich?"Du beginnst.":"Wei\xDF beginnt."}`,3500),di("schach")):e&&x_(),i.ruf&&i.ruf.id!==t?.letzterRuf?(e||hw(i.ruf),i.letzterRuf=i.ruf.id):i.letzterRuf=t?.letzterRuf,i.remis&&i.remis!==i.ich&&i.ich&&t?.remis!==i.remis&&f_(`${i[n].name} bietet Remis an.`,["Annehmen",()=>io("remis")],["Ablehnen",()=>io("remis",{nein:!0})]),!i.remis&&t?.remis?(je("frage").hidden=!0,t.remis===i.ich&&!i.ende&&En("Dein Remisangebot gilt nicht mehr.")):i.remis===i.ich&&i.ich&&t?.remis!==i.remis&&En("Remis angeboten."),document.title=!i.ende&&i.ich&&i.w&&i.s&&ii()===i.ich?"\u25CF Du bist am Zug":"Ordensschach"}function cw(){let i=je("rufwahl");if(!i.hidden){i.hidden=!0;return}i.replaceChildren(...Ri(R.ich).rufe.map((e,t)=>le("button",{onclick:()=>{i.hidden=!0,io("rufen",{nr:t})}},e))),i.hidden=!1}var i_;function hw({von:i,nr:e}){let t=je("ruf");t.style.setProperty("--farbe",Ri(i).akzent),t.className=i===it.seite?"unten":"oben",t.replaceChildren(le("small",{},R.netz[i]?.name??""),Ri(i).rufe[e]??""),t.hidden=!1,clearTimeout(i_),i_=setTimeout(()=>{t.hidden=!0},4200),di("ruf",Ri(i)&&R.volk[i])}function uw(i){let e=i[i.ich==="w"?"s":"w"],t=Rt.hol("bilanz")??{da:[],leute:{}},n=i.raum+"#"+i.partie;if(!e||t.da.includes(n))return;let s="n:"+e.name.toLowerCase(),r=t.leute[s]??={name:e.name,s:0,r:0,n:0};r.name=e.name,r.zeit=Date.now(),r[i.ende.sieger?i.ende.sieger===i.ich?"s":"n":"r"]++,t.da=[...t.da,n].slice(-80),Rt.setz("bilanz",t)}var s_=(i,e,t)=>`${i} ${i===1?e:t}`,__=i=>`${s_(i.s,"Sieg","Siege")}, ${s_(i.n,"Niederlage","Niederlagen")}, ${i.r} Remis`,r_=i=>(Rt.hol("bilanz")?.leute??{})["n:"+i?.toLowerCase()],io=(i,e={})=>js(i,{...R.zugang,...e}).catch(t=>En(t.message,4e3));function x_(){let i=location.origin+location.pathname+"#"+R.zugang.raum,e=le("input",{value:i,readonly:!0,onclick:n=>n.target.select(),"aria-label":"Einladungslink"}),t=le("button",{class:"haupt",onclick:async()=>{try{await navigator.clipboard.writeText(i),t.textContent="Kopiert"}catch{e.select(),En("Bitte von Hand kopieren.")}}},"Link kopieren");Ci(le("h2",{},"Freund einladen"),le("p",{},"Schick diesen Link weiter. Sobald dein Freund ihn \xF6ffnet, geht es los."),e,le("div",{class:"reihe"},t,navigator.share?le("button",{onclick:()=>navigator.share({title:"Ordensschach",text:"Spiel eine Partie Schach gegen mich:",url:i}).catch(()=>{})},"Teilen"):null),le("p",{},`Du spielst ${Zl[R.ich]} (${Ri(R.ich).name})${R.zeit?` mit ${wp(R.zeit)}`:" ohne Uhr"}. Der Link bringt dich auch sp\xE4ter zur\xFCck in die Partie.`),le("button",{onclick:$n},"Brett ansehen"))}async function Sp(i){i=i.toUpperCase();let e=Rt.hol("netz")?.[i]?.token,t;try{t=await js("info",{raum:i,token:e})}catch(r){return is(r.message)}if(t.ich)return Eu({raum:i,token:e});if(t.voll)return Eu({raum:i,token:null}),En("Die Partie ist voll. Du schaust zu.",4e3);let n=M_(),s=Cu("Deine Armee",Dr(t.armee,Rt.hol("armee")),t.armee);Ci(le("h2",{},`${t.gegner} fordert dich heraus`),le("p",{},`${t.gegner} f\xFChrt ${on[t.armee].name}. ${t.zeit?"Bedenkzeit: "+wp(t.zeit)+".":"Gespielt wird ohne Uhr."}`),n.label,...s.e,y_(),le("div",{class:"reihe"},le("button",{class:"haupt",onclick:()=>v_(async()=>Eu(await js("beitreten",{raum:i,name:n.wert(),armee:s.wert()})))},"Annehmen"),le("button",{onclick:()=>is()},"Zum Men\xFC")))}var y_=()=>le("p",{id:"fehler",role:"alert"}),v_=async i=>{try{await i()}catch(e){let t=je("fehler");t&&(t.textContent=e.message)}};function M_(){let i=le("input",{maxlength:20,autocomplete:"nickname",value:Rt.hol("name")??"",placeholder:"z. B. Bruder Konrad"});return{label:le("label",{},"Dein Name",i),wert:()=>{let e=i.value.trim();if(!e)throw new Error("Trag bitte einen Namen ein.");return Rt.setz("name",e),e}}}var Nr=(i,e,t,n)=>le("button",{onclick:t,class:n?"haupt":""},le("b",{},i),le("small",{},e)),b_=i=>{it[i]=!it[i],Rt.setz(i,it[i]),Uu(),i==="hilfe"&&$t()};function up(i,e,t,n,s){let r=le("button",{role:"switch",disabled:!!s,onclick:()=>{b_(i),a()}}),a=()=>{let o=it[i]&&!s;r.setAttribute("aria-checked",String(o)),r.replaceChildren(le("b",{},e),le("small",{},s||(o?t:n)))};return a(),r}var fw=()=>le("div",{class:"wahl"},up("fahnen","Fahnen","Jede Figur zeigt ihr Schachsymbol","Figuren ohne Schachsymbol"),up("filme","Kampfszenen","Bei jedem Schlag, Antippen \xFCberspringt","Kurzer Nahkampf ohne Kamerafahrt",An&&"Aus, weil dein Ger\xE4t wenig Bewegung verlangt"),up("hilfe","Warnungen","Orange hei\xDFt: Hier kannst du die Figur verlieren (nicht gegen Freunde)","Keine Hinweise auf bedrohte Figuren"));function is(i){R?.schau&&(R.schau.lauf=null),Qs(),R&&R.art!=="netz"&&Iu();let e=Rt.hol("partie"),t=Object.keys(Rt.hol("netz")??{})[0],n=R&&!R.ende&&R.zuege.length;Ci(le("h1",{},"Ordensschach"),i?le("p",{id:"fehler",class:"mitte"},i):null,le("div",{class:"wahl"},n&&!i?Nr("Weiterspielen","Zur\xFCck zur laufenden Partie",$n,!0):e?Nr("Weiterspielen",e.art==="ki"?`Gegen ${Ka[e.stufe].name}, Zug ${(e.zuege.length>>1)+1}`:`Zu zweit, Zug ${(e.zuege.length>>1)+1}`,()=>Br({art:e.art,stufe:e.stufe,ich:e.ich,volk:e.volk,zeit:e.zeit,uhr:e.uhr,uhren:e.uhren??[]},e.zuege),!0):null,Nr("Gegen den Computer","Sechs Gegner vom Rekruten bis zum Kriegsherrn",mw,!n&&!e),Nr("Gegen einen Freund","Link verschicken und \xFCbers Internet spielen",gw),Nr("Zu zweit an einem Ger\xE4t","Abwechselnd ziehen",pw),t&&R?.art!=="netz"?Nr("Letzte Freundespartie","Raum "+t,()=>Sp(t)):null),Nr("Schauplatz",`${vn[it.ort].name}, Wetter: ${Nl[it.wetterArt]}`,dw),fw())}function dw(){let i=le("small",{}),e=Object.keys(vn),t=Object.keys(Nl),n=e.map(a=>le("button",{onclick:async()=>{n.forEach(o=>{o.disabled=!0}),i.textContent="Wird aufgebaut \u2026",await new Promise(o=>requestAnimationFrame(()=>setTimeout(o,30))),it.stelleOrt(a),Rt.setz("ort",a),n.forEach(o=>{o.disabled=!1}),s()}},le("img",{src:`figuren/ort_${a}.webp`,alt:""}),vn[a].name)),s=()=>{i.textContent=vn[it.ort].text,n.forEach((a,o)=>a.setAttribute("aria-pressed",String(e[o]===it.ort)))};s();let r=Kl("farben",t.map(a=>Nl[a]),t.indexOf(it.wetterArt),a=>{it.stelleOrt(it.ort,t[a]),Rt.setz("wetter",t[a])});Ci(le("h2",{},"Schauplatz"),le("p",{class:"kopf"},"Ort",i),le("div",{class:"orte"},...n),le("p",{class:"kopf"},"Wetter",An?le("small",{},"Aus, weil dein Ger\xE4t wenig Bewegung verlangt"):null),r.e,le("div",{class:"reihe"},le("button",{class:"haupt",onclick:()=>is()},"Fertig")))}function Kl(i,e,t,n){let s=t,r=e.map((a,o)=>le("button",{"aria-pressed":String(o===t),onclick:()=>{s=o,r.forEach((l,c)=>l.setAttribute("aria-pressed",c===o)),n?.(o)}},a));return{e:le("div",{class:i},...r),wert:()=>s}}var S_=["Wei\xDF","Zufall","Schwarz"],wp=i=>i?`${i[0]} Min.`+(i[1]?` + ${i[1]} s`:""):"Ohne Uhr";function Cu(i,e,t=null,n){let s=e,r=le("small",{}),a=eo.map(l=>le("button",{style:`--farbe:${on[l].akzent}`,onclick:()=>{s=l,o(),it.laden([l]).catch(()=>{}),n?.(l)}},le("img",{src:`figuren/${l}.webp`,alt:""}),on[l].name)),o=()=>{r.textContent=on[s].text,a.forEach((l,c)=>{l.setAttribute("aria-pressed",eo[c]===s),l.disabled=eo[c]===t,l.title=l.disabled?"Schon vergeben":""})};return o(),{e:[le("p",{class:"kopf"},i,r),le("div",{class:"armeen"},...a)],wert:()=>s,sperren:l=>{t=l,o()}}}function w_(i,e,t,n){let s=Cu(i,e,n,a=>r.sperren(a)),r=Cu(t,n,e,a=>s.sperren(a));return[s,r]}var Ep=()=>{let i=Kl("farben",wu.map(wp),Math.min(Rt.hol("zeit")??0,wu.length-1));return{e:[le("p",{class:"kopf"},"Bedenkzeit je Spieler",le("small",{},"+ Zuschlag je Zug")),i.e],wert:()=>(Rt.setz("zeit",i.wert()),wu[i.wert()])}},so=()=>Dr(null,Rt.hol("armee")),Pu=()=>Dr(so(),Rt.hol("feind")??"g");function pw(){let[i,e]=w_("Wei\xDF f\xFChrt",so(),"Schwarz f\xFChrt",Pu()),t=Ep();Ci(le("h2",{},"Zu zweit an einem Ger\xE4t"),...i.e,...e.e,...t.e,le("div",{class:"reihe"},le("button",{class:"haupt",onclick:()=>{Rt.setz("armee",i.wert()),Rt.setz("feind",e.wert()),history.replaceState(null,"",location.pathname),Br({art:"lokal",ich:null,volk:{w:i.wert(),s:e.wert()},zeit:t.wert()})}},"In die Schlacht"),le("button",{onclick:()=>is()},"Zur\xFCck")))}function mw(){let i=le("p",{},""),e=Rt.hol("stufe")??1,t=Kl("stufen",Ka.map(o=>o.name),e,o=>{i.textContent=Ka[o].text}),n=Kl("farben",S_,0),[s,r]=w_("Deine Armee",so(),"Armee des Gegners",Pu()),a=Ep();i.textContent=Ka[e].text,Ci(le("h2",{},"W\xE4hle deinen Gegner"),t.e,i,...s.e,...r.e,le("p",{class:"kopf"},"Deine Farbe"),n.e,...a.e,le("div",{class:"reihe"},le("button",{class:"haupt",onclick:()=>{Rt.setz("stufe",t.wert()),history.replaceState(null,"",location.pathname),Rt.setz("armee",s.wert()),Rt.setz("feind",r.wert());let o=["w",Math.random()<.5?"w":"s","s"][n.wert()];Br({art:"ki",stufe:t.wert(),ich:o,volk:o==="w"?{w:s.wert(),s:r.wert()}:{w:r.wert(),s:s.wert()},zeit:a.wert()})}},"In die Schlacht"),le("button",{onclick:()=>is()},"Zur\xFCck")))}function gw(){let i=M_(),e=Kl("farben",S_,1),t=Cu("Deine Armee",so()),n=Ep(),s=Object.values(Rt.hol("bilanz")?.leute??{}).sort((r,a)=>a.zeit-r.zeit).slice(0,5);Ci(le("h2",{},"Gegen einen Freund"),s.length?le("div",{class:"bilanz"},...s.flatMap(r=>[le("b",{},r.name),le("span",{},__(r))])):null,i.label,...t.e,le("p",{class:"kopf"},"Deine Farbe"),e.e,...n.e,y_(),le("div",{class:"reihe"},le("button",{class:"haupt",onclick:()=>v_(async()=>Eu(await js("neu",{name:i.wert(),farbe:["w",null,"s"][e.wert()],armee:(Rt.setz("armee",t.wert()),t.wert()),zeit:n.wert()})))},"Partie erstellen"),le("button",{onclick:()=>is()},"Zur\xFCck")))}var a_=null;async function er(){if(R.finale)return it.film.laeuft?.ende();let i=R,e=R.ende,t=e.sieger,n=R.art==="lokal"?null:R.ich;if(je("frage").hidden=!0,a_!==R.zuege){let r=a_=R.zuege,a=()=>di(t?n&&n!==t?"niederlage":"sieg":"remis");if(t&&!R.erst&&["matt","aufgabe"].includes(e.grund)){R.finale=!0,je("schleier").hidden=!0,wn=-1,ro(),await it.filmEnde();let o=R===i&&R.ende&&R.zuege===r,l=o&&it.finale({feld:R.st.koenig[t==="w"?1:0],klang:di,jubel:a});if(l?await l:o&&a(),i.finale=!1,R!==i||!R.ende||R.zuege!==r)return}else a()}let s=R.netz?.revanche;Ci(le("h2",{},t?n?n===t?"Sieg!":"Niederlage":`${Zl[t]} gewinnt`:"Remis"),le("p",{},`${sw[e.grund]}${t?`, der Sieg geht an ${Au(t)}${R.art==="lokal"?"":` (${Ri(t).name})`}`:e.grund==="zeit"?", aber der Gegner hat nur noch seinen K\xF6nig":""}. ${(r=>r===1?"1 Zug":r+" Z\xFCge")(Math.ceil(R.zuege.length/2))}.`),R.art==="netz"&&R.ich&&r_(R.netz?.[R.ich==="w"?"s":"w"]?.name)?le("p",{},`Deine Bilanz gegen ${R.netz[R.ich==="w"?"s":"w"].name}: ${__(r_(R.netz[R.ich==="w"?"s":"w"].name))}.`):null,R.zuege.length>1?le("div",{class:"reihe"},le("button",{onclick:()=>{Ur(0),yp()}},"Nachspielen"),le("button",{onclick:bp},"Analyse")):null,le("div",{class:"reihe"},R.art==="netz"?R.ich?le("button",{class:"haupt",disabled:s===R.ich,onclick:()=>io("revanche")},s===R.ich?"Warte auf Antwort \u2026":s?"Revanche annehmen":"Revanche"):null:le("button",{class:"haupt",onclick:()=>Br({art:R.art,stufe:R.stufe,ich:R.ich,volk:R.volk,zeit:R.zeit})},"Noch einmal"),le("button",{onclick:$n},"Brett ansehen"),le("button",{onclick:()=>is()},"Men\xFC")))}var Tp={raum:"3D",oben:"Von oben",symbole:"Symbole"},_w=i=>{let e=new DOMParser().parseFromString(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true"><path d="${i==="fahnen"?"M5 21V3M5 4h14l-4 4.500 4 4.500H5":"M4 4l12.500 12.500M20 4L7.500 16.500M13.500 18.500l5-5M10.500 18.500l-5-5M17 17l3 3M7 17l-3 3"}"/><path class="strich" d="M2 22L22 2"/></svg>`,"image/svg+xml").documentElement;return document.importNode(e,!0)};function Uu(){je("schnell").children.length||je("schnell").append(...[["fahnen","Fahnen"],...An?[]:[["filme","Szenen"]]].map(([i,e])=>le("button",{role:"switch","data-n":i,"aria-label":i==="filme"?"Kampfszenen":"Fahnen",title:i==="filme"?"Kampfszenen beim Schlagen":"Schachsymbol an jeder Figur",onclick:()=>b_(i)},_w(i),le("span",{class:"lang"},e))));for(let i of je("schnell").children)i.setAttribute("aria-checked",String(it[i.dataset.n]));je("schnell").hidden=it.blick==="symbole",je("b-ansicht").replaceChildren(le("span",{class:"lang"},"Ansicht: "),Tp[it.blick]),je("b-ton").textContent=["Ton aus","Effekte","Ton an"][ql()],je("b-ton").title=["Alles stumm","Ger\xE4usche ohne Musik","Ger\xE4usche und Musik"][ql()]}je("b-menue").onclick=()=>is();je("b-gerade").onclick=()=>it.kamera();je("b-ton").onclick=()=>{Wg()&&di("setzen"),Uu()};je("b-ansicht").onclick=()=>{let i=Object.keys(Tp),e=i[(i.indexOf(it.blick)+1)%3];it.stelleBlick(e),Rt.setz("ansicht",e),Uu()};addEventListener("keydown",i=>{i.key!=="Escape"||!R||(je("schleier").hidden?R.schau?vp():wn>=0&&(wn=-1,$t()):(Qs(),$n()))});addEventListener("keydown",i=>{!R?.schau||!je("schleier").hidden||!["ArrowLeft","ArrowRight"].includes(i.key)||(i.key==="ArrowRight"?(R.schau.lauf=null,Lu()):R.schau.nr&&Or(R.schau.nr-1))});addEventListener("hashchange",()=>{let i=location.hash.slice(1);/^[a-z0-9]{8}$/i.test(i)&&R?.zugang?.raum!==i.toUpperCase()&&Sp(i)});try{await document.fonts.load('600 40px "Grenze Gotisch"').catch(()=>{});{let t=Rt.hol("ort"),n=Rt.hol("wetter");it=new _u(je("leinwand"),{ort:vn[t]?t:"ruine",wetter:Nl[n]?n:"passend"})}await it.laden([so(),Pu()],t=>{je("laden").querySelector("i").style.transform=`scaleX(${t})`}),it.beiDrehung=t=>{je("b-gerade").hidden===t&&(je("b-gerade").hidden=!t)},it.beiFeld=d_,it.beiMaus=t=>{let n=R&&t>=0?R.st.brett[t]:0;if(je("name").hidden=!n,n){let s=n&8?"s":"w";je("name").replaceChildren(le("b",{},gp[n&7]),", "+Ri(s).wesen[(n&7)-1])}je("leinwand").style.cursor=n&&Ru()&&(n&8)===R.st.amZug?"pointer":""};for(let t of["filme","fahnen","hilfe"])it[t]=Rt.hol(t)??!0;let i=Rt.hol("ansicht");Tp[i]&&i!=="raum"&&it.stelleBlick(i),R={art:"lokal",ich:null,st:new es,zuege:[],texte:[],ende:null,volk:{w:so(),s:Pu()},zeit:null,uhr:null,uhren:[],seit:null},_p(),kr(),$t(),Uu(),je("laden").hidden=!0;let e=location.hash.slice(1);/^[a-z0-9]{8}$/i.test(e)?Sp(e):is()}catch(i){console.error(i),je("ladetext").textContent="Das Spiel konnte nicht starten. Es braucht einen Browser mit WebGL 2. Lade die Seite neu oder probiere einen anderen Browser."}if(["localhost","127.0.0.1"].includes(location.hostname)&&(window.pruef={get P(){return R},get szene(){return it},feld:d_,starten:Br,ziehen:no,kiDran:Nu,endeZeigen:er,zurueck:u_,hinstellen:kr,nachspielen:Ur,springe:Or,vor:Lu,abspielen:yp,analysieren:bp,tipp:g_,schauEnde:vp},location.search.startsWith("?probe"))){let i=setInterval(()=>{if(!R||!je("laden").hidden)return;clearInterval(i);let e="g2g4 e7e5 e2e3 d8e7 c2c3 c7c5 f2f4 e7d8 g1e2 h7h5 f1g2 d7d6 g2h3 b7b6 e1f2 d8f6 e2d4 c8a6 h1f1 b8c6 b1a3 e8c8 d1a4 d6d5 a4b4 f6h6 f1h1 h6f6 g4g5 d8d7 b2b3 a6f1".split(" "),t={Bauer:"g5f6",Springer:"d4c6",L\u00E4ufer:"h3d7",Turm:"h1f1",Dame:"b4c5",K\u00F6nig:"f2f1"},n=o=>le("select",{"aria-label":o?"Angreifer":"Opfer",onchange:l=>{s[o?"w":"s"]=l.target.value,s.w===s.s&&(s[o?"s":"w"]=Dr(s.w),a.querySelectorAll("select")[o?1:0].value=s[o?"s":"w"]),r()}},...Object.entries(on).map(([l,c])=>le("option",{value:l},c.name))),s={w:"o",s:"h"},r=()=>(Br({art:"lokal",ich:null,volk:{...s}},e),$n(),it.laden([s.w,s.s])),a=le("div",{style:"position:fixed;left:50%;top:8px;transform:translateX(-50%);z-index:9;display:flex;flex-wrap:wrap;gap:6px;justify-content:center;width:min(96vw,760px);font-size:15px"},n(!0),...Object.entries(t).map(([o,l])=>le("button",{onclick:async()=>{await r(),no(R.st.finde(l))}},o)),n(!1));for(let o of a.children)o.style.cssText="padding:6px 10px;background:#1b1614;color:#e9dfc6;border:1px solid #7a6440;border-radius:4px;font:inherit;cursor:pointer";document.body.append(a),a.lastChild.value="h",r()},100)}
